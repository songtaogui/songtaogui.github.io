(() => {
    const status = document.getElementById("site-search-status");
    const script = document.createElement("script");
    script.src = "/pagefind/pagefind-ui.js";
    script.onload = () => {
        const search = new PagefindUI({
            element: "#site-search",
            bundlePath: "/pagefind/",
            showImages: false,
            showSubResults: true,
            resetStyles: false,
            translations: {
                placeholder: "Search, e.g. GWAS, GATK, DataFrame",
                clear_search: "Clear",
                load_more: "Load more results",
                search_label: "Search this site",
                searching: "Searching…",
                zero_results: "No results found for [SEARCH_TERM]",
                one_result: "[COUNT] result found",
                many_results: "[COUNT] results found",
                alt_search: "No results found. Try different keywords.",
                search_suggestion: "Try these keywords:",
            },
        });
        status.hidden = true;
        const initial = new URLSearchParams(location.search).get("q");
        if (initial) search.triggerSearch(initial);
        document.querySelector("#site-search input")?.focus();
    };
    script.onerror = () => {
        status.textContent = "The search index is unavailable. Run build_site() and refresh this page.";
    };
    document.head.append(script);
})();
