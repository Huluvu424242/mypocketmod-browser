import { renderMarkdown } from "./lib/markdown.js";

function updatePage(index, value) {
    state.pages[index] = value;
    savePages(state.pages);

    const preview = document.querySelector(`[data-preview-index="${index}"]`);
    if (preview) {
        preview.innerHTML = renderMarkdown(value);
    }
}

function bindEvents() {
    document.getElementById("editorGrid").addEventListener("input", (event) => {
        const target = event.target;
        if (!(target instanceof HTMLTextAreaElement)) {
            return;
        }

        const index = Number(target.dataset.pageIndex);
        updatePage(index, target.value);
    });

    document.getElementById("fillDemoBtn").addEventListener("click", () => {
        state.pages = [...DEMO_TEXTS];
        savePages(state.pages);
        renderEditors();
        setStatus("Demodaten eingefügt.", "success");
    });

    document.getElementById("clearBtn").addEventListener("click", () => {
        state.pages = Array.from({ length: 8 }, () => "");
        clearPages();
        renderEditors();
        setStatus("Alle Inhalte wurden geleert.", "success");
    });

    document.getElementById("createPdfBtn").addEventListener("click", () => {
        try {
            const renderedPages = state.pages.map((entry) => renderMarkdown(entry));
            const pdf = createPocketmodPdf(renderedPages);
            pdf.save("mypocketmod.pdf");
            setStatus("PDF wurde erzeugt.", "success");
        } catch (error) {
            console.error(error);
            setStatus("PDF-Erzeugung fehlgeschlagen.", "error");
        }
    });
}

function init() {
    renderEditors();
    bindEvents();
    setStatus("Bereit.", "neutral");
}

document.addEventListener("DOMContentLoaded", init);