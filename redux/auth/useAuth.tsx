/**
 * @createdBy Phill Anderson 2022/11/15
 */
import React, { useEffect, useState } from "react";
import useCookies from "common/cookie/useCookies";
import { getLocal, removeLocal, setLocal } from "common/storage/storageHook";
import { useAppDispatch, useAppSelector } from "redux/hooks";
import { isTokenExpired, parseToken } from "utils/token_functions";
import { loginUser, logoutUser, selectAuth } from "./authSlice";
import { ILoginData } from "./_interface";

const useAuth = () => {
  const auth = useAppSelector(selectAuth);
  const { setCookie, getCookie, removeCookie } = useCookies();
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const dispatch = useAppDispatch();
  const localUser = getLocal("authUser");

  async function login(loginData: ILoginData) {
    dispatch(loginUser(loginData))
      .unwrap()
      .then((res) => console.log(res))
      .catch((e) => console.log("aaaa", e));
  }

  function logout() {
    dispatch(logoutUser());
    removeCookie("access_token");
    removeLocal("authUser");
    removeLocal("authPass");
  }

  useEffect(() => {
    const parsedToken = parseToken(auth.token);
    if (auth.user && auth.token) {
      setCookie("access_token", auth.token, parsedToken.exp);
      setLocal("authUser", auth.user);
    }
    getCookie("access_token").then((cookieToken) => {
      setAccessToken(cookieToken ? cookieToken : null);
    });
  }, [auth.user]);

  return { localUser, accessToken, auth, login, logout };
};

export default useAuth;
