import { ethers } from "ethers";
declare var window: any;

const provider = new ethers.providers.Web3Provider(window.etherium);
export async function connectMetaMask() {
  const signer = provider.getSigner();
  const address = await signer.getAddress();

  const sign = await signer.signMessage("Тавтай морил энэ бол тэст!");
}
