-- Disable FK checks during cleanup to avoid dependency-order failures.
EXEC sp_msforeachtable 'ALTER TABLE ? NOCHECK CONSTRAINT ALL';

DELETE FROM Image_Mapping;
DELETE FROM Images;
DELETE FROM Notification;
DELETE FROM Application_Log;

DELETE FROM Item_Outbound;
DELETE FROM Outbound_Note;
DELETE FROM Hard_Grn;
DELETE FROM Replacement_Order;
DELETE FROM Qc_Item;
DELETE FROM Qc;
DELETE FROM Soft_Grn_Import_Line;
DELETE FROM Soft_Grn;

DELETE FROM Proposal_Payment;
DELETE FROM Approval;
DELETE FROM Proposal;
DELETE FROM Record;
DELETE FROM Application;

DELETE FROM Material_Subcontractor_Source;
DELETE FROM Sample_Item;
DELETE FROM Item;
DELETE FROM Subcontractor;
DELETE FROM Supplier;
DELETE FROM Party;
DELETE FROM Warehouse;

DELETE FROM Technical_Sketch_Fabric;
DELETE FROM Fabric_Category;
DELETE FROM Technical_Sketch;
DELETE FROM Drafts;
DELETE FROM Drawing;

DELETE FROM Task_Assignee;
DELETE FROM Task_Execution;
DELETE FROM Productivity_Config;
DELETE FROM Plan_Task;
DELETE FROM Plan_Phase;
DELETE FROM Plans;
DELETE FROM Project;

DELETE FROM Department_Permission_Role;
DELETE FROM Department_User_Role;
DELETE FROM Permission;
DELETE FROM Roles;
DELETE FROM Department;
DELETE FROM Users;

-- Re-enable and validate constraints.
EXEC sp_msforeachtable 'ALTER TABLE ? WITH CHECK CHECK CONSTRAINT ALL';

-- Users Seed Data
-- Password: 123456
INSERT INTO Users (
    Id, 
    User_Name, 
    Email, 
    Password, 
    Full_Name, 
    Citizen_Id, 
    Address, 
    Phone_Number, 
    User_Status
)
VALUES
-- BOD Admin
(NEWID(),'ChinhPM','bod@company.com','$2a$10$tPkiLG6hktsl32lKdIkr7OB2QwXW/9OMnxKa49z/JsuElJbuiIXd6',N'Phạm Minh Chính','001085001234',N'Lầu 12, Tòa nhà Bitexco, Quận 1, TP.HCM','0903123456','ACTIVE'),

-- Sales Department
--(NEWID(),'HaNTT','sales_admin@company.com','$2a$10$tPkiLG6hktsl32lKdIkr7OB2QwXW/9OMnxKa49z/JsuElJbuiIXd6',N'Nguyễn Thị Thu Hà','038192004567',N'45 Lê Lợi, Quận 1, TP.HCM','0912345678','ACTIVE'),
--(NEWID(),'NamTH','sales_manager@company.com','$2a$10$tPkiLG6hktsl32lKdIkr7OB2QwXW/9OMnxKa49z/JsuElJbuiIXd6',N'Trần Hoàng Nam','001092003344',N'120 Trần Duy Hưng, Cầu Giấy, Hà Nội','0988776655','ACTIVE'),
--(NEWID(),'ThangLV','sales_staff1@company.com','$2a$10$tPkiLG6hktsl32lKdIkr7OB2QwXW/9OMnxKa49z/JsuElJbuiIXd6',N'Lê Văn Thắng','040095001122',N'Số 5 Ngõ 12, Kim Mã, Ba Đình, Hà Nội','0355123456','ACTIVE'),
--(NEWID(),'LinhNM','sales_staff2@company.com','$2a$10$tPkiLG6hktsl32lKdIkr7OB2QwXW/9OMnxKa49z/JsuElJbuiIXd6',N'Ngô Mỹ Linh','079198005566',N'234 Nguyễn Huệ, Quận 1, TP.HCM','0933221100','ACTIVE'),
--(NEWID(),'LongDH','sales_staff3@company.com','$2a$10$tPkiLG6hktsl32lKdIkr7OB2QwXW/9OMnxKa49z/JsuElJbuiIXd6',N'Đặng Hoàng Long','048088007788',N'88 Điện Biên Phủ, Thanh Khê, Đà Nẵng','0905443322','ACTIVE'),

-- Inventory Department
(NEWID(),'AnhVD','inventory_admin@company.com','$2a$10$tPkiLG6hktsl32lKdIkr7OB2QwXW/9OMnxKa49z/JsuElJbuiIXd6',N'Vũ Đức Anh','001082009900',N'Kho K7, KCN Sóng Thần, Bình Dương','0944112233','ACTIVE'),
(NEWID(),'BachHV','inventory_manager@company.com','$2a$10$tPkiLG6hktsl32lKdIkr7OB2QwXW/9OMnxKa49z/JsuElJbuiIXd6',N'Hoàng Văn Bách','036087002233',N'15 Lê Văn Khương, Quận 12, TP.HCM','0966889900','ACTIVE'),
(NEWID(),'TuanPM','inventory_staff1@company.com','$2a$10$tPkiLG6hktsl32lKdIkr7OB2QwXW/9OMnxKa49z/JsuElJbuiIXd6',N'Bùi Minh Tuấn','025096004455',N'Cụm CN Từ Liêm, Bắc Từ Liêm, Hà Nội','0399887766','ACTIVE'),
(NEWID(),'NgocPT','inventory_staff2@company.com','$2a$10$tPkiLG6hktsl32lKdIkr7OB2QwXW/9OMnxKa49z/JsuElJbuiIXd6',N'Phan Thị Ngọc','001099006677',N'442 Trường Chinh, Đống Đa, Hà Nội','0911556677','ACTIVE'),
(NEWID(),'BaoTQ','inventory_staff3@company.com','$2a$10$tPkiLG6hktsl32lKdIkr7OB2QwXW/9OMnxKa49z/JsuElJbuiIXd6',N'Trịnh Quốc Bảo','072093008899',N'Khu chế xuất Tân Thuận, Quận 7, TP.HCM','0909123321','ACTIVE'),

---- Accounting Department
--(NEWID(),'ThaoLT','accounting_admin@company.com','$2a$10$tPkiLG6hktsl32lKdIkr7OB2QwXW/9OMnxKa49z/JsuElJbuiIXd6',N'Lý Thu Thảo','001190001212',N'P.502, Chung cư HH2, Linh Đàm, Hà Nội','0977223344','ACTIVE'),
--(NEWID(),'TamTM','accounting_manager@company.com','$2a$10$tPkiLG6hktsl32lKdIkr7OB2QwXW/9OMnxKa49z/JsuElJbuiIXd6',N'Tạ Minh Tâm','001084004321',N'18 Tôn Thất Thuyết, Cầu Giấy, Hà Nội','0989001122','ACTIVE'),
--(NEWID(),'AnNK','accounting_staff1@company.com','$2a$10$tPkiLG6hktsl32lKdIkr7OB2QwXW/9OMnxKa49z/JsuElJbuiIXd6',N'Nguyễn Khánh An','075197005432',N'79 Hàm Nghi, Quận 1, TP.HCM','0932887766','ACTIVE'),
--(NEWID(),'LinhDD','accounting_staff2@company.com','$2a$10$tPkiLG6hktsl32lKdIkr7OB2QwXW/9OMnxKa49z/JsuElJbuiIXd6',N'Đỗ Diệu Linh','001194006543',N'Số 2 Chùa Bộc, Đống Đa, Hà Nội','0915334455','ACTIVE'),
--(NEWID(),'HaoTV','accounting_staff3@company.com','$2a$10$tPkiLG6hktsl32lKdIkr7OB2QwXW/9OMnxKa49z/JsuElJbuiIXd6',N'Trương Vĩnh Hào','001091007654',N'101 Nguyễn Văn Linh, Quận 7, TP.HCM','0903554433','ACTIVE'),

-- RD Department
(NEWID(),'ThanhLT','rd_admin@company.com','$2a$10$tPkiLG6hktsl32lKdIkr7OB2QwXW/9OMnxKa49z/JsuElJbuiIXd6',N'Lương Thế Thành','001088008765',N'Phòng Lab 01, Khu Công nghệ cao Hòa Lạc','0982667788','ACTIVE'),
(NEWID(),'HuyNQ','rd_manager@company.com','$2a$10$tPkiLG6hktsl32lKdIkr7OB2QwXW/9OMnxKa49z/JsuElJbuiIXd6',N'Ngô Quang Huy','001086009876',N'Phòng Lab 04, Khu Công nghệ cao Quận 9','0918112233','ACTIVE'),
(NEWID(),'BinhTT','rd_staff1@company.com','$2a$10$tPkiLG6hktsl32lKdIkr7OB2QwXW/9OMnxKa49z/JsuElJbuiIXd6',N'Trần Thanh Bình','001095010987',N'Số 1 Đại Cồ Việt, Hai Bà Trưng, Hà Nội','0366221144','ACTIVE'),
(NEWID(),'TueNM','rd_staff2@company.com','$2a$10$tPkiLG6hktsl32lKdIkr7OB2QwXW/9OMnxKa49z/JsuElJbuiIXd6',N'Nguyễn Minh Tuệ','001097011098',N'268 Lý Thường Kiệt, Quận 10, TP.HCM','0974332211','ACTIVE'),
(NEWID(),'YenLH','rd_staff3@company.com','$2a$10$tPkiLG6hktsl32lKdIkr7OB2QwXW/9OMnxKa49z/JsuElJbuiIXd6',N'Lê Hải Yến','001198012109',N'Phòng 204, Tòa nhà Innovation, TP. Thủ Đức','0905998877','ACTIVE');

-- Department
INSERT INTO Department (
    Id,
    Department_Name,
    Department_Code,
    Department_Description,
    Department_Status
)
VALUES
    (NEWID(), N'Ban Lãnh đạo', 'BOD', N'Lãnh đạo điều hành và ra quyết định chiến lược', 'ACTIVE'),
    (NEWID(), N'Ban Nghiên cứu và Phát triển', 'RD', N'Nghiên cứu sản phẩm, đổi mới và phát triển kỹ thuật', 'ACTIVE'),
	(NEWID(), N'Ban Kho', 'INV', N'Hoạt động quản lý kho bãi và hàng hóa', 'ACTIVE');

UPDATE Department SET Sort_Index = v.si
FROM Department d
JOIN (VALUES
    ('BOD', 3),
    ('INV', 2),
    ('RD',  1)
) AS v(code, si) ON d.Department_Code = v.code;
UPDATE Department SET Sort_Index = 9999 WHERE Sort_Index IS NULL;
    --(NEWID(), N'Ban Kế toán', 'ACC', N'Quản lý tài chính, báo cáo và kiểm toán', 'ACTIVE'),
    --(NEWID(), N'Ban Bán hàng và Marketing', 'SALE', N'Hoạt động bán hàng, thương hiệu và phát triển thị trường', 'ACTIVE');

-- Roles
INSERT INTO Roles (
    Id,
    Role_Name,
    Code_Role
)
VALUES
    (NEWID(), N'Quản trị viên', 'ROLE_ADMIN'),
    (NEWID(), N'Quản lý', 'ROLE_MANAGER'),
    (NEWID(), N'Nhân viên', 'ROLE_STAFF');

UPDATE Roles SET Sort_Index = v.si
FROM Roles r
JOIN (VALUES
    ('ROLE_ADMIN',   3),
    ('ROLE_MANAGER', 2),
    ('ROLE_STAFF',   1)
) AS v(code, si) ON r.Code_Role = v.code;
UPDATE Roles SET Sort_Index = 9999 WHERE Sort_Index IS NULL;

-- Department User Role
INSERT INTO Department_User_Role (Id, Role_Id, Department_Id, User_Id)

-- BOD
SELECT NEWID(), r.Id, d.Id, u.Id
FROM Users u
JOIN Department d ON d.Department_Code = 'BOD'
JOIN Roles r ON r.Code_Role = 'ROLE_MANAGER'
WHERE u.Email = 'bod@company.com'

UNION ALL

-- SALES (Ban Bán hàng và Marketing)
--SELECT NEWID(), r.Id, d.Id, u.Id
--FROM Users u
--JOIN Department d ON d.Department_Code = 'SALE'
--JOIN Roles r ON (
--    (u.Email = 'sales_admin@company.com' AND r.Code_Role = 'ROLE_ADMIN') OR
--    (u.Email = 'sales_manager@company.com' AND r.Code_Role = 'ROLE_MANAGER') OR
--    (u.Email IN ('sales_staff1@company.com','sales_staff2@company.com','sales_staff3@company.com') AND r.Code_Role = 'ROLE_STAFF')
--)
--WHERE d.Department_Code = 'SALE'

--UNION ALL

-- INVENTORY (Ban Kho)
SELECT NEWID(), r.Id, d.Id, u.Id
FROM Users u
JOIN Department d ON d.Department_Code = 'INV'
JOIN Roles r ON (
    (u.Email = 'inventory_admin@company.com' AND r.Code_Role = 'ROLE_ADMIN') OR
    (u.Email = 'inventory_manager@company.com' AND r.Code_Role = 'ROLE_MANAGER') OR
    (u.Email IN ('inventory_staff1@company.com','inventory_staff2@company.com','inventory_staff3@company.com') AND r.Code_Role = 'ROLE_STAFF')
)
WHERE d.Department_Code = 'INV'

UNION ALL

-- ACCOUNTING (Ban Kế toán)
--SELECT NEWID(), r.Id, d.Id, u.Id
--FROM Users u
--JOIN Department d ON d.Department_Code = 'ACC'
--JOIN Roles r ON (
--    (u.Email = 'accounting_admin@company.com' AND r.Code_Role = 'ROLE_ADMIN') OR
--    (u.Email = 'accounting_manager@company.com' AND r.Code_Role = 'ROLE_MANAGER') OR
--    (u.Email IN ('accounting_staff1@company.com','accounting_staff2@company.com','accounting_staff3@company.com') AND r.Code_Role = 'ROLE_STAFF')
--)
--WHERE d.Department_Code = 'ACC'

--UNION ALL

-- RD (Ban Nghiên cứu và Phát triển)
SELECT NEWID(), r.Id, d.Id, u.Id
FROM Users u
JOIN Department d ON d.Department_Code = 'RD'
JOIN Roles r ON (
    (u.Email = 'rd_admin@company.com' AND r.Code_Role = 'ROLE_ADMIN') OR
    (u.Email = 'rd_manager@company.com' AND r.Code_Role = 'ROLE_MANAGER') OR
    (u.Email IN ('rd_staff1@company.com','rd_staff2@company.com','rd_staff3@company.com') AND r.Code_Role = 'ROLE_STAFF')
)
WHERE d.Department_Code = 'RD';

-- =========================================
-- PERMISSION SEEDING
-- Drop any stale Hibernate-generated CHECK constraints on Permission_Key and
-- Permission_Type so that newly added enum values are accepted.
-- Hibernate will regenerate correct constraints on next application startup.
-- =========================================
DECLARE @ckName NVARCHAR(256);

SELECT @ckName = cc.name
FROM sys.check_constraints cc
JOIN sys.columns col ON cc.parent_object_id = col.object_id AND cc.parent_column_id = col.column_id
WHERE cc.parent_object_id = OBJECT_ID(N'Permission') AND col.name = N'Permission_Key';
IF @ckName IS NOT NULL
    EXEC (N'ALTER TABLE Permission DROP CONSTRAINT [' + @ckName + N']');

SELECT @ckName = cc.name
FROM sys.check_constraints cc
JOIN sys.columns col ON cc.parent_object_id = col.object_id AND cc.parent_column_id = col.column_id
WHERE cc.parent_object_id = OBJECT_ID(N'Permission') AND col.name = N'Permission_Type';
IF @ckName IS NOT NULL
    EXEC (N'ALTER TABLE Permission DROP CONSTRAINT [' + @ckName + N']');

IF COL_LENGTH('Department', 'Sort_Index') IS NULL
    ALTER TABLE Department ADD Sort_Index INT NULL;

IF COL_LENGTH('Roles', 'Sort_Index') IS NULL
    ALTER TABLE Roles ADD Sort_Index INT NULL;

IF COL_LENGTH('Permission', 'Sort_Index') IS NULL
    ALTER TABLE Permission ADD Sort_Index INT NULL;

IF COL_LENGTH('Permission', 'Permit_By_Default') IS NULL
    ALTER TABLE Permission ADD Permit_By_Default BIT NULL;

INSERT INTO Permission (Id, Permission_Name, Permission_Description, Permission_Type, Permission_Key)
VALUES
-- ==================== Development ====================
(NEWID(), N'Trang phát triển', N'Truy cập các trang công cụ phát triển và kiểm thử hệ thống. ⚠ CHỈ DÀNH CHO ADMIN — tuyệt đối không cấp cho vai trò khác vì trang này có thể lộ dữ liệu nội bộ và thao tác hệ thống nguy hiểm.', 'ADMIN', 'PERM_DEV_PAGE_ACCESS'),

-- ==================== Planning ====================
(NEWID(), N'Xem danh sách dự án', N'Xem danh sách các dự án trong hệ thống', 'PROJECT', 'PERM_PLANNING_PROJECT_LIST_VIEW'),
(NEWID(), N'Xem chi tiết dự án', N'Xem thông tin chi tiết của một dự án', 'PROJECT', 'PERM_PLANNING_PROJECT_DETAIL_VIEW'),
(NEWID(), N'Tạo dự án', N'Tạo mới dự án trong hệ thống', 'PROJECT', 'PERM_PLANNING_PROJECT_CREATE'),
(NEWID(), N'Cập nhật dự án', N'Chỉnh sửa thông tin dự án đã tồn tại', 'PROJECT', 'PERM_PLANNING_PROJECT_UPDATE'),
(NEWID(), N'Xem chi tiết kế hoạch', N'Xem thông tin chi tiết của một kế hoạch', 'PLAN', 'PERM_PLANNING_PLAN_DETAIL_VIEW'),
(NEWID(), N'Tạo kế hoạch thiết kế', N'Tạo mới kế hoạch thiết kế cho dự án', 'PLAN', 'PERM_PLANNING_DESIGN_PLAN_CREATE'),
(NEWID(), N'Tạo kế hoạch sản xuất', N'Tạo mới kế hoạch sản xuất cho dự án', 'PLAN', 'PERM_PLANNING_PRODUCTION_PLAN_CREATE'),
(NEWID(), N'Chỉnh sửa kế hoạch', N'Chỉnh sửa nội dung kế hoạch đã tồn tại', 'PLAN', 'PERM_PLANNING_PLAN_UPDATE'),
(NEWID(), N'Tạo giai đoạn', N'Tạo mới giai đoạn trong kế hoạch', 'PLAN', 'PERM_PLANNING_PHASE_CREATE'),
(NEWID(), N'Xem chi tiết giai đoạn', N'Xem thông tin chi tiết của một giai đoạn trong kế hoạch', 'PLAN', 'PERM_PLANNING_PHASE_DETAIL_VIEW'),
(NEWID(), N'Cập nhật giai đoạn', N'Chỉnh sửa thông tin giai đoạn trong kế hoạch', 'PLAN', 'PERM_PLANNING_PHASE_UPDATE'),
(NEWID(), N'Tạo tác vụ', N'Tạo mới nhiệm vụ trong giai đoạn kế hoạch', 'PLAN', 'PERM_PLANNING_TASK_CREATE'),
(NEWID(), N'Gán admin cho tác vụ', N'Cho phép chỉ định người dùng vai trò admin làm assignee cho nhiệm vụ. ⚠ CHỈ DÀNH CHO ADMIN.', 'PLAN', 'PERM_PLANNING_TASK_ASSIGN_ADMIN'),
(NEWID(), N'Xem chi tiết tác vụ', N'Xem thông tin chi tiết của một nhiệm vụ trong kế hoạch', 'PLAN', 'PERM_PLANNING_TASK_DETAIL_VIEW'),
(NEWID(), N'Cập nhật tác vụ', N'Chỉnh sửa thông tin nhiệm vụ trong kế hoạch', 'PLAN', 'PERM_PLANNING_TASK_UPDATE'),
(NEWID(), N'Cập nhật năng suất', N'Chỉnh sửa cấu hình năng suất cho nhiệm vụ trong kế hoạch', 'PLAN', 'PERM_PLANNING_PRODUCTIVITY_UPDATE'),
(NEWID(), N'Tạo lần thực hiện cho tác vụ', N'Ghi nhận thực thi (execution) cho một nhiệm vụ trong kế hoạch', 'PLANNING', 'PERM_PLANNING_EXECUTION_CREATE'),
(NEWID(), N'Tạo lần thực hiện cho tác vụ mà không cần được gán', N'Cho phép tạo execution cho nhiệm vụ chưa có assignee. ⚠ CHỈ DÀNH CHO ADMIN.', 'PLANNING', 'PERM_PLANNING_EXECUTION_CREATE_WITHOUT_ASSIGNEE'),

-- ==================== RD - Collection ====================
(NEWID(), N'Xem danh sách bộ sưu tập', N'Xem danh sách các bộ sưu tập', 'COLLECTION', 'PERM_RD_COLLECTION_LIST_VIEW'),
(NEWID(), N'Xem chi tiết bộ sưu tập', N'Xem thông tin chi tiết của một bộ sưu tập', 'COLLECTION', 'PERM_RD_COLLECTION_DETAIL_VIEW'),
(NEWID(), N'Tạo bộ sưu tập', N'Tạo mới bộ sưu tập', 'COLLECTION', 'PERM_RD_COLLECTION_CREATE'),
(NEWID(), N'Cập nhật bộ sưu tập', N'Chỉnh sửa thông tin bộ sưu tập đã tồn tại', 'COLLECTION', 'PERM_RD_COLLECTION_UPDATE'),

-- ==================== RD - Draft ====================
(NEWID(), N'Xem danh sách bản thảo', N'Xem danh sách các bản thảo thiết kế', 'DRAFT', 'PERM_RD_DRAFT_LIST_VIEW'),
(NEWID(), N'Xem chi tiết bản thảo', N'Xem thông tin chi tiết của một bản thảo thiết kế', 'DRAFT', 'PERM_RD_DRAFT_DETAIL_VIEW'),
(NEWID(), N'Tạo bản thảo', N'Tạo mới bản thảo thiết kế', 'DRAFT', 'PERM_RD_DRAFT_CREATE'),
(NEWID(), N'Cập nhật bản thảo', N'Chỉnh sửa thông tin bản thảo thiết kế đã tồn tại', 'DRAFT', 'PERM_RD_DRAFT_UPDATE'),

-- ==================== RD - Sketch ====================
(NEWID(), N'Xem danh sách phác thảo', N'Xem danh sách các mẫu phác thảo', 'SKETCH', 'PERM_RD_SKETCH_LIST_VIEW'),
(NEWID(), N'Xem chi tiết phác thảo', N'Xem thông tin chi tiết của một mẫu phác thảo', 'SKETCH', 'PERM_RD_SKETCH_DETAIL_VIEW'),
(NEWID(), N'Tạo phác thảo', N'Tạo mới mẫu phác thảo', 'SKETCH', 'PERM_RD_SKETCH_CREATE'),
(NEWID(), N'Cập nhật phác thảo', N'Chỉnh sửa thông tin mẫu phác thảo đã tồn tại', 'SKETCH', 'PERM_RD_SKETCH_UPDATE'),

-- ==================== Fabric Category ====================
(NEWID(), N'Xem danh sách loại vải', N'Xem danh sách các loại vải trong hệ thống', 'FABRIC', 'PERM_FABRIC_LIST_VIEW'),
(NEWID(), N'Xem chi tiết loại vải', N'Xem thông tin chi tiết của một loại vải', 'FABRIC', 'PERM_FABRIC_DETAIL_VIEW'),
(NEWID(), N'Tạo loại vải', N'Tạo mới loại vải trong hệ thống', 'FABRIC', 'PERM_FABRIC_CREATE'),
(NEWID(), N'Cập nhật loại vải', N'Chỉnh sửa thông tin loại vải đã tồn tại', 'FABRIC', 'PERM_FABRIC_UPDATE'),

-- ==================== Inventory - Warehouse ====================
(NEWID(), N'Xem danh sách kho', N'Xem danh sách các kho hàng trong hệ thống', 'WAREHOUSE', 'PERM_INVENTORY_WAREHOUSE_LIST_VIEW'),
(NEWID(), N'Xem chi tiết kho', N'Xem thông tin chi tiết của một kho hàng', 'WAREHOUSE', 'PERM_INVENTORY_WAREHOUSE_DETAIL_VIEW'),
(NEWID(), N'Tạo kho', N'Tạo mới kho hàng trong hệ thống', 'WAREHOUSE', 'PERM_INVENTORY_WAREHOUSE_CREATE'),
(NEWID(), N'Cập nhật kho', N'Chỉnh sửa thông tin kho hàng đã tồn tại', 'WAREHOUSE', 'PERM_INVENTORY_WAREHOUSE_UPDATE'),
(NEWID(), N'Cập nhật trạng thái kho', N'Cập nhật trạng thái của kho hàng', 'WAREHOUSE', 'PERM_INVENTORY_WAREHOUSE_UPDATE_STATUS'),

-- ==================== Inventory - Item ====================
(NEWID(), N'Xem danh sách mặt hàng', N'Xem danh sách các mặt hàng trong kho', 'ITEM', 'PERM_INVENTORY_ITEM_LIST_VIEW'),
(NEWID(), N'Xem chi tiết mặt hàng', N'Xem thông tin chi tiết của một mặt hàng', 'ITEM', 'PERM_INVENTORY_ITEM_DETAIL_VIEW'),
(NEWID(), N'Cập nhật mặt hàng', N'Chỉnh sửa thông tin mặt hàng trong kho', 'ITEM', 'PERM_INVENTORY_ITEM_UPDATE'),
(NEWID(), N'Cập nhật trạng thái mặt hàng', N'Cập nhật trạng thái của mặt hàng trong kho', 'ITEM', 'PERM_INVENTORY_ITEM_UPDATE_STATUS'),


-- ==================== Application ====================
(NEWID(), N'Xem tổng hợp đơn yêu cầu', N'Xem danh sách tổng hợp tất cả các đơn yêu cầu trong hệ thống', 'APPLICATION', 'PERM_APP_APPLICATION_LIST_VIEW'),

-- ==================== Application - Proposal ====================
(NEWID(), N'Xem danh sách đề xuất', N'Xem danh sách các đề xuất phác thảo đang chờ duyệt', 'PROPOSAL', 'PERM_APP_PROPOSAL_LIST_VIEW'),
(NEWID(), N'Xem chi tiết đề xuất', N'Xem thông tin chi tiết của một đề xuất phác thảo', 'PROPOSAL', 'PERM_APP_PROPOSAL_DETAIL_VIEW'),
(NEWID(), N'Duyệt đề xuất bước 1', N'Duyệt bước 1 của đề xuất phác thảo', 'PROPOSAL', 'PERM_APP_PROPOSAL_REVIEW_STEP_1'),
(NEWID(), N'Duyệt đề xuất bước 2', N'Duyệt bước 2 của đề xuất phác thảo', 'PROPOSAL', 'PERM_APP_PROPOSAL_REVIEW_STEP_2'),

-- ==================== Record ====================
(NEWID(), N'Xem danh sách biên bản', N'Xem danh sách các biên bản/hồ sơ nghiệm thu trong hệ thống', 'RECORD', 'PERM_APP_RECORD_LIST_VIEW'),
(NEWID(), N'Xem chi tiết biên bản', N'Xem thông tin chi tiết của một biên bản/hồ sơ nghiệm thu', 'RECORD', 'PERM_APP_RECORD_DETAIL_VIEW'),
(NEWID(), N'Tạo biên bản', N'Tạo mới biên bản/hồ sơ nghiệm thu', 'RECORD', 'PERM_APP_RECORD_CREATE'),
(NEWID(), N'Duyệt biên bản bước 1', N'Duyệt bước 1 của biên bản/hồ sơ nghiệm thu', 'RECORD', 'PERM_APP_RECORD_REVIEW_STEP_1'),

-- ==================== Application - Soft GRN ====================
(NEWID(), N'Xem danh sách phiếu nhập tạm', N'Xem danh sách các phiếu nhập kho tạm (Soft GRN)', 'SOFT_GRN', 'PERM_APP_SOFT_GRN_LIST_VIEW'),
(NEWID(), N'Xem chi tiết phiếu nhập tạm', N'Xem thông tin chi tiết của một phiếu nhập kho tạm', 'SOFT_GRN', 'PERM_APP_SOFT_GRN_DETAIL_VIEW'),
(NEWID(), N'Tạo phiếu nhập tạm', N'Tạo mới phiếu nhập kho tạm', 'SOFT_GRN', 'PERM_APP_SOFT_GRN_CREATE'),
(NEWID(), N'Cập nhật phiếu nhập tạm', N'Cập nhật phiếu nhập kho tạm', 'SOFT_GRN', 'PERM_APP_SOFT_GRN_UPDATE'),
(NEWID(), N'Duyệt phiếu nhập tạm bước 1', N'Duyệt bước 1 của phiếu nhập kho tạm', 'SOFT_GRN', 'PERM_APP_SOFT_GRN_REVIEW_STEP_1'),

