import {
  type NotificationCreateDto,
  type NotificationDetailDto,
  type NotificationTableDto,
} from "./notification.dto";
import { type NotificationFormData } from "./notification.form";
import {
  type NotificationDetailDomain,
  type NotificationTableDomain,
} from "./notification.model";
import {
  type NotificationDetailUi,
  type NotificationTableUi,
} from "./notification.ui";

/* DTO -> Domain */
export function mapNotificationTableDtoToDomain(
  dto: NotificationTableDto,
): NotificationTableDomain {
  return {
    id: dto.id,
    title: dto.title,
    detail: dto.detail,
    createdAt: dto.createdAt,
    isRead: dto.read,
  };
}

export function mapNotificationDetailDtoToDomain(
  dto: NotificationDetailDto,
): NotificationDetailDomain {
  return {
    id: dto.id,
    title: dto.title,
    detail: dto.detail,
    createdAt: dto.createdAt,
    isRead: dto.read,
  };
}

/* Domain -> UI */
export function mapNotificationTableDomainToUi(
  notification: NotificationTableDomain,
): NotificationTableUi {
  return {
    id: notification.id,
    title: notification.title,
    detail: notification.detail,
    createdAt: notification.createdAt,
    isRead: notification.isRead,
  };
}

export function mapNotificationDetailDomainToUi(
  notification: NotificationDetailDomain,
): NotificationDetailUi {
  return {
    id: notification.id,
    title: notification.title,
    detail: notification.detail,
    createdAt: notification.createdAt,
    isRead: notification.isRead,
  };
}

/* Domain -> FormData */
export function mapNotificationDomainToForm(
  notification: NotificationDetailDomain,
): NotificationFormData {
  return {
    title: notification.title,
    detail: notification.detail,
  };
}

/* FormData -> DTO */
export function mapNotificationFormToCreateDto(
  data: NotificationFormData,
): NotificationCreateDto {
  return {
    title: data.title,
    detail: data.detail,
  };
}
