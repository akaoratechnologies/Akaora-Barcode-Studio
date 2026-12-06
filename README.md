# Akaora Barcode Studio

A responsive barcode label design and printing web application.

## Main workspace

- Clean dashboard inspired by a professional retail template browser
- Search, category filters, sorting, grid/list views and recent templates
- Working quick-start actions for blank designs, A4 sheets, barcode labels, batch generation and file import
- Dark/light theme with saved preference
- Responsive layouts for desktop, tablet and phone

## Label tools

- 16 editable barcode templates
- Code 128, EAN-13 and UPC-A with validation/checksums
- Drag, resize, show/hide and reposition label layers
- CSV, TSV, TXT and Excel imports
- Random and serial barcode generation
- Shop logo and product thumbnail support
- A4 print layout, real PDF export, SVG and 300-DPI PNG
- Local project saving, offline/PWA support and print preview

## Run

Open `index.html` directly in Chrome or Edge, or host the folder on any static web server for full PWA installation and offline caching.


## Integrated dashboard build
- Reference dashboard integrated with the complete barcode editor
- 67 total templates: 16 original + Create Your Own + 50 colourful styles
- Search, categories, sorting, grid/list view and quick-start actions
- Every template is editable; custom barcode colours and gradients are supported
- Responsive dashboard and editor with dark/light mode


## Professional editor layout
- Reference-inspired three-panel editor with top tool ribbon
- Saved works panel and functional inspector tabs
- Cursor-based layer movement and eight resize handles
- Functional select/hand tools, image insertion, grid controls, layer visibility and direct data inspector
- Responsive desktop, tablet and mobile layouts


## Multi-layer editing update
- Add unlimited text boxes with the Text tool
- Add one or multiple images with the Image tool
- Stretch selected text and image layers horizontally or vertically
- Drag side and corner handles for cursor-based resizing
- Done automatically saves the design and returns to the dashboard
- Custom layers are included in saved projects, SVG, PNG, PDF and print output


## Apple-inspired UI refresh
- Refined glass-like dashboard and editor panels
- System typography and Apple-style spacing, controls and focus states
- Reworked light and dark themes
- Responsive desktop, tablet and phone layouts
- Existing working editing, export and print features preserved


## Advanced editor update
- Dedicated My Projects library with project thumbnails, search, duplicate, open and delete actions
- Non-destructive template instances: opening a template always creates a fresh project copy
- Multi-select using Ctrl/Command click or cursor marquee selection
- Multiple independent barcode layers, text boxes and images
- Drag-and-drop images, text and product-data files onto the canvas
- File, Edit, Insert, View and Layer menus with working commands
- Professional SVG print, settings, visibility, edit and delete icons
- Studio settings, auto-save, grid and snap preferences
- Per-layer edit, hide and delete controls


## Selection UI update
- Restored the solid blue single-selection border
- Added eight clear resize handles around the selected object
- Removed dimming and glow from selected content
- Kept dashed group outlines for multi-selection


## Gesture, data and custom design update
- Two-finger pinch zoom and trackpad pinch zoom inside the editor canvas
- Dedicated Data menu and editable multi-record Data View
- Insert menu now uses clear professional SVG icons
- Built-in and custom layers are permanently removable inside each saved project
- New custom canvas flow with size, portrait/landscape orientation, background and border selection
- Working support links for Akaora Technologies phone, email and official website

- Added application-wide light/dark theme-aware custom scrollbars for Chrome, Edge, Safari and Firefox.


## Barcode + QR records
Each Data View row supports Barcode only, QR only, or Barcode + QR with separate values. CSV/Excel columns: codeMode, barcodeValue, barcodeType, qrValue.

## Precision Studio v5 - brand redesign

The original supplied app icon is used across the dashboard and editor, with matching favicons, Apple touch icon and PWA assets. `brand.css` contains the navy/electric blue/cyan/amber UI design system and responsive layout adjustments. The underlying label artwork, barcode/QR rendering, saved project schema, selection geometry and export engine are preserved from the Precision Edition. The app supports both light and dark themes. All branding assets are local; the service worker uses a new cache version.

To deploy on GitHub Pages, upload all project files (including `brand.css`, `assets`, and `.github`) to the same repository and location as the previous version. Keep all files together; open `index.html` locally or serve the directory over HTTPS for service worker and PWA support.

## v6.0 — Focus Edition

A task-first, macOS-inspired workspace with the existing Akaora identity. The dashboard has a floating header, searchable template library, category filters and direct quick-start workflows. The editor has a floating tool dock for selection, insertion and switching between data, canvas, properties, layers and assets. Only one inspector is displayed at a time; use Canvas for an uninterrupted editing view. On phones, data and inspector panels occupy the workspace individually. Use **Find a tool** or **Ctrl/Cmd+K** to access every legacy menu action and advanced setting. The Export button collects SVG, PNG, PDF, CSV, print preview, print setup and printing. 

The new `studio.css` and `studio.js` files contain the UI changes. Original barcode and QR rendering, label geometry, export functions, project storage schema and branding assets remain in place. The only change to the old application script is a keyboard-focus guard that prevents canvas text shortcuts from firing while editing form fields or a dialog. The cache name has been bumped to v6; deploy all files together. Browser smoke checks used an isolated in-memory document because this environment blocks local URL navigation. Physical printing, scanability, production hosting, offline service-worker installation and full regression coverage are not independently verified.