-- ==================== Application - QC ====================
(NEWID(), N'Xem danh sách phiếu QC', N'Xem danh sách các phiếu kiểm định chất lượng (QC)', 'QC', 'PERM_APP_QC_LIST_VIEW'),
(NEWID(), N'Xem chi tiết phiếu QC', N'Xem thông tin chi tiết của một phiếu kiểm định chất lượng', 'QC', 'PERM_APP_QC_DETAIL_VIEW'),
(NEWID(), N'Tạo phiếu QC', N'Tạo mới phiếu kiểm định chất lượng', 'QC', 'PERM_APP_QC_CREATE'),
(NEWID(), N'Cập nhật phiếu QC', N'Cập nhật phiếu kiểm định chất lượng', 'QC', 'PERM_APP_QC_UPDATE'),
(NEWID(), N'Duyệt phiếu QC bước 1', N'Duyệt bước 1 của phiếu kiểm định chất lượng', 'QC', 'PERM_APP_QC_REVIEW_STEP_1'),

-- ==================== Application - Hard GRN ====================
(NEWID(), N'Xem danh sách phiếu nhập chính thức', N'Xem danh sách các phiếu nhập kho chính thức (Hard GRN)', 'HARD_GRN', 'PERM_APP_HARD_GRN_LIST_VIEW'),
(NEWID(), N'Xem chi tiết phiếu nhập chính thức', N'Xem thông tin chi tiết của một phiếu nhập kho chính thức', 'HARD_GRN', 'PERM_APP_HARD_GRN_DETAIL_VIEW'),
(NEWID(), N'Tạo phiếu nhập chính thức', N'Tạo mới phiếu nhập kho chính thức', 'HARD_GRN', 'PERM_APP_HARD_GRN_CREATE'),
(NEWID(), N'Cập nhật phiếu nhập chính thức', N'Cập nhật phiếu nhập kho chính thức', 'HARD_GRN', 'PERM_APP_HARD_GRN_UPDATE'),
(NEWID(), N'Duyệt phiếu nhập chính thức bước 1', N'Duyệt bước 1 của phiếu nhập kho chính thức', 'HARD_GRN', 'PERM_APP_HARD_GRN_REVIEW_STEP_1'),

-- ==================== Application - Replacement Order ====================
(NEWID(), N'Xem danh sách phiếu đổi hàng', N'Xem danh sách các phiếu yêu cầu đổi hàng', 'REPLACEMENT_ORDER', 'PERM_APP_REPLACEMENT_ORDER_LIST_VIEW'),
(NEWID(), N'Xem chi tiết phiếu đổi hàng', N'Xem thông tin chi tiết của một phiếu yêu cầu đổi hàng', 'REPLACEMENT_ORDER', 'PERM_APP_REPLACEMENT_ORDER_DETAIL_VIEW'),
(NEWID(), N'Tạo phiếu đổi hàng', N'Tạo mới phiếu yêu cầu đổi hàng', 'REPLACEMENT_ORDER', 'PERM_APP_REPLACEMENT_ORDER_CREATE'),
(NEWID(), N'Cập nhật phiếu đổi hàng', N'Cập nhật phiếu yêu cầu đổi hàng', 'REPLACEMENT_ORDER', 'PERM_APP_REPLACEMENT_ORDER_UPDATE'),
(NEWID(), N'Duyệt phiếu đổi hàng bước 1', N'Duyệt bước 1 của phiếu yêu cầu đổi hàng', 'REPLACEMENT_ORDER', 'PERM_APP_REPLACEMENT_ORDER_REVIEW_STEP_1'),

-- ==================== Application - Outbound Note ====================
(NEWID(), N'Xem danh sách phiếu xuất kho', N'Xem danh sách các phiếu xuất kho', 'OUTBOUND_NOTE', 'PERM_APP_OUTBOUND_NOTE_LIST_VIEW'),
(NEWID(), N'Xem chi tiết phiếu xuất kho', N'Xem thông tin chi tiết của một phiếu xuất kho', 'OUTBOUND_NOTE', 'PERM_APP_OUTBOUND_NOTE_DETAIL_VIEW'),
(NEWID(), N'Tạo phiếu xuất kho', N'Tạo mới phiếu xuất kho', 'OUTBOUND_NOTE', 'PERM_APP_OUTBOUND_NOTE_CREATE'),
(NEWID(), N'Cập nhật phiếu xuất kho', N'Cập nhật phiếu xuất kho', 'OUTBOUND_NOTE', 'PERM_APP_OUTBOUND_NOTE_UPDATE'),
(NEWID(), N'Duyệt phiếu xuất kho bước 1', N'Duyệt bước 1 của phiếu xuất kho', 'OUTBOUND_NOTE', 'PERM_APP_OUTBOUND_NOTE_REVIEW_STEP_1'),

-- ==================== System - User ====================
(NEWID(), N'Xem danh sách nhân viên', N'Xem danh sách nhân viên trong hệ thống', 'USER', 'PERM_SYSTEM_USER_LIST_VIEW'),
(NEWID(), N'Chỉ xem nhân viên cùng phòng ban', N'Chỉ hiển thị danh sách nhân viên staff thuộc cùng phòng ban của người dùng', 'USER', 'PERM_SYSTEM_USER_LIST_VIEW_ONLY_OWN_EMPLOYEE_VIEW'),
(NEWID(), N'Hiển thị tất cả admin', N'Cho phép hiển thị danh sách tất cả người dùng có vai trò admin. ⚠ CHỈ DÀNH CHO ADMIN.', 'USER', 'PERM_SYSTEM_USER_LIST_VIEW_ALL_ADMIN'),
(NEWID(), N'Xem chi tiết nhân viên', N'Xem thông tin chi tiết hồ sơ của một nhân viên', 'USER', 'PERM_SYSTEM_USER_DETAIL_VIEW'),
(NEWID(), N'Cập nhật nhân viên', N'Chỉnh sửa thông tin hồ sơ nhân viên đã tồn tại', 'USER', 'PERM_SYSTEM_USER_UPDATE'),
(NEWID(), N'Cập nhật trạng thái nhân viên', N'Cập nhật trạng thái hoạt động của nhân viên', 'USER', 'PERM_SYSTEM_USER_UPDATE_STATUS'),
(NEWID(), N'Tạo nhân viên', N'Truy cập trang tạo mới nhân viên', 'USER', 'PERM_SYSTEM_USER_CREATE'),
(NEWID(), N'Giới hạn phạm vi ghi/sửa nhân viên', N'Giới hạn phạm vi tạo/cập nhật nhân viên: chỉ được thao tác với nhân viên cùng phòng ban và vai trò nhân viên thường (staff)', 'USER', 'PERM_SYSTEM_USER_WRITE_SCOPE_OWN_DEPT_ONLY'),
(NEWID(), N'Cho phép chọn phòng BOD khi ghi', N'Được phép chọn phòng Ban Lãnh Đạo (BOD) khi tạo hoặc cập nhật nhân viên', 'USER', 'PERM_SYSTEM_USER_WRITE_ALLOW_BOD_DEPT'),
(NEWID(), N'Cho phép gán vai trò Admin khi ghi', N'Được phép gán vai trò Quản trị viên (Admin) khi tạo hoặc cập nhật nhân viên. ⚠ CHỈ DÀNH CHO ADMIN — cấp quyền này cho người khác đồng nghĩa với việc họ có thể tự tạo/nâng cấp tài khoản admin, dẫn đến mất kiểm soát hệ thống.', 'USER', 'PERM_SYSTEM_USER_WRITE_ALLOW_ADMIN_ROLE'),

-- ==================== System - Department ====================
(NEWID(), N'Xem danh sách phòng ban', N'Xem danh sách các phòng ban trong hệ thống', 'DEPARTMENT', 'PERM_SYSTEM_DEPARTMENT_LIST_VIEW'),
(NEWID(), N'Xem chi tiết phòng ban của chính mình', N'Cho phép xem chi tiết phòng ban của chính mình khi không có quyền xem danh sách toàn bộ phòng ban', 'DEPARTMENT', 'PERM_SYSTEM_DEPARTMENT_ONLY_OWN_DETAIL_VIEW'),
(NEWID(), N'Xem chi tiết phòng ban', N'Xem thông tin chi tiết của một phòng ban', 'DEPARTMENT', 'PERM_SYSTEM_DEPARTMENT_DETAIL_VIEW'),
(NEWID(), N'Tạo phòng ban', N'Tạo mới phòng ban trong hệ thống', 'DEPARTMENT', 'PERM_SYSTEM_DEPARTMENT_CREATE'),
(NEWID(), N'Cập nhật phòng ban', N'Chỉnh sửa thông tin phòng ban đã tồn tại', 'DEPARTMENT', 'PERM_SYSTEM_DEPARTMENT_UPDATE'),
(NEWID(), N'Cập nhật trạng thái phòng ban', N'Cập nhật trạng thái của phòng ban', 'DEPARTMENT', 'PERM_SYSTEM_DEPARTMENT_UPDATE_STATUS'),

-- ==================== System - Vendor ====================
(NEWID(), N'Xem danh sách nhà cung cấp', N'Xem danh sách các nhà cung cấp trong hệ thống', 'VENDOR', 'PERM_SYSTEM_VENDOR_LIST_VIEW'),
(NEWID(), N'Xem chi tiết nhà cung cấp', N'Xem thông tin chi tiết của một nhà cung cấp', 'VENDOR', 'PERM_SYSTEM_VENDOR_DETAIL_VIEW'),
(NEWID(), N'Tạo nhà cung cấp', N'Tạo mới nhà cung cấp trong hệ thống', 'VENDOR', 'PERM_SYSTEM_VENDOR_CREATE'),
(NEWID(), N'Cập nhật nhà cung cấp', N'Chỉnh sửa thông tin nhà cung cấp đã tồn tại', 'VENDOR', 'PERM_SYSTEM_VENDOR_UPDATE'),
(NEWID(), N'Cập nhật trạng thái nhà cung cấp', N'Cập nhật trạng thái của nhà cung cấp', 'VENDOR', 'PERM_SYSTEM_VENDOR_UPDATE_STATUS'),

-- ==================== Sidebar - Application Group ====================
(NEWID(), N'Hiển thị sidebar: Applications', N'Điều khiển hiển thị mục Applications trong sidebar', 'APPLICATION', 'PERM_SIDEBAR_APP_APPLICATIONS'),
(NEWID(), N'Hiển thị sidebar: Proposals', N'Điều khiển hiển thị mục Proposals trong sidebar', 'APPLICATION', 'PERM_SIDEBAR_APP_PROPOSALS'),
(NEWID(), N'Hiển thị sidebar: Records', N'Điều khiển hiển thị mục Records trong sidebar', 'APPLICATION', 'PERM_SIDEBAR_APP_RECORDS'),
(NEWID(), N'Hiển thị sidebar: Soft GRNs', N'Điều khiển hiển thị mục Soft GRNs trong sidebar', 'APPLICATION', 'PERM_SIDEBAR_APP_SOFT_GRNS'),
(NEWID(), N'Hiển thị sidebar: QCs', N'Điều khiển hiển thị mục QCs trong sidebar', 'APPLICATION', 'PERM_SIDEBAR_APP_QCS'),
(NEWID(), N'Hiển thị sidebar: Replacement Orders', N'Điều khiển hiển thị mục Replacement Orders trong sidebar', 'APPLICATION', 'PERM_SIDEBAR_APP_REPLACEMENT_ORDERS'),
(NEWID(), N'Hiển thị sidebar: Hard GRNs', N'Điều khiển hiển thị mục Hard GRNs trong sidebar', 'APPLICATION', 'PERM_SIDEBAR_APP_HARD_GRNS'),
(NEWID(), N'Hiển thị sidebar: Outbound Notes', N'Điều khiển hiển thị mục Outbound Notes trong sidebar', 'APPLICATION', 'PERM_SIDEBAR_APP_OUTBOUND_NOTES'),

-- ==================== Sidebar - Planning ====================
(NEWID(), N'Hiển thị sidebar: Planning', N'Điều khiển hiển thị mục Planning trong sidebar', 'PLANNING', 'PERM_SIDEBAR_PLANNING'),

-- ==================== Sidebar - System ====================
(NEWID(), N'Hiển thị sidebar: System - Accounts', N'Điều khiển hiển thị mục Accounts trong sidebar System', 'PERMISSION', 'PERM_SIDEBAR_SYSTEM_ACCOUNTS'),
(NEWID(), N'Hiển thị sidebar: System - Departments', N'Điều khiển hiển thị mục Departments trong sidebar System', 'PERMISSION', 'PERM_SIDEBAR_SYSTEM_DEPARTMENTS'),
(NEWID(), N'Hiển thị sidebar: System - Vendors', N'Điều khiển hiển thị mục Vendors trong sidebar System', 'PERMISSION', 'PERM_SIDEBAR_SYSTEM_VENDORS'),
(NEWID(), N'Hiển thị sidebar: System - Permissions', N'Điều khiển hiển thị mục Permissions trong sidebar System', 'PERMISSION', 'PERM_SIDEBAR_SYSTEM_PERMISSIONS'),

-- ==================== Sidebar - RD ====================
(NEWID(), N'Hiển thị sidebar: RD - Collections', N'Điều khiển hiển thị mục Collections trong sidebar RD', 'COLLECTION', 'PERM_SIDEBAR_RD_COLLECTIONS'),
(NEWID(), N'Hiển thị sidebar: RD - Drafts', N'Điều khiển hiển thị mục Drafts trong sidebar RD', 'COLLECTION', 'PERM_SIDEBAR_RD_DRAFTS'),
(NEWID(), N'Hiển thị sidebar: RD - Sketches', N'Điều khiển hiển thị mục Sketches trong sidebar RD', 'COLLECTION', 'PERM_SIDEBAR_RD_SKETCHES'),
(NEWID(), N'Hiển thị sidebar: RD - Fabrics', N'Điều khiển hiển thị mục Fabrics trong sidebar RD', 'COLLECTION', 'PERM_SIDEBAR_RD_FABRICS'),

-- ==================== Sidebar - Inventory ====================
(NEWID(), N'Hiển thị sidebar: Inventory - Warehouses', N'Điều khiển hiển thị mục Warehouses trong sidebar Inventory', 'WAREHOUSE', 'PERM_SIDEBAR_INVENTORY_WAREHOUSES'),
(NEWID(), N'Hiển thị sidebar: Inventory - Items', N'Điều khiển hiển thị mục Items trong sidebar Inventory', 'WAREHOUSE', 'PERM_SIDEBAR_INVENTORY_ITEMS'),
(NEWID(), N'Hiển thị sidebar: Inventory - Fabrics', N'Điều khiển hiển thị mục Fabrics trong sidebar Inventory', 'WAREHOUSE', 'PERM_SIDEBAR_INVENTORY_FABRICS'),

-- ==================== Sidebar - Development ====================
(NEWID(), N'Hiển thị sidebar: Development', N'Điều khiển hiển thị mục Development trong sidebar. ⚠ CHỈ DÀNH CHO ADMIN — tuyệt đối không cấp cho vai trò khác.', 'ADMIN', 'PERM_SIDEBAR_DEV'),

-- ==================== Home Page Components ====================
(NEWID(), N'Carousel bản thảo', N'Hiển thị băng chuyền bản thảo thiết kế mới nhất trên trang chủ', 'HOME', 'PERM_HOME_DRAFT_CAROUSEL_DISPLAY'),
(NEWID(), N'Carousel phác thảo', N'Hiển thị băng chuyền mẫu phác thảo mới nhất trên trang chủ', 'HOME', 'PERM_HOME_SKETCH_CAROUSEL_DISPLAY'),
(NEWID(), N'Carousel mặt hàng', N'Hiển thị băng chuyền mặt hàng tồn kho mới nhất trên trang chủ', 'HOME', 'PERM_HOME_ITEM_CAROUSEL_DISPLAY'),
(NEWID(), N'Đơn chờ xử lý', N'Hiển thị danh sách các đơn yêu cầu đang chờ xử lý trên trang chủ', 'HOME', 'PERM_HOME_PENDING_APPS_DISPLAY'),
(NEWID(), N'Đơn mới nhất', N'Hiển thị danh sách các đơn yêu cầu mới nhất trên trang chủ', 'HOME', 'PERM_HOME_LATEST_APPS_DISPLAY'),

-- ==================== System - Permission Config ====================
(NEWID(), N'Xem trang quản lý phân quyền', N'Xem trang danh sách quản lý phân quyền trong hệ thống', 'PERMISSION', 'PERM_SYSTEM_PERMISSION_LIST_VIEW'),
(NEWID(), N'Xem cấu hình phân quyền', N'Truy cập trang cấu hình phân quyền và xem các quyền thông thường (không dành riêng cho admin). ⚠ Chỉ cấp cho người quản lý tin cậy — trang này hiển thị toàn bộ cấu trúc phân quyền của hệ thống.', 'PERMISSION', 'PERM_SYSTEM_PERMISSION_VIEW'),
(NEWID(), N'Cập nhật phân quyền', N'Chỉnh sửa giá trị phân quyền cho các quyền thông thường (không dành riêng cho admin). ⚠ Người có quyền này có thể cấp hoặc thu hồi quyền của bất kỳ phòng ban/vai trò nào — cần thận trọng khi phân công.', 'PERMISSION', 'PERM_SYSTEM_PERMISSION_UPDATE'),
(NEWID(), N'Xem quyền admin-exclusive', N'[CHỈ ADMIN] Xem danh sách các quyền được đánh dấu dành riêng cho admin. ⚠ CẢNH BÁO NGHIÊM TRỌNG: Tuyệt đối không xóa quyền admin khỏi mục này — làm vậy sẽ khiến admin mất khả năng nhìn thấy và quản lý các quyền cốt lõi của hệ thống.', 'PERMISSION', 'PERM_SYSTEM_PERMISSION_ADMIN_VIEW'),
(NEWID(), N'Cập nhật quyền admin-exclusive', N'[CHỈ ADMIN] Chỉnh sửa giá trị phân quyền cho các quyền dành riêng cho admin. ⚠ CẢNH BÁO NGHIÊM TRỌNG: Cấp quyền này cho bất kỳ ai ngoài admin là nguy hiểm cực kỳ — có thể dẫn đến leo thang đặc quyền và mất kiểm soát toàn bộ hệ thống phân quyền.', 'PERMISSION', 'PERM_SYSTEM_PERMISSION_ADMIN_UPDATE');

-- Set Admin_Permission = 0 for non-admin-exclusive permissions
UPDATE Permission SET Admin_Permission = 0
WHERE Admin_Permission IS NULL;

-- Set Permit_By_Default = 0 for all permissions by default
UPDATE Permission SET Permit_By_Default = 0
WHERE Permit_By_Default IS NULL;

-- Set Permit_By_Default = 1 for universally available permissions
UPDATE Permission SET Permit_By_Default = 1
WHERE Permission_Key IN (
    'PERM_PLANNING_PROJECT_LIST_VIEW',
    'PERM_PLANNING_PROJECT_DETAIL_VIEW',
    'PERM_PLANNING_PLAN_DETAIL_VIEW',
    'PERM_PLANNING_PHASE_DETAIL_VIEW',
    'PERM_PLANNING_TASK_DETAIL_VIEW',
    'PERM_PLANNING_EXECUTION_CREATE',
    'PERM_INVENTORY_WAREHOUSE_LIST_VIEW',
    'PERM_INVENTORY_WAREHOUSE_DETAIL_VIEW',
    'PERM_INVENTORY_ITEM_LIST_VIEW',
    'PERM_INVENTORY_ITEM_DETAIL_VIEW',
    'PERM_APP_RECORD_LIST_VIEW',
    'PERM_APP_RECORD_DETAIL_VIEW',
    'PERM_APP_RECORD_CREATE',
    'PERM_SIDEBAR_PLANNING',
    'PERM_SIDEBAR_INVENTORY_WAREHOUSES',
    'PERM_SIDEBAR_INVENTORY_ITEMS',
    'PERM_SIDEBAR_APP_RECORDS'
);

-- Set Admin_Permission = 1 for permissions that are admin-exclusive
UPDATE Permission SET Admin_Permission = 1
WHERE Permission_Key IN (
    'PERM_DEV_PAGE_ACCESS',
    'PERM_PLANNING_TASK_ASSIGN_ADMIN',
    'PERM_PLANNING_EXECUTION_CREATE_WITHOUT_ASSIGNEE',
    'PERM_SYSTEM_USER_LIST_VIEW_ALL_ADMIN',
    'PERM_SYSTEM_USER_WRITE_ALLOW_ADMIN_ROLE',
    'PERM_SYSTEM_PERMISSION_ADMIN_VIEW',
    'PERM_SYSTEM_PERMISSION_ADMIN_UPDATE',
    'PERM_SIDEBAR_DEV'
);

-- Set Sort_Index by PermissionKey enum declaration order
UPDATE p
SET p.Sort_Index = v.Sort_Index
FROM Permission p
JOIN (
    VALUES
    ('PERM_HOME_DRAFT_CAROUSEL_DISPLAY', 1),
    ('PERM_HOME_SKETCH_CAROUSEL_DISPLAY', 2),
    ('PERM_HOME_ITEM_CAROUSEL_DISPLAY', 3),
    ('PERM_HOME_PENDING_APPS_DISPLAY', 4),
    ('PERM_HOME_LATEST_APPS_DISPLAY', 5),
    ('PERM_DEV_PAGE_ACCESS', 6),
    ('PERM_PLANNING_PROJECT_LIST_VIEW', 7),
    ('PERM_PLANNING_PROJECT_DETAIL_VIEW', 8),
    ('PERM_PLANNING_PROJECT_CREATE', 9),
    ('PERM_PLANNING_PROJECT_UPDATE', 10),
    ('PERM_PLANNING_PLAN_DETAIL_VIEW', 11),
    ('PERM_PLANNING_DESIGN_PLAN_CREATE', 12),
    ('PERM_PLANNING_PRODUCTION_PLAN_CREATE', 13),
    ('PERM_PLANNING_PLAN_UPDATE', 14),
    ('PERM_PLANNING_PHASE_CREATE', 15),
    ('PERM_PLANNING_PHASE_DETAIL_VIEW', 16),
    ('PERM_PLANNING_PHASE_UPDATE', 17),
    ('PERM_PLANNING_TASK_CREATE', 18),
    ('PERM_PLANNING_TASK_ASSIGN_ADMIN', 19),
    ('PERM_PLANNING_TASK_DETAIL_VIEW', 20),
    ('PERM_PLANNING_TASK_UPDATE', 21),
    ('PERM_PLANNING_PRODUCTIVITY_UPDATE', 22),
    ('PERM_PLANNING_EXECUTION_CREATE', 23),
    ('PERM_PLANNING_EXECUTION_CREATE_WITHOUT_ASSIGNEE', 24),
    ('PERM_RD_COLLECTION_LIST_VIEW', 25),
    ('PERM_RD_COLLECTION_DETAIL_VIEW', 26),
    ('PERM_RD_COLLECTION_CREATE', 27),
    ('PERM_RD_COLLECTION_UPDATE', 28),
    ('PERM_RD_DRAFT_LIST_VIEW', 29),
    ('PERM_RD_DRAFT_DETAIL_VIEW', 30),
    ('PERM_RD_DRAFT_CREATE', 31),
    ('PERM_RD_DRAFT_UPDATE', 32),
    ('PERM_RD_SKETCH_LIST_VIEW', 33),
    ('PERM_RD_SKETCH_DETAIL_VIEW', 34),
    ('PERM_RD_SKETCH_CREATE', 35),
    ('PERM_RD_SKETCH_UPDATE', 36),
    ('PERM_FABRIC_LIST_VIEW', 37),
    ('PERM_FABRIC_DETAIL_VIEW', 38),
    ('PERM_FABRIC_CREATE', 39),
    ('PERM_FABRIC_UPDATE', 40),
    ('PERM_INVENTORY_WAREHOUSE_LIST_VIEW', 41),
    ('PERM_INVENTORY_WAREHOUSE_DETAIL_VIEW', 42),
    ('PERM_INVENTORY_WAREHOUSE_CREATE', 43),
    ('PERM_INVENTORY_WAREHOUSE_UPDATE', 44),
    ('PERM_INVENTORY_WAREHOUSE_UPDATE_STATUS', 45),
    ('PERM_INVENTORY_ITEM_LIST_VIEW', 46),
    ('PERM_INVENTORY_ITEM_DETAIL_VIEW', 47),
    ('PERM_INVENTORY_ITEM_UPDATE', 48),
    ('PERM_INVENTORY_ITEM_UPDATE_STATUS', 49),
    ('PERM_APP_APPLICATION_LIST_VIEW', 50),
    ('PERM_APP_PROPOSAL_LIST_VIEW', 51),
    ('PERM_APP_PROPOSAL_DETAIL_VIEW', 52),
    ('PERM_APP_PROPOSAL_REVIEW_STEP_1', 53),
    ('PERM_APP_PROPOSAL_REVIEW_STEP_2', 54),
    ('PERM_APP_RECORD_LIST_VIEW', 55),
    ('PERM_APP_RECORD_DETAIL_VIEW', 56),
    ('PERM_APP_RECORD_CREATE', 57),
    ('PERM_APP_RECORD_REVIEW_STEP_1', 58),
    ('PERM_APP_SOFT_GRN_LIST_VIEW', 59),
    ('PERM_APP_SOFT_GRN_DETAIL_VIEW', 60),
    ('PERM_APP_SOFT_GRN_CREATE', 61),
    ('PERM_APP_SOFT_GRN_UPDATE', 62),
    ('PERM_APP_SOFT_GRN_REVIEW_STEP_1', 63),
    ('PERM_APP_QC_LIST_VIEW', 64),
    ('PERM_APP_QC_DETAIL_VIEW', 65),
    ('PERM_APP_QC_CREATE', 66),
    ('PERM_APP_QC_UPDATE', 67),
    ('PERM_APP_QC_REVIEW_STEP_1', 68),
    ('PERM_APP_HARD_GRN_LIST_VIEW', 69),
    ('PERM_APP_HARD_GRN_DETAIL_VIEW', 70),
    ('PERM_APP_HARD_GRN_CREATE', 71),
    ('PERM_APP_HARD_GRN_UPDATE', 72),
    ('PERM_APP_HARD_GRN_REVIEW_STEP_1', 73),
    ('PERM_APP_REPLACEMENT_ORDER_LIST_VIEW', 74),
    ('PERM_APP_REPLACEMENT_ORDER_DETAIL_VIEW', 75),
    ('PERM_APP_REPLACEMENT_ORDER_CREATE', 76),
    ('PERM_APP_REPLACEMENT_ORDER_UPDATE', 77),
    ('PERM_APP_REPLACEMENT_ORDER_REVIEW_STEP_1', 78),
    ('PERM_APP_OUTBOUND_NOTE_LIST_VIEW', 79),
    ('PERM_APP_OUTBOUND_NOTE_DETAIL_VIEW', 80),
    ('PERM_APP_OUTBOUND_NOTE_CREATE', 81),
    ('PERM_APP_OUTBOUND_NOTE_UPDATE', 82),
    ('PERM_APP_OUTBOUND_NOTE_REVIEW_STEP_1', 83),
    ('PERM_SYSTEM_USER_LIST_VIEW', 84),
    ('PERM_SYSTEM_USER_LIST_VIEW_ONLY_OWN_EMPLOYEE_VIEW', 85),
    ('PERM_SYSTEM_USER_LIST_VIEW_ALL_ADMIN', 86),
    ('PERM_SYSTEM_USER_DETAIL_VIEW', 87),
    ('PERM_SYSTEM_USER_UPDATE', 88),
    ('PERM_SYSTEM_USER_UPDATE_STATUS', 89),
    ('PERM_SYSTEM_USER_CREATE', 90),
    ('PERM_SYSTEM_USER_WRITE_SCOPE_OWN_DEPT_ONLY', 91),
    ('PERM_SYSTEM_USER_WRITE_ALLOW_BOD_DEPT', 92),
    ('PERM_SYSTEM_USER_WRITE_ALLOW_ADMIN_ROLE', 93),
    ('PERM_SYSTEM_PERMISSION_LIST_VIEW', 94),
    ('PERM_SYSTEM_PERMISSION_VIEW', 95),
    ('PERM_SYSTEM_PERMISSION_UPDATE', 96),
    ('PERM_SYSTEM_PERMISSION_ADMIN_VIEW', 97),
    ('PERM_SYSTEM_PERMISSION_ADMIN_UPDATE', 98),
    ('PERM_SYSTEM_DEPARTMENT_LIST_VIEW', 99),
    ('PERM_SYSTEM_DEPARTMENT_ONLY_OWN_DETAIL_VIEW', 100),
    ('PERM_SYSTEM_DEPARTMENT_DETAIL_VIEW', 101),
    ('PERM_SYSTEM_DEPARTMENT_CREATE', 102),
    ('PERM_SYSTEM_DEPARTMENT_UPDATE', 103),
    ('PERM_SYSTEM_DEPARTMENT_UPDATE_STATUS', 104),
    ('PERM_SYSTEM_VENDOR_LIST_VIEW', 105),
    ('PERM_SYSTEM_VENDOR_DETAIL_VIEW', 106),
    ('PERM_SYSTEM_VENDOR_CREATE', 107),
    ('PERM_SYSTEM_VENDOR_UPDATE', 108),
    ('PERM_SYSTEM_VENDOR_UPDATE_STATUS', 109),
    ('PERM_SIDEBAR_APP_APPLICATIONS', 110),
    ('PERM_SIDEBAR_APP_PROPOSALS', 111),
    ('PERM_SIDEBAR_APP_RECORDS', 112),
    ('PERM_SIDEBAR_APP_SOFT_GRNS', 113),
    ('PERM_SIDEBAR_APP_QCS', 114),
    ('PERM_SIDEBAR_APP_REPLACEMENT_ORDERS', 115),
    ('PERM_SIDEBAR_APP_HARD_GRNS', 116),
    ('PERM_SIDEBAR_APP_OUTBOUND_NOTES', 117),
    ('PERM_SIDEBAR_PLANNING', 118),
    ('PERM_SIDEBAR_SYSTEM_ACCOUNTS', 119),
    ('PERM_SIDEBAR_SYSTEM_DEPARTMENTS', 120),
    ('PERM_SIDEBAR_SYSTEM_VENDORS', 121),
    ('PERM_SIDEBAR_SYSTEM_PERMISSIONS', 122),
    ('PERM_SIDEBAR_RD_COLLECTIONS', 123),
    ('PERM_SIDEBAR_RD_DRAFTS', 124),
    ('PERM_SIDEBAR_RD_SKETCHES', 125),
    ('PERM_SIDEBAR_RD_FABRICS', 126),
    ('PERM_SIDEBAR_INVENTORY_WAREHOUSES', 127),
    ('PERM_SIDEBAR_INVENTORY_ITEMS', 128),
    ('PERM_SIDEBAR_INVENTORY_FABRICS', 129),
    ('PERM_SIDEBAR_DEV', 130)
) v (Permission_Key, Sort_Index)
    ON p.Permission_Key = v.Permission_Key;

