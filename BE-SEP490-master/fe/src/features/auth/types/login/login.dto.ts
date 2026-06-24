export type LoginRequestDto = {
  email: string;
  password: string;
};

export type LoginResponseDto = {
  token: string;
  email: string;
  role: string[];
  department: string[];
};
