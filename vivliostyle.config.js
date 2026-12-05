export default {
  title: "VANHEIMA Book",
  author: "VANHEIMA",
  language: "de",
  output: "book.pdf",
  theme: "./src/styles/vanheima.css",
  entries: [
    "./src/chapters/intro.html",
    "./src/chapters/chapter1.html",
  ],
  style: [
    "* { box-sizing: border-box; }",
    "body { font-family: 'Source Serif 4', 'Georgia', serif; line-height: 1.6; margin: 0; padding: 0; }",
    "h1, h2, h3 { font-weight: 400; }",
  ],
  flexbox: true,
  print: {
    media: "preprint",
    pageSize: "DIN A5",
    margin: "15mm 20mm 18mm 25mm",
    bleed: "3mm",
  },
};
