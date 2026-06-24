-- Department_Permission_Role readable view
SELECT
    d.Department_Name,
    d.Department_Code,
    r.Role_Name,
    r.Code_Role,
    p.Permission_Key,
    p.Permission_Type,
    dpr.Permit
FROM Department_Permission_Role dpr
JOIN Department  d ON dpr.Department_Id  = d.Id
JOIN Roles       r ON dpr.Role_Id        = r.Id
JOIN Permission  p ON dpr.Permission_Id  = p.Id
WHERE r.code_role != 'ROLE_ADMIN'
ORDER BY p.Permission_Type, p.Permission_Key, d.Department_Code, r.Code_Role;

SELECT 
    u.User_Name,
    u.Full_Name,
    d.Department_Name,
    d.Department_Code,
    r.Role_Name,
    r.Code_Role
FROM Department_User_Role dur
JOIN Users u ON dur.User_Id = u.Id
JOIN Department d ON dur.Department_Id = d.Id
JOIN Roles r ON dur.Role_Id = r.Id
ORDER BY u.User_Name;