export function getSiteUrl() {
  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const previewHost = process.env.VERCEL_URL;
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;

  if (configuredUrl) {
    return new URL(configuredUrl);
  }

  if (productionHost) {
    return new URL(`https://${productionHost}`);
  }

  if (previewHost) {
    return new URL(`https://${previewHost}`);
  }

  return new URL("http://localhost:3000");
}
