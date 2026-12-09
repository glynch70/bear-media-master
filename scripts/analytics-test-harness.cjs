const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

module.exports = function harness(options = {}) {
  const commands = [],
    scripts = [],
    listeners = {},
    storage = new Map(),
    session = new Map(),
    modules = new Map();
  const location = {
    hostname: "bear-media.com",
    origin: "https://bear-media.com",
    pathname: "/video-production-west-lothian",
    search: "?private=must-not-send",
  };
  const store = (map) => ({
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => map.set(key, value),
    removeItem: (key) => map.delete(key),
  });
  class Element {
    constructor(href, text = "Private person@example.test", portfolio) {
      this.href = href;
      this.textContent = text;
      this.portfolio = portfolio;
    }
    closest(selector) {
      return selector === "a"
        ? this.href
          ? this
          : null
        : selector === "[data-analytics-portfolio]" && this.portfolio
          ? this
          : null;
    }
    getAttribute(key) {
      return key === "href" ? this.href : this.portfolio;
    }
  }
  class HTMLVideoElement {
    controls = true;
    autoplay = false;
  }
  const window = {
    location,
    localStorage: store(storage),
    sessionStorage: store(session),
  };
  const document = {
    referrer: "https://www.google.com/search?q=must-not-send",
    cookie: "",
    addEventListener: (key, fn) => {
      listeners[key] = fn;
    },
    removeEventListener() {},
    createElement: () => ({}),
    head: { appendChild: (script) => scripts.push(script.src) },
  };
  function load(file) {
    const resolved = path.resolve(file);
    if (modules.has(resolved)) return modules.get(resolved).exports;
    const module = { exports: {} };
    modules.set(resolved, module);
    const localRequire = (id) => {
      if (id === "react") return { useEffect: (fn) => fn() };
      if (id === "next/navigation")
        return { usePathname: () => location.pathname };
      if (id.startsWith("@/")) return load(id.slice(2) + ".ts");
      return require(id);
    };
    vm.runInNewContext(
      ts.transpileModule(fs.readFileSync(resolved, "utf8"), {
        compilerOptions: {
          module: ts.ModuleKind.CommonJS,
          target: ts.ScriptTarget.ES2022,
        },
      }).outputText,
      {
        exports: module.exports,
        module,
        require: localRequire,
        window,
        document,
        location,
        localStorage: window.localStorage,
        sessionStorage: window.sessionStorage,
        URL,
        URLSearchParams,
        Element,
        HTMLVideoElement,
        process: {
          env: {
            NEXT_PUBLIC_GA_ID: "test-only",
            NEXT_PUBLIC_GA_MANUAL_PAGEVIEWS: options.manual
              ? "true"
              : undefined,
          },
        },
      },
      { filename: resolved },
    );
    return module.exports;
  }
  return {
    load,
    commands,
    scripts,
    listeners,
    storage,
    session,
    location,
    window,
    document,
    Element,
    HTMLVideoElement,
    capture: () => {
      window.gtag = (...args) => commands.push(args);
    },
  };
};
