# Random Cat Facts 🐱

[Open Random Cat Facts](https://random-cat-facts.apoorvdarshan.com) and tap **Reveal a Random Fact**. Each tap asks [Cat Fact Ninja](https://catfact.ninja/fact) for another bit of cat trivia without reloading the page.

Found one worth passing along? **Share this Fact** opens your device’s share menu with the fact and a link to the app. If your browser lacks Web Share support, the button opens a prefilled post on X.

![Random Cat Facts preview showing the gold-bordered “Did You Know?” card and fact button](https://github.com/user-attachments/assets/b17334b6-b3ed-4833-8f57-5c05b9d52a3f)

## Run locally

With Git and Python 3 installed, run:

```sh
git clone https://github.com/apoorvdarshan/random-cat-facts.git
cd random-cat-facts
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000. There’s no build step. Keep an internet connection for the facts, Axios, Font Awesome icons, and background texture. If you see **No fact found**, the request failed. Check your connection and tap the button again.

## Where to make changes

| File | What it controls |
| --- | --- |
| [index.html](index.html) | Button labels, click sound, and social links |
| [style.css](style.css) | Leather texture, gold accents, hover effects, and mobile layout |
| [app.js](app.js) | Axios requests, fact display, sharing, and the visitor counter |

The visitor counter skips local previews. On the live site, it saves the last visit’s UTC date in local storage to avoid counting the same browser repeatedly that day.

Made by [Apoorv Darshan](https://github.com/apoorvdarshan). Say hello through the footer links or [star the repository](https://github.com/apoorvdarshan/random-cat-facts) if a fact made you smile.
