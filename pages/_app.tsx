import { Provider } from "react-redux";
import type { AppProps } from "next/app";
import { SessionProvider } from "next-auth/react";
import { ChainId, ThirdwebProvider } from "@thirdweb-dev/react";
import Layout from "components/layouts/admin/layout/Layout";
import { store } from "../redux/store";
import { useRouter } from "next/router";
import { appWithTranslation } from "next-i18next";
import { IntlProvider } from "react-intl";
import "../styles/globals.scss";

function MyApp({ Component, pageProps }: AppProps) {
  const activeChainId = ChainId.Goerli;
  const { locale } = useRouter() as any;
  // console.log('locale"', locale);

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

export default appWithTranslation(MyApp);
