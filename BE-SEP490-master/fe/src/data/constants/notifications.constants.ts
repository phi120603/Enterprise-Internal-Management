import { type NotificationCreateDto } from "@/features/account/entities/notification";

export type NotificationMessage = NotificationCreateDto;

export const NOTIFICATION_MESSAGES = {
  sketch: {
    approvedAndReadyToWork: (sketchName: string): NotificationMessage => ({
      title: "Bản kỹ thuật đã được duyệt - Chuẩn bị làm việc",
      detail: `Bản kỹ thuật "${sketchName}" đã được phê duyệt. Toàn bộ nhân viên vui lòng chuẩn bị để bắt đầu công việc liên quan.`,
    }),
  },
} as const;
