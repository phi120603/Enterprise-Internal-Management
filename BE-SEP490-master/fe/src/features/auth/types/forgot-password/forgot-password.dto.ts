export type ForgotPasswordRequestDto = {
  email: string;
};

export type ForgotPasswordResponseDto = string;

export type ResetPasswordRequestDto = {
  email: string;
  otp: string;
  newPassword: string;
};

export type ResetPasswordResponseDto = string;

export type ChangePasswordRequestDto = {
  oldPassword: string;
  newPassword: string;
};

export type ChangePasswordResponseDto = string;
