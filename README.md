# Sweden Plus

A responsive, English-language tour guide website for Sweden Plus. The page content is based on the original English-language site and its customer pages: the homepage, Gothenburg walks, tours outside Gothenburg, consultations and about page. Existing project photos are reused and resized in `media/`.

## Run locally

From this folder, run:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000>. No virtual environment, build command or third-party runtime dependency is required.

## Deploy

Upload the project contents to a static host. Set the publish directory to this folder; no build command is needed. Add the deployment domain and HTTPS in your hosting provider. If the domain will not be `swedenplus.ru`, update canonical links in the HTML and `sitemap.xml` before launch.

## Pages

- `/` — Tour guide homepage and service overview
- `/walks.html` — Five Gothenburg walks with source-listed starting prices
- `/outbound.html` — Four tours outside Gothenburg with source-listed starting prices
- `/consultations.html` — Consultations and folk-costume photo session
- `/about.html` — Katja
- `/contact.html` — Email, phone, Telegram and enquiry form

## Enquiry form

The form validates required fields and opens a prefilled email to `regnbage@hotmail.com`. The visitor reviews and sends it in their email app; the website does not claim delivery or store submissions.
