import { searchItems, type SearchItem } from "../utils/search-index";

const LIMIT = 6;
let searchIndex: Promise<SearchItem[]> | undefined;

const escapeHtml = (value: string) =>
    value.replace(
        /[&<>"']/g,
        (character) =>
            ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
            })[character] || character,
    );

// One request, shared by both search fields. A failed one can be tried again.
const loadIndex = () =>
    (searchIndex ??= fetch("/search.json")
        .then((response) => {
            if (!response.ok) throw new Error(String(response.status));
            return response.json() as Promise<SearchItem[]>;
        })
        .catch((error) => {
            searchIndex = undefined;
            throw error;
        }));

const initSearch = (root: Element) => {
    const input = root.querySelector<HTMLInputElement>("[data-search-input]");
    const results = root.querySelector<HTMLElement>("[data-search-results]");
    const status = root.querySelector<HTMLElement>("[data-search-status]");

    if (!input || !results || !status) return;

    const close = () => {
        results.hidden = true;
        results.innerHTML = "";
        status.textContent = "";
    };

    const show = (html: string, announcement: string) => {
        results.innerHTML = html;
        results.hidden = false;
        results.scrollTop = 0;
        status.textContent = announcement;
    };

    const showMessage = (message: string) =>
        show(`<p class="search-empty">${message}</p>`, message);

    const showMatches = (matches: SearchItem[]) => {
        if (!matches.length) return showMessage("No matches yet.");
        const shown = matches.slice(0, LIMIT);
        show(
            shown
                .map(
                    (item) =>
                        `<a class="search-result" href="${escapeHtml(item.url)}"><span>${escapeHtml(item.type)}</span><strong>${escapeHtml(item.title)}</strong>${item.description ? `<small>${escapeHtml(item.description)}</small>` : ""}</a>`,
                )
                .join(""),
            matches.length > shown.length
                ? `Showing ${shown.length} of ${matches.length} results`
                : `${matches.length} ${matches.length === 1 ? "result" : "results"}`,
        );
    };

    // The index can arrive after the query has changed or the results were
    // closed, so an answer counts only while it is the latest one asked for.
    let request = 0;
    const update = async () => {
        const current = ++request;
        const query = input.value;
        if (!query.trim()) return close();
        try {
            const index = await loadIndex();
            if (current === request) showMatches(searchItems(index, query));
        } catch {
            if (current === request) showMessage("Search did not load.");
        }
    };
    const dismiss = () => {
        request++;
        close();
    };

    input.addEventListener("input", update);
    input.addEventListener("focus", () => {
        if (results.hidden) update();
    });
    root.addEventListener("keydown", (event) => {
        if ((event as KeyboardEvent).key !== "Escape" || !input.value) return;
        // The first Escape is for the query. The next one reaches the menu.
        event.preventDefault();
        event.stopPropagation();
        input.value = "";
        dismiss();
        input.focus();
    });
    // Safari reports no target when a link is clicked. A press outside is
    // covered below, so only a known target closes the results here.
    root.addEventListener("focusout", (event) => {
        const target = (event as FocusEvent).relatedTarget as Node | null;
        if (target && !root.contains(target)) dismiss();
    });
    document.addEventListener("pointerdown", (event) => {
        if (!root.contains(event.target as Node)) dismiss();
    });
};

document.querySelectorAll("[data-search-root]").forEach(initSearch);
