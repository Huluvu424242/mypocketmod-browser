import { marked } from "https://cdn.jsdelivr.net/npm/marked/lib/marked.esm.js";
import DOMPurify from "https://cdn.jsdelivr.net/npm/dompurify@3.2.6/dist/purify.es.mjs";

marked.setOptions({
    breaks: true,
    gfm: true,
});

export function renderMarkdown(markdownText) {
    const rawHtml = marked.parse(markdownText ?? "");
    return DOMPurify.sanitize(rawHtml);
}