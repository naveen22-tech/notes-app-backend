# Backend

This folder contains the backend for the Notes application (Express + SQLite).

Changelog
- Fix: Replaced string wildcard route `app.get("*")` with regex catch-all `app.get(/.*/)`
  to avoid a `path-to-regexp` "Missing parameter name" error when serving React routes.

How to run
1. Install dependencies: `npm install`
2. Start the server: `node server.js`
