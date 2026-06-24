import { API_ROUTES } from "@/data/config/routing/api-routes";
import { apiClient } from "@/lib/apiClient";
import {
  type NotificationTableDomain,
  type NotificationTableDto,
  type NotificationCreateDto,
  mapNotificationTableDtoToDomain,
} from "../entities/notification";

export const accountService = {
  async getUnreadNotifications(): Promise<NotificationTableDomain[]> {
    const res = await apiClient.get<NotificationTableDto[]>(
      API_ROUTES.notification.notificationsUnread,
    );

    return res.data.map(mapNotificationTableDtoToDomain);
  },

  async getAllNotifications(): Promise<NotificationTableDomain[]> {
    const res = await apiClient.get<NotificationTableDto[]>(
      API_ROUTES.notification.notifications,
    );

    return res.data.map(mapNotificationTableDtoToDomain);
  },

  async markAsRead(id: string): Promise<void> {
    await apiClient.put(API_ROUTES.notification.markAsRead(id));
  },

  async markAllAsRead(): Promise<void> {
    await apiClient.put(API_ROUTES.notification.markAllAsRead);
  },

  async createAllNotification(dto: NotificationCreateDto): Promise<void> {
    await apiClient.post(API_ROUTES.notification.createAll, dto);
  },
};
