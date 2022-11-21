import { IGeneralState } from "redux/_reduxInterface";

export interface ILoginData {
  email: string;
  password: string;
}
export interface IUser {
  email: string | null;
  name: string | null;
  phoneNumber: number | null;
  photo: string | null;
}
export interface IResLogin {
  success: boolean;
  token: string | null;
  message: string | null;
  user: IUser | null;
}

export interface IAuthState extends IGeneralState, IResLogin {}
