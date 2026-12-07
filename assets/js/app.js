// Runs every time a nav label, or a list label in main, is selected (by a click, a key, or the load step below).
document.oninput = async ({ target }) => {
  // Position (1, 2, 3…) of the checked label among all nav labels, in page order.
  const labels = [...document.querySelectorAll("nav label")];
  const position = labels.indexOf(document.querySelector("nav label:has(:checked)")) + 1;
  // Save the selection so the next page load can restore it.
  localStorage.setItem("nav", position);
  console.log(new Date().toLocaleTimeString(), "nav position saved:", position);
  // Position of the selected label in main's list; 0 when a nav label was selected.
  const item = [...document.querySelectorAll("main label")].indexOf(target.closest("main label")) + 1;
  // Request the HTML patch file at that path: tab 1 → assets/html/001.html; tab 1, item 2 → assets/html/001/002.html.
  const path = [position, item].filter(Boolean).map((n) => String(n).padStart(3, "0")).join("/");
  const response = await fetch(`assets/html/${path}.html`);
  // fetch() does not reject on a 404: stop here, so an error page is never streamed into the page.
  if (!response.ok) return console.error("Fetch failed:", response.status, response.statusText, response.url);
  // Stream the file into <body>. The browser moves each <template for="…"> in it
  // into the matching <?start name="…"> spot, replacing what was there.
  await response.body
    .pipeThrough(new TextDecoderStream())
    .pipeTo(document.body.streamAppendHTMLUnsafe());
};
// On page load: stream the shared patch file (banners, logo, nav, footer) once.
fetch("assets/html/000.html").then((response) =>
  response.body.pipeThrough(new TextDecoderStream()).pipeTo(document.body.streamAppendHTMLUnsafe())
).then(() => {
  console.log(new Date().toLocaleTimeString(), "nav position retrieved:", localStorage.getItem("nav"));
  // Find the saved label. Nothing saved, or a saved value that matches
  // no label (another site on this origin can save "nav" too) → the first label…
  const radio = document.querySelector(`nav label:nth-of-type(${parseInt(localStorage.getItem("nav")) || 1}) input`) ?? document.querySelector("nav input");
  // …check it…
  radio.checked = true;
  // …and fire its input event, so oninput above loads its HTML patch file.
  radio.dispatchEvent(new Event("input", { bubbles: true }));
});
// Offline copy of the site.
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js");
