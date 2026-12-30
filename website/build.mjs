// Builds the static site into dist/.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { defineTheme, renderMasthead } from "subzerodev-platform-ui-masthead";
import { darkTheme, ecosystem, ecosystemLabel } from "subzerodev-platform-ui-masthead/presets/subzerodev";

const address = "https://media.subzerodev.com/";
const overview = "SubZeroDev Media: a photo browser and viewer for Windows. Browse folders, view, tidy up and make light edits. Preview release.";

const theme = defineTheme({ ...darkTheme.tokens, spaceInlineInset: "0" });
if (!theme.ok) throw new Error(JSON.stringify(theme.errors));

const main = (path) => `https://subzerodev.com/${path}`;
const masthead = renderMasthead({
  brand: { text: "SubZeroDev", href: main("") },
  meta: "Professional uncertainty since 2026.",
  slogan: "Well… Why not?",
  ecosystem,
  labels: { ecosystem: ecosystemLabel, localNav: "Site navigation" },
  localNav: [
    ["", "Effortless Action"], ["ecosystem/", "The Echo System"], ["in-the-wild/", "In the Wild"],
    ["contamination/", "Contamination"], ["testimonials/", "Testimonials"], ["consulting/", "Consulting"],
    ["investors/", "For Investors"], ["contact/", "Contact"],
  ].map(([path, label]) => ({ href: main(path), label })),
  theme: theme.value,
});
if (!masthead.ok) throw new Error(JSON.stringify(masthead.errors));

const css = masthead.value.css + readFileSync(new URL("site.css", import.meta.url), "utf8");
const icon = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#111113"/><text x="16" y="23" text-anchor="middle" font-family="ui-monospace, monospace" font-size="22" fill="#F3F1EC">0</text></svg>');

const escape = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const link = (href, text) => `<a class="link" href="${href}">${escape(text)}</a>`;
const list = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;

const footer = [
  [main(""), "SubZeroDev.com"],
  ["https://blog.subzerodev.com/", "Journal"],
  ["https://portfolio.subzerodev.com/", "Portfolio"],
  ["https://github.com/The-Running-Dev?tab=repositories", "Projects"],
  [main("contact/"), "Get in Touch"],
];

const tabs = [["index.html", "Overview"], ["install.html", "Install"], ["using.html", "Using It"]];

