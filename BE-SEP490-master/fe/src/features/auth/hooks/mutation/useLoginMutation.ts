import { useMutation } from "@tanstack/react-query";
import { authService } from "../../services";
import { useAuth } from "@/app/providers";
import { type ApiError } from "@/types";
import { type LoginRequestDto, type LoginResponseDto } from "../../types/login";

export function useLoginMutation() {
  const { login } = useAuth();

  return useMutation<LoginResponseDto, ApiError, LoginRequestDto>({
    mutationFn: authService.login,

    onSuccess: (data: LoginResponseDto) => {
      login(data.token);
    },
  });
}
