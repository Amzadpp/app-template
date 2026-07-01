
import api from '../api/client';
import { API_ENDPOINTS } from '../constant/constant';
import { LoginReq, LoginRes } from '../types/auth';

export const loginApi = async (
  data: LoginReq,
): Promise<LoginRes> => {
  const { data: response } = await api.post<LoginRes>(
    API_ENDPOINTS.LOGIN,
    data,
  );

  return response;
};