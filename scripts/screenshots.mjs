// Takes the README screenshots of the built app (dist/) with Playwright.
// The two external APIs are mocked so the screenshots are repeatable.
// Usage: npm run build && node scripts/screenshots.mjs
import { chromium } from "playwright";
import { createServer } from "http";
import { readFile } from "fs/promises";
import { extname, join } from "path";

const DIST = "dist";
const OUT = "docs/screenshots";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };

const server = createServer(async (req, res) => {
  const path = req.url === "/" ? "/index.html" : req.url.split("?")[0];
  try {
    const body = await readFile(join(DIST, path));
    res.writeHead(200, { "Content-Type": TYPES[extname(path)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end();
  }
}).listen(4173);

const timings = { Fajr: "05:30", Sunrise: "06:51", Dhuhr: "12:17", Asr: "15:21", Maghrib: "17:42", Isha: "19:12" };

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 820 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));

await page.route("https://dummyjson.com/auth/login", (route) =>
  route.fulfill({
    json: { id: 1, username: "emilys", email: "emily.johnson@x.dummyjson.com", firstName: "Emily", lastName: "Johnson", image: "", accessToken: "demo" },
  })
);
await page.route("https://api.aladhan.com/**", (route) =>
  route.fulfill({
    json: { data: { timings, date: { readable: "12 Dec 2026", hijri: { day: "3", month: { en: "Rajab" }, year: "1448" } } } },
  })
);

const base = "http://localhost:4173/";
await page.goto(base);
await page.screenshot({ path: `${OUT}/home.png` });

// Protected route redirects guests to /login
await page.goto(base + "#/planner");
await page.waitForSelector("text=Please log in");
const redirected = page.url();

await page.click("text=Fill demo account");
await page.click("button[type=submit]");
await page.waitForURL(/planner/);

// Validation errors
await page.click("text=Add task");
await page.screenshot({ path: `${OUT}/planner-validation.png` });

const inDays = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
const tasks = [
  ["Finish React project report", "CPIT405", inDays(2), "120", "High"],
  ["Revise PHP PDO slides", "CPIT405", inDays(5), "60", "Medium"],
  ["Database normalization exercises", "CPIT240", inDays(1), "90", "High"],
  ["Read chapter 4", "CPIS334", inDays(7), "45", "Low"],
];
for (const [title, course, due, mins, prio] of tasks) {
  await page.fill("#title", title);
  await page.fill("#course", course);
  await page.fill("#due", due);
  await page.fill("#minutes", mins);
  await page.selectOption("#priority", prio);
  await page.click("text=Add task");
}
await page.check(".task-list li:nth-child(4) input[type=checkbox]");
await page.screenshot({ path: `${OUT}/planner.png` });

await page.click("nav >> text=Dashboard");
await page.waitForSelector(".prayer-list");
await page.screenshot({ path: `${OUT}/dashboard.png`, fullPage: true });

console.log(JSON.stringify({ redirected, tasks: await page.locator(".task").count(), errors }));
await browser.close();
server.close();
