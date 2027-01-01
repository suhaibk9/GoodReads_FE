# Book Nest

Book Nest is a small Goodreads-style app. You browse a catalogue of books and sort them into shelves such as Currently Reading and Want to Read, or make shelves of your own. This repo is the React frontend.

Try it at [good-reads-fe.vercel.app](https://good-reads-fe.vercel.app). The server sleeps when nobody is using it, so give the first sign-in up to a minute.

![Book Nest home page with a marbled paper pattern beside the heading](docs/screenshots/home-desktop.webp)

## Screens

Search matches titles and authors as you type, and the genre menu is built from whatever books the API returns.

![Grid of book covers with a search box and genre menu](docs/screenshots/books-desktop.webp)

You add a book to a shelf from its own page, where shelves that already hold it are disabled in the menu.

![Page for The Hobbit with its details and the shelf menu](docs/screenshots/book-desktop.webp)

![Shelves page with the Read shelf open](docs/screenshots/shelves-desktop.webp)

<p>
  <img src="docs/screenshots/home-mobile.webp" width="32%" alt="Home page on a phone">
  <img src="docs/screenshots/books-mobile.webp" width="32%" alt="Book list on a phone">
  <img src="docs/screenshots/shelves-mobile.webp" width="32%" alt="Shelves on a phone">
</p>

The shelves in these screenshots hold sample data.

## Code notes

The marbled paper is a fragment shader in `Components/Marble/Marble.jsx`, drawn with [OGL](https://github.com/oframe/ogl). Moving the mouse drags the ink, which then settles back on a looser spring. It only draws a frame when something moves, and the page loads OGL separately so it never waits for the picture. Without WebGL you get a CSS pattern.

State is in three Redux Toolkit slices: auth, books and shelves. Every shelf change goes to the server first and then reloads the shelves, which costs an extra request but means the counts are always the server's. A 401 from any shelf request signs you out. Signing out also clears the shelves, so the next person on that browser can't see them.

Everything past the home page and the sign-in forms sits behind `RequireAuth`. The token goes in `localStorage` and is sent as `x-access-token`.

It's built with React 19, Vite 7, React Router 7, Tailwind CSS 4 with daisyUI, Motion and Axios.

## Setup

```bash
git clone https://github.com/suhaibk9/GoodReads_FE.git
cd GoodReads_FE
npm install
npm run dev
```

With no configuration it talks to the hosted API. To use another one, create `.env`:

```bash
VITE_BASE_URL=http://localhost:3000/api/v1
```

`npm run build` writes to `dist/`, and `npm run lint` runs ESLint. There are no automated tests yet.

<details>
<summary>Endpoints the app calls</summary>

| Request | Used for |
| --- | --- |
| `POST /signup` | New account |
| `POST /signin` | Sign in, returns the token |
| `GET /books` | Catalogue |
| `GET /books/:id` | One book |
| `GET /bookshelves` | Your shelves |
| `POST /bookshelves` | New shelf |
| `PATCH /bookshelves/:name/add/:bookId` | Put a book on a shelf |
| `DELETE /bookshelves/:id/remove/:bookId` | Take it off |

</details>

More of my work is at [suhaibk9.in](https://suhaibk9.in).
