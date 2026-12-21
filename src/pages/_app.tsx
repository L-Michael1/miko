import { type AppType } from "next/app";

import AppShell from "~/components/AppShell";
import { fontVariables } from "~/styles/fonts";

import "~/styles/globals.css";

const MyApp: AppType = ({ Component, pageProps }) => {
  return (
    <div className={fontVariables}>
      <AppShell>
        <Component {...pageProps} />
      </AppShell>
    </div>
  );
};

export default MyApp;
