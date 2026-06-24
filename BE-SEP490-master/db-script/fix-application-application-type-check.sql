/*
  Fix: INSERT fails with CHECK constraint CK__applicati__appli__* on dbo.application.application_type
  when persisting ApplicationType.RECORD (and any enum value missing from the old CHECK).

  Run once against CYMManager (or your target DB) as a user with ALTER on dbo.application.

  Aligns allowed values with org.be.manager.enums.ApplicationType.
*/

SET NOCOUNT ON;

DECLARE @tableId INT =
    COALESCE(OBJECT_ID(N'dbo.application', N'U'), OBJECT_ID(N'dbo.Application', N'U'));

IF @tableId IS NULL
BEGIN
    RAISERROR(N'Table dbo.application not found.', 16, 1);
    RETURN;
END;

DECLARE @sql NVARCHAR(MAX) = N'';

SELECT @sql = @sql + N'ALTER TABLE ' + QUOTENAME(OBJECT_SCHEMA_NAME(cc.parent_object_id))
    + N'.' + QUOTENAME(OBJECT_NAME(cc.parent_object_id))
    + N' DROP CONSTRAINT ' + QUOTENAME(cc.name) + N';' + CHAR(10)
FROM sys.check_constraints cc
WHERE cc.parent_object_id = @tableId
  AND cc.definition LIKE N'%application_type%';

IF @sql <> N''
    EXEC sys.sp_executesql @sql;

DECLARE @schema sysname = OBJECT_SCHEMA_NAME(@tableId);
DECLARE @table sysname = OBJECT_NAME(@tableId);

DECLARE @add NVARCHAR(MAX) =
    N'ALTER TABLE ' + QUOTENAME(@schema) + N'.' + QUOTENAME(@table)
    + N' ADD CONSTRAINT CK_application_type_enum CHECK (application_type IN ('
    + N'''PROPOSAL'', ''RECORD'', ''SOFT_GRN'', ''QC'', ''RO'', ''HARD_GRN'', '
    + N'''GIFTING'', ''PAYMENT'', ''REPORT'', ''OUTBOUND_NOTE'''
    + N'));';

EXEC sys.sp_executesql @add;

PRINT N'Done: CK on application_type recreated with all ApplicationType enum values.';
