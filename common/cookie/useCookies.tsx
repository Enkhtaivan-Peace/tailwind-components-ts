import { useDispatch } from "react-redux";
import { rdxRemoveCookie, rdxSetCookie } from "./cookieStore";

/**
 * @returns `set` cookie үүсгэх
 * @returns `get` cookie - ээс утга авах
 * @returns `remove` cookie устгах
 */
const useCookies = () => {
  const dispatch = useDispatch();

  const setCookie = async (
    name: string,
    value: string,
    expire: string
  ): Promise<void> => {
    dispatch(rdxSetCookie({ name, value, expire }));
  };

  const getCookie = async (name: string): Promise<string | undefined> => {
    const value = document.cookie.match("(^|;) ?" + name + "=([^;]*)(;|$)");
    return value ? unescape(value[2]) : undefined;
  };

  const removeCookie = async (name: string): Promise<void> => {
    dispatch(rdxRemoveCookie(name));
  };

  return { setCookie, getCookie, removeCookie };
};

export async function getCookies(name: string): Promise<string | undefined> {
  const value = document.cookie.match("(^|;) ?" + name + "=([^;]*)(;|$)");
  return value ? unescape(value[2]) : undefined;
}
export default useCookies;
