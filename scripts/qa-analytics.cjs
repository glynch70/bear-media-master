// Optional tools outside the site lockfile. Build with NEXT_PUBLIC_GA_ID configured, then start locally.
// Default: intercept all GA collection. QA_GA_TRANSPORT=1 enables labelled real Google transport for non-lead events only.
// Synthetic enquiries and their lead events are ALWAYS intercepted; Clarity/advertising collection is blocked.
const { chromium } = require("playwright");
const fs = require("fs"),
  assert = require("assert/strict");
const localBase = process.env.QA_LOCAL_URL || "http://127.0.0.1:3112";
if (!["127.0.0.1", "localhost"].includes(new URL(localBase).hostname))
  throw new Error("QA_LOCAL_URL must be a local build, never production");
const output = process.env.QA_OUTPUT || "/tmp/bear-media-analytics-qa.json";
const realTransport = process.env.QA_GA_TRANSPORT === "1";
(async () => {
  const out = {
    date: new Date().toISOString(),
    environment: realTransport
      ? "isolated local production build, real Google transport; no production code change"
      : "isolated local production build; all GA collection intercepted",
    events: [],
    mockedLeadEvents: [],
    errors: [],
    pages: [],
    guards: [],
  };
  const b = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    args: ["--no-sandbox"],
  });
  for (const width of [390, 1440]) {
    const c = await b.newContext({
      viewport: { width, height: 900 },
      reducedMotion: "reduce",
    });
    const p = await c.newPage();
    await p.route(/https:\/\/[^/]*(?:clarity\.ms|bzrcdn\.openai\.com)\//, (r) =>
      r.abort(),
    );
    p.on("pageerror", (e) => out.errors.push(e.message));
    await p.route("https://bear-media.com/**", async (r) => {
      const u = new URL(r.request().url());
      if (u.pathname === "/api/contact") {
        return r.fulfill({
          json: {
            success: true,
            measurementEventId: "local-mocked-not-delivery",
          },
        });
      }
      const rr = await r.fetch({ url: localBase + u.pathname + u.search });
      await r.fulfill({ response: rr });
    });
    await c.addInitScript(() => {
      try {
        localStorage.setItem("bear-media-site-analytics-v1", "accepted");
        localStorage.setItem("bear-media-ad-measurement-v1", "declined");
      } catch {}
      const orig = Node.prototype.appendChild;
      Node.prototype.appendChild = function (el) {
        if (el.src?.includes("googletagmanager.com/gtag/js"))
          window.gtag?.("set", {
            debug_mode: true,
            traffic_type: "internal",
            audit_run: "analytics-audit-20261209",
          });
        return orig.call(this, el);
      };
    });
    await p.route("**/*google-analytics.com/**", async (r) => {
      const u = new URL(r.request().url());
      const payload = u.search + "&" + (r.request().postData() || "");
      if (
        !realTransport ||
        /en=(generate_lead|contact_form_submit|training_enquiry_submitted)/.test(
          payload,
        )
      ) {
        out.mockedLeadEvents.push({
          width,
          events: [...payload.matchAll(/(?:^|[&\n])en=([^&\n]+)/g)].map(
            (x) => x[1],
          ),
          status: "intercepted locally; NOT sent to Google",
        });
        return r.fulfill({ status: 204 });
      }
      return r.continue();
    });
    p.on("response", (r) => {
      if (r.url().includes("google-analytics.com/g/collect")) {
        const q = new URL(r.url()).searchParams;
        const lines = (r.request().postData() || "")
          .split(/\r?\n/)
          .filter(Boolean);
        for (const line of lines.length ? lines : [""]) {
          const merged = new URLSearchParams(q);
          for (const [k, v] of new URLSearchParams(line)) merged.set(k, v);
          const params = Object.fromEntries(
            [...merged].filter(([k]) =>
              /^(en|dl|dr|cs|cm|cn|cc|dp|ep\.|epn\.)/.test(k),
            ),
          );
          out.events.push({
            width,
            status: r.status(),
            transport:
              !realTransport ||
              /^(generate_lead|contact_form_submit|training_enquiry_submitted)$/.test(
                merged.get("en") || "",
              )
                ? "intercepted locally"
                : "Google Analytics",
            ...params,
          });
        }
      }
    });
    await p.goto(
      "https://bear-media.com/video-production-west-lothian?utm_source=meta&utm_medium=paid_social&utm_campaign=nov2026_property&private=must-not-send",
      { waitUntil: "domcontentloaded" },
    );
    await p.waitForTimeout(8500);
    out.pages.push({
      width,
      page: "video-production",
      gtag: await p.evaluate(() => !!window.gtag),
    });
    const cta = p
      .locator('main a[href^="/contact"]')
      .filter({ visible: true })
      .first();
    await cta.evaluate((a) =>
      a.addEventListener("click", (e) => e.preventDefault(), { once: true }),
    );
    await cta.click();
    await p.waitForTimeout(8500);
    await p.goto(
      "https://bear-media.com/contact?service=video&private=must-not-send",
      { waitUntil: "domcontentloaded" },
    );
    await p.waitForTimeout(8500);
    for (const scheme of ["tel:", "mailto:"]) {
      const a = p
        .locator('a[href^="' + scheme + '"]')
        .filter({ visible: true })
        .first();
      await a.evaluate((e) =>
        e.addEventListener("click", (ev) => ev.preventDefault(), {
          once: true,
        }),
      );
      await a.click();
    }
    await p.locator("#name").fill("Private QA marker");
    await p.locator("#email").fill("private@example.test");
    await p.locator("#service").selectOption("video");
    await p
      .locator("#message")
      .fill(
        "must-not-send private QA content only for intercepted local form testing.",
      );
    await p.waitForTimeout(3200);
    await p
      .getByRole("button", { name: "Send my quote enquiry", exact: true })
      .click();
    await p.waitForTimeout(4000);
    await p.goto("https://bear-media.com/website-design-west-lothian", {
      waitUntil: "domcontentloaded",
    });
    await p.waitForTimeout(8500);
    await p
      .getByRole("button", { name: /Enlarge preview:/ })
      .filter({ visible: true })
      .first()
      .click();
    await p.getByRole("button", { name: "Close preview", exact: true }).click();
    await p.waitForTimeout(8500);
    await p.goto("https://bear-media.com/projects/cg-developments", {
      waitUntil: "domcontentloaded",
    });
    await p.waitForTimeout(8500);
    const play = p.getByRole("button", { name: /Allow Mux & play/ }).first();
    if (await play.count()) await play.click();
    await p.waitForTimeout(8500);
    await p
      .getByRole("button", { name: "Measurement settings", exact: true })
      .click();
    await p.getByRole("button", { name: "Decline all", exact: true }).click();
    out.guards.push({
      width,
      disabled: await p.evaluate(() => window["ga-disable-G-RG6BZ50XZY"]),
      attributionCleared: await p.evaluate(
        () =>
          !sessionStorage.getItem("bear-media-analytics-enquiry-v1") &&
          !sessionStorage.getItem("bear-media-analytics-campaign-v1"),
      ),
    });
    fs.writeFileSync(output, JSON.stringify(out, null, 2));
    await p.unrouteAll({ behavior: "ignoreErrors" });
    await c.close();
  }
  await b.close();
  fs.writeFileSync(output, JSON.stringify(out, null, 2));
  console.log(JSON.stringify(out, null, 2));
  assert.equal(out.errors.length, 0);
  const serial = JSON.stringify(out.events);
  assert.ok(!serial.includes("must-not-send"));
  assert.ok(!serial.includes("private@example.test"));
  assert.ok(
    out.events.some((e) => e.en === "service_page_view" && e.status === 204),
  );
  assert.ok(
    out.events
      .filter((e) => e.en === "form_start")
      .every(
        (e) =>
          e["ep.form_destination"] === "https://bear-media.com/api/contact",
      ),
  );
  for (const width of [390, 1440]) {
    const pv = out.events.filter(
      (e) => e.width === width && e.en === "page_view",
    );
    assert.equal(pv.length, 4);
    assert.equal(new Set(pv.map((e) => e.dl)).size, 4);
  }
  assert.ok(
    out.events.some((e) => e.en === "showreel_interaction" && e.status === 204),
  );
  assert.ok(
    out.events.some((e) => e.en === "portfolio_engagement" && e.status === 204),
  );
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
