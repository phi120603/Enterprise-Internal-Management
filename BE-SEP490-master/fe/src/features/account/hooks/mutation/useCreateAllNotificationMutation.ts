import { useMutation } from "@tanstack/react-query";
import { type ApiError } from "@/types";
import { type NotificationCreateDto } from "../../entities/notification";
import { accountService } from "../../services";

export function useCreateAllNotificationMutation() {
  return useMutation<void, ApiError, NotificationCreateDto>({
    mutationFn: (dto: NotificationCreateDto) =>
      accountService.createAllNotification(dto),
  });
}
