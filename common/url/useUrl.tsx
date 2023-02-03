import React from "react";
import { useRouter } from "next/router";
function useUrl() {
  const { pathname } = useRouter();

  function checkFirstUrl(): string {
    const firstUrl = pathname.split("/")[1];
    return firstUrl;
  }

  function isAdminUrl(): boolean {
    const url = checkFirstUrl();
    return url === "_admin" ? true : false;
  }
  return { pathname, checkFirstUrl, isAdminUrl };
}

export default useUrl;
