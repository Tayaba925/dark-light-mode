# Dark/Light Mode with Local Storage

A responsive multi-section webpage with a persistent dark/light mode toggle.

## Live Demo

> https://tayaba925.github.io/dark-light-mode/

## Features

- 🌙 Dark mode / 🌞 Light mode toggle in the navbar
- Theme saved to localStorage — persists on page reload
- Detects system preference (prefers-color-scheme) on first visit
- Smooth transitions between themes on all elements
- Fully responsive (mobile, tablet, desktop)
- Hamburger menu on mobile

## How it works

All colors are defined as CSS variables on `:root` (light mode) and overridden on `[data-theme="dark"]`. JavaScript toggles the `data-theme` attribute on the `<html>` element and saves the choice to `localStorage`.

On every page load, the script reads `localStorage` first, then falls back to the system preference, then defaults to light mode — so the user never sees a flash of the wrong theme.

## Technologies

- HTML5
- CSS3 (custom properties, transitions, media queries)
- JavaScript (localStorage, matchMedia)