UPDATE Permission
SET Sort_Index = 9999
WHERE Sort_Index IS NULL;

-- =========================================
-- DEPARTMENT_PERMISSION_ROLE SEEDING
-- Matrix: each permission x each dept-role combo (BOD/RD/INV x ADMIN/MANAGER/STAFF).
-- Rule: ROLE_ADMIN is always permitted regardless of department.
-- =========================================
INSERT INTO Department_Permission_Role (Id, Role_Id, Department_Id, Permission_Id, Permit)
SELECT
    NEWID(),
    r.Id  AS Role_Id,
    d.Id  AS Department_Id,
    p.Id  AS Permission_Id,
    CAST(
        CASE
            -- ==================== Exceptions to admin override ====================
            -- SCOPE_OWN_DEPT_ONLY: all non-BOD managers = 1; BOD and ROLE_ADMIN already handled above
            WHEN p.Permission_Key = 'PERM_SYSTEM_USER_WRITE_SCOPE_OWN_DEPT_ONLY'
                AND (r.Code_Role = 'ROLE_ADMIN' OR d.Department_Code = 'BOD') THEN 0

			WHEN p.Permission_Key = 'PERM_SYSTEM_USER_LIST_VIEW_ONLY_OWN_EMPLOYEE_VIEW'
                AND (r.Code_Role = 'ROLE_ADMIN' OR d.Department_Code = 'BOD') THEN 0

            -- ==================== Global admin override ====================
            WHEN r.Code_Role = 'ROLE_ADMIN' THEN 1

            -- ==================== Planning ====================
            WHEN p.Permission_Key IN (
                'PERM_PLANNING_PROJECT_LIST_VIEW',
                'PERM_PLANNING_PROJECT_DETAIL_VIEW',
                'PERM_PLANNING_PLAN_DETAIL_VIEW',
                'PERM_PLANNING_PHASE_DETAIL_VIEW',
                'PERM_PLANNING_TASK_DETAIL_VIEW',
                'PERM_PLANNING_EXECUTION_CREATE'
            ) THEN 1
            WHEN p.Permission_Key IN (
                'PERM_PLANNING_PROJECT_CREATE',
                'PERM_PLANNING_PROJECT_UPDATE',
                'PERM_PLANNING_DESIGN_PLAN_CREATE',
                'PERM_PLANNING_PRODUCTION_PLAN_CREATE',
                'PERM_PLANNING_PLAN_UPDATE',
                'PERM_PLANNING_PHASE_CREATE',
                'PERM_PLANNING_PHASE_UPDATE',
                'PERM_PLANNING_TASK_CREATE',
                'PERM_PLANNING_TASK_UPDATE',
                'PERM_PLANNING_PRODUCTIVITY_UPDATE'
            ) THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END

            -- ==================== RD - Collection ====================
            WHEN p.Permission_Key IN (
                'PERM_RD_COLLECTION_LIST_VIEW',
                'PERM_RD_COLLECTION_DETAIL_VIEW',
                'PERM_RD_COLLECTION_CREATE',
                'PERM_RD_COLLECTION_UPDATE'
            ) THEN CASE WHEN d.Department_Code = 'RD' THEN 1 ELSE 0 END

            -- ==================== RD - Draft ====================
            WHEN p.Permission_Key IN (
                'PERM_RD_DRAFT_LIST_VIEW',
                'PERM_RD_DRAFT_DETAIL_VIEW',
                'PERM_RD_DRAFT_CREATE',
                'PERM_RD_DRAFT_UPDATE'
            ) THEN CASE WHEN d.Department_Code = 'RD' THEN 1 ELSE 0 END

            -- ==================== RD - Sketch ====================
            WHEN p.Permission_Key IN (
                'PERM_RD_SKETCH_LIST_VIEW',
                'PERM_RD_SKETCH_DETAIL_VIEW',
                'PERM_RD_SKETCH_CREATE',
                'PERM_RD_SKETCH_UPDATE'
            ) THEN CASE WHEN d.Department_Code = 'RD' THEN 1 ELSE 0 END

            -- ==================== Fabric Category ====================
            WHEN p.Permission_Key IN (
                'PERM_FABRIC_LIST_VIEW',
                'PERM_FABRIC_DETAIL_VIEW',
                'PERM_FABRIC_CREATE',
                'PERM_FABRIC_UPDATE'
            ) THEN CASE WHEN d.Department_Code IN ('RD', 'INV') THEN 1 ELSE 0 END

            -- ==================== Inventory - Warehouse ====================
            WHEN p.Permission_Key IN (
                'PERM_INVENTORY_WAREHOUSE_LIST_VIEW',
                'PERM_INVENTORY_WAREHOUSE_DETAIL_VIEW'
            ) THEN 1
            WHEN p.Permission_Key = 'PERM_INVENTORY_WAREHOUSE_CREATE'
                THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_INVENTORY_WAREHOUSE_UPDATE'
                THEN CASE WHEN d.Department_Code = 'INV' THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_INVENTORY_WAREHOUSE_UPDATE_STATUS'
                THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END

            -- ==================== Inventory - Item ====================
            WHEN p.Permission_Key IN (
                'PERM_INVENTORY_ITEM_LIST_VIEW',
                'PERM_INVENTORY_ITEM_DETAIL_VIEW'
            ) THEN 1
            WHEN p.Permission_Key = 'PERM_INVENTORY_ITEM_UPDATE'
                THEN CASE WHEN d.Department_Code = 'INV' THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_INVENTORY_ITEM_UPDATE_STATUS'
                THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END

            -- ==================== Application ====================
            WHEN p.Permission_Key = 'PERM_APP_APPLICATION_LIST_VIEW'
                THEN CASE WHEN d.Department_Code = 'BOD' OR r.Code_Role = 'ROLE_MANAGER' THEN 1 ELSE 0 END

            -- ==================== Application - Proposal ====================
            WHEN p.Permission_Key IN (
                'PERM_APP_PROPOSAL_LIST_VIEW',
                'PERM_APP_PROPOSAL_DETAIL_VIEW'
            ) THEN CASE WHEN d.Department_Code IN ('BOD', 'RD') THEN 1 ELSE 0 END
            -- Proposal review step 1: RD manager only
            WHEN p.Permission_Key = 'PERM_APP_PROPOSAL_REVIEW_STEP_1'
                THEN CASE WHEN d.Department_Code = 'RD' AND r.Code_Role = 'ROLE_MANAGER' THEN 1 ELSE 0 END
            -- Proposal review step 2: BOD only
            WHEN p.Permission_Key = 'PERM_APP_PROPOSAL_REVIEW_STEP_2'
                THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END

            -- ==================== Record ====================
            WHEN p.Permission_Key IN (
                'PERM_APP_RECORD_LIST_VIEW',
                'PERM_APP_RECORD_DETAIL_VIEW',
                'PERM_APP_RECORD_CREATE'
            ) THEN 1
            -- Record review step 1: BOD only
            WHEN p.Permission_Key = 'PERM_APP_RECORD_REVIEW_STEP_1'
                THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END

            -- ==================== Application - Soft GRN ====================
            WHEN p.Permission_Key IN (
                'PERM_APP_SOFT_GRN_LIST_VIEW',
                'PERM_APP_SOFT_GRN_DETAIL_VIEW'
            ) THEN CASE WHEN d.Department_Code IN ('BOD', 'INV') THEN 1 ELSE 0 END
            WHEN p.Permission_Key IN (
                'PERM_APP_SOFT_GRN_CREATE',
                'PERM_APP_SOFT_GRN_UPDATE'
            ) THEN CASE WHEN d.Department_Code = 'INV' THEN 1 ELSE 0 END
            -- Soft GRN review step 1: BOD only
            WHEN p.Permission_Key = 'PERM_APP_SOFT_GRN_REVIEW_STEP_1'
                THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END

            -- ==================== Application - QC ====================
            WHEN p.Permission_Key IN (
                'PERM_APP_QC_LIST_VIEW',
                'PERM_APP_QC_DETAIL_VIEW'
            ) THEN CASE WHEN d.Department_Code IN ('BOD', 'INV') THEN 1 ELSE 0 END
            WHEN p.Permission_Key IN (
                'PERM_APP_QC_CREATE',
                'PERM_APP_QC_UPDATE'
            ) THEN CASE WHEN d.Department_Code = 'INV' THEN 1 ELSE 0 END
            -- QC review step 1: BOD only
            WHEN p.Permission_Key = 'PERM_APP_QC_REVIEW_STEP_1'
                THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END

            -- ==================== Application - Hard GRN ====================
            WHEN p.Permission_Key IN (
                'PERM_APP_HARD_GRN_LIST_VIEW',
                'PERM_APP_HARD_GRN_DETAIL_VIEW'
            ) THEN CASE WHEN d.Department_Code IN ('BOD', 'INV') THEN 1 ELSE 0 END
            WHEN p.Permission_Key IN (
                'PERM_APP_HARD_GRN_CREATE',
                'PERM_APP_HARD_GRN_UPDATE'
            ) THEN CASE WHEN d.Department_Code = 'INV' THEN 1 ELSE 0 END
            -- Hard GRN review step 1: BOD only
            WHEN p.Permission_Key = 'PERM_APP_HARD_GRN_REVIEW_STEP_1'
                THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END

            -- ==================== Application - Replacement Order ====================
            WHEN p.Permission_Key IN (
                'PERM_APP_REPLACEMENT_ORDER_LIST_VIEW',
                'PERM_APP_REPLACEMENT_ORDER_DETAIL_VIEW'
            ) THEN CASE WHEN d.Department_Code IN ('BOD', 'INV') THEN 1 ELSE 0 END
            WHEN p.Permission_Key IN (
                'PERM_APP_REPLACEMENT_ORDER_CREATE',
                'PERM_APP_REPLACEMENT_ORDER_UPDATE'
            ) THEN CASE WHEN d.Department_Code = 'INV' THEN 1 ELSE 0 END
            -- Replacement Order review step 1: BOD only
            WHEN p.Permission_Key = 'PERM_APP_REPLACEMENT_ORDER_REVIEW_STEP_1'
                THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END

            -- ==================== Application - Outbound Note ====================
            WHEN p.Permission_Key IN (
                'PERM_APP_OUTBOUND_NOTE_LIST_VIEW',
                'PERM_APP_OUTBOUND_NOTE_DETAIL_VIEW'
            ) THEN CASE WHEN d.Department_Code IN ('BOD', 'INV') THEN 1 ELSE 0 END
            WHEN p.Permission_Key IN (
                'PERM_APP_OUTBOUND_NOTE_CREATE',
                'PERM_APP_OUTBOUND_NOTE_UPDATE'
            ) THEN CASE WHEN d.Department_Code = 'INV' THEN 1 ELSE 0 END
            -- Outbound Note review step 1: BOD only
            WHEN p.Permission_Key = 'PERM_APP_OUTBOUND_NOTE_REVIEW_STEP_1'
                THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END

            -- ==================== System - User ====================
            WHEN p.Permission_Key IN (
                'PERM_SYSTEM_USER_LIST_VIEW',
                'PERM_SYSTEM_USER_DETAIL_VIEW'
            ) THEN CASE WHEN d.Department_Code = 'BOD' OR r.Code_Role = 'ROLE_MANAGER' THEN 1 ELSE 0 END
            -- LIST_VIEW_ONLY_OWN_EMPLOYEE_VIEW: Non-admin exclusive, manager access
            WHEN p.Permission_Key = 'PERM_SYSTEM_USER_LIST_VIEW_ONLY_OWN_EMPLOYEE_VIEW'
                THEN CASE WHEN r.Code_Role = 'ROLE_MANAGER' AND d.Department_Code != 'BOD' THEN 1 ELSE 0 END
            -- LIST_VIEW_ALL_ADMIN: Admin exclusive, only admin access via global override
            WHEN p.Permission_Key = 'PERM_SYSTEM_USER_LIST_VIEW_ALL_ADMIN' THEN 0
            -- WRITE_SCOPE_OWN_DEPT_ONLY: all non-BOD managers = 1; BOD and ROLE_ADMIN already forced 0 above
            WHEN p.Permission_Key = 'PERM_SYSTEM_USER_WRITE_SCOPE_OWN_DEPT_ONLY'
                THEN CASE WHEN r.Code_Role = 'ROLE_MANAGER' AND d.Department_Code != 'BOD' THEN 1 ELSE 0 END
            -- WRITE_ALLOW_BOD_DEPT: BOD gets 1; ROLE_ADMIN already = 1 via override
            WHEN p.Permission_Key = 'PERM_SYSTEM_USER_WRITE_ALLOW_BOD_DEPT'
                THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END
            -- WRITE_ALLOW_ADMIN_ROLE: only ROLE_ADMIN = 1 via global override; everyone else = 0
            WHEN p.Permission_Key = 'PERM_SYSTEM_USER_WRITE_ALLOW_ADMIN_ROLE' THEN 0
            WHEN p.Permission_Key = 'PERM_SYSTEM_USER_UPDATE'
                THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_SYSTEM_USER_UPDATE_STATUS'
                THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_SYSTEM_USER_CREATE'
                THEN CASE WHEN d.Department_Code = 'BOD' OR r.Code_Role = 'ROLE_MANAGER' THEN 1 ELSE 0 END

            -- ==================== System - Department ====================
            WHEN p.Permission_Key = 'PERM_SYSTEM_DEPARTMENT_LIST_VIEW'
                THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END
            -- DEPARTMENT_ONLY_OWN_DETAIL_VIEW: Non-admin exclusive, manager and BOD access
            WHEN p.Permission_Key = 'PERM_SYSTEM_DEPARTMENT_ONLY_OWN_DETAIL_VIEW'
                THEN CASE WHEN r.Code_Role = 'ROLE_MANAGER' AND d.Department_Code != 'BOD' THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_SYSTEM_DEPARTMENT_DETAIL_VIEW'
                THEN CASE WHEN d.Department_Code = 'BOD' OR r.Code_Role = 'ROLE_MANAGER' THEN 1 ELSE 0 END
            -- DEPARTMENT_CREATE: Non-admin exclusive, BOD, manager, admin access
            WHEN p.Permission_Key = 'PERM_SYSTEM_DEPARTMENT_CREATE'
                THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_SYSTEM_DEPARTMENT_UPDATE'
                THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_SYSTEM_DEPARTMENT_UPDATE_STATUS'
                THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END

            -- ==================== System - Permission Config ====================
            -- LIST_VIEW: BOD only (ROLE_ADMIN handled by global override)
            WHEN p.Permission_Key = 'PERM_SYSTEM_PERMISSION_LIST_VIEW'
                THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END
            -- VIEW/UPDATE non-admin-exclusive: BOD (any role) and any MANAGER = 1
            WHEN p.Permission_Key IN (
                'PERM_SYSTEM_PERMISSION_VIEW',
                'PERM_SYSTEM_PERMISSION_UPDATE'
            ) THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END
            -- ADMIN_VIEW/ADMIN_UPDATE: admin-exclusive — ROLE_ADMIN already = 1 via global override;
            -- force 0 for everyone else (explicit entry for clarity and safety).
            -- ⚠ WARNING: These keys control who can see/edit the most sensitive permission rows.
            WHEN p.Permission_Key IN (
                'PERM_SYSTEM_PERMISSION_ADMIN_VIEW',
                'PERM_SYSTEM_PERMISSION_ADMIN_UPDATE'
            ) THEN 0

            -- ==================== System - Vendor ====================
            WHEN p.Permission_Key IN (
                'PERM_SYSTEM_VENDOR_LIST_VIEW',
                'PERM_SYSTEM_VENDOR_DETAIL_VIEW',
                'PERM_SYSTEM_VENDOR_CREATE',
                'PERM_SYSTEM_VENDOR_UPDATE'
            ) THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_SYSTEM_VENDOR_UPDATE_STATUS'
                THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END

            -- ==================== Home Page Components ====================
            WHEN p.Permission_Key IN (
                'PERM_HOME_DRAFT_CAROUSEL_DISPLAY',
                'PERM_HOME_SKETCH_CAROUSEL_DISPLAY'
            ) THEN CASE WHEN d.Department_Code = 'RD' THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_HOME_ITEM_CAROUSEL_DISPLAY'
                THEN 1
            WHEN p.Permission_Key IN (
                'PERM_HOME_PENDING_APPS_DISPLAY',
                'PERM_HOME_LATEST_APPS_DISPLAY'
            ) THEN CASE
                WHEN d.Department_Code = 'BOD' THEN 1
                WHEN r.Code_Role = 'ROLE_MANAGER' THEN 1
                ELSE 0
            END

            -- ==================== Sidebar - Application Group ====================
            WHEN p.Permission_Key = 'PERM_SIDEBAR_APP_APPLICATIONS'
                THEN CASE WHEN d.Department_Code = 'BOD' OR r.Code_Role = 'ROLE_MANAGER' THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_SIDEBAR_APP_PROPOSALS'
                THEN CASE WHEN d.Department_Code IN ('BOD', 'RD') THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_SIDEBAR_APP_RECORDS'
                THEN 1
            WHEN p.Permission_Key = 'PERM_SIDEBAR_APP_SOFT_GRNS'
                THEN CASE WHEN d.Department_Code IN ('BOD', 'INV') THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_SIDEBAR_APP_QCS'
                THEN CASE WHEN d.Department_Code IN ('BOD', 'INV') THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_SIDEBAR_APP_REPLACEMENT_ORDERS'
                THEN CASE WHEN d.Department_Code IN ('BOD', 'INV') THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_SIDEBAR_APP_HARD_GRNS'
                THEN CASE WHEN d.Department_Code IN ('BOD', 'INV') THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_SIDEBAR_APP_OUTBOUND_NOTES'
                THEN CASE WHEN d.Department_Code IN ('BOD', 'INV') THEN 1 ELSE 0 END

            -- ==================== Sidebar - Planning ====================
            WHEN p.Permission_Key = 'PERM_SIDEBAR_PLANNING'
                THEN 1

            -- ==================== Sidebar - System ====================
            WHEN p.Permission_Key = 'PERM_SIDEBAR_SYSTEM_ACCOUNTS'
                THEN CASE WHEN d.Department_Code = 'BOD' OR r.Code_Role = 'ROLE_MANAGER' THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_SIDEBAR_SYSTEM_DEPARTMENTS'
                THEN CASE WHEN d.Department_Code = 'BOD' OR r.Code_Role = 'ROLE_MANAGER' THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_SIDEBAR_SYSTEM_VENDORS'
                THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_SIDEBAR_SYSTEM_PERMISSIONS'
                THEN CASE WHEN d.Department_Code = 'BOD' THEN 1 ELSE 0 END

            -- ==================== Sidebar - RD ====================
            WHEN p.Permission_Key = 'PERM_SIDEBAR_RD_COLLECTIONS'
                THEN CASE WHEN d.Department_Code = 'RD' THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_SIDEBAR_RD_DRAFTS'
                THEN CASE WHEN d.Department_Code = 'RD' THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_SIDEBAR_RD_SKETCHES'
                THEN CASE WHEN d.Department_Code = 'RD' THEN 1 ELSE 0 END
            WHEN p.Permission_Key = 'PERM_SIDEBAR_RD_FABRICS'
                THEN CASE WHEN d.Department_Code IN ('RD', 'INV') THEN 1 ELSE 0 END

            -- ==================== Sidebar - Inventory ====================
            WHEN p.Permission_Key = 'PERM_SIDEBAR_INVENTORY_WAREHOUSES'
                THEN 1
            WHEN p.Permission_Key = 'PERM_SIDEBAR_INVENTORY_ITEMS'
                THEN 1
            WHEN p.Permission_Key = 'PERM_SIDEBAR_INVENTORY_FABRICS'
                THEN CASE WHEN d.Department_Code IN ('RD', 'INV') THEN 1 ELSE 0 END

            ELSE 0
        END
    AS BIT) AS Permit
FROM Permission p
CROSS JOIN Department d
CROSS JOIN Roles r
WHERE d.Department_Code IN ('BOD', 'RD', 'INV')
  AND r.Code_Role IN ('ROLE_ADMIN', 'ROLE_MANAGER', 'ROLE_STAFF');

-- =========================================
-- PROJECT + PLAN SEEDING
-- =========================================

-- Deterministic seed timestamp for all generated date/time values.
-- Keep before May 2026 so newly created runtime data is always newer.
DECLARE @SeedDateTime DATETIME = '2026-04-15T09:00:00';

-- =========================================
-- 1. CREATE PROJECTS (3 projects for 3 cases)
-- =========================================
DECLARE @Projects TABLE (
    Id UNIQUEIDENTIFIER,
    Project_Name NVARCHAR(255)
);

INSERT INTO Project (
    Id,
    Project_Name,
    Created_Time,
    Description
)
OUTPUT inserted.Id, inserted.Project_Name INTO @Projects
VALUES
(
    NEWID(),
    N'Bộ sưu tập Hè 2026 - "Lullaby of the Sea"',
    @SeedDateTime,
    N'Dòng sản phẩm chủ đạo cho mùa hè. Hiện team đang thực hiện phác thảo thiết kế và tìm kiếm nguồn vải phù hợp tại các nhà cung cấp.'
),
(
    NEWID(),
    N'Dự án Drop 01 - Phụ kiện & Streetwear Basics',
    @SeedDateTime,
    N'Các sản phẩm cơ bản cho đầu năm. Đã hoàn tất mọi công đoạn từ thiết kế đến sản xuất và đã mở bán trên các kênh e-commerce.'
),
(
    NEWID(),
    N'Dòng sản phẩm Limited Edition - Tết Nguyên Đán 2027',
    @SeedDateTime,
    N'Phiên bản giới hạn cho dịp Tết. Mẫu thiết kế và rập kỹ thuật đã hoàn thiện 100%, đang trong giai đoạn may gia công đại trà.'
);

-- =========================================
-- 2. INSERT DESIGN PLANS (Kế hoạch Thiết kế)
-- Progress initialized to 0.0; recalculated from task/phase aggregates at the end (steps 10-12).
-- =========================================
DECLARE @DesignPlans TABLE (
    Id UNIQUEIDENTIFIER,
    Plan_Name NVARCHAR(255),
    Plan_Status NVARCHAR(50),
    Project_Id UNIQUEIDENTIFIER
);

INSERT INTO Plans (
    Id,
    Plan_Name,
    Plan_Description,
    Created_Time,
    Updated_Time,
    Start_Date,
    Due_Date,
    Budget,
    Plan_Type,
    Plan_Status,
    Create_By,
    Project_Id,
    Progress,
    Spi,
    Ev,
    Pv,
    Pv_At_date
)
OUTPUT inserted.Id, inserted.Plan_Name, inserted.Plan_Status, inserted.Project_Id INTO @DesignPlans
SELECT
    NEWID(),
    v.Plan_Name,
    v.Plan_Description,
    @SeedDateTime,
    @SeedDateTime,
    v.Start_Date,
    v.Due_Date,
    v.Budget,
    'DESIGN',
    v.Plan_Status,
    u.Id,
    pr.Id,
    0.0,
    0.0,
    0.0,
    0.0,
    0.0
FROM @Projects pr
JOIN (
    VALUES
    (
        N'Bộ sưu tập Hè 2026 - "Lullaby of the Sea"',
        N'Thiết kế ý tưởng BST Lullaby',
        N'Phát triển moodboard, phác thảo mẫu và tìm kiếm nguồn vải.',
        '2026-01-01', '2026-06-30',
        20000000,
        'IN_PROGRESS'
    ),
    (
        N'Dự án Drop 01 - Phụ kiện & Streetwear Basics',
        N'Thiết kế kỹ thuật Drop 01',
        N'Hoàn thiện rập và thông số kỹ thuật cho dòng Streetwear.',
        '2026-01-01', '2026-03-31',
        15000000,
        'DONE'
    ),
    (
        N'Dòng sản phẩm Limited Edition - Tết Nguyên Đán 2027',
        N'Thiết kế mẫu Tết 2027',
        N'Phát triển bộ rập và may mẫu duyệt cho dòng Limited.',
        '2026-02-01', '2026-04-30',
        18000000,
        'DONE'
    )
) v (
    Project_Name,
    Plan_Name,
    Plan_Description,
    Start_Date,
    Due_Date,
    Budget,
    Plan_Status
) ON pr.Project_Name = v.Project_Name
CROSS JOIN (
    SELECT TOP 1 u.Id
    FROM Users u
    JOIN Department_User_Role dur ON dur.User_Id = u.Id
    JOIN Department d ON d.Id = dur.Department_Id
    WHERE d.Department_Code = 'BOD'
) u;

-- =========================================
-- 3. INSERT PRODUCTION PLANS (Chỉ cho các thiết kế đã DONE)
-- Progress initialized to 0.0; recalculated from task/phase aggregates at the end (steps 10-12).
-- =========================================
INSERT INTO Plans (
    Id,
    Plan_Name,
    Plan_Description,
    Created_Time,
    Updated_Time,
    Start_Date,
    Due_Date,
    Budget,
    Plan_Type,
    Plan_Status,
    Design_Plan_Id,
    Create_By,
    Project_Id,
    Progress,
    Spi,
    Ev,
    Pv,
    Pv_At_date
)
SELECT
    NEWID(),
    dp.Plan_Name + N' - Sản xuất',
    N'Triển khai may gia công và kiểm soát chất lượng cho: ' + dp.Plan_Name,
    @SeedDateTime,
    @SeedDateTime,
    v.Start_Date,
    v.Due_Date,
    v.Budget,
    'PRODUCTION',
    v.Prod_Status,
    dp.Id,
    u.Id,
    dp.Project_Id,
    0.0,
    0.0,
    0.0,
    0.0,
    0.0
FROM @DesignPlans dp
JOIN (
    VALUES
    (N'Thiết kế kỹ thuật Drop 01', '2026-04-01', '2026-08-31', 50000000, 'DONE'),
    (N'Thiết kế mẫu Tết 2027',     '2026-05-01', '2026-12-31', 65000000, 'IN_PROGRESS')
) v (
    Design_Plan_Name,
    Start_Date,
    Due_Date,
    Budget,
    Prod_Status
) ON dp.Plan_Name = v.Design_Plan_Name
CROSS JOIN (
    SELECT TOP 1 u.Id
    FROM Users u
    JOIN Department_User_Role dur ON dur.User_Id = u.Id
    JOIN Department d ON d.Id = dur.Department_Id
    WHERE d.Department_Code = 'BOD'
) u
WHERE dp.Plan_Status = 'DONE';

-- =========================================
-- 4. DESIGN PHASES
-- Rule: DONE plans force ALL phases to DONE so plan progress = 1.0.
--       IN_PROGRESS plans use the per-phase status from the template.
-- Progress initialized to 0.0; recalculated in step 11.
-- =========================================
INSERT INTO Plan_Phase (
    Id,
    Phase_Name,
    Created_Time,
    Start_Date,
    Due_Date,
    Phase_Status,
    Plan_Id,
    Progress
)
SELECT
    NEWID(),
    v.phase_name,
    @SeedDateTime,
    CASE
        WHEN DATEADD(DAY, v.start_offset, p.Start_Date) < p.Start_Date THEN p.Start_Date
        WHEN DATEADD(DAY, v.start_offset, p.Start_Date) > p.Due_Date THEN p.Due_Date
        ELSE DATEADD(DAY, v.start_offset, p.Start_Date)
    END,
    CASE
        WHEN DATEADD(DAY, v.end_offset, p.Start_Date) > p.Due_Date THEN p.Due_Date
        WHEN DATEADD(DAY, v.end_offset, p.Start_Date) < p.Start_Date THEN p.Start_Date
        ELSE DATEADD(DAY, v.end_offset, p.Start_Date)
    END,
    CASE WHEN p.Plan_Status = 'DONE' THEN 'DONE' ELSE v.phase_status END,
    p.Id,
    0.0  -- recalculated in step 11
