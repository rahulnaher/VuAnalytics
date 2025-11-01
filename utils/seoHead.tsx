import Head from "next/head";

export default function SeoHead({ title, description }: { title: string; description: string }) {
  const siteTitle = title ? `${title} | VuAnalytics` : "VuAnalytics";
  return (
    <Head>
      <title>{siteTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="VuAnalytics" />
      <meta name="theme-color" content="#00F5D4" />
    </Head>
  );
}
