import { useMetamask, useAddress, useDisconnect } from "@thirdweb-dev/react";
const useWeb3 = () => {
  const connectMetaMask = useMetamask();
  const address = useAddress();
  const disconnect = useDisconnect();

  return { connectMetaMask, address, disconnect };
};

export default useWeb3;
