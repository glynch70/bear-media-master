"use client";
import { useEffect, useRef } from "react";
export default function QuickDemos() {
  const host = useRef(null);
  useEffect(() => {
    const node = host.current;
    if (!node) return;
    const shadow = node.shadowRoot || node.attachShadow({ mode: "open" });
    shadow.innerHTML =
      '<style>\n*{box-sizing:border-box}:host{margin:0;background:#faf9f5;color:#201f1b;font:17px/1.5 Arial,sans-serif}header,main,footer{width:min(1190px,90%);margin:auto}header,nav,.line,footer,.controls{display:flex;align-items:center;justify-content:space-between;gap:18px}header{height:98px;border-bottom:1px solid #deddd5}header img{display:block;width:92px;mix-blend-mode:multiply}nav{gap:35px}a,button{color:inherit;font:600 15px Arial;text-decoration:none;cursor:pointer}button{border:0;background:none;padding:0;min-height:44px}a:hover,button:hover{text-decoration:underline;text-underline-offset:4px}.pill{display:inline-flex;align-items:center;justify-content:center;gap:22px;border-radius:40px;background:#201f1b;color:white;padding:16px 24px}.pill:hover{background:#423f35;text-decoration:none}.pill span{font-size:20px;line-height:16px}main{display:grid;grid-template-columns:46% 51%;justify-content:space-between;align-items:center;padding:clamp(55px,6vw,100px) 0}.label{display:flex;align-items:center;gap:12px;text-transform:uppercase;font:bold 12px Arial;letter-spacing:1.65px}.label:before{content:\'\';width:34px;height:4px;background:#edbc28}h2,h2,h3,p{margin:0}h2{font-size:clamp(68px,7.4vw,107px);line-height:.96;letter-spacing:-.078em;margin:32px 0}em{font:italic 1.08em/.98 Georgia,serif;letter-spacing:-.068em;position:relative;white-space:nowrap}em:after{position:absolute;content:\'\';bottom:2%;left:0;width:100%;height:12%;background:#ffd454;transform:rotate(-2deg);z-index:-1;border-radius:50%}article p{font-size:clamp(18px,1.55vw,22px);max-width:425px;color:#52514a;letter-spacing:-.025em;margin:0 24px 30px 0}article a{display:inline-block;padding:8px 0;border-bottom:1px solid}aside{background:radial-gradient(#b287222f .9px,transparent 1px) 0 0/13px 13px,#ffda68;border-radius:28px;padding:clamp(24px,4vw,64px) clamp(22px,3.4vw,54px);position:relative;isolation:isolate}.window{background:white;padding:clamp(22px,2.5vw,38px);border-radius:19px;box-shadow:0 18px 36px #724e1625,0 2px 6px #724e1614;position:relative}.window:before{content:\'\';position:absolute;inset:2px 5px;background:#fff4cc;border-radius:18px;transform:rotate(-4deg);z-index:-1}.line{justify-content:flex-start;border-bottom:1px solid #e6e5df;padding-bottom:19px;gap:13px}.mail{background:#fff2c7;padding:12px;border-radius:50%;display:flex}.line strong{font-size:17px;letter-spacing:-.4px}small{display:block;font-size:13px;color:#66645b}h3{margin:23px 0 8px;font-size:23px;letter-spacing:-.8px}#message,#output,#prompt{white-space:pre-line;color:#41403a;line-height:1.55}.wide{width:100%;margin-top:24px}.note{text-align:center;margin-top:21px;font-size:13px;font-weight:500}.controls{gap:10px;justify-content:flex-start;margin:17px 0}.controls button{flex:1;border-radius:10px;background:#efefea;font-size:14px}.controls [aria-pressed=true]{background:#25251f;color:white}summary{font-size:15px;cursor:pointer;font-weight:600;padding:12px 0}details{margin-top:13px;border-top:1px solid #ddd}#prompt{font-size:15px}#copy{text-decoration:underline}#reset{width:100%}#output{animation:appear .24s ease}#output:focus{outline:0}@keyframes appear{from{opacity:.2;transform:translateY(6px)}}section{background:#21211e;color:white;padding:75px 0}.session{width:min(1190px,90%);margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:7%}h2{font-size:clamp(38px,4.4vw,68px);line-height:1.02;letter-spacing:-.06em;margin:24px 0}.trainer{display:flex;align-items:center;gap:14px;margin-top:27px}.trainer img{width:60px;height:60px;object-fit:cover;object-position:50% 32%;border-radius:50%}.trainer small,section p{color:#d2d1ca}section p{max-width:500px;font-size:19px;margin-bottom:22px}.gold{background:#ffda68;color:#211f18;margin-top:18px}.gold:hover{background:#ffe290}footer{padding:30px 0;font-size:14px}\n@media(max-width:850px){main{grid-template-columns:100%;max-width:590px;padding:40px 0 50px;gap:26px}header{height:74px}header img{width:70px}nav a:not(.pill),article a{display:none}nav .pill{padding:13px 17px;font-size:14px;gap:12px}h2{font-size:clamp(52px,12.8vw,76px);margin:21px 0}article p{margin:0;max-width:520px}aside{padding:27px 17px 18px;border-radius:20px}.window{padding:20px}h3{margin-top:16px}.note{margin-top:16px;font-size:12px}.line{padding-bottom:14px}:host{font-size:16px}.session{display:block;max-width:590px}.trainer{margin:20px 0 30px}section{padding:45px 0}section p{font-size:17px}.label{font-size:11px}.wide{margin-top:18px}footer{flex-wrap:wrap}}\n@media(prefers-reduced-motion:reduce){*{animation:none!important}}\n\n.picker{display:flex;gap:5px;width:min(90%,455px);padding:5px;border-radius:50px;background:#eae7df;margin:auto}\n.picker button{flex:1;border-radius:50px;min-width:0;font-size:clamp(13px,3.5vw,16px)}\n.picker button[aria-pressed=true]{background:#201f1b;color:white}\n:host{padding-top:clamp(28px,4vw,60px);display:block}\nmain{padding-top:clamp(30px,4vw,58px)}h2{font-size:clamp(56px,6.3vw,92px)}\n@media(max-width:850px){h2{font-size:clamp(43px,12vw,65px)}main{gap:22px}.window{padding:18px}.note{font-size:13px}}\n@media(max-width:385px){h2{font-size:11.8vw}.line strong{font-size:15px}.pill{gap:12px;padding-inline:14px}}\n:focus-visible{outline:3px solid #875519;outline-offset:3px}\n\n:host{--tone:#ffda68;--pale:#fff2c7;--deep:#6f4c04}\n.picker{width:min(92%,680px);background:none;gap:10px;padding:0}\n.picker button{background:#ffebaa;border-radius:15px;min-height:58px;color:#191822;transition:transform .18s}\n.picker button:nth-child(2){background:#bbefda}\n.picker button:nth-child(3){background:#e0d8ff}\n.picker button[aria-pressed=true]{background:var(--tone);color:#191822;box-shadow:inset 0 0 0 2px #1b1b22,0 4px 0 #1b1b22}\n.picker button:hover{transform:translateY(-2px);text-decoration:none}\naside{background-color:var(--tone);transition:background-color .3s}\n.window:before,.mail{background:var(--pale)}\n.label:before,em:after{background:var(--tone)}\nem{color:var(--deep)}\n#output{font-size:16px}\n@media(max-width:500px){.picker{gap:6px}.picker button{min-height:48px;border-radius:12px}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n</style>\n<div role="group" aria-label="Choose an example" class="picker"><button aria-pressed="true">Enquiry</button><button aria-pressed="false">Quotation</button><button aria-pressed="false">Meeting</button></div><main role="presentation"><article><div class="label">Everyday AI examples</div><h2 aria-live="polite">How would<br>you <em>reply?</em></h2><p>Cut the back-and-forth. Ask for the photos, postcode and material choice in one reply, before you commit to a price or date.</p><a href="#training">How the training works \u2193</a></article>\n<aside id="demo"><div class="window"><div class="line"><div class="mail"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></svg></div><div><strong id="heading">Customer enquiry</strong><small id="sub">Inbox \u00b7 Illustrative example</small></div></div>\n<div id="start"><h3>Garden decking quote</h3><p id="message">Hi, we\u2019re looking to get decking put in the back garden, roughly 4m by 3m. Can you give me an idea of price and when you could start?</p><button class="pill wide" id="draft">Show me an AI reply <span>\u2192</span></button></div>\n<div id="result" hidden><div class="controls"><button aria-pressed="true" id="email">Email</button><button aria-pressed="false" id="short">Short text</button></div><p id="output" tabindex="-1" aria-live="polite"></p><details><summary>View the prompt</summary><p id="prompt"></p><button id="copy">Copy prompt</button><small id="status" role="status"></small></details><button id="reset">Replay enquiry</button></div></div><p class="note" id="note">Prepared example \u00b7 No message will be sent</p></aside></main>\n';
    const root = shadow,
      el = (id) => root.getElementById(id),
      q = (s) => root.querySelector(s);
    const tasks = [
      {
        title: q("h2").innerHTML,
        desc: q("article p").textContent,
        heading: "Customer enquiry",
        subject: "Garden decking quote",
        input: el("message").textContent,
        cta: "Show me an AI reply",
        result: "Draft reply",
        formats: ["Email", "Short text"],
        check: "Review the wording before sending",
        prompt: [
          "Write a friendly email",
          "Write a text of under 50 words",
        ].map(
          (t) =>
            t +
            " in UK English from a decking business. Ask for a postcode, photos of the ground and a preference for timber or composite. Explain the next step. Don’t invent prices or promise dates.",
        ),
        reply: (short) =>
          short
            ? "Hi, thanks for getting in touch. Could you send your postcode, a photo of the garden and whether you’d prefer timber or composite? I can then let you know if I need to pop out before quoting."
            : "Hi, thanks for getting in touch about the decking.\n\nCould you send your postcode and a couple of photos showing where the deck would go? Do you have a preference for timber or composite, or would you like a price for both?\n\nOnce I’ve seen the photos, I can let you know whether I’ll need to visit before I quote and check possible start dates.",
      },
      {
        title: "What’s in<br>the <em>quote?</em>",
        desc: "Skip retyping your site notes. Turn your figures into an itemised quote and check what’s missing before you send it.",
        heading: "Site visit notes",
        subject: "Decking costs",
        input:
          "4m × 3m timber deck. Materials £840, labour £600, waste removal £90. No lighting. Need to check VAT and start date.",
        cta: "Build a draft quote",
        result: "Quotation for review",
        formats: ["Draft quote", "Checks"],
        check: "Illustrative prices · Confirm VAT before sending",
        prompt: [
          "Draft an itemised quotation in UK English. Use only the amounts provided, add the subtotal, separate exclusions and flag unresolved items. Do not assume VAT or availability.",
          "Check these figures and scope. Show the calculation, then list only what needs confirming before issuing the quotation.",
        ],
        reply: (short) =>
          short
            ? "£840 + £600 + £90 = £1,530\n\nConfirm whether VAT applies and whether the figures include it. Check availability before agreeing a start date. Make sure the customer knows lighting is excluded."
            : "Timber decking · 4m × 3m\n\nMaterials £840\nLabour £600\nWaste removal £90\n\nSubtotal £1,530\n\nLighting is excluded. VAT treatment and start date still need confirming.",
      },
      {
        title: "Who’s doing<br><em>what?</em>",
        desc: "Save a second read through your notes. Pull out the actions, flag a missing deadline and draft one follow-up for the team.",
        heading: "Meeting notes",
        subject: "Property launch",
        input:
          "Photographer to supply edited photos by Tuesday. Agent to check the listing copy by Wednesday. Seller to approve the floor plan. No date agreed for that. Hold the listing until approval.",
        cta: "Organise the actions",
        result: "Meeting follow-up",
        formats: ["Actions", "Email"],
        check: "Check responsibilities and dates with the team",
        prompt: [
          "Turn these meeting notes into a short action list by owner and deadline. Flag missing dates and anything blocking publication.",
          "Write a short team follow-up email in UK English. Include each agreed action, ask for the missing deadline and explain when to hold publication. Do not invent commitments.",
        ],
        reply: (short) =>
          short
            ? "Hi all,\n\nThe photographer will send edited photos by Tuesday and the agent will check the listing copy by Wednesday.\n\nCould the seller confirm when they can review and approve the floor plan? We’ll hold the listing until we have that approval.\n\nThanks."
            : "Photographer · By Tuesday\nSend edited photos.\n\nAgent · By Wednesday\nCheck the listing copy.\n\nSeller · Date to agree\nApprove the floor plan.\n\nHold the listing until the seller approves the plan.",
      },
    ];
    let task;
    function format(short) {
      el("email").setAttribute("aria-pressed", !short);
      el("short").setAttribute("aria-pressed", short);
      el("output").textContent = task.reply(short);
      el("prompt").textContent = task.prompt[+short] + "\n\n" + task.input;
      el("status").textContent = "";
    }
    const buttons = [...root.querySelectorAll(".picker button")];
    function choose(i) {
      task = tasks[i];
      const palette = [
        ["#ffda68", "#fff2c7", "#714900"],
        ["#92e7c5", "#e2f8ec", "#14533d"],
        ["#c6b6ff", "#eeeaff", "#4b397f"],
      ][i];
      ["--tone", "--pale", "--deep"].forEach((key, j) =>
        root.host.style.setProperty(key, palette[j]),
      );
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        for (const node of [q("h2"), q("article p"), q(".window")])
          node.animate(
            [
              { opacity: 0.4, transform: "translateY(9px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 260, easing: "ease-out" },
          );
      }
      buttons.forEach((b, j) => b.setAttribute("aria-pressed", i === j));
      q("h2").innerHTML = task.title;
      q("article p").textContent = task.desc;
      el("start").hidden = false;
      el("result").hidden = true;
      q("details").open = false;
      el("heading").textContent = task.heading;
      el("sub").textContent = "Illustrative example";
      q("h3").textContent = task.subject;
      el("message").textContent = task.input;
      el("draft").firstChild.nodeValue = task.cta + " ";
      el("note").textContent = "Prepared example · Nothing is sent";
      el("email").textContent = task.formats[0];
      el("short").textContent = task.formats[1];
      el("reset").textContent =
        "Replay " + buttons[i].textContent.toLowerCase();
      q(".mail").innerHTML = [
        '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
        '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 7h8M8 12h5M8 17h8"/>',
        '<path d="M3 6l2 2 3-4M3 13l2 2 3-4M3 20l2 2 3-4M11 6h10M11 13h10M11 20h10"/>',
      ].map(
        (icon) =>
          '<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">' +
          icon +
          "</svg>",
      )[i];
    }
    buttons.forEach((b, i) => (b.onclick = () => choose(i)));
    const demo = new URLSearchParams(window.location.search).get("demo");
    choose(demo === "quotation" ? 1 : 0);
    el("draft").onclick = () => {
      format(false);
      el("start").hidden = true;
      el("result").hidden = false;
      el("heading").textContent = task.result;
      el("sub").textContent = "Compare the two formats";
      el("note").textContent = task.check;
      el("email").focus({ preventScroll: true });
      el("demo").scrollIntoView({ block: "nearest" });
    };
    el("short").onclick = () => format(true);
    el("email").onclick = () => format(false);
    el("reset").onclick = () => {
      choose(tasks.indexOf(task));
      el("draft").focus();
      document.querySelector("#quick").scrollIntoView({ block: "nearest" });
    };
    el("copy").onclick = async () => {
      try {
        await navigator.clipboard.writeText(el("prompt").textContent);
        el("status").textContent = "Prompt copied";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(el("prompt"));
        getSelection().removeAllRanges();
        getSelection().addRange(range);
        el("status").textContent = "Select the prompt and choose Copy.";
      }
    };

    const byId = (id) => document.getElementById(id);
    function updateTime() {
      const minutes = Number(byId("minutes").value),
        count = Number(byId("repeat").value),
        n = minutes * count,
        h = Math.floor(n / 60),
        m = n % 60;
      byId("mins").textContent = minutes + " min";
      byId("count").textContent = count;
      byId("total").textContent = m
        ? (h ? h + "h " : "") + m + " min"
        : h + " hour" + (h === 1 ? "" : "s");
      byId("annual").textContent =
        "That adds up to " +
        (n * 0.8).toLocaleString("en-GB", { maximumFractionDigits: 1 }) +
        " hours over 48 working weeks.";
    }
    byId("minutes").oninput = byId("repeat").oninput = updateTime;
    updateTime();
    let observer;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("rise");
              observer.unobserve(e.target);
            }
          }),
        { threshold: 0.08 },
      );
      document
        .querySelectorAll(
          ".clockgrid>div,#packages article,#training ol li,#garry>div",
        )
        .forEach((node) => observer.observe(node));
    }
    return () => {
      observer?.disconnect();
      shadow.replaceChildren();
    };
  }, []);
  return <section ref={host} id="quick" aria-label="Quick AI examples" />;
}
