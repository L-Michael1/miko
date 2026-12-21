/** @type {import("next").NextConfig} */
const config = {
  reactStrictMode: true,
  // geist ships ESM that imports next/font/local; Next 14.0 needs to compile it.
  transpilePackages: ["geist"],

  /**
   * If you are using `appDir` then you must comment the below `i18n` config out.
   *
   * @see https://github.com/vercel/next.js/issues/41980
   */
  i18n: {
    locales: ["en"],
    defaultLocale: "en",
  },
};

export default config;
