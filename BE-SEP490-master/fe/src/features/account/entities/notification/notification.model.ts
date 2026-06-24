type NotificationBase = {
  id: string;
  title: string;
  detail: string;
  createdAt: string;
  isRead: boolean;
};

export type NotificationTableDomain = NotificationBase;

export type NotificationDetailDomain = NotificationBase;