function page({ title, description, content, current }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<meta name="theme-color" content="#111113">
<link rel="canonical" href="${address}${current === "index.html" ? "" : current}">
<meta property="og:type" content="website">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${address}">
<meta property="og:image" content="${address}screenshots/browser.jpg">
<link rel="icon" href="${icon}">
<style>${css}</style>
</head>
<body>
<div class="page">
${masthead.value.html}
<p class="section-title">Media</p>
<nav class="section-tabs" aria-label="Pages">${tabs.map(([file, label]) => `<a href="${file}"${current === file ? ' aria-current="page"' : ""}>${label}</a>`).join("")}</nav>
<main class="stack">${content}</main>
<hr class="rule">
<footer class="bar"><p>Trust us… It&#x27;ll be fine. Or not.</p><nav aria-label="Footer links">${footer.map(([href, text]) => link(href, text)).join("")}</nav></footer>
</div>
</body>
</html>
`;
}

const releases = "https://github.com/The-Running-Dev/SubZeroDev.Media.Releases/releases";
const version = "0.1.0-preview.3";
const setup = `${releases}/download/v${version}/SubZeroDev.Media.Desktop-${version}-win-preview-Setup.exe`;

const part = (heading, items, extra = "") => `<section class="tool stack"><h2>${heading}</h2>${list(items.map(escape))}${extra}</section>`;
const shot = (file, height, alt, caption) => `<figure class="shot"><a href="screenshots/${file}"><img src="screenshots/${file}" width="1920" height="${height}" loading="lazy" alt="${escape(alt)}"></a><figcaption class="note">${escape(caption)}</figcaption></figure>`;
const table = (rows) => `<table><tbody>${rows.map(([key, value]) => `<tr><th scope="row">${escape(key)}</th><td>${escape(value)}</td></tr>`).join("")}</tbody></table>`;
const download = `<p class="cta"><a class="button" href="${setup}">Download for Windows</a>${link(releases, "All files and release notes")}</p>
<p class="note">Version ${version}, a preview. Windows 11, 64-bit. Every feature works without a licence.</p>`;

const overviewPage = `<h1>Your Photos, in Folders, Where You Left Them</h1>
<p>SubZeroDev Media is a photo browser and viewer built around one quick loop: browse, view, organise. No importing into a library first, no ads, and no account.</p>
${download}
${shot("browser.jpg", 1200, "The browser in the dark theme: a folder tree, a grid of countryside photos and a preview of the selected one", "Folder tree, thumbnails and preview. All photos on this site are samples.")}
<section class="tool stack"><h2>View</h2>
<p>Open a picture and move through the folder with the arrow keys, the space bar or the mouse wheel. Zoom, fit, rotate, go full screen or run a slideshow.</p>
${shot("viewer.jpg", 1200, "The viewer showing an evening field, with a status line giving position, size, zoom and load time", "The viewer, with its status line.")}</section>
<section class="tool stack"><h2>Organise</h2>
<p>Add descriptions and keywords, keep Favorites, rename a series, convert formats and search by name, text, rating or date. The duplicate finder reports identical files and look-alikes, and deletes nothing until you choose to.</p>
${shot("duplicates.jpg", 1733, "The duplicate finder listing one pair that look alike and one pair of identical files", "Two groups found: a smaller copy of a picture, and an identical file.")}</section>
<section class="tool stack"><h2>Edit</h2>
<p>Resize, rotate, flip and crop with undo, redo and a list of steps. Levels, colour balance, blur, sharpen and red-eye reduction open from the keyboard. JPEGs can be rotated, flipped and cropped without loss.</p>
${shot("editor.jpg", 1200, "The editor with resize, rotate, flip and crop tools and a list of steps", "The editor.")}
${shot("levels.jpg", 1200, "The Levels dialog with a histogram, over the editor", "Levels, opened with Shift+L.")}</section>
<section class="tool stack"><h2>Light or Dark</h2>
<p>System, light, dark and high-contrast themes.</p>
${shot("browser-light.jpg", 1200, "The browser in the light theme showing mountain photos", "The light theme.")}</section>
${part("Stays on Your Computer", [
  "Normal use needs no network. The exceptions are checking for updates and activating a licence, when you ask for it.",
  "The assistant (search by a sentence, similar pictures, suggested keywords) is off until you give it a local model. Media ships none and downloads none.",
  "Sync and backup go to a folder or network drive you choose.",
])}
${part("What It Does Not Do", [
  "This is a preview. Expect rough edges.",
  "Downloads are for Windows only.",
  "It opens JPEG, PNG, GIF, WebP, TIFF and AVIF. It does not open HEIC or camera RAW files.",
  "The installers are not code-signed, so Windows may warn before running them.",
])}
<section class="tool stack">${download}
<p class="note">SubZeroDev Media is not affiliated with ACD Systems.</p></section>`;

const installPage = `<h1>Install</h1>
<p>Windows 11, 64-bit. Everything it needs, including the .NET runtime, is in the download.</p>
${download}
<section class="tool stack"><h2>Pick a File</h2>${table([
  ["Setup.exe", "Installs for your user and adds Start menu and Desktop shortcuts."],
  ["MSI", "The same, as a Windows Installer package."],
  ["Portable ZIP", "Extract the whole archive and start SubZeroDev Media.exe. No shortcuts and no uninstall entry."],
])}</section>
${part("If Windows Warns You", [
  "SmartScreen may show “Windows protected your PC”, because the installers are not code-signed. Choose More info, then Run anyway.",
  "To check the download first, compare it with the SHA256SUMS file on the release page.",
])}
${part("Updates", [
  "Media checks its releases page only when automatic checks are on or you ask in Settings.",
  "An update is installed only with your consent, unless you chose automatic installation.",
  "Each update package is checked against the publisher signature before it is applied.",
])}
${part("Your Data and Uninstalling", [
  "Settings, the catalog and thumbnails are in %LOCALAPPDATA%\\SubZeroDev.Media, apart from the program.",
  "Uninstall from Installed apps, or delete the portable folder. Your data stays until you delete that folder too.",
])}`;

const keys = (heading, rows) => `<section class="tool stack"><h2>${heading}</h2>${table(rows)}</section>`;
const usingPage = `<h1>Using It</h1>
<p>Type or browse to a folder. The More menu holds the file and library tools.</p>
${keys("Browsing", [
  ["Enter", "Open the selected picture"],
  ["Backspace", "Up one folder"],
  ["F2", "Rename"],
  ["Ctrl+D", "Describe: add a description and keywords"],
  ["Ctrl+S", "Slideshow"],
  ["F3", "Find"],
  ["Shift+F3", "Find duplicate images"],
])}
${keys("Viewing", [
  ["Right, Page Down, Space", "Next picture"],
  ["Left, Page Up, Backspace", "Previous picture"],
  ["Plus, Minus", "Zoom in and out"],
  ["Ctrl+0", "Actual size"],
  ["R", "Rotate the view right"],
  ["F11", "Full screen"],
  ["Ctrl+E", "Edit"],
  ["Escape", "Close the viewer"],
])}
${keys("Editing", [
  ["Ctrl+Z, Ctrl+Y", "Undo and redo"],
  ["Ctrl+S, Ctrl+Shift+S", "Save, save as"],
  ["Shift+S", "Resize"],
  ["Ctrl+R, Ctrl+F", "Rotate, flip"],
  ["Shift+X", "Crop"],
  ["Shift+L, Shift+A", "Levels, auto levels"],
  ["Shift+C", "Colour balance"],
  ["Shift+B, Shift+H", "Blur, sharpen"],
  ["Shift+D, Shift+E", "Despeckle, emboss"],
  ["Shift+R", "Red-eye reduction"],
])}
<p class="note">These are the defaults. Key bindings can be changed.</p>
${part("Find Duplicates", [
  "Choose More, then Find duplicate images.",
  "Press Hash images, then Find. Lower strictness numbers match fewer look-alikes.",
  "Nothing is deleted until you choose Delete. A deleted file goes to the Recycle Bin.",
])}`;

const out = new URL("dist/", import.meta.url);
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(new URL("screenshots/", import.meta.url), new URL("screenshots/", out), { recursive: true });
const write = (file, title, content) => writeFileSync(new URL(file, out), page({ title, description: overview, content, current: file }));
write("index.html", "SubZeroDev | Media", overviewPage);
write("install.html", "SubZeroDev | Install Media", installPage);
write("using.html", "SubZeroDev | Using Media", usingPage);
