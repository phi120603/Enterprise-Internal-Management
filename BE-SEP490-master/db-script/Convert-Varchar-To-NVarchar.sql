/*
Run this script on SQL Server database CYMManager to convert
VARCHAR/CHAR/TEXT columns to NVARCHAR/NCHAR/NVARCHAR(MAX).

Safety behavior:
1) Converts one column at a time (does not fail whole batch).
2) Temporarily drops CHECK constraints that reference the target column.
3) Recreates dropped CHECK constraints after successful ALTER COLUMN.
4) Logs failures to #failed_conversions for manual handling.
*/

SET NOCOUNT ON;

IF OBJECT_ID('tempdb..#target_columns') IS NOT NULL DROP TABLE #target_columns;
IF OBJECT_ID('tempdb..#failed_conversions') IS NOT NULL DROP TABLE #failed_conversions;
IF OBJECT_ID('tempdb..#dropped_checks') IS NOT NULL DROP TABLE #dropped_checks;

CREATE TABLE #target_columns (
    row_id INT IDENTITY(1,1) PRIMARY KEY,
    object_id INT NOT NULL,
    schema_name SYSNAME NOT NULL,
    table_name SYSNAME NOT NULL,
    column_name SYSNAME NOT NULL,
    data_type SYSNAME NOT NULL,
    max_length INT NOT NULL,
    is_nullable BIT NOT NULL
);

CREATE TABLE #failed_conversions (
    schema_name SYSNAME,
    table_name SYSNAME,
    column_name SYSNAME,
    error_message NVARCHAR(4000)
);

CREATE TABLE #dropped_checks (
    object_id INT,
    constraint_name SYSNAME,
    constraint_definition NVARCHAR(MAX)
);

INSERT INTO #target_columns (object_id, schema_name, table_name, column_name, data_type, max_length, is_nullable)
SELECT
    t.object_id,
    s.name,
    t.name,
    c.name,
    ty.name,
    c.max_length,
    c.is_nullable
FROM sys.columns c
INNER JOIN sys.tables t ON c.object_id = t.object_id
INNER JOIN sys.schemas s ON t.schema_id = s.schema_id
INNER JOIN sys.types ty ON c.user_type_id = ty.user_type_id
WHERE ty.name IN ('varchar', 'char', 'text')
ORDER BY s.name, t.name, c.column_id;

DECLARE
    @row_id INT = 1,
    @max_row INT,
    @object_id INT,
    @schema_name SYSNAME,
    @table_name SYSNAME,
    @column_name SYSNAME,
    @data_type SYSNAME,
    @max_length INT,
    @is_nullable BIT,
    @target_type NVARCHAR(100),
    @alter_sql NVARCHAR(MAX),
    @drop_sql NVARCHAR(MAX),
    @create_sql NVARCHAR(MAX);

SELECT @max_row = MAX(row_id) FROM #target_columns;

WHILE @row_id IS NOT NULL AND @row_id <= ISNULL(@max_row, 0)
BEGIN
    SELECT
        @object_id = object_id,
        @schema_name = schema_name,
        @table_name = table_name,
        @column_name = column_name,
        @data_type = data_type,
        @max_length = max_length,
        @is_nullable = is_nullable
    FROM #target_columns
    WHERE row_id = @row_id;

    DELETE FROM #dropped_checks;

    SET @target_type = CASE
        WHEN @data_type = 'varchar' AND @max_length = -1 THEN N'NVARCHAR(MAX)'
        WHEN @data_type = 'varchar' THEN N'NVARCHAR(' + CAST(@max_length AS NVARCHAR(10)) + N')'
        WHEN @data_type = 'char' THEN N'NCHAR(' + CAST(@max_length AS NVARCHAR(10)) + N')'
        WHEN @data_type = 'text' THEN N'NVARCHAR(MAX)'
    END;

    BEGIN TRY
        INSERT INTO #dropped_checks (object_id, constraint_name, constraint_definition)
        SELECT
            cc.parent_object_id,
            cc.name,
            cc.definition
        FROM sys.check_constraints cc
        WHERE cc.parent_object_id = @object_id
          AND cc.definition LIKE '%[' + @column_name + ']%';

        SELECT @drop_sql = STRING_AGG(
            N'ALTER TABLE ' + QUOTENAME(@schema_name) + N'.' + QUOTENAME(@table_name) +
            N' DROP CONSTRAINT ' + QUOTENAME(constraint_name) + N';',
            CHAR(10)
        )
        FROM #dropped_checks;

        IF @drop_sql IS NOT NULL
        BEGIN
            EXEC sp_executesql @drop_sql;
        END;

        SET @alter_sql =
            N'ALTER TABLE ' + QUOTENAME(@schema_name) + N'.' + QUOTENAME(@table_name) +
            N' ALTER COLUMN ' + QUOTENAME(@column_name) + N' ' + @target_type +
            CASE WHEN @is_nullable = 1 THEN N' NULL' ELSE N' NOT NULL' END + N';';

        EXEC sp_executesql @alter_sql;

        SELECT @create_sql = STRING_AGG(
            N'ALTER TABLE ' + QUOTENAME(@schema_name) + N'.' + QUOTENAME(@table_name) +
            N' ADD CONSTRAINT ' + QUOTENAME(constraint_name) +
            N' CHECK ' + constraint_definition + N';',
            CHAR(10)
        )
        FROM #dropped_checks;

        IF @create_sql IS NOT NULL
        BEGIN
            EXEC sp_executesql @create_sql;
        END;
    END TRY
    BEGIN CATCH
        INSERT INTO #failed_conversions (schema_name, table_name, column_name, error_message)
        VALUES (@schema_name, @table_name, @column_name, ERROR_MESSAGE());

        -- Best effort: restore dropped CHECK constraints if ALTER failed.
        BEGIN TRY
            SELECT @create_sql = STRING_AGG(
                N'ALTER TABLE ' + QUOTENAME(@schema_name) + N'.' + QUOTENAME(@table_name) +
                N' ADD CONSTRAINT ' + QUOTENAME(constraint_name) +
                N' CHECK ' + constraint_definition + N';',
                CHAR(10)
            )
            FROM #dropped_checks;

            IF @create_sql IS NOT NULL
            BEGIN
                EXEC sp_executesql @create_sql;
            END;
        END TRY
        BEGIN CATCH
            INSERT INTO #failed_conversions (schema_name, table_name, column_name, error_message)
            VALUES (@schema_name, @table_name, @column_name, N'Failed to recreate CHECK constraints: ' + ERROR_MESSAGE());
        END CATCH
    END CATCH;

    SET @row_id = @row_id + 1;
END;

PRINT N'=== Conversion completed ===';
SELECT * FROM #failed_conversions;