FROM Plans p
CROSS JOIN (
    VALUES
    (1, N'Nghiên cứu & Moodboard',  0,  30, 'DONE'),
    (2, N'Thiết kế mẫu & Chọn vải', 31, 90, 'IN_PROGRESS')
) v (phase_no, phase_name, start_offset, end_offset, phase_status)
WHERE p.Plan_Type = 'DESIGN';

-- =========================================
-- 5. PRODUCTION PHASES
-- Rule: DONE plans force ALL phases to DONE.
--       IN_PROGRESS plans: Planning=DONE, Execution=IN_PROGRESS, Closure=NOT_STARTED.
-- Progress initialized to 0.0; recalculated in step 11.
-- =========================================
INSERT INTO Plan_Phase (
    Id,
    Phase_Name,
    Created_Time,
    Start_Date,
    Due_Date,
    Phase_Status,
    Plan_Id,
    Progress
)
SELECT
    NEWID(),
    v.phase_name,
    @SeedDateTime,
    CASE
        WHEN DATEADD(DAY, v.start_offset, p.Start_Date) < p.Start_Date THEN p.Start_Date
        WHEN DATEADD(DAY, v.start_offset, p.Start_Date) > p.Due_Date THEN p.Due_Date
        ELSE DATEADD(DAY, v.start_offset, p.Start_Date)
    END,
    CASE
        WHEN DATEADD(DAY, v.end_offset, p.Start_Date) > p.Due_Date THEN p.Due_Date
        WHEN DATEADD(DAY, v.end_offset, p.Start_Date) < p.Start_Date THEN p.Start_Date
        ELSE DATEADD(DAY, v.end_offset, p.Start_Date)
    END,
    CASE WHEN p.Plan_Status = 'DONE' THEN 'DONE' ELSE v.phase_status END,
    p.Id,
    0.0  -- recalculated in step 11
FROM Plans p
CROSS JOIN (
    VALUES
    (1, N'Chuẩn bị Rập & Cắt vải', 0,   20,  'DONE'),
    (2, N'May gia công đại trà',    21,  80,  'IN_PROGRESS'),
    (3, N'Kiểm định & Đóng gói',    81,  100, 'NOT_STARTED')
) v (phase_no, phase_name, start_offset, end_offset, phase_status)
WHERE p.Plan_Type = 'PRODUCTION';

-- =========================================
-- 6. DESIGN TASKS (EFFORT)
-- Match current model: no actual_value/actual_quantity columns.
-- =========================================
INSERT INTO Plan_Task (
    Id,
    Task_Name,
    Note,
    Created_Time,
    Start_Date,
    Due_Date,
    Task_Type,
    Planned_Value,
    Task_Status,
    Planned_Quantity,
    Productivity_Snapshot,
    Working_Hours_Snapshot,
    Phase_Id,
    Progress,
    Ev
)
SELECT
    NEWID(),
    CONCAT(t.Task_Name, N' - ', ph.Phase_Name),
    t.Note,
    @SeedDateTime,
    DATEADD(DAY, CAST(t.start_ratio * DATEDIFF(DAY, ph.Start_Date, ph.Due_Date) AS INT), ph.Start_Date),
    DATEADD(DAY, CAST(t.end_ratio   * DATEDIFF(DAY, ph.Start_Date, ph.Due_Date) AS INT), ph.Start_Date),
    'EFFORT',
    t.Planned_Value,
    'NOT_STARTED',
    NULL,
    NULL,
    NULL,
    ph.Id,
    CASE
        WHEN ph.Phase_Status = 'DONE'               THEN 1.0
        WHEN t.Task_Name = N'Phân tích xu hướng'    THEN 1.0
        ELSE                                              0.25
    END,
    0.0
FROM Plan_Phase ph
JOIN Plans p ON p.Id = ph.Plan_Id
CROSS JOIN (
    VALUES
    (N'Phân tích xu hướng', N'Nghiên cứu phong cách và bảng màu thị trường', 0.0, 0.5, 5000000.0),
    (N'Thiết kế phác thảo', N'Vẽ tay và lên mẫu 3D ban đầu',                0.5, 1.0, 8000000.0)
) t (Task_Name, Note, start_ratio, end_ratio, Planned_Value)
WHERE p.Plan_Type = 'DESIGN';

-- =========================================
-- 7. PRODUCTION TASKS (QUANTITY)
-- TaskType renamed from QUALITY -> QUANTITY.
-- =========================================
INSERT INTO Plan_Task (
    Id,
    Task_Name,
    Note,
    Created_Time,
    Start_Date,
    Due_Date,
    Task_Type,
    Planned_Value,
    Task_Status,
    Planned_Quantity,
    Productivity_Snapshot,
    Working_Hours_Snapshot,
    Phase_Id,
    Progress,
    Ev
)
SELECT
    NEWID(),
    CONCAT(t.Task_Name, N' - ', ph.Phase_Name),
    t.Note,
    @SeedDateTime,
    DATEADD(DAY, CAST(t.start_ratio * DATEDIFF(DAY, ph.Start_Date, ph.Due_Date) AS INT), ph.Start_Date),
    DATEADD(DAY, CAST(t.end_ratio   * DATEDIFF(DAY, ph.Start_Date, ph.Due_Date) AS INT), ph.Start_Date),
    'QUANTITY',
    NULL,
    'NOT_STARTED',
    t.Planned_Quantity,
    t.Productivity,
    t.Working_Hours,
    ph.Id,
    CASE
        WHEN ph.Phase_Status = 'DONE'                THEN 1.0
        WHEN ph.Phase_Status = 'NOT_STARTED'         THEN 0.0
        WHEN t.Task_Name = N'Kiểm tra rập & Sơ đồ'  THEN 1.0
        WHEN t.Task_Name = N'May ráp sản phẩm'       THEN 0.4
        ELSE                                               0.0
    END,
    0.0
FROM Plan_Phase ph
JOIN Plans p ON p.Id = ph.Plan_Id
CROSS JOIN (
    VALUES
    (N'Kiểm tra rập & Sơ đồ', N'Đảm bảo rập chuẩn trước khi trải vải',      0.0, 0.2, 100.0, 1.2,  8.0),
    (N'May ráp sản phẩm',      N'Lắp ráp các bộ phận thành phẩm hoàn chỉnh', 0.2, 0.8, 500.0, 1.0, 72.0),
    (N'Kiểm soát đường may',   N'Kiểm tra lỗi chỉ và hoàn thiện sản phẩm',   0.8, 1.0, 500.0, 1.1, 16.0)
) t (Task_Name, Note, start_ratio, end_ratio, Planned_Quantity, Productivity, Working_Hours)
WHERE p.Plan_Type = 'PRODUCTION';

-- =========================================
-- 8. PRODUCTIVITY CONFIG (only QUANTITY tasks)
-- =========================================
INSERT INTO Productivity_Config (
    Id,
    Plan_Task_Id,
    Productivity,
    Unit,
    Working_Hours_Per_Day
)
SELECT
    NEWID(),
    pt.Id,
    pt.Productivity_Snapshot,
    N'sản phẩm/ngày',
    pt.Working_Hours_Snapshot
FROM Plan_Task pt
WHERE pt.Task_Type = 'QUANTITY'
  AND pt.Productivity_Snapshot IS NOT NULL
  AND pt.Working_Hours_Snapshot IS NOT NULL;

-- =========================================
-- 8.5 TASK ASSIGNEE
-- =========================================
IF (
    SELECT COUNT(DISTINCT u.Id)
    FROM Users u
    JOIN Department_User_Role dur ON dur.User_Id = u.Id
    JOIN Department d ON d.Id = dur.Department_Id
    JOIN Roles r ON r.Id = dur.Role_Id
    WHERE d.Department_Code NOT IN ('ACC', 'SALE')
      AND r.Code_Role <> 'ROLE_ADMIN'
) < 2
BEGIN
    THROW 51000, N'Không đủ user hợp lệ để gán tối thiểu 2 assignee/task (đã loại admin, ACC, SALE).', 1;
END;

;WITH EligibleUsers AS (
    SELECT
        u.Id AS User_Id,
        ROW_NUMBER() OVER (ORDER BY u.Email, u.Id) AS user_no,
        COUNT(*) OVER () AS total_users
    FROM Users u
    JOIN Department_User_Role dur ON dur.User_Id = u.Id
    JOIN Department d ON d.Id = dur.Department_Id
    JOIN Roles r ON r.Id = dur.Role_Id
    WHERE d.Department_Code NOT IN ('ACC', 'SALE')
      AND r.Code_Role <> 'ROLE_ADMIN'
    GROUP BY u.Id, u.Email
),
TaskOrder AS (
    SELECT
        pt.Id AS Task_Id,
        ROW_NUMBER() OVER (ORDER BY pt.Start_Date, pt.Due_Date, pt.Task_Name, pt.Id) AS task_no
    FROM Plan_Task pt
)
INSERT INTO Task_Assignee (
    Id,
    Task_Id,
    Assignee_Id
)
SELECT
    NEWID(),
    t.Task_Id,
    eu.User_Id
FROM TaskOrder t
JOIN EligibleUsers eu
    ON ((eu.user_no - t.task_no + eu.total_users) % eu.total_users)
       < CASE WHEN t.task_no % 2 = 0 THEN 3 ELSE 2 END;

-- =========================================
-- 9. TASK EXECUTIONS
-- Current model stores only progress + dates + note.
-- Keep latest execution progress aligned with task.progress.
-- =========================================
INSERT INTO Task_Execution (
    Id,
    Execution_Name,
    Progress,
    Created_Time,
    Start_Date,
    Due_Date,
    Note,
    Task_Id,
    Assignee_Id
)
SELECT
    NEWID(),
    N'Báo cáo tiến độ - ' + pt.Task_Name,
    pt.Progress,
    CASE
        WHEN pt.Progress >= 1 AND pt.Due_Date < CAST(@SeedDateTime AS DATE)
            THEN DATEADD(DAY, 2, CAST(pt.Due_Date AS DATETIME))
        WHEN pt.Progress >= 1 THEN CAST(pt.Due_Date AS DATETIME)
        WHEN pt.Progress = 0 THEN CAST(pt.Start_Date AS DATETIME)
        ELSE DATEADD(DAY, DATEDIFF(DAY, pt.Start_Date, pt.Due_Date) / 2, CAST(pt.Start_Date AS DATETIME))
    END,
    pt.Start_Date,
    CASE
        WHEN pt.Progress >= 1 AND pt.Due_Date < CAST(@SeedDateTime AS DATE)
            THEN DATEADD(DAY, 1, pt.Due_Date)
        ELSE DATEADD(DAY, DATEDIFF(DAY, pt.Start_Date, pt.Due_Date) * 3 / 5, pt.Start_Date)
    END,
    N'Cập nhật tiến độ theo trạng thái hiện tại của task.',
    pt.Id,
    ta.Assignee_Id
FROM Plan_Task pt
CROSS APPLY (
    SELECT TOP 1 tas.Assignee_Id
    FROM Task_Assignee tas
    WHERE tas.Task_Id = pt.Id
    ORDER BY tas.Assignee_Id
) ta
WHERE pt.Progress > 0;

-- =========================================
-- 10. RECALCULATE TASK EV + TASK STATUS
-- Match EVMCalculating + PlanService.calculateTaskStatus.
-- =========================================
UPDATE pt
SET
    pt.Ev = pv.task_pv * ISNULL(pt.Progress, 0),
    pt.Task_Status = CASE
        WHEN ISNULL(pt.Progress, 0) = 0 THEN 'NOT_STARTED'
        WHEN ISNULL(pt.Progress, 0) >= 1
             THEN CASE WHEN ref.ref_date > pt.Due_Date THEN 'DONE_LATE' ELSE 'DONE' END
        ELSE CASE WHEN ref.ref_date > pt.Due_Date THEN 'DELAYED' ELSE 'IN_PROGRESS' END
    END
FROM Plan_Task pt
CROSS APPLY (
    SELECT
        CASE
            WHEN pt.Task_Type = 'EFFORT' THEN ISNULL(pt.Planned_Value, 0)
            WHEN pt.Task_Type = 'QUANTITY'
                 THEN CASE
                          WHEN ISNULL(pt.Productivity_Snapshot, 0) = 0 THEN 0
                          ELSE (ISNULL(pt.Planned_Quantity, 0) / pt.Productivity_Snapshot) * ISNULL(pt.Working_Hours_Snapshot, 0)
                      END
            ELSE 0
        END AS task_pv
) pv
OUTER APPLY (
    SELECT CAST(ISNULL(MAX(te.Created_Time), @SeedDateTime) AS DATE) AS ref_date
    FROM Task_Execution te
    WHERE te.Task_Id = pt.Id
) ref;

-- =========================================
-- 11. RECALCULATE PHASE PROGRESS/STATUS
-- phase_progress = phaseEV / phasePV.
-- =========================================
UPDATE ph
SET
    ph.Progress = CASE
        WHEN agg.total_pv = 0 THEN 0.0
        ELSE agg.total_ev / agg.total_pv
    END,
    ph.Phase_Status = CASE
        WHEN agg.total_pv = 0 OR agg.total_ev = 0 THEN 'NOT_STARTED'
        WHEN agg.total_ev / agg.total_pv >= 0.999 THEN 'DONE'
        ELSE 'IN_PROGRESS'
    END
FROM Plan_Phase ph
CROSS APPLY (
    SELECT
        ISNULL(SUM(
            CASE
                WHEN pt.Task_Type = 'EFFORT' THEN ISNULL(pt.Planned_Value, 0)
                WHEN pt.Task_Type = 'QUANTITY'
                     THEN CASE
                              WHEN ISNULL(pt.Productivity_Snapshot, 0) = 0 THEN 0
                              ELSE (ISNULL(pt.Planned_Quantity, 0) / pt.Productivity_Snapshot) * ISNULL(pt.Working_Hours_Snapshot, 0)
                          END
                ELSE 0
            END
        ), 0) AS total_pv,
        ISNULL(SUM(
            (
                CASE
                    WHEN pt.Task_Type = 'EFFORT' THEN ISNULL(pt.Planned_Value, 0)
                    WHEN pt.Task_Type = 'QUANTITY'
                         THEN CASE
                                  WHEN ISNULL(pt.Productivity_Snapshot, 0) = 0 THEN 0
                                  ELSE (ISNULL(pt.Planned_Quantity, 0) / pt.Productivity_Snapshot) * ISNULL(pt.Working_Hours_Snapshot, 0)
                              END
                    ELSE 0
                END
            ) * ISNULL(pt.Progress, 0)
        ), 0) AS total_ev
    FROM Plan_Task pt
    WHERE pt.Phase_Id = ph.Id
) agg;

-- =========================================
-- 12. RECALCULATE PLAN PROGRESS/STATUS + EV/PV/PV_AT_DATE/SPI
-- Match EVMCalculating logic.
-- =========================================
UPDATE p
SET
    p.Ev = ROUND(plan_agg.total_ev, 2),
    p.Pv = ROUND(plan_agg.total_pv, 2),
    p.Progress = CASE
        WHEN plan_agg.total_pv = 0 THEN 0.0
        ELSE ROUND(plan_agg.total_ev / plan_agg.total_pv, 4)
    END,
    p.Plan_Status = CASE
        WHEN plan_agg.total_pv = 0 OR plan_agg.total_ev = 0 THEN 'NOT_STARTED'
        WHEN plan_agg.total_ev / plan_agg.total_pv >= 0.999 THEN 'DONE'
        ELSE 'IN_PROGRESS'
    END,
    p.Pv_At_date = ROUND(plan_agg.total_pv_at_date, 2),
    p.Spi = CASE
        WHEN plan_agg.total_pv_at_date = 0 THEN 0.0
        ELSE ROUND(plan_agg.total_ev / plan_agg.total_pv_at_date, 4)
    END,
    p.Updated_Time = @SeedDateTime
FROM Plans p
CROSS APPLY (
    SELECT CASE
        WHEN p.Plan_Status = 'DONE' THEN p.Due_Date
        WHEN p.Plan_Status = 'NOT_STARTED' THEN DATEADD(DAY, -1, p.Start_Date)
        ELSE DATEADD(DAY, DATEDIFF(DAY, p.Start_Date, p.Due_Date) / 2, p.Start_Date)
    END AS ref_date
) plan_ref
CROSS APPLY (
    SELECT
        ISNULL(SUM(phase_agg.phase_pv), 0) AS total_pv,
        ISNULL(SUM(phase_agg.phase_ev), 0) AS total_ev,
        ISNULL(SUM(phase_agg.phase_pv_at_date), 0) AS total_pv_at_date
    FROM Plan_Phase ph
    CROSS APPLY (
        SELECT
            ISNULL(SUM(task_calc.task_pv), 0) AS phase_pv,
            ISNULL(SUM(task_calc.task_pv * ISNULL(pt.Progress, 0)), 0) AS phase_ev,
            ISNULL(SUM(task_calc.task_pv_at_date), 0) AS phase_pv_at_date
        FROM Plan_Task pt
        CROSS APPLY (
            SELECT
                CASE
                    WHEN pt.Task_Type = 'EFFORT' THEN ISNULL(pt.Planned_Value, 0)
                    WHEN pt.Task_Type = 'QUANTITY'
                         THEN CASE
                                  WHEN ISNULL(pt.Productivity_Snapshot, 0) = 0 THEN 0
                                  ELSE (ISNULL(pt.Planned_Quantity, 0) / pt.Productivity_Snapshot) * ISNULL(pt.Working_Hours_Snapshot, 0)
                              END
                    ELSE 0
                END AS task_pv,
                CASE
                    WHEN plan_ref.ref_date < pt.Start_Date THEN 0
                    WHEN plan_ref.ref_date > pt.Due_Date THEN
                        CASE
                            WHEN pt.Task_Type = 'EFFORT' THEN ISNULL(pt.Planned_Value, 0)
                            WHEN pt.Task_Type = 'QUANTITY'
                                 THEN CASE
                                          WHEN ISNULL(pt.Productivity_Snapshot, 0) = 0 THEN 0
                                          ELSE (ISNULL(pt.Planned_Quantity, 0) / pt.Productivity_Snapshot) * ISNULL(pt.Working_Hours_Snapshot, 0)
                                      END
                            ELSE 0
                        END
                    ELSE
                        (
                            CASE
                                WHEN pt.Task_Type = 'EFFORT' THEN ISNULL(pt.Planned_Value, 0)
                                WHEN pt.Task_Type = 'QUANTITY'
                                     THEN CASE
                                              WHEN ISNULL(pt.Productivity_Snapshot, 0) = 0 THEN 0
                                              ELSE (ISNULL(pt.Planned_Quantity, 0) / pt.Productivity_Snapshot) * ISNULL(pt.Working_Hours_Snapshot, 0)
                                          END
                                ELSE 0
                            END
                        )
                        *
                        (
                            CAST((DATEDIFF(DAY, pt.Start_Date, plan_ref.ref_date) + 1) AS DECIMAL(18,6))
                            /
                            NULLIF(CAST((DATEDIFF(DAY, pt.Start_Date, pt.Due_Date) + 1) AS DECIMAL(18,6)), 0)
                        )
                END AS task_pv_at_date
        ) task_calc
        WHERE pt.Phase_Id = ph.Id
    ) phase_agg
    WHERE ph.Plan_Id = p.Id
) plan_agg;

-- Drawing
WITH DesignPlans AS (
    SELECT 
        Id,
        ROW_NUMBER() OVER (ORDER BY Start_Date) AS rn,
        COUNT(*) OVER () AS total
    FROM Plans
    WHERE Plan_Type = 'DESIGN'
),
RDUsers AS (
    SELECT 
        u.Id,
        u.User_Name,
        ROW_NUMBER() OVER (ORDER BY u.User_Name) AS rn
    FROM Users u
    -- Mapping to the realistic RD staff emails
    WHERE u.Email IN ('rd_staff1@company.com', 'rd_staff2@company.com', 'rd_staff3@company.com')
)

INSERT INTO Drawing (
    Id,
    Drawing_Name,
    Drawing_Code,
    Create_At,
    Update_At,
    Drawing_Status,
    Plan_Id,
    Create_By
)
SELECT
    NEWID(),
    v.Drawing_Name,
    v.Drawing_Code,
    @SeedDateTime,
    @SeedDateTime,
    'SUBMITTED',
    dp.Id,
    ru.Id
FROM RDUsers ru
JOIN DesignPlans dp 
    ON dp.rn = ((ru.rn - 1) % dp.total) + 1
JOIN (
    VALUES 
    (1, N'BST Nhịp Sống Phố - Bản vẽ Kỹ thuật 01', 'COL-URBAN-001'),
    (2, N'BST Di sản Việt - Phác thảo Áo dài Cách tân', 'COL-HERI-002'),
    (3, N'BST Tối Giản - Thiết kế Essentials Drop', 'COL-MINI-003')
) v (rn, Drawing_Name, Drawing_Code) ON ru.rn = v.rn;

-- Draft
-- =========================================
-- DRAFTS (Mẫu thiết kế trong Bộ sưu tập)
-- =========================================

-- 1. Base flow: First concepts for every collection item
INSERT INTO Drafts (
    Id,
    Draft_Name,
    Version_No,
    Draft_Description,
    Create_At,
    Update_At,
    Draft_Status,
    Drawing_Id,
    Create_By
)
SELECT 
    NEWID(),
    CASE 
        WHEN d.Drawing_Name LIKE N'%Phố%' THEN N'Áo khoác Bomber Urban'
        WHEN d.Drawing_Name LIKE N'%Di sản%' THEN N'Áo dài thêu tay'
        WHEN d.Drawing_Name LIKE N'%Tối Giản%' THEN N'Quần Tây Slim-fit'
        ELSE N'Mẫu thiết kế mới'
    END + ' - v' + CAST(v.version_no AS NVARCHAR),
    v.version_no,
    v.description,
    DATEADD(DAY, v.day_offset, @SeedDateTime),
    DATEADD(DAY, v.day_offset, @SeedDateTime),
    v.status,
    d.Id,
    d.Create_By
FROM Drawing d
CROSS JOIN (
    VALUES
    (1, N'Phác thảo ý tưởng sơ bộ (Conceptual Sketch)', 'EDITING', 0),
    (2, N'Bản vẽ kỹ thuật chi tiết (Tech Pack v1)', 'SUBMITTED', 1)
) v (version_no, description, status, day_offset);

-- 2. Case: Approved Item (Ready for Sampling)
INSERT INTO Drafts (
    Id, Draft_Name, Version_No, Draft_Description,
    Create_At, Update_At, Draft_Status, Drawing_Id, Create_By
)
SELECT 
    NEWID(),
    N'Áo khoác Bomber Urban - v3',
    3,
    N'Thiết kế hoàn thiện - Đã chọn vải và phụ liệu, sẵn sàng may mẫu.',
    DATEADD(DAY, 2, @SeedDateTime),
    DATEADD(DAY, 2, @SeedDateTime),
    'APPROVED',
    d.Id,
    d.Create_By
FROM Drawing d
WHERE d.Drawing_Name LIKE N'%Phố%';

-- 3. Case: Rejected for Pattern issues (Needs Revision)
INSERT INTO Drafts (
    Id, Draft_Name, Version_No, Draft_Description,
    Create_At, Update_At, Draft_Status, Drawing_Id, Create_By
)
SELECT 
    NEWID(),
    N'Áo dài thêu tay - v3',
    3,
    N'Từ chối bởi HOD - Đường cắt rập chưa tối ưu, cần chỉnh lại phần tay.',
    DATEADD(DAY, 2, @SeedDateTime),
    DATEADD(DAY, 2, @SeedDateTime),
    'REJECTED_BY_HOD',
    d.Id,
    d.Create_By
FROM Drawing d
WHERE d.Drawing_Name LIKE N'%Di sản%';

-- v4: Revised version
INSERT INTO Drafts (
    Id, Draft_Name, Version_No, Draft_Description,
    Create_At, Update_At, Draft_Status, Drawing_Id, Create_By
)
SELECT 
    NEWID(),
    N'Áo dài thêu tay - v4',
    4,
    N'Bản rập đã chỉnh sửa theo yêu cầu kỹ thuật.',
    DATEADD(DAY, 3, @SeedDateTime),
    DATEADD(DAY, 3, @SeedDateTime),
    'EDITING',
    d.Id,
    d.Create_By
FROM Drawing d
WHERE d.Drawing_Name LIKE N'%Di sản%';

-- v5: Final Approval
INSERT INTO Drafts (
    Id, Draft_Name, Version_No, Draft_Description,
    Create_At, Update_At, Draft_Status, Drawing_Id, Create_By
)
SELECT 
    NEWID(),
    N'Áo dài thêu tay - v5',
    5,
    N'Phê duyệt bản vẽ cuối - Chuyển sang giai đoạn làm mẫu đối (Proto).',
    DATEADD(DAY, 4, @SeedDateTime),
    DATEADD(DAY, 4, @SeedDateTime),
    'APPROVED',
    d.Id,
    d.Create_By
FROM Drawing d
WHERE d.Drawing_Name LIKE N'%Di sản%';

-- 4. Case: Brand Alignment Rejection
INSERT INTO Drafts (
    Id, Draft_Name, Version_No, Draft_Description,
    Create_At, Update_At, Draft_Status, Drawing_Id, Create_By
)
SELECT 
    NEWID(),
    N'Quần Tây Slim-fit - v3',
    3,
    N'Từ chối bởi BOD - Thiết kế quá rườm rà, chưa đúng tinh thần Minimalist.',
    DATEADD(DAY, 2, @SeedDateTime),
    DATEADD(DAY, 2, @SeedDateTime),
    'REJECTED',
    d.Id,
    d.Create_By
FROM Drawing d
WHERE d.Drawing_Name LIKE N'%Tối Giản%';

-- 5. Fallback: Catch-all Approved for UI testing
INSERT INTO Drafts (
    Id, Draft_Name, Version_No, Draft_Description,
    Create_At, Update_At, Draft_Status, Drawing_Id, Create_By
)
SELECT 
    NEWID(),
    N'Mẫu bổ sung - v4',
    4,
    N'Phê duyệt thiết kế bổ sung cho danh mục sản phẩm.',
    DATEADD(DAY, 3, @SeedDateTime),
    DATEADD(DAY, 3, @SeedDateTime),
    'APPROVED',
    d.Id,
    d.Create_By
FROM Drawing d
WHERE NOT EXISTS (
    SELECT 1 FROM Drafts dr 
    WHERE dr.Drawing_Id = d.Id AND dr.Draft_Status = 'APPROVED'
);

-- =========================================
-- TECHNICAL SKETCH (CHAINED FLOW - FINAL)
-- =========================================
-- =========================================
-- STEP 1: CREATE V1 (FROM APPROVED DRAFT)
-- =========================================
WITH ApprovedDrafts AS (
    SELECT 
        d.*,
        ROW_NUMBER() OVER (ORDER BY d.Create_At) AS rn
    FROM Drafts d
    WHERE d.Draft_Status = 'APPROVED'
)
INSERT INTO Technical_Sketch (
    Id,
    Technical_Sketch_Name,
    Technical_Sketch_Type,
    Note,
    Qualify,
    Version_No,
    Create_At,
    Update_At,
    Sketch_Status,
    Draft_Id,
    Create_By
)
SELECT 
    NEWID(),
    N'Bản vẽ kỹ thuật - ' + d.Draft_Name,
    'COLOR_VARIANT',
    N'Khởi tạo hồ sơ kỹ thuật từ bản phác thảo đã duyệt.',

    -- Finished Goods QC Qualification Standards
    CASE 
        WHEN rn % 4 = 1 THEN N'STANDARD: SPI 10-12, Vệ sinh chỉ sạch, Không lệch mí.'
        WHEN rn % 4 = 2 THEN N'HIGH_PRECISION: SPI 12-14, Đường may cuốn kín, Form chuẩn rập.'
        WHEN rn % 4 = 3 THEN N'PREMIUM: May mí 1mm, Ép keo nẹp cổ, Không nhăn đường sườn.'
        ELSE N'EXPORT: Tiêu chuẩn AQL 2.5, Kiểm kim 100%, Đóng gói hút ẩm.'
    END,

    1,
    DATEADD(DAY, 1, d.Create_At),
    DATEADD(DAY, 1, d.Create_At),
    'SUBMITTED',
    d.Id,
    d.Create_By
FROM ApprovedDrafts d;

