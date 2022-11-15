import Link from "next/link";
import React from "react";
import { IMenuItem } from "./_interface";
import { useRouter } from "next/router";
function MenuItem(props: IMenuItem): JSX.Element {
  const { text, href } = props;
  const router = useRouter();

  return (
    <button className={`menuItem ${router.asPath === href ? "active" : ""}`}>
      <Link href={href}>{text}</Link>
    </button>
  );
}

export default MenuItem;
