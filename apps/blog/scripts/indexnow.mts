/**
 * Pings IndexNow (Bing, Yandex, Seznam, Naver, Yep — they share submissions)
 * with URLs that were just published or changed. Run by
 * .github/workflows/indexnow.yml after a merge to main; safe to run by hand.
 *
 *   pnpm --filter blog indexnow <path...> [--dry-run]
 *
 * Paths are site-relative: `my-post`, `til/my-til`, `/`. The key is public
 * by design — IndexNow proves ownership by fetching it from
 * public/<key>.txt, so it lives in the repo rather than in a secret.
 * Google doesn't take part; the sitemap still covers it.
 */
import { site } from "../lib/site";

const KEY = "4ce7502a8f45b650d171b203056cc3aa";
const ENDPOINT = "https://api.indexnow.org/indexnow";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const paths = args.filter((arg) => !arg.startsWith("--"));

if (paths.length === 0) {
  console.error("Usage: pnpm --filter blog indexnow <path...> [--dry-run]");
  process.exit(1);
}

const urlList = [
  ...new Set(
    paths.map((path) => {
      const clean = path.replace(/^\/+|\/+$|\.mdx$/g, "");
      return clean ? `${site.url}/${clean}` : site.url;
    }),
  ),
];
const host = new URL(site.url).host;
const keyLocation = `${site.url}/${KEY}.txt`;

/** Waits for the Vercel deploy to serve the URL, so engines don't crawl a 404. */
async function waitForLive(url: string, attempts = 40) {
  for (let i = 0; i < attempts; i++) {
    const response = await fetch(url, { method: "HEAD" });
    if (response.ok) return;
    await new Promise((resolve) => setTimeout(resolve, 15_000));
  }
  throw new Error(`${url} still isn't live after ${attempts * 15}s`);
}

if (dryRun) {
  console.log(`IndexNow (dry run) → ${ENDPOINT}`);
  console.log(
    JSON.stringify({ host, key: KEY, keyLocation, urlList }, null, 2),
  );
  process.exit(0);
}

await waitForLive(keyLocation);
for (const url of urlList) await waitForLive(url);

const response = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key: KEY, keyLocation, urlList }),
});

// 200 = accepted, 202 = accepted, key validation pending.
if (response.status !== 200 && response.status !== 202) {
  throw new Error(
    `IndexNow rejected the submission: ${response.status} ${await response.text()}`,
  );
}
console.log(
  `IndexNow: submitted ${urlList.length} URL(s) (${response.status}).`,
);
for (const url of urlList) console.log(`  ${url}`);