-- =========================================
-- FLOW 1 → DIRECT APPROVAL (Duyệt thẳng)
-- =========================================
WITH SketchV1 AS (
    SELECT ts.*, ROW_NUMBER() OVER (ORDER BY ts.Create_At) rn
    FROM Technical_Sketch ts
    WHERE ts.Version_No = 1
),
FlowAssign AS (
    SELECT *, ((rn - 1) % 3) + 1 AS flow_type
    FROM SketchV1
)
INSERT INTO Technical_Sketch (
    Id, Technical_Sketch_Name, Technical_Sketch_Type, Note, Qualify,
    Version_No, Create_At, Update_At, Sketch_Status, Draft_Id, Create_By
)
SELECT 
    NEWID(),
    ts.Technical_Sketch_Name,
    ts.Technical_Sketch_Type,
    N'Đã duyệt trực tiếp - Chuyển sang giai đoạn làm mẫu đối (Proto).',
    ts.Qualify, -- Carry forward the QC standard
    2,
    DATEADD(DAY, 1, ts.Create_At),
    DATEADD(DAY, 1, ts.Update_At),
    'APPROVED',
    ts.Draft_Id,
    ts.Create_By
FROM FlowAssign ts
WHERE ts.flow_type = 1;

-- =========================================
-- FLOW 2 → HOD REJECT (Từ chối bởi HOD)
-- =========================================
WITH SketchV1 AS (
    SELECT ts.*, ROW_NUMBER() OVER (ORDER BY ts.Create_At) rn
    FROM Technical_Sketch ts
    WHERE ts.Version_No = 1
),
FlowAssign AS (
    SELECT *, ((rn - 1) % 3) + 1 AS flow_type
    FROM SketchV1
)
INSERT INTO Technical_Sketch (
    Id, Technical_Sketch_Name, Technical_Sketch_Type, Note, Qualify,
    Version_No, Create_At, Update_At, Sketch_Status, Draft_Id, Create_By
)
SELECT 
    NEWID(),
    ts.Technical_Sketch_Name,
    ts.Technical_Sketch_Type,
    N'Trưởng phòng yêu cầu chỉnh sửa thông số đường may và màu sắc.',
    ts.Qualify,
    2,
    DATEADD(DAY, 1, ts.Create_At),
    DATEADD(DAY, 1, ts.Update_At),
    'REJECTED_BY_HOD',
    ts.Draft_Id,
    ts.Create_By
FROM FlowAssign ts
WHERE ts.flow_type = 2;

-- =========================================
-- FLOW 2 → RESUBMIT (Nộp lại bản sửa)
-- =========================================
-- Note: Often resubmissions might involve a change in QC requirements
INSERT INTO Technical_Sketch (
    Id, Technical_Sketch_Name, Technical_Sketch_Type, Note, Qualify,
    Version_No, Create_At, Update_At, Sketch_Status, Draft_Id, Create_By
)
SELECT 
    NEWID(),
    ts.Technical_Sketch_Name,
    ts.Technical_Sketch_Type,
    N'Bản vẽ đã cập nhật bảng màu và định vị chi tiết in/thêu.',
    ts.Qualify + N' (Update: Kiểm tra kỹ vị trí thêu)',
    3,
    DATEADD(DAY, 2, ts.Create_At),
    DATEADD(DAY, 2, ts.Update_At),
    'SUBMITTED',
    ts.Draft_Id,
    ts.Create_By
FROM Technical_Sketch ts
WHERE ts.Sketch_Status = 'REJECTED_BY_HOD' AND ts.Version_No = 2;

-- =========================================
-- FLOW 2 → APPROVED (Duyệt sau sửa)
-- =========================================
INSERT INTO Technical_Sketch (
    Id, Technical_Sketch_Name, Technical_Sketch_Type, Note, Qualify,
    Version_No, Create_At, Update_At, Sketch_Status, Draft_Id, Create_By
)
SELECT 
    NEWID(),
    ts.Technical_Sketch_Name,
    ts.Technical_Sketch_Type,
    N'Phê duyệt bản vẽ kỹ thuật hoàn thiện.',
    ts.Qualify,
    4,
    DATEADD(DAY, 1, ts.Create_At),
    DATEADD(DAY, 1, ts.Update_At),
    'APPROVED',
    ts.Draft_Id,
    ts.Create_By
FROM Technical_Sketch ts
WHERE ts.Sketch_Status = 'SUBMITTED' AND ts.Version_No = 3;

-- =========================================
-- FLOW 3 → BOD REJECT (Từ chối bởi BOD)
-- =========================================
WITH SketchV1 AS (
    SELECT ts.*, ROW_NUMBER() OVER (ORDER BY ts.Create_At) rn
    FROM Technical_Sketch ts
    WHERE ts.Version_No = 1
),
FlowAssign AS (
    SELECT *, ((rn - 1) % 3) + 1 AS flow_type
    FROM SketchV1
)
INSERT INTO Technical_Sketch (
    Id, Technical_Sketch_Name, Technical_Sketch_Type, Note, Qualify,
    Version_No, Create_At, Update_At, Sketch_Status, Draft_Id, Create_By
)
SELECT 
    NEWID(),
    ts.Technical_Sketch_Name,
    ts.Technical_Sketch_Type,
    N'Ban giám đốc đình chỉ thiết kế do không tối ưu được chi phí sản xuất.',
    ts.Qualify,
    2,
    DATEADD(DAY, 1, ts.Create_At),
    DATEADD(DAY, 1, ts.Update_At),
    'REJECTED',
    ts.Draft_Id,
    ts.Create_By
FROM FlowAssign ts
WHERE ts.flow_type = 3;

-- Fabric Category
-- =========================================
-- 1. FABRIC CATEGORY (Danh mục chất liệu vải)
-- =========================================
INSERT INTO [Fabric_Category]
(
    [Id],
    [Fabric_Category_Name],
    [Fabric_Category_Code],
    [Material],
    [Note]
)
VALUES
(NEWID(), N'Vải Cotton 100%', 'FC001', 'Cotton', N'Mềm mại, thấm hút mồ hôi tốt, dùng cho áo thun.'),
(NEWID(), N'Lụa Tơ Tằm', 'FC002', 'Silk', N'Chất liệu cao cấp cho váy và áo dài.'),
(NEWID(), N'Vải Jeans (Denim)', 'FC003', 'Denim', N'Bền, chắc chắn, dùng cho quần và áo khoác.'),
(NEWID(), N'Vải Linen (Vải lanh)', 'FC004', 'Linen', N'Nhẹ, thoáng mát, phong cách vintage.'),
(NEWID(), N'Vải Dạ/Len', 'FC005', 'Wool', N'Giữ ấm tốt, dùng cho BST Thu Đông.'),
(NEWID(), N'Vải Polyester', 'FC006', 'Polyester', N'Ít nhăn, bền màu, dùng cho đồ thể thao.'),
(NEWID(), N'Vải Nylon (Gió)', 'FC007', 'Nylon', N'Chống nước nhẹ, dùng cho áo khoác gió.'),
(NEWID(), N'Vải Rayon', 'FC008', 'Rayon', N'Bề mặt mịn, rũ, giống lụa.'),
(NEWID(), N'Vải Thun Co Giãn', 'FC009', 'Spandex', N'Độ đàn hồi cao, pha trộn với cotton.'),
(NEWID(), N'Vải Nhung', 'FC010', 'Velvet', N'Bề mặt mềm mịn, sang trọng cho đồ tiệc.');

-- Technical Sketch Fabric
-- =========================================
-- 2. TECHNICAL SKETCH FABRIC (With QC Qualification)
-- =========================================
INSERT INTO Technical_Sketch_Fabric
(
    Id,
    Technical_Sketch_Id,
    Fabric_Category_Id,
    Qualify,
    Quantity,
    Unit,
    Note
)
SELECT
    NEWID(),
    s.Id,
    fc.Id,
    -- Realistic QC Qualification Standards
    CASE 
        WHEN fc.Material = 'Cotton' THEN N'Độ co rút < 3%, Độ bền màu cấp 4, Không xù lông.'
        WHEN fc.Material = 'Silk'   THEN N'Độ bóng bề mặt đồng nhất, Không lỗi dệt ngang, Định lượng 12-14 momme.'
        WHEN fc.Material = 'Denim'  THEN N'Trọng lượng 12oz, Độ bền kéo đứt cao, Độ ra màu trong mức cho phép.'
        WHEN fc.Material = 'Linen'  THEN N'Mật độ sợi dọc/ngang chuẩn, Không lẫn tạp chất thực tế quá 1%.'
        WHEN fc.Material = 'Wool'   THEN N'Độ mịn sợi < 19 micron, Không lẫn sợi tổng hợp, Chống vón cục.'
        WHEN fc.Material = 'Nylon'  THEN N'Chỉ số chống thấm nước > 5000mm, Trượt nước tốt, Không mùi hóa chất.'
        ELSE N'Đạt tiêu chuẩn ngoại quan, không lỗi sợi, sai lệch màu Delta E < 1.0.'
    END,
    ROUND((RAND(CHECKSUM(NEWID())) * 5 + 1.5), 2),
    N'mét',
    N'Yêu cầu QC nghiêm ngặt khi nhập kho cho mã hàng: ' + s.Technical_Sketch_Name
FROM Technical_Sketch s
CROSS APPLY (
    -- Select 1 to 2 random fabrics per sketch for precise testing
    SELECT TOP (ABS(CHECKSUM(NEWID())) % 2 + 1) *
    FROM Fabric_Category
    ORDER BY NEWID()
) fc;

-- Proposal
-- Application
-- =========================================
-- APPLICATION FROM DRAFT
-- =========================================
INSERT INTO Application (
    Id,
    Title,
    Create_At,
    Application_Type,
    Application_Status,
    Create_By,
    Drawing_Id
)
SELECT
    NEWID(),
    CONCAT('Proposal - ', dr.Draft_Name),
    dr.Create_At,
    'PROPOSAL',

    CASE 
        WHEN dr.Draft_Status = 'SUBMITTED' THEN 'PENDING'
        WHEN dr.Draft_Status = 'APPROVED' THEN 'APPROVED'
        WHEN dr.Draft_Status IN ('REJECTED', 'REJECTED_BY_HOD') THEN 'REJECTED'
        ELSE 'IN_PROGRESS'
    END,

    dr.Create_By,
    dr.Drawing_Id
FROM Drafts dr;


-- =========================================
-- APPLICATION FROM TECHNICAL SKETCH
-- =========================================
INSERT INTO Application (
    Id,
    Title,
    Create_At,
    Application_Type,
    Application_Status,
    Create_By,
    Drawing_Id
)
SELECT
    NEWID(),
    CONCAT('Proposal - ', ts.Technical_Sketch_Name, ' v', ts.Version_No),
    ts.Create_At,
    'PROPOSAL',

    CASE 
        WHEN ts.Sketch_Status = 'SUBMITTED' THEN 'PENDING'
        WHEN ts.Sketch_Status = 'APPROVED' THEN 'APPROVED'
        WHEN ts.Sketch_Status IN ('REJECTED', 'REJECTED_BY_HOD') THEN 'REJECTED'
        ELSE 'IN_PROGRESS'
    END,

    d.Create_By,
    d.Id
FROM Technical_Sketch ts
JOIN Drafts dr ON dr.Id = ts.Draft_Id
JOIN Drawing d ON d.Id = dr.Drawing_Id;

-- Proposal
INSERT INTO Proposal (
    Id,
    Proposal_Description,
	Proposal_Type,
    Application_Id,
    Draft_Id,
    Technical_Sketch_Id
)
SELECT
    NEWID(),
    dr.Draft_Description,
	'DRAFT',
    app.Id,
    dr.Id,
    NULL
FROM Drafts dr
JOIN Application app
    ON app.Title = CONCAT('Proposal - ', dr.Draft_Name)
WHERE dr.Draft_Name IS NOT NULL
AND app.Title IS NOT NULL
AND NOT EXISTS (
    SELECT 1 FROM Proposal p WHERE p.Application_Id = app.Id
);

INSERT INTO Proposal (
    Id,
    Proposal_Description,
	Proposal_Type,
    Application_Id,
    Draft_Id,
    Technical_Sketch_Id
)
SELECT
    NEWID(),
    ts.Note,
	'SKETCH',
    app.Id,
    NULL,
    ts.Id
FROM Technical_Sketch ts
JOIN Application app
    ON app.Title = CONCAT('Proposal - ', ts.Technical_Sketch_Name, ' v', ts.Version_No)
WHERE ts.Technical_Sketch_Name IS NOT NULL
AND ts.Version_No IS NOT NULL
AND app.Title IS NOT NULL
AND NOT EXISTS (
    SELECT 1 FROM Proposal p WHERE p.Application_Id = app.Id
);

-- Approval
-- =========================================
-- STEP 1: RD MANAGER
-- =========================================
INSERT INTO Approval (
    Id,
    Step_No,
    Comment,
    Approved_At,
    Approval_Status,
    Application_Id,
    Approved_By
)
SELECT
    NEWID(),
    1,

    CASE
        WHEN a.Application_Status = 'PENDING' THEN 'Waiting for RD Manager review'
        WHEN a.Application_Status = 'APPROVED' THEN 'Approved by RD Manager'
        WHEN a.Application_Status = 'REJECTED' THEN 'Rejected by RD Manager'
        ELSE 'In progress at RD Manager'
    END,

    CASE
        WHEN a.Application_Status IN ('APPROVED','REJECTED')
        THEN DATEADD(HOUR, 2, a.Create_At)
        ELSE NULL
    END,

    CASE
        WHEN a.Application_Status = 'PENDING' THEN 'PENDING'
        WHEN a.Application_Status = 'APPROVED' THEN 'APPROVED'
        WHEN a.Application_Status = 'REJECTED' THEN 'REJECTED'
        ELSE 'IN_PROGRESS'
    END,

    a.Id,

    -- Assign RD Manager
    (
        SELECT TOP 1 u.Id
        FROM Users u
        WHERE u.email = 'rd_manager@company.com'
    )

FROM Application a
WHERE a.Application_Type = 'PROPOSAL';

-- =========================================
-- STEP 2: BOD (ALWAYS CREATED, DEPENDS ON STEP 1)
-- =========================================
INSERT INTO Approval (
    Id,
    Step_No,
    Comment,
    Approved_At,
    Approval_Status,
    Application_Id,
    Approved_By
)
SELECT
    NEWID(),
    2,

    CASE
        WHEN step1.Approval_Status = 'APPROVED' 
            AND a.Application_Status = 'APPROVED'
            THEN 'Approved by BOD'

        WHEN step1.Approval_Status = 'APPROVED' 
            THEN 'Waiting for BOD approval'

        WHEN step1.Approval_Status = 'REJECTED'
            THEN 'Skipped due to RD rejection'

        ELSE 'Pending previous step'
    END,

    CASE
        WHEN step1.Approval_Status = 'APPROVED'
             AND a.Application_Status = 'APPROVED'
        THEN DATEADD(HOUR, 4, a.Create_At)
        ELSE NULL
    END,

    CASE
        WHEN step1.Approval_Status = 'APPROVED'
             AND a.Application_Status = 'APPROVED'
        THEN 'APPROVED'

        WHEN step1.Approval_Status = 'APPROVED'
        THEN 'PENDING'

        WHEN step1.Approval_Status = 'REJECTED'
        THEN 'SKIPPED'

        ELSE 'IN_PROGRESS'
    END,

    a.Id,

    -- BOD user
    (
        SELECT TOP 1 u.Id
        FROM Users u
        JOIN Department_User_Role dur ON dur.User_Id = u.Id
        JOIN Department d ON d.Id = dur.Department_Id
        WHERE d.Department_Code = 'BOD'
    )

FROM Application a
JOIN Approval step1 
    ON step1.Application_Id = a.Id 
    AND step1.Step_No = 1

WHERE a.Application_Type = 'PROPOSAL';

-- Application Log: CREATE event (all PROPOSAL applications)
INSERT INTO Application_Log (
    Id, Application_Log_Action, Old_Status, New_Status,
    Action_At, Note, Application_Id, Action_By
)
SELECT
    NEWID(),
    'CREATE_PROPOSAL',
    NULL,
    'PENDING',
    a.Create_At,
    N'Tạo hồ sơ đề xuất mới',
    a.Id,
    a.Create_By
FROM Application a
WHERE a.Application_Type = 'PROPOSAL';

-- Application Log: APPROVED / REJECTED event (RD Manager action)
INSERT INTO Application_Log (
    Id, Application_Log_Action, Old_Status, New_Status,
    Action_At, Note, Application_Id, Action_By
)
SELECT
    NEWID(),
    CASE a.Application_Status
        WHEN 'APPROVED' THEN 'APPROVE_PROPOSAL'
        ELSE 'REJECT_PROPOSAL'
    END,
    'PENDING',
    a.Application_Status,
    ap.Approved_At,
    CASE
        WHEN a.Application_Status = 'APPROVED' THEN N'RD Manager phê duyệt hồ sơ đề xuất'
        WHEN a.Application_Status = 'REJECTED' THEN N'RD Manager từ chối hồ sơ đề xuất'
    END,
    a.Id,
    u.Id
FROM Application a
JOIN Approval ap ON ap.Application_Id = a.Id AND ap.Step_No = 1
CROSS JOIN (
    SELECT Id FROM Users WHERE email = 'rd_manager@company.com'
) u
WHERE a.Application_Status IN ('APPROVED','REJECTED');

-- =========================================
-- WAREHOUSE (Kho hàng - Assigned to Inventory Manager)
-- =========================================
DECLARE @ManagerId UNIQUEIDENTIFIER;

-- Targeting Hoàng Văn Bách (Inventory Manager)
SELECT TOP 1 @ManagerId = Id 
FROM Users 
WHERE Email = 'inventory_manager@company.com';

INSERT INTO Warehouse (
    Id,
    Warehouse_Code,
    Warehouse_Name,
    Warehouse_Description,
    Create_At,
    Warehouse_Type,
    Warehouse_Status,
    User_Id
)
SELECT 
    NEWID(),
    v.Warehouse_Code,
    v.Warehouse_Name,
    v.Warehouse_Description,
    @SeedDateTime,
    v.Warehouse_Type,
    'ACTIVE',
    @ManagerId
FROM (
    VALUES 
    (
        'WH-MAT-MAIN', 
        N'Kho Nguyên Liệu Chính', 
        N'Lưu trữ vải (Cotton, Denim, Silk) và phụ liệu. Quản lý trực tiếp bởi Hoàng Văn Bách.', 
        'MATERIAL'
    ),
    (
        'WH-FG-DIST', 
        N'Kho Thành Phẩm & Phân Phối', 
        N'Trung tâm lưu trữ BST Urban, Heritage ready-to-ship. Quản lý: Hoàng Văn Bách.', 
        'PRODUCTION'
    )
) v (Warehouse_Code, Warehouse_Name, Warehouse_Description, Warehouse_Type);

-- =========================================
-- PARTY (Full Ecosystem: Suppliers & Subcontractors)
-- Matches Database Schema: snake_case
-- =========================================
DECLARE @SupplierPartyId1 UNIQUEIDENTIFIER = NEWID();
DECLARE @SupplierPartyId2 UNIQUEIDENTIFIER = NEWID();
DECLARE @SupplierPartyId3 UNIQUEIDENTIFIER = NEWID();
DECLARE @SubPartyId1      UNIQUEIDENTIFIER = NEWID();
DECLARE @SubPartyId2      UNIQUEIDENTIFIER = NEWID();
DECLARE @SubPartyId3      UNIQUEIDENTIFIER = NEWID();

INSERT INTO Party (
    id,
    create_at,
    party_name,
    party_address,
    description,
    party_number_phone,
    party_email,
    party_status,
    party_type
)
VALUES
-- --- SUPPLIERS (Raw Materials & Trims) ---
(
    @SupplierPartyId1,
    '2026-01-15', 
    N'Công ty Dệt lụa Bảo Lộc', 
    N'Phường 2, TP. Bảo Lộc, Lâm Đồng', 
    N'Nhà cung cấp lụa tơ tằm cao cấp cho các dòng sản phẩm Heritage.', 
    '02633864123', 
    'contact@baolocsilk.vn', 
    'ACTIVE', 
    'SUPPLIER'
),
(
    @SupplierPartyId2,
    '2026-01-20', 
    N'Tổng Công ty Dệt May Nam Định', 
    N'Số 5 đường Hòa Xá, TP. Nam Định', 
    N'Cung cấp vải Cotton và Khaki định lượng lớn cho dòng sản phẩm Urban.', 
    '02283849622', 
    'info@natexco.com.vn', 
    'ACTIVE', 
    'SUPPLIER'
),
(
    @SupplierPartyId3,
    '2026-03-01', 
    N'Phụ liệu May mặc YKK Việt Nam', 
    N'KCN Amata, Biên Hòa, Đồng Nai', 
    N'Nhà cung cấp khóa kéo, nút bấm và các chi tiết kim loại tiêu chuẩn quốc tế.', 
    '02513891000', 
    'sales@ykk.com.vn', 
    'ACTIVE', 
    'SUPPLIER'
),

-- --- SUBCONTRACTORS (Garment Processing & Craft) ---
(
    @SubPartyId1,
    '2026-02-10', 
    N'Xưởng May Gia Công Việt Tiến', 
    N'7 Lê Minh Xuân, Quận Tân Bình, TP.HCM', 
    N'Đối tác gia công chuyên các dòng áo sơ mi và Blazer cao cấp.', 
    '02838640800', 
    'production@viettien-sub.com', 
    'ACTIVE', 
    'SUBCONTRACTOR'
),
(
    @SubPartyId2,
    '2026-02-12', 
    N'Xưởng May Xuất Khẩu Thanh Trì', 
    N'KCN Ngọc Hồi, Thanh Trì, Hà Nội', 
    N'Chuyên gia công các dòng quần Jeans và áo khoác (Denim/Nylon).', 
    '02438612345', 
    'factory@thanhtri-garment.vn', 
    'ACTIVE', 
    'SUBCONTRACTOR'
),
(
    @SubPartyId3,
    '2026-03-05', 
    N'Hợp tác xã Thêu ren Quất Động', 
    N'Thường Tín, Hà Nội', 
    N'Đối tác chuyên trách các chi tiết thêu tay thủ công cho dòng sản phẩm Heritage.', 
    '02433852999', 
    'quatdong.embroidery@gmail.com', 
    'ACTIVE', 
    'SUBCONTRACTOR'
);

-- =========================================
-- ITEM (Inventory Master Data)
-- Based on Fabric Categories & Technical Sketches
-- =========================================

-- Ensure Item_Category check constraint matches current enum literals.
DECLARE @ItemCategoryConstraintName SYSNAME;

WHILE 1 = 1
BEGIN
    SELECT TOP 1 @ItemCategoryConstraintName = cc.name
    FROM sys.check_constraints cc
    INNER JOIN sys.tables t ON cc.parent_object_id = t.object_id
    INNER JOIN sys.schemas s ON t.schema_id = s.schema_id
    WHERE s.name = 'dbo'
      AND t.name = 'Item'
      AND cc.definition LIKE '%item_category%';

    IF @ItemCategoryConstraintName IS NULL
        BREAK;

    EXEC('ALTER TABLE dbo.Item DROP CONSTRAINT [' + @ItemCategoryConstraintName + ']');
    SET @ItemCategoryConstraintName = NULL;
END;

UPDATE dbo.Item
SET Item_Category = CASE Item_Category
    WHEN 'RAW_MATERIAL' THEN 'MATERIAL'
    WHEN 'FINISHED_PRODUCT' THEN 'PRODUCT'
    WHEN 'MATERIAL_TEST' THEN 'TEST_MATERIAL'
    WHEN 'PRODUCT_TEST' THEN 'TEST_PRODUCT'
    ELSE Item_Category
END
WHERE Item_Category IN ('RAW_MATERIAL', 'FINISHED_PRODUCT', 'MATERIAL_TEST', 'PRODUCT_TEST');

IF NOT EXISTS (
    SELECT 1
    FROM sys.check_constraints cc
    INNER JOIN sys.tables t ON cc.parent_object_id = t.object_id
    INNER JOIN sys.schemas s ON t.schema_id = s.schema_id
    WHERE s.name = 'dbo'
      AND t.name = 'Item'
      AND cc.name = 'CK_Item_Item_Category'
)
BEGIN
    ALTER TABLE dbo.Item
    ADD CONSTRAINT CK_Item_Item_Category
    CHECK (Item_Category IN ('MATERIAL', 'PRODUCT', 'TEST_MATERIAL', 'TEST_PRODUCT'));
END;

-- 1. RAW MATERIALS (Based on Fabric Categories)
INSERT INTO Item (
    Id,
    Item_Code,
    Item_Name,
    Sku_Code,
    Item_Actual_Description,
    Weighted_Average,
    Total_Inbound_Qty,
    Total_Inbound_Value,
    Quantity,
    Reserved_quantity,
    Last_update,
    Warehouse_Id,
    Item_Category,
    Item_Status
)
SELECT 
    NEWID(),
    'RM-' + fc.Fabric_Category_Code,
    N'Vải ' + fc.Material + ' - ' + fc.Fabric_Category_Name,
    'SKU-RM-' + fc.Fabric_Category_Code,
    N'Nguyên liệu vải cuộn nhập khẩu. ' + fc.Note,
    0.0, -- Initial Weighted Average
    0,   -- Initial Qty
    0.0, -- Initial Value
    (ABS(CHECKSUM(NEWID())) % 500 + 100), -- Qty 100-600 (meters)
    (ABS(CHECKSUM(NEWID())) % 50),        -- Reserved for production
    @SeedDateTime,
    (SELECT TOP 1 Id FROM Warehouse WHERE Warehouse_Type = 'MATERIAL'),
    'MATERIAL',
    'ACTIVE'
FROM Fabric_Category fc
WHERE fc.Material IN ('Cotton', 'Silk', 'Denim', 'Linen');

-- 2. PRODUCTS (Based on Approved Technical Sketches)
INSERT INTO Item (
    Id,
    Item_Code,
    Item_Name,
    Sku_Code,
    Item_Actual_Description,
    Weighted_Average,
    Total_Inbound_Qty,
    Total_Inbound_Value,
    Quantity,
    Reserved_quantity,
    Last_update,
    Warehouse_Id,
    Item_Category,
    Item_Status
)
SELECT 
    NEWID(),
    'FP-' + LEFT(REPLACE(CAST(ts.Id AS NVARCHAR(36)), '-', ''), 8),
    REPLACE(ts.Technical_Sketch_Name, N'Bản vẽ kỹ thuật - ', ''),
    'SKU-FP-' + LEFT(ts.Technical_Sketch_Name, 3) + '-' + CAST(ts.Version_No AS NVARCHAR),
    N'Sản phẩm hoàn thiện từ hồ sơ kỹ thuật: ' + ts.Technical_Sketch_Name + N'. Tiêu chuẩn: ' + ts.Qualify,
    0.0,
    0,
    0.0,
    (ABS(CHECKSUM(NEWID())) % 100 + 20), -- Qty 20-120 (pieces)
    (ABS(CHECKSUM(NEWID())) % 10),       -- Reserved for sales orders
    @SeedDateTime,
    (SELECT TOP 1 Id FROM Warehouse WHERE Warehouse_Type = 'PRODUCTION'),
    'PRODUCT',
    'ACTIVE'
FROM Technical_Sketch ts
WHERE ts.Sketch_Status = 'APPROVED';

-- =========================================
-- STOCK seeded directly on Item (Quantity/Reserved_quantity/Warehouse_Id)
-- =========================================

-- =========================================
-- SUPPLIER & SUBCONTRACTOR (Vendor Master Records)
-- Required by Record entity (separate from Party table)
-- =========================================

DECLARE @SupplierId1  UNIQUEIDENTIFIER = NEWID();
DECLARE @SupplierId2  UNIQUEIDENTIFIER = NEWID();
DECLARE @SupplierId3  UNIQUEIDENTIFIER = NEWID();
DECLARE @SubId1       UNIQUEIDENTIFIER = NEWID();
DECLARE @SubId2       UNIQUEIDENTIFIER = NEWID();
DECLARE @SubId3       UNIQUEIDENTIFIER = NEWID();

INSERT INTO Supplier (
    Id, Supplier_Name, Supplier_Address, supplier_number_phone,
    Create_at, Supplier_Description, Tax_Id,
    Contact_Person_Name, Contact_Person_Email, Contact_Person_Phone,
    Service_Category, Legal_Documents, Performance_Rating, Supplier_Status, Party_Id
)
VALUES
(
    @SupplierId1,
    N'Công ty Dệt lụa Bảo Lộc',
    N'Phường 2, TP. Bảo Lộc, Lâm Đồng',
    '02633864123',
    '2026-01-15',
    N'Nhà cung cấp lụa tơ tằm cao cấp cho các dòng sản phẩm Heritage.',
    '3300386912',
    N'Nguyễn Văn Hùng',
    'contact@baolocsilk.vn',
    '0987654321',
    N'Vải lụa tơ tằm',
    N'GPKD số 3300386912 – Sở KHĐT Lâm Đồng',
    4.5,
    'ACTIVE',
    @SupplierPartyId1
),
(
    @SupplierId2,
    N'Tổng Công ty Dệt May Nam Định',
    N'Số 5 đường Hòa Xá, TP. Nam Định',
    '02283849622',
    '2026-01-20',
    N'Cung cấp vải Cotton, Denim và Linen định lượng lớn cho dòng Urban.',
    '0600233084',
    N'Trần Minh Khoa',
    'info@natexco.com.vn',
    '0912345678',
    N'Vải Cotton, Denim, Linen',
    N'GPKD số 0600233084 – Sở KHĐT Nam Định',
    4.2,
    'ACTIVE',
    @SupplierPartyId2
),
(
    @SupplierId3,
    N'Phụ liệu May mặc YKK Việt Nam',
    N'KCN Amata, Biên Hòa, Đồng Nai',
    '02513891000',
    '2026-03-01',
    N'Nhà cung cấp khóa kéo, nút bấm và các chi tiết kim loại tiêu chuẩn quốc tế.',
    '3600239481',
    N'Vũ Thu Trang',
    'sales@ykk.com.vn',
    '0905123456',
    N'Khóa kéo, nút, phụ liệu kim loại',
    N'GPKD số 3600239481 – Sở KHĐT Đồng Nai',
    4.4,
    'ACTIVE',
    @SupplierPartyId3
);

