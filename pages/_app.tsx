import Layout from "components/layouts/admin/layout/Layout";
import type { AppProps } from "next/app";
import { Provider } from "react-redux";
import { ChainId, ThirdwebProvider } from "@thirdweb-dev/react";
import "../styles/globals.scss";
import { store } from "../redux/store";
import { SessionProvider } from "next-auth/react";
import { Session } from "next-auth";
function MyApp({ Component, pageProps }: AppProps<{ session: Session }>) {
  const activeChainId = ChainId.Goerli;
  return (
    <ThirdwebProvider desiredChainId={activeChainId}>
      <Provider store={store}>
        <SessionProvider session={pageProps.session} refetchInterval={5 * 60}>
          <Layout>
            <Component {...pageProps} />
          </Layout>
        </SessionProvider>
      </Provider>
    </ThirdwebProvider>
  );
}

export default MyApp;
