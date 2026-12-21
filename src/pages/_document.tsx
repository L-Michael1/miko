import { Head, Html, Main, NextScript } from "next/document";
import { gradeScript, themeColors } from "~/lib/grade";

export default function Document() {
  return (
    <Html>
      <Head>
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
