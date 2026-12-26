const el = (tag, props = {}, ...kids) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids);
  return node;
};
const bi = (t) => [
  el("span", { className: "en", textContent: t.en }),
  el("span", { className: "ar", lang: "ar", textContent: t.ar }),
];

fetch("/data/apps.json")
  .then((r) => r.json())
  .then(({ apps }) => {
    document.getElementById("count").textContent = apps.length;
    for (const a of apps) {
      document
        .getElementById("items")
        .append(
          el(
            "li",
            {},
            el("a", { href: "#" + a.id, textContent: a.name }),
            el("span", {}, ...bi(a.status)),
          ),
        );

      document
        .getElementById("apps")
        .append(
          el(
            "section",
            { className: "app", id: a.id },
            el(
              "div",
              { className: "head" },
              el("img", { src: a.icon, alt: "" }),
              el(
                "div",
                {},
                el("h2", { textContent: a.name }),
                el("span", {}, ...bi(a.status)),
              ),
            ),
            el("p", {}, ...bi(a.tagline)),
            ...(a.banner
              ? [el("img", { className: "banner", src: a.banner, alt: a.name })]
              : []),
            el(
              "ul",
              { className: "features" },
              ...(a.features || []).map((f) => el("li", {}, ...bi(f))),
            ),
            el(
              "div",
              { className: "shots" },
              ...(a.shots || []).map((s) =>
                el("img", { src: s, alt: a.name, loading: "lazy" }),
              ),
            ),
            el(
              "div",
              { className: "links" },
              ...(a.links || []).map((l) =>
                el("a", { href: l.url }, ...bi(l.label)),
              ),
            ),
          ),
        );
    }
  })
  .catch(() => {
    document.getElementById("apps").textContent =
      "Could not load apps. Please reload.";
  });
