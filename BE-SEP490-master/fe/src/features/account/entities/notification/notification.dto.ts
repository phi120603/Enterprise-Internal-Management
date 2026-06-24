type NotificationBaseDto = {
  id: string;
  title: string;
  detail: string;
  createdAt: string;
  read: boolean;
};

export type NotificationTableDto = NotificationBaseDto;

export type NotificationDetailDto = NotificationBaseDto;

export type NotificationCreateDto = {
  title: string;
  detail: string;
};
