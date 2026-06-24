export const project = {
  pages: {
    list: "Quản lý dự án",
    detail: "Chi tiết dự án",
    create: "Tạo dự án mới",
    update: "Cập nhật dự án",
  },
  labels: {
    name: "Tên dự án",
    description: "Mô tả",
    createdTime: "Ngày tạo",
    planCount: "Số kế hoạch",
    cardTitle: "Dự án",
  },
  actions: {
    viewDetail: "Xem chi tiết dự án",
  },
  errors: {
    invalidId: "ID dự án không hợp lệ",
    notFound: "Không tìm thấy dự án",
    emptyList: "Không tìm thấy dự án nào",
    invalidName: "Tên dự án không hợp lệ.",
    duplicateName: "Tên dự án đã tồn tại.",
    invalidData: "Dữ liệu dự án không hợp lệ.",
    notFoundDetail: "Không tìm thấy dự án cần hiển thị.",
    modifiedByOther: "Dự án đã được chỉnh sửa bởi người khác.",
    createFailed: "Không thể tạo dự án.",
    updateFailed: "Không thể cập nhật dự án.",
    loadListFailed: "Không thể tải danh sách dự án.",
    loadDetailFailed: "Không thể tải chi tiết dự án.",
    exportFailed: "Không thể xuất danh sách dự án.",
  },
} as const;