INSERT INTO Subcontractor (
    Id, Subcontractor_Name, Subcontractor_Address, subcontractor_number_phone,
    Subcontractor_Description, Create_At, Tax_Id,
    Contact_Person_Name, Contact_Person_Email, Contact_Person_Phone,
    Service_Category, Legal_Documents, Performance_Rating, Subcontractor_Status, Party_Id
)
VALUES
(
    @SubId1,
    N'Xưởng May Gia Công Việt Tiến',
    N'7 Lê Minh Xuân, Quận Tân Bình, TP.HCM',
    '02838640800',
    N'Đối tác gia công chuyên các dòng áo sơ mi và Blazer cao cấp.',
    '2026-02-10',
    '0300589382',
    N'Lê Thị Mai',
    'production@viettien-sub.com',
    '0938112233',
    N'Gia công may mặc cao cấp',
    N'HĐ dịch vụ VT-2026-001 – Xưởng Việt Tiến',
    4.3,
    'ACTIVE',
    @SubPartyId1
),
(
    @SubId2,
    N'Xưởng May Xuất Khẩu Thanh Trì',
    N'KCN Ngọc Hồi, Thanh Trì, Hà Nội',
    '02438612345',
    N'Chuyên gia công các dòng quần Jeans và áo khoác (Denim/Nylon).',
    '2026-02-12',
    '0100100898',
    N'Phạm Đức Thịnh',
    'factory@thanhtri-garment.vn',
    '0966778899',
    N'Gia công Jeans và áo khoác',
    N'HĐ dịch vụ TT-2026-001 – Thanh Trì Garment',
    4.0,
    'ACTIVE',
    @SubPartyId2
),
(
    @SubId3,
    N'Hợp tác xã Thêu ren Quất Động',
    N'Thường Tín, Hà Nội',
    '02433852999',
    N'Đối tác chuyên trách các chi tiết thêu tay thủ công cho dòng sản phẩm Heritage.',
    '2026-03-05',
    '0107691823',
    N'Nguyễn Thị Hương',
    'quatdong.embroidery@gmail.com',
    '0911223344',
    N'Thêu ren và hoàn thiện chi tiết thủ công',
    N'HĐ gia công QD-2026-001 – HTX Quất Động',
    4.1,
    'ACTIVE',
    @SubPartyId3
);

-- =========================================
-- PROCUREMENT FLOW (Record → SoftGrn → QC → HardGrn)
-- Happy case: all items pass QC, no failed quantity
-- =========================================

DECLARE @InvManagerId   UNIQUEIDENTIFIER;
DECLARE @MatWhId        UNIQUEIDENTIFIER;
DECLARE @ProdWhId       UNIQUEIDENTIFIER;
DECLARE @InventoryFlowBase DATETIME = DATEADD(MINUTE, 1, DATEADD(DAY, 9, @SeedDateTime));

SELECT @InvManagerId = Id FROM Users WHERE Email = 'inventory_manager@company.com';
SELECT TOP 1 @MatWhId  = Id FROM Warehouse WHERE Warehouse_Type = 'MATERIAL';
SELECT TOP 1 @ProdWhId = Id FROM Warehouse WHERE Warehouse_Type = 'PRODUCTION';

-- Guarantee every procurement fabric has at least one TSF entry
-- (TSF insert above uses random sampling, so Cotton/Silk may be missing)
INSERT INTO Technical_Sketch_Fabric (Id, Technical_Sketch_Id, Fabric_Category_Id, Qualify, Quantity, Unit, Note)
SELECT
    NEWID(),
    (SELECT TOP 1 ts.Id FROM Technical_Sketch ts WHERE ts.Sketch_Status = 'APPROVED' ORDER BY ts.Id),
    fc.Id,
    CASE
        WHEN fc.Material = 'Cotton' THEN N'Độ co rút < 3%, Độ bền màu cấp 4, Không xù lông.'
        WHEN fc.Material = 'Silk'   THEN N'Độ bóng bề mặt đồng nhất, Không lỗi dệt ngang, Định lượng 12-14 momme.'
        WHEN fc.Material = 'Denim'  THEN N'Trọng lượng 12oz, Độ bền kéo đứt cao, Độ ra màu trong mức cho phép.'
        WHEN fc.Material = 'Linen'  THEN N'Mật độ sợi dọc/ngang chuẩn, Không lẫn tạp chất thực tế quá 1%.'
    END,
    1.5,
    N'mét',
    N'Tự động tạo để đảm bảo liên kết bản kỹ thuật – nguyên liệu cho nhập kho'
FROM Fabric_Category fc
WHERE fc.Material IN ('Cotton', 'Silk', 'Denim', 'Linen')
  AND NOT EXISTS (
      SELECT 1 FROM Technical_Sketch_Fabric tsf WHERE tsf.Fabric_Category_Id = fc.Id
  );

-- ==============================================
-- FLOW A: TEST MATERIAL (Cotton & Silk, small batch)
-- Supplier: Bảo Lộc Silk
-- No HardGRN for test material
-- ==============================================

-- Shared sketch variables (resolved once, used across all flows)
DECLARE @SketchIdA UNIQUEIDENTIFIER;
DECLARE @SketchIdB UNIQUEIDENTIFIER;
DECLARE @SketchIdP UNIQUEIDENTIFIER;

SELECT TOP 1 @SketchIdA = ts.Id
FROM Technical_Sketch ts
JOIN Technical_Sketch_Fabric tsf ON tsf.Technical_Sketch_Id = ts.Id
JOIN Fabric_Category fc ON fc.Id = tsf.Fabric_Category_Id
WHERE fc.Material IN ('Cotton', 'Silk')
  AND ts.Sketch_Status = 'APPROVED'
ORDER BY ts.Id;
IF @SketchIdA IS NULL
    SELECT TOP 1 @SketchIdA = ts.Id FROM Technical_Sketch ts WHERE ts.Sketch_Status = 'APPROVED' ORDER BY ts.Id;

SELECT TOP 1 @SketchIdB = ts.Id
FROM Technical_Sketch ts
JOIN Technical_Sketch_Fabric tsf ON tsf.Technical_Sketch_Id = ts.Id
JOIN Fabric_Category fc ON fc.Id = tsf.Fabric_Category_Id
WHERE fc.Material IN ('Denim', 'Linen')
  AND ts.Sketch_Status = 'APPROVED'
ORDER BY ts.Id;
IF @SketchIdB IS NULL SET @SketchIdB = @SketchIdA;

SELECT TOP 1 @SketchIdP = ts.Id
FROM Technical_Sketch ts
WHERE ts.Sketch_Status = 'APPROVED'
ORDER BY ts.Id;

-- FLOW A variables
DECLARE @TstRecApp  UNIQUEIDENTIFIER = NEWID();
DECLARE @TstRec     UNIQUEIDENTIFIER = NEWID();
DECLARE @TstSgApp   UNIQUEIDENTIFIER = NEWID();
DECLARE @TstSg      UNIQUEIDENTIFIER = NEWID();
DECLARE @TstQcApp   UNIQUEIDENTIFIER = NEWID();
DECLARE @TstQc      UNIQUEIDENTIFIER = NEWID();
DECLARE @TstRoApp   UNIQUEIDENTIFIER = NEWID();
DECLARE @TstRoId    UNIQUEIDENTIFIER = NEWID();
DECLARE @TstRoSgApp UNIQUEIDENTIFIER = NEWID();
DECLARE @TstRoSg    UNIQUEIDENTIFIER = NEWID();
DECLARE @TstRoQcApp UNIQUEIDENTIFIER = NEWID();
DECLARE @TstRoQc    UNIQUEIDENTIFIER = NEWID();

-- A.1 Record (test material, MATERIAL, no Outbound_Note_Id)
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @TstRecApp,
    N'Biên bản nhập nguyên liệu mẫu – Cotton & Silk',
    DATEADD(HOUR, 0, @InventoryFlowBase),
    'RECORD', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Record (Id, Record_Type, Record_Item_Category, Application_Id, Supplier_Id, Subcontractor_Id, Sketch_Id, Outbound_Note_Id)
VALUES (@TstRec, 'CONTRACT', 'TEST_MATERIAL', @TstRecApp, @SupplierId1, NULL, @SketchIdA, NULL);

-- A.2 SoftGRN (Cotton 20 + Silk 20)
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @TstSgApp,
    N'Soft GRN – Nhập kho nguyên liệu mẫu Cotton & Silk',
    DATEADD(HOUR, 2, @InventoryFlowBase),
    'SOFT_GRN', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Soft_Grn (Id, Application_Id, Record_Id)
VALUES (@TstSg, @TstSgApp, @TstRec);

INSERT INTO Soft_Grn_Import_Line (
    Id, Imported_Quantity, Unit_Price,
    Item_Code, Item_Name, Sku_Code, Item_Category,
    Fabric_Category_Sketch_Id, Sketch_Id,
    Soft_Grn_Id, Item_Id, Warehouse_Id
)
SELECT
    NEWID(),
    20,
    85000.0,
    i.Item_Code, i.Item_Name, i.Sku_Code,
    'MATERIAL',
    CAST(tsf.Id AS NVARCHAR(36)),
    NULL,
    @TstSg, i.Id, @MatWhId
FROM Item i
JOIN Fabric_Category fc ON i.Item_Code = 'RM-' + fc.Fabric_Category_Code
OUTER APPLY (
    SELECT TOP 1 tsfx.Id
    FROM Technical_Sketch_Fabric tsfx
    WHERE tsfx.Fabric_Category_Id = fc.Id
) AS tsf
WHERE i.Item_Category = 'MATERIAL'
  AND fc.Material IN ('Cotton', 'Silk');

-- A.3 QC – partial fail: Cotton 5/20 fail, error_rate=0.12, FAIL
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @TstQcApp,
    N'QC – Kiểm tra nguyên liệu mẫu Cotton & Silk',
    DATEADD(HOUR, 4, @InventoryFlowBase),
    'QC', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Qc (Id, QC_Name, Proposal_description, Description, Error_rate, Result, Type, Application_Id, Soft_Grn_Id)
VALUES (
    @TstQc,
    N'QC – Cotton & Silk mẫu (có lỗi)',
    N'Kiểm tra chất lượng lô nguyên liệu mẫu Cotton và Silk',
    N'Vải Cotton có 5/20 lỗi màu; Silk đạt toàn bộ',
    0.12, 'FAIL', 'MATERIAL',
    @TstQcApp, @TstSg
);

INSERT INTO Qc_Item (Id, QC_Id, Item_Name, Note, Is_Passed, Type)
SELECT
    NEWID(), @TstQc, sil.Item_Name,
    N'{"imp":20'
        + CASE WHEN sil.Item_Name LIKE N'%Cotton%'
               THEN N',"pass":15,"fail":5'
               ELSE N',"pass":20,"fail":0' END
        + N',"code":"' + ISNULL(sil.Item_Code, '') + N'"'
        + N',"sku":"'  + ISNULL(sil.Sku_Code, '')  + N'"'
        + CASE WHEN sil.Fabric_Category_Sketch_Id IS NOT NULL
               THEN N',"fcs":"' + sil.Fabric_Category_Sketch_Id + N'"'
               ELSE N'' END
        + N'}',
    CASE WHEN sil.Item_Name LIKE N'%Cotton%' THEN 0 ELSE 1 END,
    'MATERIAL'
FROM Soft_Grn_Import_Line sil
WHERE sil.Soft_Grn_Id = @TstSg;

-- A.4 RO (no HardGRN for test material)
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @TstRoApp,
    N'Đơn bù hàng – Vải Cotton mẫu (5 cuộn lỗi)',
    DATEADD(HOUR, 6, @InventoryFlowBase),
    'RO', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Replacement_Order (Id, Application_Id, QC_Id)
VALUES (@TstRoId, @TstRoApp, @TstQc);

-- A.5 Replacement SoftGRN (Cotton 5) – via Replacement_Order_Id, NOT Record_Id
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @TstRoSgApp,
    N'Soft GRN – Bù lô Cotton mẫu (5 cuộn)',
    DATEADD(HOUR, 8, @InventoryFlowBase),
    'SOFT_GRN', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Soft_Grn (Id, Application_Id, Replacement_Order_Id)
VALUES (@TstRoSg, @TstRoSgApp, @TstRoId);

INSERT INTO Soft_Grn_Import_Line (
    Id, Imported_Quantity, Unit_Price,
    Item_Code, Item_Name, Sku_Code, Item_Category,
    Fabric_Category_Sketch_Id, Sketch_Id,
    Soft_Grn_Id, Item_Id, Warehouse_Id
)
SELECT
    NEWID(),
    5,
    85000.0,
    i.Item_Code, i.Item_Name, i.Sku_Code,
    'MATERIAL',
    CAST(tsf.Id AS NVARCHAR(36)),
    NULL,
    @TstRoSg, i.Id, @MatWhId
FROM Item i
JOIN Fabric_Category fc ON i.Item_Code = 'RM-' + fc.Fabric_Category_Code
OUTER APPLY (
    SELECT TOP 1 tsfx.Id
    FROM Technical_Sketch_Fabric tsfx
    WHERE tsfx.Fabric_Category_Id = fc.Id
) AS tsf
WHERE i.Item_Category = 'MATERIAL'
  AND fc.Material = 'Cotton';

-- A.6 Replacement QC (PASS) – no HardGRN for test material
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @TstRoQcApp,
    N'QC – Kiểm tra lô bù Cotton mẫu (đạt)',
    DATEADD(HOUR, 10, @InventoryFlowBase),
    'QC', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Qc (Id, QC_Name, Proposal_description, Description, Error_rate, Result, Type, Application_Id, Soft_Grn_Id)
VALUES (
    @TstRoQc,
    N'QC – Cotton mẫu lô bù (đạt)',
    N'Kiểm tra 5 cuộn Cotton bù',
    N'Lô bù đạt toàn bộ',
    0.0, 'PASS', 'MATERIAL',
    @TstRoQcApp, @TstRoSg
);

INSERT INTO Qc_Item (Id, QC_Id, Item_Name, Note, Is_Passed, Type)
SELECT
    NEWID(), @TstRoQc, sil.Item_Name,
    N'{"imp":5,"pass":5,"fail":0'
        + N',"code":"' + ISNULL(sil.Item_Code, '') + N'"'
        + N',"sku":"'  + ISNULL(sil.Sku_Code, '')  + N'"'
        + CASE WHEN sil.Fabric_Category_Sketch_Id IS NOT NULL
               THEN N',"fcs":"' + sil.Fabric_Category_Sketch_Id + N'"'
               ELSE N'' END
        + N'}',
    1,
    'MATERIAL'
FROM Soft_Grn_Import_Line sil
WHERE sil.Soft_Grn_Id = @TstRoSg;
-- (no HardGRN for test material replacement)

-- ==============================================
-- FLOW A-OUT: EXPORT TEST MATERIAL
-- Hard_Grn_Id = NULL (test material, no HardGRN)
-- ==============================================
DECLARE @TstOnApp UNIQUEIDENTIFIER = NEWID();
DECLARE @TstOnId  UNIQUEIDENTIFIER = NEWID();

INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @TstOnApp,
    N'Đơn xuất kho nguyên liệu mẫu',
    DATEADD(HOUR, 12, @InventoryFlowBase),
    'OUTBOUND_NOTE', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Outbound_Note (Id, Note, Outbound_Item_Category, Application_Id, Hard_Grn_Id, QC_Id)
VALUES (
    @TstOnId,
    N'Xuất nguyên liệu mẫu Cotton & Silk cho sản xuất thử.',
    'TEST_MATERIAL',
    @TstOnApp,
    NULL,
    @TstRoQc
);

INSERT INTO Item_Outbound (Id, Old_Qty, Exported_Qty, Outbound_Note_Id, Item_Id)
SELECT
    NEWID(),
    ISNULL(i.Quantity, 0),
    CASE WHEN ISNULL(i.Quantity, 0) >= 5 THEN 5 ELSE ISNULL(i.Quantity, 0) END,
    @TstOnId,
    i.Id
FROM Item i
JOIN Fabric_Category fc ON i.Item_Code = 'RM-' + fc.Fabric_Category_Code
WHERE i.Item_Category = 'MATERIAL'
  AND i.Warehouse_Id = @MatWhId
  AND fc.Material IN ('Cotton', 'Silk')
  AND ISNULL(i.Quantity, 0) > 0;

-- ==============================================
-- FLOW B: SAMPLE PRODUCT (PRODUCT, small batch)
-- Subcontractor: Việt Tiến
-- Linked to test-material outbound note (@TstOnId)
-- No HardGRN for sample product
-- ==============================================
DECLARE @SmpRecApp  UNIQUEIDENTIFIER = NEWID();
DECLARE @SmpRec     UNIQUEIDENTIFIER = NEWID();
DECLARE @SmpSgApp   UNIQUEIDENTIFIER = NEWID();
DECLARE @SmpSg      UNIQUEIDENTIFIER = NEWID();
DECLARE @SmpQcApp   UNIQUEIDENTIFIER = NEWID();
DECLARE @SmpQc      UNIQUEIDENTIFIER = NEWID();
DECLARE @SmpRoApp   UNIQUEIDENTIFIER = NEWID();
DECLARE @SmpRoId    UNIQUEIDENTIFIER = NEWID();
DECLARE @SmpRoSgApp UNIQUEIDENTIFIER = NEWID();
DECLARE @SmpRoSg    UNIQUEIDENTIFIER = NEWID();
DECLARE @SmpRoQcApp UNIQUEIDENTIFIER = NEWID();
DECLARE @SmpRoQc    UNIQUEIDENTIFIER = NEWID();

-- B.1 Record (sample product, PRODUCT, linked to test-material outbound)
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @SmpRecApp,
    N'Biên bản nhập thành phẩm mẫu – gia công Việt Tiến',
    DATEADD(HOUR, 14, @InventoryFlowBase),
    'RECORD', 'APPROVED',
    @InvManagerId, @ProdWhId
);

INSERT INTO Record (Id, Record_Type, Record_Item_Category, Application_Id, Supplier_Id, Subcontractor_Id, Sketch_Id, Outbound_Note_Id)
VALUES (@SmpRec, 'QTTU', 'TEST_PRODUCT', @SmpRecApp, NULL, @SubId1, @SketchIdP, @TstOnId);

-- B.2 SoftGRN (TOP 2 PRODUCT items, qty 10 each)
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @SmpSgApp,
    N'Soft GRN – Nhập kho thành phẩm mẫu',
    DATEADD(HOUR, 16, @InventoryFlowBase),
    'SOFT_GRN', 'APPROVED',
    @InvManagerId, @ProdWhId
);

INSERT INTO Soft_Grn (Id, Application_Id, Record_Id)
VALUES (@SmpSg, @SmpSgApp, @SmpRec);

INSERT INTO Soft_Grn_Import_Line (
    Id, Imported_Quantity, Unit_Price,
    Item_Code, Item_Name, Sku_Code, Item_Category,
    Fabric_Category_Sketch_Id, Sketch_Id,
    Soft_Grn_Id, Item_Id, Warehouse_Id
)
SELECT TOP 2
    NEWID(),
    10,
    450000.0,
    i.Item_Code, i.Item_Name, i.Sku_Code,
    'PRODUCT',
    NULL,
    CAST(@SketchIdP AS NVARCHAR(36)),
    @SmpSg, i.Id, @ProdWhId
FROM Item i
WHERE i.Item_Category = 'PRODUCT'
ORDER BY i.Item_Code;

-- B.3 QC – partial fail: first item 2/10 fail, error_rate=0.10, FAIL
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @SmpQcApp,
    N'QC – Kiểm tra thành phẩm mẫu',
    DATEADD(HOUR, 18, @InventoryFlowBase),
    'QC', 'APPROVED',
    @InvManagerId, @ProdWhId
);

INSERT INTO Qc (Id, QC_Name, Proposal_description, Description, Error_rate, Result, Type, Application_Id, Soft_Grn_Id)
VALUES (
    @SmpQc,
    N'QC – Thành phẩm mẫu (có lỗi)',
    N'Kiểm tra lô thành phẩm mẫu từ Việt Tiến',
    N'Sản phẩm đầu tiên có 2/10 lỗi kỹ thuật; sản phẩm còn lại đạt',
    0.10, 'FAIL', 'PRODUCT',
    @SmpQcApp, @SmpSg
);

INSERT INTO Qc_Item (Id, QC_Id, Item_Name, Note, Is_Passed, Type)
SELECT
    NEWID(), @SmpQc, sil.Item_Name,
    N'{"imp":10'
        + CASE WHEN ROW_NUMBER() OVER (ORDER BY sil.Item_Code) = 1
               THEN N',"pass":8,"fail":2'
               ELSE N',"pass":10,"fail":0' END
        + N',"code":"' + ISNULL(sil.Item_Code, '') + N'"'
        + N',"sku":"'  + ISNULL(sil.Sku_Code, '')  + N'"'
        + CASE WHEN sil.Sketch_Id IS NOT NULL
               THEN N',"sid":"' + sil.Sketch_Id + N'"'
               ELSE N'' END
        + N'}',
    CASE WHEN ROW_NUMBER() OVER (ORDER BY sil.Item_Code) = 1 THEN 0 ELSE 1 END,
    'PRODUCT'
FROM Soft_Grn_Import_Line sil
WHERE sil.Soft_Grn_Id = @SmpSg;

-- B.4 RO (no HardGRN for sample product)
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @SmpRoApp,
    N'Đơn bù hàng – Thành phẩm mẫu (2 sản phẩm lỗi)',
    DATEADD(HOUR, 20, @InventoryFlowBase),
    'RO', 'APPROVED',
    @InvManagerId, @ProdWhId
);

INSERT INTO Replacement_Order (Id, Application_Id, QC_Id)
VALUES (@SmpRoId, @SmpRoApp, @SmpQc);

-- B.5 Replacement SoftGRN (first item, qty 2) – via Replacement_Order_Id
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @SmpRoSgApp,
    N'Soft GRN – Bù thành phẩm mẫu (2 sản phẩm)',
    DATEADD(HOUR, 22, @InventoryFlowBase),
    'SOFT_GRN', 'APPROVED',
    @InvManagerId, @ProdWhId
);

INSERT INTO Soft_Grn (Id, Application_Id, Replacement_Order_Id)
VALUES (@SmpRoSg, @SmpRoSgApp, @SmpRoId);

INSERT INTO Soft_Grn_Import_Line (
    Id, Imported_Quantity, Unit_Price,
    Item_Code, Item_Name, Sku_Code, Item_Category,
    Fabric_Category_Sketch_Id, Sketch_Id,
    Soft_Grn_Id, Item_Id, Warehouse_Id
)
SELECT TOP 1
    NEWID(),
    2,
    450000.0,
    i.Item_Code, i.Item_Name, i.Sku_Code,
    'PRODUCT',
    NULL,
    CAST(@SketchIdP AS NVARCHAR(36)),
    @SmpRoSg, i.Id, @ProdWhId
FROM Item i
WHERE i.Item_Category = 'PRODUCT'
ORDER BY i.Item_Code;

-- B.6 Replacement QC (PASS) – no HardGRN for sample product
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @SmpRoQcApp,
    N'QC – Kiểm tra lô bù thành phẩm mẫu (đạt)',
    DATEADD(HOUR, 24, @InventoryFlowBase),
    'QC', 'APPROVED',
    @InvManagerId, @ProdWhId
);

INSERT INTO Qc (Id, QC_Name, Proposal_description, Description, Error_rate, Result, Type, Application_Id, Soft_Grn_Id)
VALUES (
    @SmpRoQc,
    N'QC – Thành phẩm mẫu lô bù (đạt)',
    N'Kiểm tra 2 sản phẩm mẫu bù',
    N'Lô bù đạt toàn bộ',
    0.0, 'PASS', 'PRODUCT',
    @SmpRoQcApp, @SmpRoSg
);

INSERT INTO Qc_Item (Id, QC_Id, Item_Name, Note, Is_Passed, Type)
SELECT
    NEWID(), @SmpRoQc, sil.Item_Name,
    N'{"imp":2,"pass":2,"fail":0'
        + N',"code":"' + ISNULL(sil.Item_Code, '') + N'"'
        + N',"sku":"'  + ISNULL(sil.Sku_Code, '')  + N'"'
        + CASE WHEN sil.Sketch_Id IS NOT NULL
               THEN N',"sid":"' + sil.Sketch_Id + N'"'
               ELSE N'' END
        + N'}',
    1,
    'PRODUCT'
FROM Soft_Grn_Import_Line sil
WHERE sil.Soft_Grn_Id = @SmpRoSg;
-- (no HardGRN for sample product replacement)

-- ==============================================
-- FLOW B-OUT: EXPORT SAMPLE PRODUCT
-- Hard_Grn_Id = NULL (sample product, no HardGRN)
-- ==============================================
DECLARE @SmpOnApp UNIQUEIDENTIFIER = NEWID();
DECLARE @SmpOnId  UNIQUEIDENTIFIER = NEWID();

INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @SmpOnApp,
    N'Đơn xuất kho thành phẩm mẫu',
    DATEADD(HOUR, 26, @InventoryFlowBase),
    'OUTBOUND_NOTE', 'APPROVED',
    @InvManagerId, @ProdWhId
);

INSERT INTO Outbound_Note (Id, Note, Outbound_Item_Category, Application_Id, Hard_Grn_Id, QC_Id)
VALUES (
    @SmpOnId,
    N'Xuất thành phẩm mẫu cho đánh giá chất lượng.',
    'PRODUCT',
    @SmpOnApp,
    NULL,
    NULL
);

INSERT INTO Item_Outbound (Id, Old_Qty, Exported_Qty, Outbound_Note_Id, Item_Id)
SELECT TOP 2
    NEWID(),
    ISNULL(i.Quantity, 0),
    CASE WHEN ISNULL(i.Quantity, 0) >= 3 THEN 3 ELSE ISNULL(i.Quantity, 0) END,
    @SmpOnId,
    i.Id
FROM Item i
WHERE i.Item_Category = 'PRODUCT'
  AND i.Warehouse_Id = @ProdWhId
  AND ISNULL(i.Quantity, 0) > 0
ORDER BY i.Item_Code;

-- ==============================================
-- FLOW C1: MAIN MATERIAL – Cotton & Silk (large batch)
-- Supplier: Bảo Lộc Silk
-- HardGRN for passed quantity + replacement HardGRN
-- ==============================================
DECLARE @MatRecApp1  UNIQUEIDENTIFIER = NEWID();
DECLARE @MatRec1     UNIQUEIDENTIFIER = NEWID();
DECLARE @MatSgApp1   UNIQUEIDENTIFIER = NEWID();
DECLARE @MatSg1      UNIQUEIDENTIFIER = NEWID();
DECLARE @MatQcApp1   UNIQUEIDENTIFIER = NEWID();
DECLARE @MatQc1      UNIQUEIDENTIFIER = NEWID();
DECLARE @MatHgAppa1  UNIQUEIDENTIFIER = NEWID();
DECLARE @MatHga1     UNIQUEIDENTIFIER = NEWID();
DECLARE @MatRoApp1   UNIQUEIDENTIFIER = NEWID();
DECLARE @MatRoId1    UNIQUEIDENTIFIER = NEWID();
DECLARE @MatRoSgApp1 UNIQUEIDENTIFIER = NEWID();
DECLARE @MatRoSg1    UNIQUEIDENTIFIER = NEWID();
DECLARE @MatRoQcApp1 UNIQUEIDENTIFIER = NEWID();
DECLARE @MatRoQc1    UNIQUEIDENTIFIER = NEWID();
DECLARE @MatRoHgApp1 UNIQUEIDENTIFIER = NEWID();
DECLARE @MatRoHg1    UNIQUEIDENTIFIER = NEWID();

-- C1.1 Record (main Cotton/Silk, MATERIAL)
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @MatRecApp1,
    N'Biên bản nhập nguyên liệu chính – Cotton & Silk',
    DATEADD(HOUR, 28, @InventoryFlowBase),
    'RECORD', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Record (Id, Record_Type, Record_Item_Category, Application_Id, Supplier_Id, Subcontractor_Id, Sketch_Id, Outbound_Note_Id)
VALUES (@MatRec1, 'CONTRACT', 'MATERIAL', @MatRecApp1, @SupplierId1, NULL, @SketchIdA, NULL);

