/**
 * @createdBy Phill Anderson 2022/11/15
 */
import React from "react";
import { useSession, signIn, signOut } from "next-auth/react";
import Hamburger from "components/ui/hamburger/Hamburger";
import Icon from "components/ui/icon/Icon";
import { IHeader } from "./_interface";
import { useAppDispatch } from "redux/hooks";
import { toggleSidebar } from "redux/sidebar/sidebarSlice";
import IconButton from "components/ui/button/IconButton";
import { AiOutlineLogout } from "react-icons/ai";
import { Title } from "components/ui/typography/Typography";
import Flex from "components/ui/flex/Flex";
import Link from "next/link";
function Header(props: IHeader): JSX.Element {
  const dispatch = useAppDispatch();
  const handleClick = () => {
    dispatch(toggleSidebar({}));
  };
  const { data: session } = useSession();

  return (
    <header className=" header">
      <Flex gap={10}>
        <Icon />
      </Flex>
      <Hamburger onClick={handleClick} />
      <Link href={"/_admin/socketPage"}>Socket</Link>
      {session?.user && (
        <Flex gap={10}>
          <Title xs text={`сайн байна уу? ${session.user.name}`} />
          <IconButton icon={<AiOutlineLogout />} onClick={() => signOut()} />
        </Flex>
      )}
    </header>
  );
}

export default Header;
