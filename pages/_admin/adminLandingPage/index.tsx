import React from "react";
import { NextPage } from "next";
import NextHead from "components/layouts/admin/layout/head/NextHead";
const AdminLandingPage: NextPage = () => {
  return (
    <>
      <NextHead
        title={"landing admin page"}
        meta={{ name: "description", content: "desc" }}
      />
      landing admin page
    </>
  );
};

export default AdminLandingPage;
