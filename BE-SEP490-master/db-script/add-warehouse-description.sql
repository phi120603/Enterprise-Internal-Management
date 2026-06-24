-- SQL Server: thêm cột mô tả kho (khớp entity Warehouse.description).
-- Chạy một lần nếu bảng Warehouse chưa có Warehouse_Description.

IF NOT EXISTS (
    SELECT 1
    FROM sys.columns
    WHERE object_id = OBJECT_ID(N'dbo.Warehouse')
      AND name = N'Warehouse_Description'
)
BEGIN
    ALTER TABLE dbo.Warehouse ADD Warehouse_Description NVARCHAR(2000) NULL;
END
GO
