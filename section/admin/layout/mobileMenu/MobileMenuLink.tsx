import React from "react";
import Link from "next/link";
import { IMobileMenuLink } from "./_interface";
import { useAppDispatch } from "redux/hooks";
import { toggleSidebar } from "redux/sidebar/sidebarSlice";
const MobileMenuLink = (props: IMobileMenuLink) => {
  const { text, href } = props;
  const dispatch = useAppDispatch();

  const handleClick = () => {
    dispatch(toggleSidebar({}));
  };
  return (
    <button onClick={handleClick} className="mobilemenuBtn">
      <Link href={href}>{text}</Link>
    </button>
  );
};

export default MobileMenuLink;
