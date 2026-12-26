<p><img src="assets/hero.png" width="100%" alt="The Bloom Calendar home page: a paper calendar open at January 2027, with the title running in a circle around it and flowers growing along the bottom"></p>

# Bloom Calendar

A website for a calendar you can plant. The pages are recycled paper with seeds inside, so when a month ends, you tear it off and grow it.

[Visit the site](https://bloom-calendar-chv.pages.dev/) or [run it yourself](#run-it-yourself).

Built for class A2 K30 at Hung Vuong High School for the Gifted (THPT Chuyên Hùng Vương), Ho Chi Minh City.

## Main objectives

1. Explain what a seed-paper calendar is, and why paper deserves a second life
2. Show people how to plant a page, step by step
3. Make the idea fun to explore, and easy to order from

## Target audience

**Students and families in Vietnam** who want a useful calendar that doesn't end up in the bin. The site opens in Vietnamese.

**Also for** English speakers, who can switch the whole site over with one button.

## Features

- **A calendar you can flip:** tap it to turn through all 12 months of 2027 and see which seed each page holds
- **Seed Garden:** click any empty spot on the page to scatter seeds that grow into flowers, and they're still there when you come back
- **Life cycle:** tap the four stages to follow a page from old paper to new plant
- **Planting guide:** four quick steps, with more detail if you want it
- **Vietnamese and English:** one button switches the language, and the site remembers your choice
- **Comfortable for more people:** the calendar works with a keyboard, and the animations calm down if your system asks for less movement

### A closer look

<p>
  <img src="assets/detail-1.png" width="49%" alt="The product section, with a photo of the desk calendar, its price and the seed for each month">
  <img src="assets/detail-2.png" width="49%" alt="The life cycle section, a ring of four stages: Recycle, Create, Plant and Grow">
</p>

Left: what's in the calendar, with a different seed for every month. Right: the life cycle of a page.

## Run it yourself

There's nothing to install or build.

```sh
git clone https://github.com/miyxotkem/bloom-calendar.git
cd bloom-calendar
```

Then open `index.html` in your browser.

## How it's built

Made with plain **HTML**, **CSS** and **JavaScript**, and hosted on **Cloudflare Pages**.

```text
bloom-calendar/
├── index.html      all the sections, in both languages
├── css/style.css   colors, fonts and layout
├── js/
│   ├── main.js     calendar, life cycle, language button and menu
│   └── garden.js   the Seed Garden
├── images/         product photo and browser tab icon
├── assets/         pictures for this page
└── TODO.md         what's left to do (in Vietnamese)
```

- **Both languages live side by side.** The English text sits next to the Vietnamese in `index.html`, so it's easy to update them together.
- **The dates are real.** Each month is worked out from the 2027 calendar, not typed in by hand.
- **The garden stays with you.** Your plants are saved in your own browser and aren't sent anywhere.

## What's next

Photos of the real calendar, a better menu on phones and more ways to play with the page. The full list is in [TODO.md](TODO.md).

## Questions and ideas

Found a bug or have a suggestion? [Open an issue](https://github.com/miyxotkem/bloom-calendar/issues).

## Credits

- [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) and [Be Vietnam Pro](https://fonts.google.com/specimen/Be+Vietnam+Pro) for the lettering

## License

[MIT](LICENSE)
