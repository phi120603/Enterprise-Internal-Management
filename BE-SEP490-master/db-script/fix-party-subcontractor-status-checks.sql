/*
  Sửa lỗi Hibernate: ALTER party_status / subcontractor_status varchar(255)
  bị chặn bởi CHECK constraint trên SQL Server.

  Chạy sau khi backup DB. Điều chỉnh tên bảng/cột nếu schema khác (PascalCase...).
*/

SET NOCOUNT ON;

-- ========== party.party_status ==========
DECLARE @partyId INT = COALESCE(OBJECT_ID(N'dbo.party', N'U'), OBJECT_ID(N'dbo.Party', N'U'));
IF @partyId IS NOT NULL
BEGIN
    DECLARE @sqlParty NVARCHAR(MAX) = N'';
    SELECT @sqlParty = @sqlParty + N'ALTER TABLE ' + QUOTENAME(OBJECT_SCHEMA_NAME(cc.parent_object_id))
        + N'.' + QUOTENAME(OBJECT_NAME(cc.parent_object_id))
        + N' DROP CONSTRAINT ' + QUOTENAME(cc.name) + N';' + CHAR(10)
    FROM sys.check_constraints cc
    WHERE cc.parent_object_id = @partyId
      AND cc.definition LIKE N'%party_status%';

    IF @sqlParty <> N''
        EXEC sys.sp_executesql @sqlParty;

    IF NOT EXISTS (
        SELECT 1 FROM sys.columns c
        WHERE c.object_id = @partyId AND c.name IN (N'party_status', N'Party_Status', N'partyStatus')
    )
        PRINT N'Cảnh báo: không tìm thấy cột party_status trên bảng party — bỏ qua ADD CHECK.';
    ELSE
    BEGIN
        DECLARE @pSchema sysname = OBJECT_SCHEMA_NAME(@partyId);
        DECLARE @pTable sysname = OBJECT_NAME(@partyId);
        DECLARE @pCol sysname = (
            SELECT TOP 1 c.name FROM sys.columns c
            WHERE c.object_id = @partyId AND c.name LIKE N'%party%status%'
            ORDER BY CASE WHEN c.name = N'party_status' THEN 0 ELSE 1 END
        );
        IF @pCol IS NOT NULL
        BEGIN
            DECLARE @addParty NVARCHAR(MAX) =
                N'ALTER TABLE ' + QUOTENAME(@pSchema) + N'.' + QUOTENAME(@pTable)
                + N' ADD CONSTRAINT CK_party_status_enum CHECK ('
                + QUOTENAME(@pCol) + N' IN (''ACTIVE'',''INACTIVE'',''PENDING''));';
            EXEC sys.sp_executesql @addParty;
        END
    END
END

-- ========== subcontractor.subcontractor_status ==========
DECLARE @subId INT = COALESCE(OBJECT_ID(N'dbo.subcontractor', N'U'), OBJECT_ID(N'dbo.Subcontractor', N'U'));
IF @subId IS NOT NULL
BEGIN
    DECLARE @sqlSub NVARCHAR(MAX) = N'';
    SELECT @sqlSub = @sqlSub + N'ALTER TABLE ' + QUOTENAME(OBJECT_SCHEMA_NAME(cc.parent_object_id))
        + N'.' + QUOTENAME(OBJECT_NAME(cc.parent_object_id))
        + N' DROP CONSTRAINT ' + QUOTENAME(cc.name) + N';' + CHAR(10)
    FROM sys.check_constraints cc
    WHERE cc.parent_object_id = @subId
      AND cc.definition LIKE N'%subcontractor_status%';

    IF @sqlSub <> N''
        EXEC sys.sp_executesql @sqlSub;

    DECLARE @sSchema sysname = OBJECT_SCHEMA_NAME(@subId);
    DECLARE @sTable sysname = OBJECT_NAME(@subId);
    DECLARE @sCol sysname = (
        SELECT TOP 1 c.name FROM sys.columns c
        WHERE c.object_id = @subId AND c.name LIKE N'%subcontractor%status%'
    );
    IF @sCol IS NOT NULL
    BEGIN
        DECLARE @addSub NVARCHAR(MAX) =
            N'ALTER TABLE ' + QUOTENAME(@sSchema) + N'.' + QUOTENAME(@sTable)
            + N' ADD CONSTRAINT CK_subcontractor_status_enum CHECK ('
            + QUOTENAME(@sCol) + N' IN (''ACTIVE'',''INACTIVE''));';
        EXEC sys.sp_executesql @addSub;
    END
END

PRINT N'Hoàn tất (party + subcontractor). Nếu lỗi, kiểm tra tên cột thực tế trong sys.columns.';
