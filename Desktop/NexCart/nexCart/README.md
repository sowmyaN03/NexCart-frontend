# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

## Project-specific Notes

- **Logo**: copy the provided logo image into `public/logo.png`. The header component will render it next to the `NexCart` name.
- **Responsive grid**: The product listing now stretches to 100% of the viewport and dynamically adjusts the number of items per row when zooming or resizing the browser window.
- **Add-to-cart errors**: the front-end no longer shows a misleading "backend not running" alert when the product actually was added. JSON parsing failures are logged to the console instead.
- **Logo image**: the component no longer imports the file from `src/components`. Instead it always refers to `/logo.png` in the `public` folder. Place your logo at `public/logo.png` and remove any other copies. If the image fails to load it will be hidden, leaving only the text; the favicon is also set from the public file.
- **Cart page**: the cart now occupies the full window width and uses a two‑column flex layout on large screens (items left, summary right). On narrow viewports or when zoomed in, the summary stacks below the products. No fixed width restrictions remain.
- **Footer layout**: a breakout method using `left:50%`/`margin-left:-50vw` ensures the footer background will always span the full viewport on every page, including the cart page. Its inner content remains padded so links don’t touch the edges.
- **Header & footer**: both were un‑capped so they also extend the full browser width; padding keeps their content from touching the edges.

