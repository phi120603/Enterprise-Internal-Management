import { useMutation } from "@tanstack/react-query";
import { authService } from "../../services";
import { type ApiError } from "@/types";
import {
  type ForgotPasswordRequestDto,
  type ForgotPasswordResponseDto,
} from "../../types/forgot-password";

export function useForgotPasswordMutation() {
  return useMutation<
    ForgotPasswordResponseDto,
    ApiError,
    ForgotPasswordRequestDto
  >({
    mutationFn: authService.forgotPassword,
  });
}
