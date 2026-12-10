# SAIB 2025

A React and Vite web interface for presenting information about The Saudi Investment Bank (SAIB), including an overview of performance, awards and recognition, certifications, and financial highlights.

## Technologies

- React 19
- React Router DOM 7
- Vite 8
- Tailwind CSS 4
- Oxlint
- React Compiler and Babel

## Requirements

- Node.js 20.19 or later, or Node.js 22.12 or later
- npm

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the URL displayed by Vite in the terminal, which is usually:

```text
http://localhost:5173
```

## Project Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in the `dist` directory |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Lint JavaScript and JSX files with Oxlint |

## Pages and Routes

| Route | Description |
| --- | --- |
| `/` | Overview page, including the Hero and About sections |
| `/about` | Sustainability Review page |
| `/NotFound404` | Not-found page |

Any unknown route is automatically redirected to `/NotFound404`.

## Project Structure

```text
src/
├── App.jsx                 # Main route definitions
├── main.jsx                # React entry point
├── index.css               # Tailwind CSS and global styles
├── components/
│   ├── layouts/            # Navigation and footer components
│   ├── sections/           # Overview page sections
│   └── ui/                 # Reusable interface elements and cards
├── constants/              # Awards, certifications, financial highlights, and page data
├── layouts/                # Main application layout
└── pages/                  # Application pages

public/
├── fonts/                  # Local fonts
└── icones/                 # Icons and logos

hooks/
└── usePageNav.js           # Custom hook for page navigation
```

## Notes

- The project uses local SVG files and fonts stored in `public`.
- Styles are loaded from `src/index.css` using Tailwind CSS 4.
- The `/about` page currently serves as a placeholder for Sustainability Review content.
- Menu links without an active route currently use `#`.