-- C1.2 SoftGRN (Cotton 200 + Silk 200)
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @MatSgApp1,
    N'Soft GRN – Nhập kho Cotton & Silk chính lần 1',
    DATEADD(HOUR, 30, @InventoryFlowBase),
    'SOFT_GRN', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Soft_Grn (Id, Application_Id, Record_Id)
VALUES (@MatSg1, @MatSgApp1, @MatRec1);

INSERT INTO Soft_Grn_Import_Line (
    Id, Imported_Quantity, Unit_Price,
    Item_Code, Item_Name, Sku_Code, Item_Category,
    Fabric_Category_Sketch_Id, Sketch_Id,
    Soft_Grn_Id, Item_Id, Warehouse_Id
)
SELECT
    NEWID(),
    200,
    85000.0,
    i.Item_Code, i.Item_Name, i.Sku_Code,
    'MATERIAL',
    CAST(tsf.Id AS NVARCHAR(36)),
    NULL,
    @MatSg1, i.Id, @MatWhId
FROM Item i
JOIN Fabric_Category fc ON i.Item_Code = 'RM-' + fc.Fabric_Category_Code
OUTER APPLY (
    SELECT TOP 1 tsfx.Id
    FROM Technical_Sketch_Fabric tsfx
    WHERE tsfx.Fabric_Category_Id = fc.Id
) AS tsf
WHERE i.Item_Category = 'MATERIAL'
  AND fc.Material IN ('Cotton', 'Silk');

-- C1.3 QC – partial fail: Cotton 50/200 fail, Silk 200/200 pass, error_rate=0.12, FAIL
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @MatQcApp1,
    N'QC – Kiểm tra Cotton & Silk chính lần 1',
    DATEADD(HOUR, 32, @InventoryFlowBase),
    'QC', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Qc (Id, QC_Name, Proposal_description, Description, Error_rate, Result, Type, Application_Id, Soft_Grn_Id)
VALUES (
    @MatQc1,
    N'QC – Cotton & Silk chính lần 1 (có lỗi)',
    N'Kiểm tra chất lượng lô Cotton & Silk nhập chính lần 1',
    N'Cotton có 50/200 lỗi màu; Silk đạt toàn bộ 200/200',
    0.12, 'FAIL', 'MATERIAL',
    @MatQcApp1, @MatSg1
);

INSERT INTO Qc_Item (Id, QC_Id, Item_Name, Note, Is_Passed, Type)
SELECT
    NEWID(), @MatQc1, sil.Item_Name,
    N'{"imp":200'
        + CASE WHEN sil.Item_Name LIKE N'%Cotton%'
               THEN N',"pass":150,"fail":50'
               ELSE N',"pass":200,"fail":0' END
        + N',"code":"' + ISNULL(sil.Item_Code, '') + N'"'
        + N',"sku":"'  + ISNULL(sil.Sku_Code, '')  + N'"'
        + CASE WHEN sil.Fabric_Category_Sketch_Id IS NOT NULL
               THEN N',"fcs":"' + sil.Fabric_Category_Sketch_Id + N'"'
               ELSE N'' END
        + N'}',
    CASE WHEN sil.Item_Name LIKE N'%Cotton%' THEN 0 ELSE 1 END,
    'MATERIAL'
FROM Soft_Grn_Import_Line sil
WHERE sil.Soft_Grn_Id = @MatSg1;

-- C1.4 HardGRN for passed quantity (Cotton 150 + Silk 200)
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @MatHgAppa1,
    N'Hard GRN – Xác nhận nhập kho phần đạt QC C1 (Cotton 150 + Silk 200)',
    DATEADD(HOUR, 33, @InventoryFlowBase),
    'HARD_GRN', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Hard_Grn (Id, Application_Id, QC_Id)
VALUES (@MatHga1, @MatHgAppa1, @MatQc1);

-- C1.5 RO (Cotton 50 failed)
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @MatRoApp1,
    N'Đơn bù hàng – Vải Cotton chính lần 1 (50 cuộn lỗi)',
    DATEADD(HOUR, 34, @InventoryFlowBase),
    'RO', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Replacement_Order (Id, Application_Id, QC_Id)
VALUES (@MatRoId1, @MatRoApp1, @MatQc1);

-- C1.6 Replacement SoftGRN (Cotton 50) – via Replacement_Order_Id
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @MatRoSgApp1,
    N'Soft GRN – Bù lô Cotton chính (50 cuộn)',
    DATEADD(HOUR, 36, @InventoryFlowBase),
    'SOFT_GRN', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Soft_Grn (Id, Application_Id, Replacement_Order_Id)
VALUES (@MatRoSg1, @MatRoSgApp1, @MatRoId1);

INSERT INTO Soft_Grn_Import_Line (
    Id, Imported_Quantity, Unit_Price,
    Item_Code, Item_Name, Sku_Code, Item_Category,
    Fabric_Category_Sketch_Id, Sketch_Id,
    Soft_Grn_Id, Item_Id, Warehouse_Id
)
SELECT
    NEWID(),
    50,
    85000.0,
    i.Item_Code, i.Item_Name, i.Sku_Code,
    'MATERIAL',
    CAST(tsf.Id AS NVARCHAR(36)),
    NULL,
    @MatRoSg1, i.Id, @MatWhId
FROM Item i
JOIN Fabric_Category fc ON i.Item_Code = 'RM-' + fc.Fabric_Category_Code
OUTER APPLY (
    SELECT TOP 1 tsfx.Id
    FROM Technical_Sketch_Fabric tsfx
    WHERE tsfx.Fabric_Category_Id = fc.Id
) AS tsf
WHERE i.Item_Category = 'MATERIAL'
  AND fc.Material = 'Cotton';

-- C1.7 Replacement QC (PASS)
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @MatRoQcApp1,
    N'QC – Kiểm tra lô bù Cotton chính (đạt)',
    DATEADD(HOUR, 38, @InventoryFlowBase),
    'QC', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Qc (Id, QC_Name, Proposal_description, Description, Error_rate, Result, Type, Application_Id, Soft_Grn_Id)
VALUES (
    @MatRoQc1,
    N'QC – Cotton chính lô bù (đạt)',
    N'Kiểm tra 50 cuộn Cotton bù',
    N'Lô bù đạt toàn bộ',
    0.0, 'PASS', 'MATERIAL',
    @MatRoQcApp1, @MatRoSg1
);

INSERT INTO Qc_Item (Id, QC_Id, Item_Name, Note, Is_Passed, Type)
SELECT
    NEWID(), @MatRoQc1, sil.Item_Name,
    N'{"imp":50,"pass":50,"fail":0'
        + N',"code":"' + ISNULL(sil.Item_Code, '') + N'"'
        + N',"sku":"'  + ISNULL(sil.Sku_Code, '')  + N'"'
        + CASE WHEN sil.Fabric_Category_Sketch_Id IS NOT NULL
               THEN N',"fcs":"' + sil.Fabric_Category_Sketch_Id + N'"'
               ELSE N'' END
        + N'}',
    1,
    'MATERIAL'
FROM Soft_Grn_Import_Line sil
WHERE sil.Soft_Grn_Id = @MatRoSg1;

-- C1.8 Replacement HardGRN
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @MatRoHgApp1,
    N'Hard GRN – Xác nhận nhập kho lô bù Cotton chính',
    DATEADD(HOUR, 40, @InventoryFlowBase),
    'HARD_GRN', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Hard_Grn (Id, Application_Id, QC_Id)
VALUES (@MatRoHg1, @MatRoHgApp1, @MatRoQc1);

-- ==============================================
-- FLOW C2: MAIN MATERIAL – Denim & Linen (large batch)
-- Supplier: Nam Định Natexco
-- HardGRN for passed quantity + replacement HardGRN
-- ==============================================
DECLARE @MatRecApp2  UNIQUEIDENTIFIER = NEWID();
DECLARE @MatRec2     UNIQUEIDENTIFIER = NEWID();
DECLARE @MatSgApp2   UNIQUEIDENTIFIER = NEWID();
DECLARE @MatSg2      UNIQUEIDENTIFIER = NEWID();
DECLARE @MatQcApp2   UNIQUEIDENTIFIER = NEWID();
DECLARE @MatQc2      UNIQUEIDENTIFIER = NEWID();
DECLARE @MatHgAppa2  UNIQUEIDENTIFIER = NEWID();
DECLARE @MatHga2     UNIQUEIDENTIFIER = NEWID();
DECLARE @MatRoApp2   UNIQUEIDENTIFIER = NEWID();
DECLARE @MatRoId2    UNIQUEIDENTIFIER = NEWID();
DECLARE @MatRoSgApp2 UNIQUEIDENTIFIER = NEWID();
DECLARE @MatRoSg2    UNIQUEIDENTIFIER = NEWID();
DECLARE @MatRoQcApp2 UNIQUEIDENTIFIER = NEWID();
DECLARE @MatRoQc2    UNIQUEIDENTIFIER = NEWID();
DECLARE @MatRoHgApp2 UNIQUEIDENTIFIER = NEWID();
DECLARE @MatRoHg2    UNIQUEIDENTIFIER = NEWID();

-- C2.1 Record (main Denim/Linen, MATERIAL)
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @MatRecApp2,
    N'Biên bản nhập nguyên liệu chính – Denim & Linen',
    DATEADD(HOUR, 42, @InventoryFlowBase),
    'RECORD', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Record (Id, Record_Type, Record_Item_Category, Application_Id, Supplier_Id, Subcontractor_Id, Sketch_Id, Outbound_Note_Id)
VALUES (@MatRec2, 'CONTRACT', 'MATERIAL', @MatRecApp2, @SupplierId2, NULL, @SketchIdB, NULL);

-- C2.2 SoftGRN (Denim 300 + Linen 300)
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @MatSgApp2,
    N'Soft GRN – Nhập kho Denim & Linen chính lần 1',
    DATEADD(HOUR, 44, @InventoryFlowBase),
    'SOFT_GRN', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Soft_Grn (Id, Application_Id, Record_Id)
VALUES (@MatSg2, @MatSgApp2, @MatRec2);

INSERT INTO Soft_Grn_Import_Line (
    Id, Imported_Quantity, Unit_Price,
    Item_Code, Item_Name, Sku_Code, Item_Category,
    Fabric_Category_Sketch_Id, Sketch_Id,
    Soft_Grn_Id, Item_Id, Warehouse_Id
)
SELECT
    NEWID(),
    300,
    72000.0,
    i.Item_Code, i.Item_Name, i.Sku_Code,
    'MATERIAL',
    CAST(tsf.Id AS NVARCHAR(36)),
    NULL,
    @MatSg2, i.Id, @MatWhId
FROM Item i
JOIN Fabric_Category fc ON i.Item_Code = 'RM-' + fc.Fabric_Category_Code
OUTER APPLY (
    SELECT TOP 1 tsfx.Id
    FROM Technical_Sketch_Fabric tsfx
    WHERE tsfx.Fabric_Category_Id = fc.Id
) AS tsf
WHERE i.Item_Category = 'MATERIAL'
  AND fc.Material IN ('Denim', 'Linen');

-- C2.3 QC – partial fail: Linen 30/300 fail, Denim 300/300 pass, error_rate=0.05, FAIL
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @MatQcApp2,
    N'QC – Kiểm tra Denim & Linen chính lần 1',
    DATEADD(HOUR, 46, @InventoryFlowBase),
    'QC', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Qc (Id, QC_Name, Proposal_description, Description, Error_rate, Result, Type, Application_Id, Soft_Grn_Id)
VALUES (
    @MatQc2,
    N'QC – Denim & Linen chính lần 1 (có lỗi)',
    N'Kiểm tra chất lượng lô Denim & Linen nhập chính lần 1',
    N'Linen có 30/300 lỗi độ dày; Denim đạt toàn bộ 300/300',
    0.05, 'FAIL', 'MATERIAL',
    @MatQcApp2, @MatSg2
);

INSERT INTO Qc_Item (Id, QC_Id, Item_Name, Note, Is_Passed, Type)
SELECT
    NEWID(), @MatQc2, sil.Item_Name,
    N'{"imp":300'
        + CASE WHEN sil.Item_Name LIKE N'%Linen%'
               THEN N',"pass":270,"fail":30'
               ELSE N',"pass":300,"fail":0' END
        + N',"code":"' + ISNULL(sil.Item_Code, '') + N'"'
        + N',"sku":"'  + ISNULL(sil.Sku_Code, '')  + N'"'
        + CASE WHEN sil.Fabric_Category_Sketch_Id IS NOT NULL
               THEN N',"fcs":"' + sil.Fabric_Category_Sketch_Id + N'"'
               ELSE N'' END
        + N'}',
    CASE WHEN sil.Item_Name LIKE N'%Linen%' THEN 0 ELSE 1 END,
    'MATERIAL'
FROM Soft_Grn_Import_Line sil
WHERE sil.Soft_Grn_Id = @MatSg2;

-- C2.4 HardGRN for passed quantity (Denim 300 + Linen 270)
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @MatHgAppa2,
    N'Hard GRN – Xác nhận nhập kho phần đạt QC C2 (Denim 300 + Linen 270)',
    DATEADD(HOUR, 47, @InventoryFlowBase),
    'HARD_GRN', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Hard_Grn (Id, Application_Id, QC_Id)
VALUES (@MatHga2, @MatHgAppa2, @MatQc2);

-- C2.5 RO (Linen 30 failed)
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @MatRoApp2,
    N'Đơn bù hàng – Vải Linen chính lần 1 (30 cuộn lỗi)',
    DATEADD(HOUR, 48, @InventoryFlowBase),
    'RO', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Replacement_Order (Id, Application_Id, QC_Id)
VALUES (@MatRoId2, @MatRoApp2, @MatQc2);

-- C2.6 Replacement SoftGRN (Linen 30) – via Replacement_Order_Id
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @MatRoSgApp2,
    N'Soft GRN – Bù lô Linen chính (30 cuộn)',
    DATEADD(HOUR, 50, @InventoryFlowBase),
    'SOFT_GRN', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Soft_Grn (Id, Application_Id, Replacement_Order_Id)
VALUES (@MatRoSg2, @MatRoSgApp2, @MatRoId2);

INSERT INTO Soft_Grn_Import_Line (
    Id, Imported_Quantity, Unit_Price,
    Item_Code, Item_Name, Sku_Code, Item_Category,
    Fabric_Category_Sketch_Id, Sketch_Id,
    Soft_Grn_Id, Item_Id, Warehouse_Id
)
SELECT
    NEWID(),
    30,
    72000.0,
    i.Item_Code, i.Item_Name, i.Sku_Code,
    'MATERIAL',
    CAST(tsf.Id AS NVARCHAR(36)),
    NULL,
    @MatRoSg2, i.Id, @MatWhId
FROM Item i
JOIN Fabric_Category fc ON i.Item_Code = 'RM-' + fc.Fabric_Category_Code
OUTER APPLY (
    SELECT TOP 1 tsfx.Id
    FROM Technical_Sketch_Fabric tsfx
    WHERE tsfx.Fabric_Category_Id = fc.Id
) AS tsf
WHERE i.Item_Category = 'MATERIAL'
  AND fc.Material = 'Linen';

-- C2.7 Replacement QC (PASS)
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @MatRoQcApp2,
    N'QC – Kiểm tra lô bù Linen chính (đạt)',
    DATEADD(HOUR, 52, @InventoryFlowBase),
    'QC', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Qc (Id, QC_Name, Proposal_description, Description, Error_rate, Result, Type, Application_Id, Soft_Grn_Id)
VALUES (
    @MatRoQc2,
    N'QC – Linen chính lô bù (đạt)',
    N'Kiểm tra 30 cuộn Linen bù',
    N'Lô bù đạt toàn bộ',
    0.0, 'PASS', 'MATERIAL',
    @MatRoQcApp2, @MatRoSg2
);

INSERT INTO Qc_Item (Id, QC_Id, Item_Name, Note, Is_Passed, Type)
SELECT
    NEWID(), @MatRoQc2, sil.Item_Name,
    N'{"imp":30,"pass":30,"fail":0'
        + N',"code":"' + ISNULL(sil.Item_Code, '') + N'"'
        + N',"sku":"'  + ISNULL(sil.Sku_Code, '')  + N'"'
        + CASE WHEN sil.Fabric_Category_Sketch_Id IS NOT NULL
               THEN N',"fcs":"' + sil.Fabric_Category_Sketch_Id + N'"'
               ELSE N'' END
        + N'}',
    1,
    'MATERIAL'
FROM Soft_Grn_Import_Line sil
WHERE sil.Soft_Grn_Id = @MatRoSg2;

-- C2.8 Replacement HardGRN
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @MatRoHgApp2,
    N'Hard GRN – Xác nhận nhập kho lô bù Linen chính',
    DATEADD(HOUR, 54, @InventoryFlowBase),
    'HARD_GRN', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Hard_Grn (Id, Application_Id, QC_Id)
VALUES (@MatRoHg2, @MatRoHgApp2, @MatRoQc2);

-- ==============================================
-- FLOW C-OUT: EXPORT MAIN MATERIAL
-- Hard_Grn_Id = @MatHga1 (from C1 partial-pass HardGRN)
-- ==============================================
DECLARE @MatOnApp UNIQUEIDENTIFIER = NEWID();
DECLARE @MatOnId  UNIQUEIDENTIFIER = NEWID();

INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @MatOnApp,
    N'Đơn xuất kho nguyên liệu chính',
    DATEADD(HOUR, 56, @InventoryFlowBase),
    'OUTBOUND_NOTE', 'APPROVED',
    @InvManagerId, @MatWhId
);

INSERT INTO Outbound_Note (Id, Note, Outbound_Item_Category, Application_Id, Hard_Grn_Id, QC_Id)
VALUES (
    @MatOnId,
    N'Xuất nguyên liệu chính cho sản xuất theo kế hoạch.',
    'MATERIAL',
    @MatOnApp,
    @MatHga1,
    NULL
);

-- First export for every raw-material item (qty 20 per item)
;WITH mat_items AS (
    SELECT
        i.Id AS Item_Id,
        ISNULL(i.Quantity, 0) AS Qty,
        ROW_NUMBER() OVER (ORDER BY i.Item_Code, i.Id) AS rn
    FROM Item i
    WHERE i.Item_Category = 'MATERIAL'
      AND i.Warehouse_Id = @MatWhId
      AND ISNULL(i.Quantity, 0) > 0
)
INSERT INTO Item_Outbound (Id, Old_Qty, Exported_Qty, Outbound_Note_Id, Item_Id)
SELECT
    NEWID(),
    m.Qty,
    CASE WHEN m.Qty >= 20 THEN 20 WHEN m.Qty >= 5 THEN 5 ELSE 1 END,
    @MatOnId,
    m.Item_Id
FROM mat_items m;

-- Second export for even-rn raw-material items (qty 10)
;WITH mat_items AS (
    SELECT
        i.Id AS Item_Id,
        ISNULL(i.Quantity, 0) AS Qty,
        ROW_NUMBER() OVER (ORDER BY i.Item_Code, i.Id) AS rn
    FROM Item i
    WHERE i.Item_Category = 'MATERIAL'
      AND i.Warehouse_Id = @MatWhId
      AND ISNULL(i.Quantity, 0) > 0
), mat_plan AS (
    SELECT
        m.Item_Id, m.rn, m.Qty,
        CASE WHEN m.Qty >= 20 THEN 20 WHEN m.Qty >= 5 THEN 5 ELSE 1 END AS first_export
    FROM mat_items m
)
INSERT INTO Item_Outbound (Id, Old_Qty, Exported_Qty, Outbound_Note_Id, Item_Id)
SELECT
    NEWID(),
    mp.Qty - mp.first_export,
    CASE WHEN (mp.Qty - mp.first_export) >= 10 THEN 10
         WHEN (mp.Qty - mp.first_export) >= 3  THEN 3
         ELSE 1 END,
    @MatOnId,
    mp.Item_Id
FROM mat_plan mp
WHERE mp.rn % 2 = 0
  AND (mp.Qty - mp.first_export) > 0;

-- ==============================================
-- FLOW D: MAIN PRODUCT (PRODUCT, large batch)
-- Subcontractor: Thanh Trì Garment
-- Linked to main-material outbound note (@MatOnId)
-- HardGRN for passed quantity + replacement HardGRN
-- ==============================================
DECLARE @PrdRecApp  UNIQUEIDENTIFIER = NEWID();
DECLARE @PrdRec     UNIQUEIDENTIFIER = NEWID();
DECLARE @PrdSgApp   UNIQUEIDENTIFIER = NEWID();
DECLARE @PrdSg      UNIQUEIDENTIFIER = NEWID();
DECLARE @PrdQcApp   UNIQUEIDENTIFIER = NEWID();
DECLARE @PrdQc      UNIQUEIDENTIFIER = NEWID();
DECLARE @PrdHgAppa  UNIQUEIDENTIFIER = NEWID();
DECLARE @PrdHga     UNIQUEIDENTIFIER = NEWID();
DECLARE @PrdRoApp   UNIQUEIDENTIFIER = NEWID();
DECLARE @PrdRoId    UNIQUEIDENTIFIER = NEWID();
DECLARE @PrdRoSgApp UNIQUEIDENTIFIER = NEWID();
DECLARE @PrdRoSg    UNIQUEIDENTIFIER = NEWID();
DECLARE @PrdRoQcApp UNIQUEIDENTIFIER = NEWID();
DECLARE @PrdRoQc    UNIQUEIDENTIFIER = NEWID();
DECLARE @PrdRoHgApp UNIQUEIDENTIFIER = NEWID();
DECLARE @PrdRoHg    UNIQUEIDENTIFIER = NEWID();

-- D.1 Record (main product, PRODUCT, linked to main-material outbound)
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @PrdRecApp,
    N'Biên bản nhập thành phẩm chính – gia công Thanh Trì Garment',
    DATEADD(HOUR, 58, @InventoryFlowBase),
    'RECORD', 'APPROVED',
    @InvManagerId, @ProdWhId
);

INSERT INTO Record (Id, Record_Type, Record_Item_Category, Application_Id, Supplier_Id, Subcontractor_Id, Sketch_Id, Outbound_Note_Id)
VALUES (@PrdRec, 'QTTU', 'PRODUCT', @PrdRecApp, NULL, @SubId2, @SketchIdP, @MatOnId);

-- D.2 SoftGRN (TOP 3 PRODUCT items, qty 50 each)
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @PrdSgApp,
    N'Soft GRN – Nhập kho thành phẩm chính lần 1',
    DATEADD(HOUR, 60, @InventoryFlowBase),
    'SOFT_GRN', 'APPROVED',
    @InvManagerId, @ProdWhId
);

INSERT INTO Soft_Grn (Id, Application_Id, Record_Id)
VALUES (@PrdSg, @PrdSgApp, @PrdRec);

INSERT INTO Soft_Grn_Import_Line (
    Id, Imported_Quantity, Unit_Price,
    Item_Code, Item_Name, Sku_Code, Item_Category,
    Fabric_Category_Sketch_Id, Sketch_Id,
    Soft_Grn_Id, Item_Id, Warehouse_Id
)
SELECT TOP 3
    NEWID(),
    50,
    450000.0,
    i.Item_Code, i.Item_Name, i.Sku_Code,
    'PRODUCT',
    NULL,
    CAST(@SketchIdP AS NVARCHAR(36)),
    @PrdSg, i.Id, @ProdWhId
FROM Item i
WHERE i.Item_Category = 'PRODUCT'
ORDER BY i.Item_Code;

-- D.3 QC – partial fail: item1 10/50 fail, items 2-3 50/50 pass, error_rate=0.07, FAIL
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @PrdQcApp,
    N'QC – Kiểm tra thành phẩm chính lần 1',
    DATEADD(HOUR, 62, @InventoryFlowBase),
    'QC', 'APPROVED',
    @InvManagerId, @ProdWhId
);

INSERT INTO Qc (Id, QC_Name, Proposal_description, Description, Error_rate, Result, Type, Application_Id, Soft_Grn_Id)
VALUES (
    @PrdQc,
    N'QC – Thành phẩm chính lần 1 (có lỗi)',
    N'Kiểm tra lô thành phẩm từ Thanh Trì Garment lần 1',
    N'Sản phẩm đầu tiên có 10/50 lỗi may; sản phẩm còn lại đạt',
    0.07, 'FAIL', 'PRODUCT',
    @PrdQcApp, @PrdSg
);

INSERT INTO Qc_Item (Id, QC_Id, Item_Name, Note, Is_Passed, Type)
SELECT
    NEWID(), @PrdQc, sil.Item_Name,
    N'{"imp":50'
        + CASE WHEN ROW_NUMBER() OVER (ORDER BY sil.Item_Code) = 1
               THEN N',"pass":40,"fail":10'
               ELSE N',"pass":50,"fail":0' END
        + N',"code":"' + ISNULL(sil.Item_Code, '') + N'"'
        + N',"sku":"'  + ISNULL(sil.Sku_Code, '')  + N'"'
        + CASE WHEN sil.Sketch_Id IS NOT NULL
               THEN N',"sid":"' + sil.Sketch_Id + N'"'
               ELSE N'' END
        + N'}',
    CASE WHEN ROW_NUMBER() OVER (ORDER BY sil.Item_Code) = 1 THEN 0 ELSE 1 END,
    'PRODUCT'
FROM Soft_Grn_Import_Line sil
WHERE sil.Soft_Grn_Id = @PrdSg;

-- D.4 HardGRN for passed quantity
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @PrdHgAppa,
    N'Hard GRN – Xác nhận nhập kho phần đạt QC D (thành phẩm đạt)',
    DATEADD(HOUR, 63, @InventoryFlowBase),
    'HARD_GRN', 'APPROVED',
    @InvManagerId, @ProdWhId
);

INSERT INTO Hard_Grn (Id, Application_Id, QC_Id)
VALUES (@PrdHga, @PrdHgAppa, @PrdQc);

-- D.5 RO (item1 10 failed)
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @PrdRoApp,
    N'Đơn bù hàng – Thành phẩm chính lần 1 (10 sản phẩm lỗi)',
    DATEADD(HOUR, 64, @InventoryFlowBase),
    'RO', 'APPROVED',
    @InvManagerId, @ProdWhId
);

INSERT INTO Replacement_Order (Id, Application_Id, QC_Id)
VALUES (@PrdRoId, @PrdRoApp, @PrdQc);

-- D.6 Replacement SoftGRN (item1, qty 10) – via Replacement_Order_Id
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @PrdRoSgApp,
    N'Soft GRN – Bù thành phẩm chính (10 sản phẩm)',
    DATEADD(HOUR, 66, @InventoryFlowBase),
    'SOFT_GRN', 'APPROVED',
    @InvManagerId, @ProdWhId
);

INSERT INTO Soft_Grn (Id, Application_Id, Replacement_Order_Id)
VALUES (@PrdRoSg, @PrdRoSgApp, @PrdRoId);

INSERT INTO Soft_Grn_Import_Line (
    Id, Imported_Quantity, Unit_Price,
    Item_Code, Item_Name, Sku_Code, Item_Category,
    Fabric_Category_Sketch_Id, Sketch_Id,
    Soft_Grn_Id, Item_Id, Warehouse_Id
)
SELECT TOP 1
    NEWID(),
    10,
    450000.0,
    i.Item_Code, i.Item_Name, i.Sku_Code,
    'PRODUCT',
    NULL,
    CAST(@SketchIdP AS NVARCHAR(36)),
    @PrdRoSg, i.Id, @ProdWhId
FROM Item i
WHERE i.Item_Category = 'PRODUCT'
ORDER BY i.Item_Code;

-- D.7 Replacement QC (PASS)
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @PrdRoQcApp,
    N'QC – Kiểm tra lô bù thành phẩm chính (đạt)',
    DATEADD(HOUR, 68, @InventoryFlowBase),
    'QC', 'APPROVED',
    @InvManagerId, @ProdWhId
);

INSERT INTO Qc (Id, QC_Name, Proposal_description, Description, Error_rate, Result, Type, Application_Id, Soft_Grn_Id)
VALUES (
    @PrdRoQc,
    N'QC – Thành phẩm chính lô bù (đạt)',
    N'Kiểm tra 10 sản phẩm bù',
    N'Lô bù đạt toàn bộ',
    0.0, 'PASS', 'PRODUCT',
    @PrdRoQcApp, @PrdRoSg
);

INSERT INTO Qc_Item (Id, QC_Id, Item_Name, Note, Is_Passed, Type)
SELECT
    NEWID(), @PrdRoQc, sil.Item_Name,
    N'{"imp":10,"pass":10,"fail":0'
        + N',"code":"' + ISNULL(sil.Item_Code, '') + N'"'
        + N',"sku":"'  + ISNULL(sil.Sku_Code, '')  + N'"'
        + CASE WHEN sil.Sketch_Id IS NOT NULL
               THEN N',"sid":"' + sil.Sketch_Id + N'"'
               ELSE N'' END
        + N'}',
    1,
    'PRODUCT'
FROM Soft_Grn_Import_Line sil
WHERE sil.Soft_Grn_Id = @PrdRoSg;

-- D.8 Replacement HardGRN
INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @PrdRoHgApp,
    N'Hard GRN – Xác nhận nhập kho lô bù thành phẩm chính',
    DATEADD(HOUR, 70, @InventoryFlowBase),
    'HARD_GRN', 'APPROVED',
    @InvManagerId, @ProdWhId
);

