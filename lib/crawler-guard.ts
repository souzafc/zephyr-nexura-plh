/**
 * Crawlers allowed to fetch the site. This list is the source of truth for
 * both /robots.txt and the request proxy.
 */
export const ALLOWED_CRAWLERS = ["Space33Bot"] as const;

/** Vercel platform probes (deployment screenshots, favicon fetch). */
const VERCEL_INFRA = /vercel-(screenshot|favicon|bot)/i;

/**
 * Generic crawler / scraper UAs. Allowed crawlers are checked first because
 * names like Space33Bot contain "bot".
 */
const CRAWLER_UA =
  /bot|crawler|spider|crawling|slurp|wget|curl|python-requests|httpclient|libwww-perl|scrapy|phantomjs|headlesschrome|facebookexternalhit|facebot|ia_archiver|whatsapp|skypeuripreview|embedly|quora link preview|outbrain|flipboard|vkshare|nuzzel|qwantify|bitrix|semrush|ahrefs|dotbot|petalbot|bytespider|gptbot|claude|anthropic|ccbot|perplexity|amazonbot|cohere-ai|diffbot|applebot|bingpreview|duckduck|yandex|baidu|sogou|seznam|exabot|screaming frog|dataforseo|oai-search|chatgpt|meta-external|google-extended|googleother|storebot-google|adsbot-google|apis-google|feedfetcher|mediapartners-google/i;

function isAllowedCrawler(userAgent: string): boolean {
  const ua = userAgent.toLowerCase();
  return ALLOWED_CRAWLERS.some((agent) => ua.includes(agent.toLowerCase()));
}

export function isCrawlerRequestAllowed(
  userAgent: string | null,
  pathname: string,
): boolean {
  if (pathname === "/robots.txt") return true;

  const ua = userAgent?.trim() ?? "";
  if (!ua) return false;
  if (isAllowedCrawler(ua) || VERCEL_INFRA.test(ua)) return true;
  return !CRAWLER_UA.test(ua);
}
