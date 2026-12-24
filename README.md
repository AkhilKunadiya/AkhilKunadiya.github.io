# Akhil Kunadiya: portfolio

    npm install
    npm run dev           # local development
    npm run build         # website in dist/
    npm run build:single  # one self-contained HTML file in dist-single/

Content lives in `src/data/profile.js`.

## Features and the React behind them
| Feature | Where | React idea |
|---|---|---|
| Edit page: outlines, reorder, hide, rewrite headline | `context/EditorContext.jsx`, `Rendering.jsx` | context, `useReducer` |
| Sliding sections | `hooks/useFlip.js` | `useLayoutEffect`, refs |
| Search (Ctrl+K) | `CommandPalette.jsx`, `hooks/useHotkey.js` | refs, controlled input |
| Skills linked to experience | `Skills.jsx` | `useState`, `useMemo` |
| Role tabs with arrow keys | `Experience.jsx` | refs, keyboard events |
| Contact form validation | `Contact.jsx` | `useReducer` |
| Theme and saved layout | `hooks/useLocalStorage.js` | custom hook |
| Highlighted menu item | `hooks/useScrollSpy.js` | custom hook |
| Messages | `context/ToastContext.jsx` | context, portal |

Edits made with "Edit page" are saved only in the visitor's own browser.
