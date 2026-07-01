export interface LoginReq {
  email: string;
  password: string;
}

export interface LoginRes {
  token: string;
  user: User;
}

export interface User {
  id: number;
  name: string;
  email: string;
}