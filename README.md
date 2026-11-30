# Proxy Site

A web app for building **Magic: The Gathering proxy sheets**. Paste a decklist, and the site finds every card on [Scryfall](https://scryfall.com), shows you the highest-quality artwork, and lets you pick which printing (set) you want for each card.

Built with React, card data from the Scryfall API, and sign-in through Clerk.

---

## Features

- **Decklist parser:** paste a list in the usual formats (`4 Lightning Bolt`, `1x Sol Ring`, `Island:3`) and each card is found with Scryfall's fuzzy name search, so small typos still match.
- **Printing picker:** every card shows a dropdown of all its printings. Printings with the best images (PNG, then large, then normal) are listed first.
- **Animated card background:** the home page is a moving grid of random MTG cards fetched live from Scryfall.
- **Animated navigation:** an expanding card-style nav bar built with GSAP.
- **Authentication (in progress):** Clerk is set up, and sign-in, user context and dashboard components are written but not yet added to the routes.

## Tech Stack

| Area | Tools |
|------|-------|
| Framework | React 19 (Create React App / `react-scripts` 5) |
| Routing | React Router 7 |
| Animation | GSAP |
| Auth | Clerk (`@clerk/clerk-react`) |
| Card data | [Scryfall API](https://scryfall.com/docs/api) |
| UI components | [React Bits](https://reactbits.dev) (`CardNav`, `GridMotion`) |
| Icons | `react-icons` |

## Getting Started

### Prerequisites

- Node.js 18 or newer, plus npm
- A free [Clerk](https://clerk.com) account (for the publishable key)

### Installation

```bash
git clone https://github.com/Weppman/proxy-site-wepman.git
cd proxy-site-wepman
npm install
```

### Environment variables

Create a `.env` file in the project root:

```env
REACT_APP_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxxxxxxxxx
```

Get the key from your Clerk dashboard under **API Keys**. `.env` is already in `.gitignore`, so it won't be committed.

### Run it

```bash
npm start
```

Then open <http://localhost:3000>.

## Usage

1. Open the menu and go to **Order → Select Cards** (`/projects/featured`).
2. Paste a decklist, one card per line:
   ```
   4 Lightning Bolt
   1x Sol Ring
   Counterspell
   Island:10
   ```
3. Click **Parse Decklist**.
4. Use the dropdown under each card to change which printing (set) you want.

## Project Structure

```
src/
├── App.js                    # Routes + animated background
├── ToolBar.js                # Navigation menu config
├── index.js                  # Entry point, wraps the app in ClerkProvider
├── auth/
│   ├── ClerkSignIn.js        # Sign-in page
│   ├── UserContext.js        # User context provider + useUserContext hook
│   └── UserDashboard.js      # Signed-in user view + sign-out
├── card-display-page/
│   ├── cardDisplayPage.js    # Decklist parser & printing picker
│   ├── Card.js / Select.js   # Small UI building blocks
│   └── *.css
├── react-bits/
│   ├── CardNav.js            # Animated nav bar (React Bits)
│   └── GridMotion.js         # Animated card grid background (React Bits)
└── utility-classes/
    └── cardFetcher.js        # Random-card fetching with retries
```

## Routes

| Path | Page |
|------|------|
| `/projects/featured` | Decklist parser / card selection |
| `/about/company`, `/about/careers` | Placeholder |
| `/projects/case-studies` | Placeholder |
| `/contact/email`, `/contact/twitter`, `/contact/linkedin` | Placeholder |
| `*` | Home page |

## Scripts

| Command | What it does |
|---------|--------------|
| `npm start` | Runs the dev server at `localhost:3000` |
| `npm run build` | Creates a production build in `/build` |
| `npm test` | Runs tests in watch mode |

## Roadmap

- [x] Animated nav and background
- [x] Clerk setup
- [x] Decklist parsing with printing selection
- [ ] Add sign-in and the user dashboard to the routes
- [ ] Export selected cards to a printable PDF sheet (3×3, real card size)
- [ ] Save decklists to a user account
- [ ] Replace placeholder pages
- [ ] Space out Scryfall requests (Scryfall asks for 50–100 ms between calls)

## Acknowledgements

- Card data and images from [Scryfall](https://scryfall.com). This project is not produced by or endorsed by Scryfall.
- UI components adapted from [React Bits](https://reactbits.dev).
- Magic: The Gathering is © Wizards of the Coast. This is an unofficial fan project. Proxies are for personal playtesting only and must not be sold.
