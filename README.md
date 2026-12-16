# PDF Autoloader

Automatically display PDFs in [Foundry VTT](https://foundryvtt.com/) Journal **PDF pages**.

When a PDF journal page is opened, the PDF is loaded and displayed immediately. This removes the core "Load PDF" button — the PDF simply appears in the window.

This module is a minimal fork of [PDF Pager](https://github.com/farling42/fvtt-pdf-pager) by Farling, stripped down to keep only its automatic PDF loading feature. All other PDF Pager functionality (PDF character sheets, `@PDF` links and page offsets, outlines/TOC, annotations, scene notes, context menus) has been removed.

## Configuration

The module provides a single world-scope setting:

- **Immediately Display PDF** (enabled by default) — when checked, PDFs are displayed immediately when their page is selected. Uncheck it to restore the standard "Load PDF" button behaviour.

The setting can be found under **Configure Settings → Module Settings → PDF Autoloader**.

## Installation

1. Open the **Add-on Modules** tab in Foundry VTT.
2. Click **Install Module** and paste the following manifest URL:

   https://github.com/mtczekajlo/fvtt-pdf-autoloader/releases/latest/download/module.json

3. Click **Install**, then enable **PDF Autoloader** in your world.

## Compatibility

- Foundry VTT v14.371 or later (uses the PDF viewer provided by Foundry core).
- No dependencies on other modules.

## Credits & License

Derived from [PDF Pager](https://github.com/farling42/fvtt-pdf-pager) by Martin Smith (Farling), used under the MIT License — see [LICENSE](LICENSE).