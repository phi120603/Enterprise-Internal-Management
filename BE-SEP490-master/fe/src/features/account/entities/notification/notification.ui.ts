type NotificationBaseUi = {
  id: string;
  title: string;
  detail: string;
  createdAt: string;
  isRead: boolean;
};

export type NotificationTableUi = NotificationBaseUi;

export type NotificationDetailUi = NotificationBaseUi;
