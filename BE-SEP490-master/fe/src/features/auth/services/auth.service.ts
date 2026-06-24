import { type LoginRequestDto, type LoginResponseDto } from "../types/login";
import {
  type ChangePasswordRequestDto,
  type ChangePasswordResponseDto,
  type ForgotPasswordRequestDto,
  type ForgotPasswordResponseDto,
  type ResetPasswordRequestDto,
  type ResetPasswordResponseDto,
} from "../types/forgot-password";
import { apiClient } from "@/lib/apiClient";
import { API_ROUTES } from "@/data/config/routing/api-routes";

export const authService = {
  async login(data: LoginRequestDto): Promise<LoginResponseDto> {
    const res = await apiClient.post<LoginResponseDto>(
      API_ROUTES.auth.login,
      data,
    );

    return res.data;
  },

  async forgotPassword(
    data: ForgotPasswordRequestDto,
  ): Promise<ForgotPasswordResponseDto> {
    const res = await apiClient.post<ForgotPasswordResponseDto>(
      API_ROUTES.auth.forgotPassword,
      data,
    );

    return res.data;
  },

  async resetPassword(
    data: ResetPasswordRequestDto,
  ): Promise<ResetPasswordResponseDto> {
    const res = await apiClient.post<ResetPasswordResponseDto>(
      API_ROUTES.auth.resetPassword,
      data,
    );

    return res.data;
  },

  async changePassword(
    data: ChangePasswordRequestDto,
  ): Promise<ChangePasswordResponseDto> {
    const res = await apiClient.post<ChangePasswordResponseDto>(
      API_ROUTES.auth.changePassword,
      data,
    );

    return res.data;
  },

  async logout(): Promise<void> {
    await apiClient.post(API_ROUTES.auth.logout);
  },

  //   async register(data: unknown): Promise<void> {
  //     return apiClient.post(API_ROUTES.auth.register, data);
  //   },
};
