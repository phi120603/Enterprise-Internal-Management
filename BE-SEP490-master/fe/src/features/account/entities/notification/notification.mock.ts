import {
  type NotificationDetailDomain,
  type NotificationTableDomain,
} from "./notification.model";

export const mockNotificationTable: NotificationTableDomain[] = [
  {
    id: "1",
    title: "Đơn hàng mới được tạo",
    detail: "Đơn hàng #DH-001 đã được tạo thành công.",
    createdAt: "2026-04-20T08:00:00Z",
    isRead: false,
  },
  {
    id: "2",
    title: "Yêu cầu phê duyệt",
    detail: "Có một yêu cầu phê duyệt mới đang chờ xử lý.",
    createdAt: "2026-04-19T14:30:00Z",
    isRead: true,
  },
];

export const mockNotificationDetail: NotificationDetailDomain = {
  id: "1",
  title: "Đơn hàng mới được tạo",
  detail: "Đơn hàng #DH-001 đã được tạo thành công.",
  createdAt: "2026-04-20T08:00:00Z",
  isRead: false,
};
