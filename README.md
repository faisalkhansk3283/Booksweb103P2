# WEB103 Project 2 - *BookShelf Post*

Submitted by: **Faisal Rasheed Khan**

About this web app: **BookShelf is a list-based web app refactored to serve data from a PostgreSQL database hosted on Render. Users can browse a curated collection of must-read books displayed as cards, and click on any book to view its detailed information including title, author, genre, year, rating, and description — all retrieved live from the database.**

Time spent: **3** hours

## Required Features

The following **required** functionality is completed:

- [x] **The web app uses only HTML, CSS, and JavaScript without a frontend framework**
- [x] **The web app is connected to a PostgreSQL database, with an appropriately structured database table for the list items**
  - [x] **NOTE: Your walkthrough added to the README must include a view of your Render dashboard demonstrating that your Postgres database is available**
  - [x] **NOTE: Your walkthrough added to the README must include a demonstration of your table contents. Use the psql command 'SELECT * FROM tablename;' to display your table contents.**

The following **optional** features are implemented:

- [ ] The user can search for items by a specific attribute

The following **additional** features are implemented:

- [x] Books are displayed in a responsive card grid layout
- [x] Each book has a dedicated detail page showing all database fields
- [x] CORS enabled to allow frontend and backend to communicate across ports
- [x] Database is automatically reset and reseeded on server start via reset.js

## Video Walkthrough

Here's a walkthrough of implemented required features:

<img src='https://imgur.com/a/oubXc6p.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

<!-- Replace this with whatever GIF tool you used! -->
GIF created with ... ScreenToGif
<!-- Recommended tools:
[Kap](https://getkap.co/) for macOS
[ScreenToGif](https://www.screentogif.com/) for Windows
[peek](https://github.com/phw/peek) for Linux. -->

## Notes

- Configuring dotenv with ES modules required using an absolute path via `fileURLToPath` and `path.join` instead of a relative string path, since relative paths behave differently in ES module scope
- CORS had to be explicitly enabled on the Express server to allow the Vite frontend running on port 5173 to fetch data from the backend on port 3000
- The `__dirname` variable is not available natively in ES modules and had to be reconstructed using `fileURLToPath(import.meta.url)` and `path.dirname()`

## License

Copyright [2026] [Faisal Rasheed Khan]

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in
compliance with the License. You may obtain a copy of the License at

> http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is
distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
implied. See the License for the specific language governing permissions and limitations under the License.
