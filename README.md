# Blazing Sun

A browser-based number lottery/bingo game with user accounts. Players fill up to five tickets with numbers from 1 to 30. The server then draws 12 random numbers and reports how many numbers each ticket matched. The front end is a single-page vanilla JavaScript app built from ES6 classes. It talks to a PHP/MySQL back end over AJAX.

> The `master` branch holds the minified build (`script.min.js`, `style.min.css`). The readable source, including the PHP back end, is on the [`dev`](../../tree/dev) branch.

## Features

- Ticket builder: pick numbers for up to five tickets, edit them and sort the number pool (`BingoTiketSistem`)
- Server-side draw of 12 random numbers (1 to 30), with hit counts for each ticket
- User registration with live username/email availability checks
- Account activation by email link
- Login, with page access levels and per-session token verification
- Cookie-based session handling on the client
- Client-side routing between pages without a framework (`PageController`, `UrlController`, `BuildController`)
- Forced HTTPS and a custom 404 page through `.htaccess`

## Tech stack

- **Front end:** vanilla JavaScript (ES6 classes), XMLHttpRequest, CSS
- **Back end (dev branch):** PHP, a PDO-based MySQL wrapper, Apache `.htaccess`
- **Testing helper:** a Python Selenium script (`test.py`)

## Getting started

1. Check out the `dev` branch for the full source:
   ```bash
   git checkout dev
   ```
2. Serve the project from an Apache + PHP host with `mod_rewrite` enabled.
3. Create a MySQL database with the `korisnik` (users) and `stranica` (pages) tables used by `controller.php`.
4. Set the database connection constants (`DBHost`, `DBPort`, `DBName`, `DBUser`, `DBPassword`) in `core/config/configs.php`.
5. Open `index.html` in the browser through the web server.

## Project structure (dev branch)

```
index.html             app shell; content is built in JS
script.js / style.css  front-end source
controller.php         AJAX endpoint: draw, auth, registration, tokens
ajax.php               draw endpoint
core/
  init.php             autoloads classes and config
  classes/             PDO database wrapper and helpers
  config/configs.php   database connection constants
```

## License

PolyForm Noncommercial 1.0.0. See [LICENSE](LICENSE).
