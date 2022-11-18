import React from "react";
import { NextPage } from "next";
import Button from "components/ui/button/Button";
import RightIconButton from "components/ui/button/RightIconButton";
import Grid from "components/ui/grid/Grid";
import { SiEthereum } from "react-icons/si";
import useWeb3 from "web3/useWeb3";
import { Text, Title } from "components/ui/typography/Typography";
import Flex from "components/ui/flex/Flex";
import { ConnectWallet, useContract, Web3Button } from "@thirdweb-dev/react";
import NextHead from "components/layouts/admin/layout/head/NextHead";
const EthersPage: NextPage = () => {
  const { address, connectMetaMask, disconnect } = useWeb3();
  // const { contract } = useContract(address); //энийг яаж ажиллуулах?
  let text = address ? "Metamask-тай холбогдсон " : "Metamask-тай холбогдоогүй";
  let text2 = address
    ? `${address.substring(0, 5)} ... ${address.substring(address.length - 5)}`
    : "";

  return (
    <>
      <NextHead title={"web3 page"} />
      <div>
        <RightIconButton
          icon={<SiEthereum color="#fff" />}
          text={address ? "гарах" : "нэвтрэх"}
          btnTextColor="#fff"
          secondary
          sm
          onClick={() => (address ? disconnect() : connectMetaMask())}
        />

        <Flex gap={10}>
          <Text sm warning text={text} />
          {address && <Text sm info text={text2} />}
        </Flex>
        <Title text="Metamask Wallet: " info semiBold />
        <div className=" w-10">
          <ConnectWallet accentColor="#b8c7de" colorMode="light" />
        </div>
      </div>
    </>
  );
};

export default EthersPage;
