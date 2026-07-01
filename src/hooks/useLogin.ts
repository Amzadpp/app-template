import { useMutation } from '@tanstack/react-query';
import { loginApi } from '../services/auth';

export const useLogin = () =>
  useMutation({
    mutationFn: loginApi,
  });