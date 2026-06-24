export const messages = {
  auth: {
    noPermission: "Bạn không có quyền truy cập vào trang này.",
    loginRequiredTitle: "Yêu cầu đăng nhập",
    loginRequired: "Bạn cần đăng nhập để tiếp tục.",
    sessionExpired: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
    logoutConfirmTitle: "Xác nhận đăng xuất",
    logoutConfirmMessage: "Bạn có chắc chắn muốn đăng xuất không?",
    logoutAction: "Đăng xuất",
  },

  system: {
    backToHome: "Quay lại trang chủ",
    reloadPage: "Tải lại trang",
    dismiss: "Đã hiểu",
    cancel: "Hủy",
    confirm: "Xác nhận",
    deleteAction: "Xóa",
    networkError: "Lỗi kết nối. Vui lòng kiểm tra kết nối mạng.",
    noActionPermission: "Bạn không có quyền thực hiện hành động này.",
    serverTryLater: "Lỗi máy chủ. Vui lòng thử lại sau.",
    exportFailed: "Xuất file thất bại. Vui lòng thử lại.",
    exportUnexpected: "Đã xảy ra lỗi khi xuất file.",

    unauthorized: {
      heading: "401 - Không được phép",
      description: "Xin lỗi, bạn không có quyền truy cập vào trang này.",
    },

    forbidden: {
      heading: "403 - Bị từ chối truy cập",
      description: "Xin lỗi, bạn không có quyền thực hiện hành động này.",
    },

    notFound: {
      heading: "404 - Không tìm thấy trang",
      description: "Xin lỗi, trang bạn đang tìm kiếm không tồn tại.",
    },

    serverError: {
      heading: "500 - Lỗi máy chủ",
      description: "Xin lỗi, đã xảy ra lỗi với máy chủ.",
    },
  },

  navigation: {
    backToOverview: "Quay lại tổng quan",
    backToLogin: "Quay lại đăng nhập",
    leaveWarningTitle: "Thay đổi chưa lưu",
    leaveWarningMessage:
      "Bạn có thay đổi chưa được lưu. Nếu rời đi, dữ liệu sẽ bị mất. Bạn có muốn tiếp tục không?",
    leaveAction: "Rời đi",

    backToList: {
      sketch: "Quay lại quản lý bản kỹ thuật",
      draft: "Quay lại quản lý bản thô",
      home: "Quay lại trang chủ",
      collection: "Quay lại quản lý bộ sưu tập",
      fabric: "Quay lại quản lý vải",
      record: "Quay lại quản lý biên bản",
      user: "Quay lại quản lý tài khoản",
      department: "Quay lại quản lý phòng ban",
      unc: "Quay lại quản lý UNC",
      invoice: "Quay lại quản lý hóa đơn",
      plan: "Quay lại quản lý kế hoạch",
      project: "Quay lại quản lý dự án",
      application: "Quay lại quản lý đơn",
      proposal: "Quay lại quản lý đơn đề xuất",
      qc: "Quay lại quản lý đơn kiểm tra chất lượng",
      hardGrn: "Quay lại quản lý đơn nhập kho cứng",
      replacementOrder: "Quay lại quản lý đơn sản xuất bù",
      vendor: "Quay lại quản lý nhà cung cấp",
      warehouse: "Quay lại quản lý kho",
      item: "Quay lại quản lý hàng hóa",
      softGrn: "Quay lại quản lý đơn nhập kho mềm",
      outboundNote: "Quay lại quản lý đơn xuất kho",
    },

    backToDetail: {
      proposal: "Quay lại thông tin đề xuất",
      sketch: "Quay lại thông tin bản kỹ thuật",
      draft: "Quay lại thông tin bản thô",
      collection: "Quay lại thông tin bộ sưu tập",
      fabric: "Quay lại thông tin vải",
      record: "Quay lại chi tiết biên bản",
      softGrn: "Quay lại chi tiết đơn nhập kho mềm",
      user: "Quay lại thông tin tài khoản",
      department: "Quay lại thông tin phòng ban",
      unc: "Quay lại thông tin UNC",
      invoice: "Quay lại thông tin hóa đơn",
      plan: "Quay lại thông tin kế hoạch",
      project: "Quay lại thông tin dự án",
      replacementOrder: "Quay lại chi tiết đơn sản xuất bù",
      vendor: "Quay lại thông tin nhà cung cấp",
      warehouse: "Quay lại thông tin kho",
      item: "Quay lại thông tin hàng hóa",
      outboundNote: "Quay lại chi tiết đơn xuất kho",
    },

    backToCreate: {
      record: "Quay lại tạo biên bản",
      softGrn: "Quay lại tạo đơn nhập kho mềm",
    },

    backToUpdate: {
      softGrn: "Quay lại cập nhật đơn nhập kho mềm",
    },
  },
} as const;
