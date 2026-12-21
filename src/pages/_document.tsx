import { Head, Html, Main, NextScript } from "next/document";
import { gradeScript, themeColors } from "~/lib/grade";

export default function Document() {
  return (
    <Html>
      <Head>
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content={themeColors.night} />
        <script dangerouslySetInnerHTML={{ __html: gradeScript }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
