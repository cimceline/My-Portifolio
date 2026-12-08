/* ==========================================================================
   Minimal no-build module loader for Babel standalone.
   --------------------------------------------------------------------------
   Babel standalone's `data-type="module"` mode emits native `import`s, which
   makes the browser fetch the RAW, untranspiled .jsx files (they cannot be
   parsed) and resolve relative paths against the document instead of the
   importing file. This loader transpiles every module on the fly (React +
   CommonJS) and resolves relative imports against the importing file so the
   multi-file portfolio runs with no build step. Frontend-only.
   ========================================================================== */
(function () {
  var cache = {};
  var origin = window.location.origin;

  function resolve(specifier, baseUrl) {
    if (specifier.charAt(0) === "/" || /^[a-z][a-z0-9+.-]*:/i.test(specifier)) {
      return specifier;
    }
    if (specifier.charAt(0) === ".") {
      var resolved = new URL(specifier, new URL(baseUrl, origin));
      return resolved.pathname + resolved.search;
    }
    return specifier;
  }

  function load(url) {
    if (cache[url]) return cache[url].exports;

    var xhr = new XMLHttpRequest();
    xhr.open("GET", url, false);
    xhr.send(null);
    if (xhr.status !== 200 && xhr.status !== 0) {
      throw new Error("Failed to load module " + url + " (HTTP " + xhr.status + ")");
    }

    var compiled = Babel.transform(xhr.responseText, {
      filename: url,
      presets: [["react", { runtime: "classic" }], ["env", { modules: "commonjs" }]],
      sourceType: "module",
      sourceMaps: "inline",
      babelrc: false,
      configFile: false,
    }).code;

    var module = { exports: {} };
    cache[url] = module;

    var requireFn = function (specifier) {
      return load(resolve(specifier, url));
    };

    var factory = new Function("require", "module", "exports", compiled + "\n//# sourceURL=" + url);
    factory(requireFn, module, module.exports);

    return module.exports;
  }

  window.PortfolioBootstrap = function (entry) {
    try {
      load(resolve(entry || "/src/main.jsx", "/"));
    } catch (error) {
      var root = document.getElementById("root");
      if (root) {
        root.innerHTML =
          '<div style="padding:2rem;font-family:system-ui,sans-serif;color:#b91c1c">' +
          '<h1 style="font-size:1.1rem;font-weight:700;margin:0 0 .5rem">Portfolio failed to load</h1>' +
          '<pre style="white-space:pre-wrap;font-size:.8rem;margin:0">' +
          String((error && error.message) || error).replace(/[<>&]/g, function (c) {
            return { "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c];
          }) +
          "</pre></div>";
      }
      throw error;
    }
  };
})();