INSERT INTO Hard_Grn (Id, Application_Id, QC_Id)
VALUES (@PrdRoHg, @PrdRoHgApp, @PrdRoQc);

-- ==============================================
-- FLOW D-OUT: EXPORT MAIN PRODUCT
-- Hard_Grn_Id = @PrdHga (from D partial-pass HardGRN)
-- ==============================================
DECLARE @PrdOnApp UNIQUEIDENTIFIER = NEWID();
DECLARE @PrdOnId  UNIQUEIDENTIFIER = NEWID();

INSERT INTO Application (Id, Title, Create_At, Application_Type, Application_Status, Create_By, Warehouse_Id)
VALUES (
    @PrdOnApp,
    N'Đơn xuất kho thành phẩm chính',
    DATEADD(HOUR, 72, @InventoryFlowBase),
    'OUTBOUND_NOTE', 'APPROVED',
    @InvManagerId, @ProdWhId
);

INSERT INTO Outbound_Note (Id, Note, Outbound_Item_Category, Application_Id, Hard_Grn_Id, QC_Id)
VALUES (
    @PrdOnId,
    N'Xuất thành phẩm chính cho đơn hàng khách.',
    'PRODUCT',
    @PrdOnApp,
    NULL,
    NULL
);

-- First export for every finished-product item (qty 10 per item)
;WITH prd_items AS (
    SELECT
        i.Id AS Item_Id,
        ISNULL(i.Quantity, 0) AS Qty,
        ROW_NUMBER() OVER (ORDER BY i.Item_Code, i.Id) AS rn
    FROM Item i
    WHERE i.Item_Category = 'PRODUCT'
      AND i.Warehouse_Id = @ProdWhId
      AND ISNULL(i.Quantity, 0) > 0
)
INSERT INTO Item_Outbound (Id, Old_Qty, Exported_Qty, Outbound_Note_Id, Item_Id)
SELECT
    NEWID(),
    p.Qty,
    CASE WHEN p.Qty >= 10 THEN 10 WHEN p.Qty >= 2 THEN 2 ELSE 1 END,
    @PrdOnId,
    p.Item_Id
FROM prd_items p;

-- Second export for odd-rn finished-product items
;WITH prd_items AS (
    SELECT
        i.Id AS Item_Id,
        ISNULL(i.Quantity, 0) AS Qty,
        ROW_NUMBER() OVER (ORDER BY i.Item_Code, i.Id) AS rn
    FROM Item i
    WHERE i.Item_Category = 'PRODUCT'
      AND i.Warehouse_Id = @ProdWhId
      AND ISNULL(i.Quantity, 0) > 0
), prd_plan AS (
    SELECT
        p.Item_Id, p.rn, p.Qty,
        CASE WHEN p.Qty >= 10 THEN 10 WHEN p.Qty >= 2 THEN 2 ELSE 1 END AS first_export
    FROM prd_items p
)
INSERT INTO Item_Outbound (Id, Old_Qty, Exported_Qty, Outbound_Note_Id, Item_Id)
SELECT
    NEWID(),
    pp.Qty - pp.first_export,
    CASE WHEN (pp.Qty - pp.first_export) >= 5 THEN 5
         WHEN (pp.Qty - pp.first_export) >= 2 THEN 2
         ELSE 1 END,
    @PrdOnId,
    pp.Item_Id
FROM prd_plan pp
WHERE pp.rn % 2 = 1
  AND (pp.Qty - pp.first_export) > 0;

-- Final stock reconciliation after all exports: quantity = old quantity - total exported (non-negative)
;WITH out_agg AS (
    SELECT io.Item_Id, SUM(ISNULL(io.Exported_Qty, 0)) AS total_exported
    FROM Item_Outbound io
    GROUP BY io.Item_Id
)
UPDATE i
SET i.Quantity = CASE
                    WHEN ISNULL(i.Quantity, 0) - ISNULL(oa.total_exported, 0) >= 0
                    THEN ISNULL(i.Quantity, 0) - ISNULL(oa.total_exported, 0)
                    ELSE 0
                 END,
    i.Last_update = @SeedDateTime
FROM Item i
LEFT JOIN out_agg oa ON oa.Item_Id = i.Id;

-- =========================================
-- SAMPLE_ITEM
-- One row per Item; Quantity mirrors Item.Quantity after reconciliation.
-- =========================================
INSERT INTO Sample_Item (Id, Quantity, Item_Id)
SELECT
    NEWID(),
    ISNULL(i.Quantity, 0),
    i.Id
FROM Item i;

-- Backfill Sample_Item_Id on test-flow outbound rows (FLOW A-OUT, FLOW B-OUT)
-- Must run after Sample_Item is populated
UPDATE io
SET io.Sample_Item_Id = (SELECT TOP 1 si.Id FROM Sample_Item si WHERE si.Item_Id = io.Item_Id)
FROM Item_Outbound io
WHERE io.Outbound_Note_Id IN (@TstOnId, @SmpOnId)
  AND io.Sample_Item_Id IS NULL;

-- =========================================
-- APPROVAL & APPLICATION_LOG for Procurement Flow
-- RECORD, SOFT_GRN, QC, HARD_GRN, RO, OUTBOUND_NOTE each have 1 approval step
-- (approved by BOD)
-- =========================================

DECLARE @BodId UNIQUEIDENTIFIER;
SELECT @BodId = Id FROM Users WHERE Email = 'bod@company.com';

-- 1 Approval row per procurement application (Step_No = 1, status mirrors app status)
INSERT INTO Approval (
    Id, Step_No, Comment, Approved_At, Approval_Status, Application_Id, Approved_By
)
SELECT
    NEWID(),
    1,
    CASE a.Application_Type
        WHEN 'RECORD'   THEN N'Biên bản nhập kho đã được phê duyệt'
        WHEN 'SOFT_GRN' THEN N'Phiếu nhập kho tạm đã được phê duyệt'
        WHEN 'QC'       THEN N'Kết quả kiểm tra chất lượng đã được xác nhận'
        WHEN 'HARD_GRN' THEN N'Phiếu nhập kho chính thức đã được xác nhận'
        WHEN 'RO'       THEN N'Đơn sản xuất bù đã được phê duyệt'
        WHEN 'OUTBOUND_NOTE' THEN N'Đơn xuất kho đã được phê duyệt'
    END,
    DATEADD(HOUR, 1, a.Create_At),
    'APPROVED',
    a.Id,
    @BodId
FROM Application a
WHERE a.Application_Type IN ('RECORD', 'SOFT_GRN', 'QC', 'HARD_GRN', 'RO', 'OUTBOUND_NOTE');

-- Application_Log: CREATE event for each procurement application
INSERT INTO Application_Log (
    Id, Application_Log_Action, Old_Status, New_Status,
    Action_At, Note, Application_Id, Action_By
)
SELECT
    NEWID(),
    'CREATE_' + a.Application_Type,
    NULL,
    'IN_PROGRESS',
    a.Create_At,
    CASE a.Application_Type
        WHEN 'RECORD'   THEN N'Tạo biên bản nhập kho'
        WHEN 'SOFT_GRN' THEN N'Tạo phiếu nhập kho tạm'
        WHEN 'QC'       THEN N'Tạo phiếu kiểm tra chất lượng'
        WHEN 'HARD_GRN' THEN N'Tạo phiếu nhập kho chính thức'
        WHEN 'RO'       THEN N'Tạo đơn sản xuất bù'
        WHEN 'OUTBOUND_NOTE' THEN N'Tạo đơn xuất kho'
    END,
    a.Id,
    a.Create_By
FROM Application a
WHERE a.Application_Type IN ('RECORD', 'SOFT_GRN', 'QC', 'HARD_GRN', 'RO', 'OUTBOUND_NOTE');

-- Application_Log: APPROVED / COMPLETED event for each procurement application
INSERT INTO Application_Log (
    Id, Application_Log_Action, Old_Status, New_Status,
    Action_At, Note, Application_Id, Action_By
)
SELECT
    NEWID(),
    CASE a.Application_Status
        WHEN 'APPROVED'   THEN 'APPROVE_' + a.Application_Type

        ELSE 'UPDATE_' + a.Application_Type
    END,
    'IN_PROGRESS',
    a.Application_Status,
    DATEADD(HOUR, 1, a.Create_At),
    CASE a.Application_Type
        WHEN 'RECORD'   THEN N'Biên bản nhập kho được phê duyệt'
        WHEN 'SOFT_GRN' THEN N'Phiếu nhập kho tạm được phê duyệt'
        WHEN 'QC'       THEN N'Kiểm tra chất lượng hoàn tất'
        WHEN 'HARD_GRN' THEN N'Nhập kho chính thức hoàn tất'
        WHEN 'RO'       THEN N'Đơn sản xuất bù được phê duyệt'
        WHEN 'OUTBOUND_NOTE' THEN N'Đơn xuất kho được phê duyệt'
    END,
    a.Id,
    @BodId
FROM Application a
WHERE a.Application_Type IN ('RECORD', 'SOFT_GRN', 'QC', 'HARD_GRN', 'RO', 'OUTBOUND_NOTE')
  AND a.Application_Status IN ('APPROVED');

-- =========================================
-- MATERIAL_SUBCONTRACTOR_SOURCE
-- Rules:
--   · Test flows (A, B)  → trigger = QC approval; Sample_Item_Id = linked sample item
--   · Normal flows (C,D) → trigger = HardGRN approval; Sample_Item_Id = NULL
--   · MATERIAL items  → Supplier_Id set, Subcontractor_Id NULL
--   · PRODUCT         → Subcontractor_Id set, Supplier_Id NULL
--   · Imported_Quantity   = passed quantity (for correct weighted-average basis)
--   · Delivery_Date       = CAST(event timestamp AS DATE)  (java.util.Date)
-- =========================================

-- ── FLOW A initial: test Cotton/Silk QC passed (Cotton 15, Silk 20) ──────────
INSERT INTO Material_Subcontractor_Source
    (Id, Price, Imported_Quantity, Delivery_Date, Item_Id, Supplier_Id, Subcontractor_Id, party_id, Sample_Item_Id)
SELECT
    NEWID(),
    sil.Unit_Price,
    CASE WHEN sil.Item_Name LIKE '%Cotton%' THEN 15 ELSE 20 END,
    CAST(DATEADD(HOUR, 4, @InventoryFlowBase) AS DATE),
    sil.Item_Id,
    @SupplierId1, NULL, @SupplierPartyId1,
    (SELECT TOP 1 si.Id FROM Sample_Item si WHERE si.Item_Id = sil.Item_Id)
FROM Soft_Grn_Import_Line sil
WHERE sil.Soft_Grn_Id = @TstSg AND sil.Item_Id IS NOT NULL;

-- ── FLOW A RO: test Cotton replacement QC passed (Cotton 5) ──────────────────
INSERT INTO Material_Subcontractor_Source
    (Id, Price, Imported_Quantity, Delivery_Date, Item_Id, Supplier_Id, Subcontractor_Id, party_id, Sample_Item_Id)
SELECT
    NEWID(),
    sil.Unit_Price,
    5,
    CAST(DATEADD(HOUR, 10, @InventoryFlowBase) AS DATE),
    sil.Item_Id,
    @SupplierId1, NULL, @SupplierPartyId1,
    (SELECT TOP 1 si.Id FROM Sample_Item si WHERE si.Item_Id = sil.Item_Id)
FROM Soft_Grn_Import_Line sil
WHERE sil.Soft_Grn_Id = @TstRoSg AND sil.Item_Id IS NOT NULL;

-- ── FLOW B initial: sample product QC passed (item1=8, item2=10) ─────────────
INSERT INTO Material_Subcontractor_Source
    (Id, Price, Imported_Quantity, Delivery_Date, Item_Id, Supplier_Id, Subcontractor_Id, party_id, Sample_Item_Id)
SELECT
    NEWID(),
    sq.Unit_Price,
    CASE WHEN sq.rn = 1 THEN 8 ELSE 10 END,
    CAST(DATEADD(HOUR, 18, @InventoryFlowBase) AS DATE),
    sq.Item_Id,
    NULL, @SubId1, @SubPartyId1,
    (SELECT TOP 1 si.Id FROM Sample_Item si WHERE si.Item_Id = sq.Item_Id)
FROM (
    SELECT sil.Item_Id, sil.Unit_Price,
           ROW_NUMBER() OVER (ORDER BY sil.Item_Code) AS rn
    FROM Soft_Grn_Import_Line sil
    WHERE sil.Soft_Grn_Id = @SmpSg AND sil.Item_Id IS NOT NULL
) sq;

-- ── FLOW B RO: sample product replacement QC passed (item1=2) ────────────────
INSERT INTO Material_Subcontractor_Source
    (Id, Price, Imported_Quantity, Delivery_Date, Item_Id, Supplier_Id, Subcontractor_Id, party_id, Sample_Item_Id)
SELECT
    NEWID(),
    sil.Unit_Price,
    2,
    CAST(DATEADD(HOUR, 24, @InventoryFlowBase) AS DATE),
    sil.Item_Id,
    NULL, @SubId1, @SubPartyId1,
    (SELECT TOP 1 si.Id FROM Sample_Item si WHERE si.Item_Id = sil.Item_Id)
FROM Soft_Grn_Import_Line sil
WHERE sil.Soft_Grn_Id = @SmpRoSg AND sil.Item_Id IS NOT NULL;

-- ── FLOW C1 initial: main Cotton/Silk HardGRN passed (Cotton=150, Silk=200) ──
INSERT INTO Material_Subcontractor_Source
    (Id, Price, Imported_Quantity, Delivery_Date, Item_Id, Supplier_Id, Subcontractor_Id, party_id, Sample_Item_Id)
SELECT
    NEWID(),
    sil.Unit_Price,
    CASE WHEN sil.Item_Name LIKE '%Cotton%' THEN 150 ELSE 200 END,
    CAST(DATEADD(HOUR, 33, @InventoryFlowBase) AS DATE),
    sil.Item_Id,
    @SupplierId1, NULL, @SupplierPartyId1,
    NULL
FROM Soft_Grn_Import_Line sil
WHERE sil.Soft_Grn_Id = @MatSg1 AND sil.Item_Id IS NOT NULL;

-- ── FLOW C1 RO: main Cotton replacement HardGRN passed (Cotton=50) ───────────
INSERT INTO Material_Subcontractor_Source
    (Id, Price, Imported_Quantity, Delivery_Date, Item_Id, Supplier_Id, Subcontractor_Id, party_id, Sample_Item_Id)
SELECT
    NEWID(),
    sil.Unit_Price,
    50,
    CAST(DATEADD(HOUR, 40, @InventoryFlowBase) AS DATE),
    sil.Item_Id,
    @SupplierId1, NULL, @SupplierPartyId1,
    NULL
FROM Soft_Grn_Import_Line sil
WHERE sil.Soft_Grn_Id = @MatRoSg1 AND sil.Item_Id IS NOT NULL;

-- ── FLOW C2 initial: main Denim/Linen HardGRN passed (Denim=300, Linen=270) ─
INSERT INTO Material_Subcontractor_Source
    (Id, Price, Imported_Quantity, Delivery_Date, Item_Id, Supplier_Id, Subcontractor_Id, party_id, Sample_Item_Id)
SELECT
    NEWID(),
    sil.Unit_Price,
    CASE WHEN sil.Item_Name LIKE '%Linen%' THEN 270 ELSE 300 END,
    CAST(DATEADD(HOUR, 47, @InventoryFlowBase) AS DATE),
    sil.Item_Id,
    @SupplierId2, NULL, @SupplierPartyId2,
    NULL
FROM Soft_Grn_Import_Line sil
WHERE sil.Soft_Grn_Id = @MatSg2 AND sil.Item_Id IS NOT NULL;

-- ── FLOW C2 RO: main Linen replacement HardGRN passed (Linen=30) ─────────────
INSERT INTO Material_Subcontractor_Source
    (Id, Price, Imported_Quantity, Delivery_Date, Item_Id, Supplier_Id, Subcontractor_Id, party_id, Sample_Item_Id)
SELECT
    NEWID(),
    sil.Unit_Price,
    30,
    CAST(DATEADD(HOUR, 54, @InventoryFlowBase) AS DATE),
    sil.Item_Id,
    @SupplierId2, NULL, @SupplierPartyId2,
    NULL
FROM Soft_Grn_Import_Line sil
WHERE sil.Soft_Grn_Id = @MatRoSg2 AND sil.Item_Id IS NOT NULL;

-- ── FLOW D initial: main product HardGRN passed (item1=40, items2+3=50) ──────
INSERT INTO Material_Subcontractor_Source
    (Id, Price, Imported_Quantity, Delivery_Date, Item_Id, Supplier_Id, Subcontractor_Id, party_id, Sample_Item_Id)
SELECT
    NEWID(),
    sq.Unit_Price,
    CASE WHEN sq.rn = 1 THEN 40 ELSE 50 END,
    CAST(DATEADD(HOUR, 63, @InventoryFlowBase) AS DATE),
    sq.Item_Id,
    NULL, @SubId2, @SubPartyId2,
    NULL
FROM (
    SELECT sil.Item_Id, sil.Unit_Price,
           ROW_NUMBER() OVER (ORDER BY sil.Item_Code) AS rn
    FROM Soft_Grn_Import_Line sil
    WHERE sil.Soft_Grn_Id = @PrdSg AND sil.Item_Id IS NOT NULL
) sq;

-- ── FLOW D RO: main product replacement HardGRN passed (item1=10) ────────────
INSERT INTO Material_Subcontractor_Source
    (Id, Price, Imported_Quantity, Delivery_Date, Item_Id, Supplier_Id, Subcontractor_Id, party_id, Sample_Item_Id)
SELECT
    NEWID(),
    sil.Unit_Price,
    10,
    CAST(DATEADD(HOUR, 70, @InventoryFlowBase) AS DATE),
    sil.Item_Id,
    NULL, @SubId2, @SubPartyId2,
    NULL
FROM Soft_Grn_Import_Line sil
WHERE sil.Soft_Grn_Id = @PrdRoSg AND sil.Item_Id IS NOT NULL;

-- =========================================
-- UPDATE ITEM: Weighted Average, Total Inbound Qty & Value
-- Formula: Weighted_Average = Total_Inbound_Value / Total_Inbound_Qty
-- Source: Soft_Grn_Import_Line (all completed Hard GRN flows)
-- =========================================

UPDATE i
SET
    i.Total_Inbound_Qty   = agg.total_qty,
    i.Total_Inbound_Value = agg.total_value,
    i.Weighted_Average    = CASE
                                WHEN agg.total_qty > 0
                                THEN agg.total_value / agg.total_qty
                                ELSE 0.0
                            END
FROM Item i
JOIN (
    SELECT
        sil.Item_Id,
        SUM(sil.Imported_Quantity)                    AS total_qty,
        SUM(sil.Imported_Quantity * sil.Unit_Price)   AS total_value
    FROM Soft_Grn_Import_Line sil
    WHERE sil.Item_Id IS NOT NULL
    GROUP BY sil.Item_Id
) agg ON agg.Item_Id = i.Id;

-- =========================================
-- FINAL STOCK RECONCILIATION (consistency for detail screens)
-- quantity = normal imports - normal exports
-- sample quantity = sample imports - sample exports
-- Sample/Test rows are identified by Sample_Item_Id IS NOT NULL.
-- =========================================

;WITH normal_in AS (
        SELECT mss.Item_Id, SUM(ISNULL(mss.Imported_Quantity, 0)) AS total_imported
        FROM Material_Subcontractor_Source mss
        WHERE mss.Item_Id IS NOT NULL
            AND mss.Sample_Item_Id IS NULL
        GROUP BY mss.Item_Id
),
normal_out AS (
        SELECT io.Item_Id, SUM(ISNULL(io.Exported_Qty, 0)) AS total_exported
        FROM Item_Outbound io
        INNER JOIN Outbound_Note onote ON onote.Id = io.Outbound_Note_Id
        INNER JOIN Application a ON a.Id = onote.Application_Id
        WHERE io.Item_Id IS NOT NULL
            AND io.Sample_Item_Id IS NULL
            AND a.Application_Status = 'APPROVED'
        GROUP BY io.Item_Id
)
UPDATE i
SET i.Quantity = CASE
                                        WHEN ISNULL(ni.total_imported, 0) - ISNULL(no.total_exported, 0) >= 0
                                        THEN ISNULL(ni.total_imported, 0) - ISNULL(no.total_exported, 0)
                                        ELSE 0
                                 END,
        i.Last_update = @SeedDateTime
FROM Item i
LEFT JOIN normal_in ni ON ni.Item_Id = i.Id
LEFT JOIN normal_out no ON no.Item_Id = i.Id
WHERE ni.Item_Id IS NOT NULL OR no.Item_Id IS NOT NULL;

;WITH sample_in AS (
        SELECT mss.Sample_Item_Id, SUM(ISNULL(mss.Imported_Quantity, 0)) AS total_imported
        FROM Material_Subcontractor_Source mss
        WHERE mss.Sample_Item_Id IS NOT NULL
        GROUP BY mss.Sample_Item_Id
),
sample_out AS (
        SELECT io.Sample_Item_Id, SUM(ISNULL(io.Exported_Qty, 0)) AS total_exported
        FROM Item_Outbound io
        INNER JOIN Outbound_Note onote ON onote.Id = io.Outbound_Note_Id
        INNER JOIN Application a ON a.Id = onote.Application_Id
        WHERE io.Sample_Item_Id IS NOT NULL
            AND a.Application_Status = 'APPROVED'
        GROUP BY io.Sample_Item_Id
)
UPDATE si
SET si.Quantity = CASE
                                        WHEN ISNULL(si_in.total_imported, 0) - ISNULL(si_out.total_exported, 0) >= 0
                                        THEN ISNULL(si_in.total_imported, 0) - ISNULL(si_out.total_exported, 0)
                                        ELSE 0
                                    END
FROM Sample_Item si
LEFT JOIN sample_in si_in ON si_in.Sample_Item_Id = si.Id
LEFT JOIN sample_out si_out ON si_out.Sample_Item_Id = si.Id
WHERE si_in.Sample_Item_Id IS NOT NULL OR si_out.Sample_Item_Id IS NOT NULL;

-- =========================================
-- IMAGES & IMAGE_MAPPING
-- Real online images (Unsplash / Pexels) for:
--   USER, DRAFT, SKETCH, ITEM, RECORD
-- ROW_NUMBER % N cycles through a set of URLs per type.
-- File_Name is used as a unique join key between the two INSERTs.
-- =========================================

-- -------------------------------------------------------
-- 1. USER profile photos (all 21 users – 8 avatar URLs cycling)
-- -------------------------------------------------------
INSERT INTO Images (Id, File_Path, File_Name, Create_At, Image_Status)
SELECT
    NEWID(),
    CASE (ROW_NUMBER() OVER (ORDER BY u.User_Name) - 1) % 8
        WHEN 0 THEN 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400'
        WHEN 1 THEN 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400'
        WHEN 2 THEN 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'
        WHEN 3 THEN 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400'
        WHEN 4 THEN 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400'
        WHEN 5 THEN 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400'
        WHEN 6 THEN 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400'
        ELSE        'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400'
    END,
    'avatar_' + u.User_Name + '.jpg',
    @SeedDateTime,
    'ACTIVE'
FROM Users u;

INSERT INTO Image_Mapping (Id, File_Path, Object_Id, Create_At, Object_Type, Image_Id)
SELECT
    NEWID(),
    img.File_Path,
    CAST(u.Id AS NVARCHAR(36)),
    @SeedDateTime,
    'USER',
    img.Id
FROM Images img
JOIN Users u ON img.File_Name = 'avatar_' + u.User_Name + '.jpg';

-- -------------------------------------------------------
-- 2. DRAFT thumbnail images – fashion mood board photos
-- -------------------------------------------------------
INSERT INTO Images (Id, File_Path, File_Name, Create_At, Image_Status)
SELECT
    NEWID(),
    CASE (ROW_NUMBER() OVER (ORDER BY d.Id) - 1) % 4
        WHEN 0 THEN 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400'
        WHEN 1 THEN 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=400'
        WHEN 2 THEN 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400'
        ELSE        'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400'
    END,
    'draft_' + LEFT(CAST(d.Id AS NVARCHAR(36)), 8) + '.jpg',
    d.Create_At,
    'ACTIVE'
FROM Drafts d;

INSERT INTO Image_Mapping (Id, File_Path, Object_Id, Create_At, Object_Type, Image_Id)
SELECT
    NEWID(),
    img.File_Path,
    CAST(d.Id AS NVARCHAR(36)),
    d.Create_At,
    'DRAFT',
    img.Id
FROM Images img
JOIN Drafts d ON img.File_Name = 'draft_' + LEFT(CAST(d.Id AS NVARCHAR(36)), 8) + '.jpg';

-- -------------------------------------------------------
-- 3. SKETCH technical images – garment design sketches
-- -------------------------------------------------------
INSERT INTO Images (Id, File_Path, File_Name, Create_At, Image_Status)
SELECT
    NEWID(),
    CASE (ROW_NUMBER() OVER (ORDER BY ts.Id) - 1) % 4
        WHEN 0 THEN 'https://images.unsplash.com/photo-1575908539614-ff89490f4a78?w=400'
        WHEN 1 THEN 'https://images.unsplash.com/photo-1575908539614-ff89490f4a78?w=400'
        WHEN 2 THEN 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400'
        ELSE        'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400'
    END,
    'sketch_' + LEFT(CAST(ts.Id AS NVARCHAR(36)), 8) + '.jpg',
    ts.Create_At,
    'ACTIVE'
FROM Technical_Sketch ts;

INSERT INTO Image_Mapping (Id, File_Path, Object_Id, Create_At, Object_Type, Image_Id)
SELECT
    NEWID(),
    img.File_Path,
    CAST(ts.Id AS NVARCHAR(36)),
    ts.Create_At,
    'SKETCH',
    img.Id
FROM Images img
JOIN Technical_Sketch ts ON img.File_Name = 'sketch_' + LEFT(CAST(ts.Id AS NVARCHAR(36)), 8) + '.jpg';

-- -------------------------------------------------------
-- 4a. ITEM images – raw materials (fabric / textile)
-- -------------------------------------------------------
INSERT INTO Images (Id, File_Path, File_Name, Create_At, Image_Status)
SELECT
    NEWID(),
    CASE (ROW_NUMBER() OVER (ORDER BY i.Item_Code) - 1) % 4
        WHEN 0 THEN 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400'
        WHEN 1 THEN 'https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?w=400'
        WHEN 2 THEN 'https://images.unsplash.com/photo-1536924430914-91f9e2041b83?w=400'
        ELSE        'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400'
    END,
    'item_' + i.Item_Code + '.jpg',
    @SeedDateTime,
    'ACTIVE'
FROM Item i
WHERE i.Item_Category = 'MATERIAL'
  AND i.Item_Status = 'ACTIVE';

-- -------------------------------------------------------
-- 4b. ITEM images – finished products (clothing)
-- -------------------------------------------------------
INSERT INTO Images (Id, File_Path, File_Name, Create_At, Image_Status)
SELECT
    NEWID(),
    CASE (ROW_NUMBER() OVER (ORDER BY i.Item_Code) - 1) % 4
        WHEN 0 THEN 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400'
        WHEN 1 THEN 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400'
        WHEN 2 THEN 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400'
        ELSE        'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400'
    END,
    'item_' + i.Item_Code + '.jpg',
    @SeedDateTime,
    'ACTIVE'
FROM Item i
WHERE i.Item_Category = 'PRODUCT'
  AND i.Item_Status = 'ACTIVE';

INSERT INTO Image_Mapping (Id, File_Path, Object_Id, Create_At, Object_Type, Image_Id)
SELECT
    NEWID(),
    img.File_Path,
    CAST(i.Id AS NVARCHAR(36)),
    @SeedDateTime,
    'ITEM',
    img.Id
FROM Images img
JOIN Item i ON img.File_Name = 'item_' + i.Item_Code + '.jpg'
WHERE i.Item_Status = 'ACTIVE';

-- -------------------------------------------------------
-- 5. RECORD images – contract / procurement documents
-- -------------------------------------------------------
INSERT INTO Images (Id, File_Path, File_Name, Create_At, Image_Status)
SELECT
    NEWID(),
    CASE (ROW_NUMBER() OVER (ORDER BY r.Id) - 1) % 3
        WHEN 0 THEN 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400'
        WHEN 1 THEN 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400'
        ELSE        'https://images.unsplash.com/photo-1568667256549-094345857637?w=400'
    END,
    'record_' + LEFT(CAST(r.Id AS NVARCHAR(36)), 8) + '.jpg',
    @SeedDateTime,
    'ACTIVE'
FROM Record r;

INSERT INTO Image_Mapping (Id, File_Path, Object_Id, Create_At, Object_Type, Image_Id)
SELECT
    NEWID(),
    img.File_Path,
    CAST(r.Id AS NVARCHAR(36)),
    @SeedDateTime,
    'RECORD',
    img.Id
FROM Images img
JOIN Record r ON img.File_Name = 'record_' + LEFT(CAST(r.Id AS NVARCHAR(36)), 8) + '.jpg';
