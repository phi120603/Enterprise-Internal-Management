export const department = {
  pages: {
    list: "Quản lý phòng ban",
    detail: "Chi tiết phòng ban",
    create: "Tạo phòng ban",
    update: "Cập nhật phòng ban",
  },
  sections: {
    users: "Nhân sự phòng ban",
  },
  labels: {
    name: "Tên phòng ban",
    code: "Mã phòng ban",
    description: "Mô tả",
    status: "Trạng thái",
  },
  errors: {
    invalidId: "ID phòng ban không hợp lệ",
    notFound: "Không tìm thấy phòng ban",
    emptyList: "Không tìm thấy phòng ban nào",
    invalidName: "Tên phòng ban không hợp lệ.",
    invalidStatus: "Trạng thái phòng ban không hợp lệ.",
    invalidData: "Dữ liệu phòng ban không hợp lệ.",
    notFoundDetail: "Không tìm thấy phòng ban cần hiển thị.",
    modifiedByOther: "Phòng ban đã được chỉnh sửa bởi người khác.",
    statusUpdatePermissionDenied:
      "Đã cập nhật phòng ban, nhưng không thể cập nhật trạng thái do bạn không có quyền.",
    statusUpdateNonEmptyForbidden:
      "Đã cập nhật phòng ban, nhưng không thể đổi trạng thái vì phòng ban vẫn còn nhân sự.",
    statusUpdateMissingTarget:
      "Đã cập nhật phòng ban, nhưng không thể cập nhật trạng thái do thiếu thông tin trạng thái đích.",
    statusUpdateFailed:
      "Đã cập nhật phòng ban thành công, nhưng chưa thể áp dụng thay đổi trạng thái.",
    statusUpdateLocked: "Trạng thái đang bị khóa và không thể thay đổi.",
    updateFailed: "Không thể cập nhật phòng ban.",
    createFailed: "Không thể tạo phòng ban.",
    loadListFailed: "Không thể tải danh sách phòng ban.",
    loadDetailFailed: "Không thể tải chi tiết phòng ban.",
    exportLimitExceeded: "Số lượng dữ liệu xuất vượt quá giới hạn cho phép.",
    exportFailed: "Không thể xuất dữ liệu phòng ban.",
    codeDuplicate: "Mã phòng ban đã tồn tại.",
    notActive: "Phòng ban không đang hoạt động.",
  },
} as const;
