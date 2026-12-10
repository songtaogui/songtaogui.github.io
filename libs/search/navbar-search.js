(() => {
    const container = document.querySelector(".navbar-search");
    if (!container) return;
    const form = container.querySelector("form");
    const input = container.querySelector("input");
    const toggle = container.querySelector("button");
    const panel = container.querySelector(".navbar-search-results");
    const status = container.querySelector(".navbar-search-status");
    const list = container.querySelector("ul");
    let engine;
    let timer;
    let request = 0;

    const positionPanel = () => {
        const bottom = document.getElementById("navbar-main").getBoundingClientRect().bottom;
        panel.style.setProperty("--navbar-search-bottom", `${bottom + 8}px`);
    };
    const close = (restoreFocus = false) => {
        clearTimeout(timer);
        request++;
        container.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open search");
        input.disabled = true;
        panel.hidden = true;
        if (restoreFocus) toggle.focus();
    };
    const excerpt = (html) => {
        const fragment = document.createDocumentFragment();
        const documentFragment = new DOMParser().parseFromString(html, "text/html");
        const append = (node, parent) => {
            if (node.nodeType === Node.TEXT_NODE) parent.append(document.createTextNode(node.textContent));
            else if (node.nodeType === Node.ELEMENT_NODE) {
                const target = node.tagName === "MARK" ? document.createElement("mark") : parent;
                if (target !== parent) parent.append(target);
                node.childNodes.forEach(child => append(child, target));
            }
        };
        documentFragment.body.childNodes.forEach(node => append(node, fragment));
        return fragment;
    };
    const search = async () => {
        const current = ++request;
        const query = input.value.trim();
        list.replaceChildren();
        panel.hidden = false;
        positionPanel();
        status.textContent = query ? "Searching…" : "Search posts, courses and notes";
        if (!query) return;
        try {
            engine ??= import("/pagefind/pagefind.js").catch(error => { engine = undefined; throw error; });
            const pagefind = await engine;
            const response = await pagefind.search(query);
            const results = await Promise.all(response.results.slice(0, 8).map(result => result.data()));
            if (current !== request) return;
            const count = response.results.length;
            status.textContent = count ? `${count} result${count === 1 ? "" : "s"} found${count > 8 ? ". Showing the first 8; add keywords to narrow your search." : ""}` : "No results found. Try different keywords.";
            for (const result of results) {
                const url = new URL(result.url, location.href);
                if (url.origin !== location.origin) continue;
                const item = document.createElement("li");
                const link = document.createElement("a");
                link.href = url.href;
                link.textContent = result.meta.title || result.url;
                const description = document.createElement("p");
                description.append(excerpt(result.excerpt));
                item.append(link, description);
                list.append(item);
            }
        } catch {
            if (current === request) status.textContent = "Search is unavailable. Please try again later. For local preview, run build_site() first.";
        }
    };
    toggle.addEventListener("click", () => {
        if (container.classList.contains("is-open")) return close(true);
        container.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Close search");
        input.disabled = false;
        input.focus();
        search();
    });
    input.addEventListener("input", () => {
        request++;
        clearTimeout(timer);
        timer = setTimeout(search, 200);
    });
    form.addEventListener("submit", event => {
        event.preventDefault();
        clearTimeout(timer);
        search();
    });
    container.addEventListener("keydown", event => {
        if (event.key === "Escape") { event.preventDefault(); close(true); }
        if (event.key === "ArrowDown" && event.target === input) {
            const first = list.querySelector("a");
            if (first) { event.preventDefault(); first.focus(); }
        }
    });
    document.addEventListener("click", event => { if (!container.contains(event.target)) close(); });
    container.addEventListener("focusout", event => { if (!container.contains(event.relatedTarget)) close(); });
    window.addEventListener("resize", positionPanel);
})();
