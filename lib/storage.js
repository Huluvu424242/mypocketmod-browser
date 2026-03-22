const STORAGE_KEY = "mypocketmod.pages.v1";

export function loadPages() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            return Array.from({ length: 8 }, () => "");
        }

        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed) || parsed.length !== 8) {
            return Array.from({ length: 8 }, () => "");
        }

        return parsed.map((entry) => String(entry ?? ""));
    } catch {
        return Array.from({ length: 8 }, () => "");
    }
}

export function savePages(pages) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pages));
}

export function clearPages() {
    localStorage.removeItem(STORAGE_KEY);
}