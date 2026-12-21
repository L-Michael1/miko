import Head from "next/head";
import { profile } from "~/content";

export default function PageHead({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content={profile.name} />
    </Head>
  );
}
