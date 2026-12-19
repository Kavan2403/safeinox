(() => {
  const links = [
    ["HOME", "index.html"],
    ["PRODUCTS", "portfolio.html"],
    ["TECHNICAL DATA", "productdetails.html"],
    ["MANUFACTURING", "manufacturing.html"],
    ["ABOUT", "about.html"],
    ["CONTACT", "contact.html"],
    ["GET A QUOTE", "contact.html#form"]
  ];

  const currentPage = (() => {
    const name = window.location.pathname.split("/").pop();
    return name || "index.html";
  })();

  const closeMenu = (restoreFocus = false) => {
    const nav = document.querySelector(".site-nav");
    const toggle = nav && nav.querySelector(".site-nav-toggle");
    const menu = nav && nav.querySelector(".site-mobile-menu");
    if (!nav || !toggle || !menu) return;
    nav.classList.remove("menu-open");
    document.body.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    menu.setAttribute("aria-hidden", "true");
    menu.inert = true;
    if (restoreFocus) toggle.focus();
  };

  const enhanceNavigation = () => {
    const nav = document.querySelector(".site-nav");
    if (!nav || nav.querySelector(".site-nav-toggle")) return Boolean(nav);

    const toggle = document.createElement("button");
    toggle.className = "site-nav-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-label", "Open navigation");
    toggle.setAttribute("aria-controls", "site-mobile-menu");
    toggle.setAttribute("aria-expanded", "false");
    toggle.innerHTML = "<span aria-hidden=\"true\"></span>";

    const menu = document.createElement("div");
    menu.id = "site-mobile-menu";
    menu.className = "site-mobile-menu";
    menu.setAttribute("aria-hidden", "true");
    menu.inert = true;
    menu.innerHTML = links.map(([label, href]) => {
      const page = href.split("#")[0];
      const current = !href.includes("#") && page === currentPage ? " aria-current=\"page\"" : "";
      return `<a href="${href}"${current}>${label}</a>`;
    }).join("");

    nav.append(toggle, menu);
    return true;
  };

  document.addEventListener("click", (event) => {
    const toggle = event.target.closest(".site-nav-toggle");
    const nav = event.target.closest(".site-nav");
    if (toggle) {
      const shell = toggle.closest(".site-nav");
      const menu = shell.querySelector(".site-mobile-menu");
      const opening = !shell.classList.contains("menu-open");
      if (opening) {
        shell.classList.add("menu-open");
        document.body.classList.add("nav-open");
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Close navigation");
        menu.setAttribute("aria-hidden", "false");
        menu.inert = false;
      } else {
        closeMenu();
      }
      return;
    }
    if (event.target.closest(".site-mobile-menu a")) {
      closeMenu();
      return;
    }
    if (!nav) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu(true);
  });

  // Keep watching: the page runtime replaces the template nav when it renders,
  // which would otherwise discard the menu button added here.
  enhanceNavigation();
  new MutationObserver(enhanceNavigation)
    .observe(document.documentElement, { childList: true, subtree: true });
})();
