export const perm = {
  pages: {
    list: "Quản lý phân quyền",
  },
  labels: {
    name: "Tên quyền",
    description: "Mô tả",
    permissionType: "Loại quyền",
    department: "Phòng ban",
    role: "Vai trò",
    permit: "Được phép",
  },
  actions: {
    viewDetail: "Xem ma trận vai trò",
    update: "Cập nhật quyền",
  },
  errors: {
    emptyList: "Không tìm thấy quyền nào",
    notFound: "Không tìm thấy quyền",
    loadListFailed: "Không thể tải danh sách quyền",
    loadDetailFailed: "Không thể tải chi tiết quyền",
    updateFailed: "Không thể cập nhật quyền",
  },
} as const;
