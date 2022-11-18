import React from "react";
import { NextPage } from "next";
import { useSession, signIn, signOut } from "next-auth/react";

const LoginPage: NextPage = () => {
  const { data: session } = useSession();
  if (session) {
    return (
      <div>
        Welcome, {session?.user?.email}
        <button onClick={() => signOut()}>Sign Out</button>
      </div>
    );
  }
  return (
    <div>
      you are not signed in. <button onClick={() => signIn()}>Sign in</button>
    </div>
  );
};

export default LoginPage;
