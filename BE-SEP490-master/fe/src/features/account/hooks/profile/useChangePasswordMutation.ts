import { useMutation } from "@tanstack/react-query";
import { authService } from "@/features/auth/services/auth.service";
import { type ChangePasswordRequestDto } from "@/features/auth/types/forgot-password/forgot-password.dto";

export function useChangePasswordMutation() {
  return useMutation({
    mutationFn: (data: ChangePasswordRequestDto) =>
      authService.changePassword(data),
  });
}
