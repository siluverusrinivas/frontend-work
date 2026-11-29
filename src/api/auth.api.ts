import api  from "./axios";
import type {
  AuthResponse,
  LoginPayload,
  LoginResponse,
  RegisterPayload,
} from "../types/auth.types";


export const RegisterUser = async (
  data: RegisterPayload,
): Promise<AuthResponse> => {
  const response = await api.post("register/", data);
  return response.data;
}

export const LoginUser = async (
  data: LoginPayload,
): Promise<LoginResponse> => {
  const response = await api.post("login/", data);
  return response.data;
}