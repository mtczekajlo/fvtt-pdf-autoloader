/*
PDF-AUTOLOADER

Derived from PDF Pager (https://github.com/farling42/fvtt-pdf-pager), keeping only the
automatic PDF loading feature.

Copyright © 2022 Martin Smith

Permission is hereby granted, free of charge, to any person obtaining a copy of this software
and associated documentation files (the "Software"), to deal in the Software without
restriction, including without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the
Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or
substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/

const MODULE_ID = "pdf-autoloader";
const ALWAYS_LOAD_PDF = "alwaysLoadPdf";

Hooks.once("init", () => {
  game.settings.register(MODULE_ID, ALWAYS_LOAD_PDF, {
    name: game.i18n.localize(`${MODULE_ID}.${ALWAYS_LOAD_PDF}.Name`),
    hint: game.i18n.localize(`${MODULE_ID}.${ALWAYS_LOAD_PDF}.Hint`),
    scope: "world",
    type: Boolean,
    default: true,
    config: true
  });
});

/**
 * Detect whether the PDF Page *editor* is being displayed (rather than the PDF viewer).
 * The editor contains a file-picker for selecting the PDF source.
 *
 * @param {JournalEntryPagePDFSheet} sheet  The PDF Page sheet being rendered
 * @param {HTMLElement} html               The rendered HTML of the sheet
 * @returns {HTMLElement|null}             The file-picker element, if the editor is displayed
 */
function isConfiguringPage(sheet, html) {
  return html.querySelector('file-picker[name="src"]');
}

/**
 * Replace the core "Load PDF" button with an iframe which loads the PDF immediately.
 *
 * @param {HTMLElement} html                    The rendered HTML of the sheet
 * @param {JournalEntryPagePDFSheet} pdfsheet  The PDF Page sheet being rendered
 */
function handle_pdf_sheet(html, pdfsheet) {
  // Ignore if it is the PDF Page Editor which is being displayed.
  if (isConfiguringPage(pdfsheet, html)) return;

  // Only load the PDF automatically if the user has enabled the option.
  if (!game.settings.get(MODULE_ID, ALWAYS_LOAD_PDF)) return;

  const button = html.querySelector('div.load-pdf');
  if (!button) return;

  // As per JournalEntryPagePDFSheet#_onLoadPDF
  const iframe = document.createElement("iframe");
  iframe.src = `scripts/pdfjs/web/viewer.html?${pdfsheet._getViewerParams()}`;
  button.replaceWith(iframe);
}

Hooks.on("renderJournalEntryPagePDFSheet", (sheet, html) => {
  handle_pdf_sheet(html, sheet);
});