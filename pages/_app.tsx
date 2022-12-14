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
import useUrl from "utils/useUrl";
import SiteLayout from "components/layouts/site/siteLayout";

function MyApp({ Component, pageProps }: AppProps) {
  const activeChainId = ChainId.Goerli;
  const { isAdminUrl } = useUrl();
  const isAdminSite = isAdminUrl();

  return (
    <ThirdwebProvider desiredChainId={activeChainId}>
      <Provider store={store}>
        <SessionProvider session={pageProps.session} refetchInterval={5 * 60}>
          {isAdminSite ? (
            <Layout>
              <Component {...pageProps} />
            </Layout>
          ) : (
            <SiteLayout>
              <Component {...pageProps} />
            </SiteLayout>
          )}
        </SessionProvider>
      </Provider>
    </ThirdwebProvider>
  );
}

export default appWithTranslation(MyApp);
