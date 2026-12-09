// Dedicated Next.js navigation/back check. Defaults to intercepted GA collection.
// This intentionally fails while the documented account history/query privacy gap remains.
const { chromium } = require("playwright"),
  fs = require("fs"),
  assert = require("assert/strict");
const localBase = process.env.QA_LOCAL_URL || "http://127.0.0.1:3112";
if (!["127.0.0.1", "localhost"].includes(new URL(localBase).hostname))
  throw new Error("Local build required");
const output =
  process.env.QA_OUTPUT || "/tmp/bear-media-analytics-navigation.json";
const realTransport = process.env.QA_GA_TRANSPORT === "1";
(async () => {
  const b = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    args: ["--no-sandbox"],
  });
  const p = await b.newPage();
  const out = {
    environment: realTransport
      ? "isolated local build; actual Google transport; no production change"
      : "isolated local build; GA collection intercepted",
    events: [],
    errors: [],
  };
  await p.route(/https:\/\/[^/]*clarity\.ms\//, (r) => r.abort());
  await p.route("https://bear-media.com/**", async (r) => {
    const u = new URL(r.request().url());
    await r.fulfill({
      response: await r.fetch({ url: localBase + u.pathname + u.search }),
    });
  });
  await p.addInitScript(() => {
    try {
      localStorage.setItem("bear-media-site-analytics-v1", "accepted");
    } catch {}
    const orig = Node.prototype.appendChild;
    Node.prototype.appendChild = function (s) {
      if (s.src?.includes("googletagmanager"))
        window.gtag?.("set", {
          debug_mode: true,
          traffic_type: "internal",
          audit_run: "analytics-audit-navigation",
        });
      return orig.call(this, s);
    };
  });
  await p.route("**/*google-analytics.com/**", (r) =>
    realTransport ? r.continue() : r.fulfill({ status: 204 }),
  );
  p.on("response", (r) => {
    if (r.url().includes("google-analytics.com/g/collect")) {
      const q = new URL(r.url()).searchParams;
      for (const line of (r.request().postData() || "")
        .split(/\r?\n/)
        .filter(Boolean).length
        ? (r.request().postData() || "").split(/\r?\n/).filter(Boolean)
        : [""]) {
        const a = new URLSearchParams(q);
        for (const [k, v] of new URLSearchParams(line)) a.set(k, v);
        if (a.get("en") === "page_view")
          out.events.push({
            event: a.get("en"),
            status: r.status(),
            location: a.get("dl"),
            referrer: a.get("dr"),
          });
      }
    }
  });
  p.on("pageerror", (e) => out.errors.push(e.message));
  await p.goto(
    "https://bear-media.com/website-design-west-lothian?private=must-not-send",
    { waitUntil: "domcontentloaded" },
  );
  await p.waitForTimeout(8500);
  await p.evaluate(() => (window.qaDocumentMarker = "same-document"));
  const a = p
    .locator('[data-website-gallery] a[href="/projects/colins-canines"]')
    .filter({ visible: true })
    .first();
  await a.click();
  await p.waitForURL("**/projects/colins-canines");
  await p.waitForTimeout(8500);
  out.sameDocument = await p.evaluate(
    () => window.qaDocumentMarker === "same-document",
  );
  await p.goBack({ waitUntil: "domcontentloaded" });
  await p.waitForTimeout(8500);
  out.afterBack = await p.evaluate(
    () => window.qaDocumentMarker === "same-document",
  );
  await p.unrouteAll({ behavior: "ignoreErrors" });
  await b.close();
  fs.writeFileSync(output, JSON.stringify(out, null, 2));
  console.log(out);
  assert.ok(out.sameDocument && out.afterBack);
  assert.equal(out.events.length, 3);
  out.historyQueryPrivacyGap = JSON.stringify(out.events).includes(
    "must-not-send",
  );
  fs.writeFileSync(output, JSON.stringify(out, null, 2));
  assert.equal(
    out.historyQueryPrivacyGap,
    false,
    "Account history events still expose arbitrary query text. Do not enable manual mode until history page views are disabled and retested.",
  );
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
