# DAPAR Briefing Portal

A multilingual briefing document portal with a modern purple Material Design UI, dark mode support, and live language search. Built for GitHub Pages.

## Languages

| # | Language | Code | RTL |
|---|----------|------|-----|
| 1 | עברית | `he` | Yes |
| 2 | English | `en` | No |
| 3 | العربية | `ar` | Yes |
| 4 | Русский | `ru` | No |
| 5 | Français | `fr` | No |
| 6 | Español | `es` | No |
| 7 | አማርኛ | `am` | No |

## Features

- **7 languages** with inline PDF preview via native browser rendering
- **Purple Material Design theme** with CSS custom properties
- **Dark mode** toggle, persisted in `localStorage`, respects OS preference
- **RTL layout** auto-switches for Hebrew and Arabic (`dir="rtl"`)
- **Live search** -- type to filter language tabs by name or code
- **Keyboard navigation** -- Arrow keys to browse languages
- **Download button** per language with auto-generated filename
- **Copy link** to share the current PDF URL
- **Responsive** -- works on mobile, tablet, and desktop
- **Zero dependencies** -- pure HTML, CSS, and vanilla JavaScript

## Project Structure

```
/
├── index.html              # Main portal
├── assets/
│   ├── css/style.css       # Theme, layout, dark mode, RTL
│   └── js/main.js          # Language switcher, search, dark mode toggle
├── pdfs/
│   ├── he/dapar.pdf        # Hebrew
│   ├── en/dapar.pdf        # English
│   ├── ar/dapar.pdf        # Arabic
│   ├── ru/dapar.pdf        # Russian
│   ├── fr/dapar.pdf        # French
│   ├── es/dapar.pdf        # Spanish
│   └── am/dapar.pdf        # Amharic
└── README.md
```

## Local Development

Open `index.html` directly in your browser, or serve with any static server:

```bash
# Python 3
python -m http.server 8000

# Node
npx serve .
```

## Deploy to GitHub Pages

1. Push this repository to GitHub
2. Go to **Settings → Pages**
3. Set **Source** to `main` branch, root directory
4. Click **Save** -- your site will be live at `https://<user>.github.io/<repo>/`

## Adding a Language

1. Drop the PDF into `pdfs/<code>/dapar.pdf`
2. Add the language definition to the `langs` array in `assets/js/main.js`
3. Add a new tab button in `index.html` following the existing pattern
4. Update this README

## License

Internal use.
