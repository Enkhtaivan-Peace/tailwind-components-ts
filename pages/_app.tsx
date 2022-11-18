import Layout from "components/layout/Layout";
import type { AppProps } from "next/app";
import { Provider } from "react-redux";
import { ChainId, ThirdwebProvider } from "@thirdweb-dev/react";
import "../styles/globals.scss";
import { store } from "../redux/store";
function MyApp({ Component, pageProps }: AppProps) {
  const activeChainId = ChainId.Goerli;
  return (
    <ThirdwebProvider desiredChainId={activeChainId}>
      <Provider store={store}>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </Provider>
    </ThirdwebProvider>
  );
}

export default MyApp;
