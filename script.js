/* 1. VERIFICATION FLAGS: set to true once the owner confirms; the yellow notices then disappear. */
const VERIFIED = { menu: false, details: false };

/* 2. MENU: sample items and prices (in rupees). Edit freely. Remove "price" to hide a price. */
const MENU = [
  { id: "juices", title: "Fresh Juices", blurb: "Fruit, pressed and served cold.", items: [
    { name: "Watermelon Juice",  price: 50, desc: "Light, juicy and ice cold." },
    { name: "Sweet Lime Juice",  price: 50, desc: "Bright and refreshing." },
    { name: "Orange Juice",      price: 60, desc: "A classic glass of citrus." },
    { name: "Pineapple Juice",   price: 60, desc: "Tangy, golden and sweet." },
    { name: "Grape Juice",       price: 60, desc: "Deep, fruity and smooth." },
    { name: "Muskmelon Juice",   price: 50, desc: "Soft and mellow." },
    { name: "Apple Juice",       price: 70, desc: "Crisp and clean." },
    { name: "Pomegranate Juice", price: 80, desc: "Rich, ruby and lightly sweet." },
    { name: "Mixed Fruit Juice", price: 70, desc: "A blend of the day's fruits." }
  ]},
  { id: "shakes", title: "Milkshakes", blurb: "Thick, cold and creamy.", items: [
    { name: "Banana Milkshake",     price: 50,  desc: "Simple, creamy and filling." },
    { name: "Chikoo Milkshake",     price: 60,  desc: "Thick and naturally sweet." },
    { name: "Mango Milkshake",      price: 70,  desc: "Sweet mango blended with chilled milk." },
    { name: "Strawberry Milkshake", price: 70,  desc: "Pink, fruity and cold." },
    { name: "Oreo Milkshake",       price: 80,  desc: "Crushed biscuit in every sip." },
    { name: "Arabian Grape Shake",  price: 80,  tag: "Signature", desc: "A grape-forward shake for the curious." },
    { name: "Dry Fruit Shake",      price: 100, desc: "Dates, nuts and milk, blended thick." }
  ]},
  { id: "choco", title: "Chocolate Shakes", blurb: "For the serious chocolate cravings.", items: [
    { name: "Classic Chocolate",  price: 70,  desc: "Smooth, thick and chocolatey." },
    { name: "Chocolate Oreo",     price: 90,  desc: "Chocolate and crushed biscuit." },
    { name: "Chocolate Brownie",  price: 90,  desc: "Brownie pieces blended through." },
    { name: "Kit Kat Shake",      price: 100, desc: "Crunchy wafer and chocolate." },
    { name: "Snickers Shake",     price: 100, desc: "Peanut, caramel and chocolate." },
    { name: "Choco Overload",     price: 120, desc: "Chocolate sauce, brownie bits and ice cream." }
  ]},
  { id: "specials", title: "Fruit Specials", blurb: "When one fruit is not enough.", items: [
    { name: "Avocado Juice",              price: 90,  desc: "Creamy and smooth." },
    { name: "Avocado Shake",              price: 100, desc: "Avocado blended with chilled milk." },
    { name: "Fruit Salad",                price: 80,  desc: "Fresh seasonal fruit in a bowl." },
    { name: "Fruit Salad with Ice Cream", price: 100, desc: "Fruit topped with a scoop." }
  ]},
  { id: "treats", title: "Other Treats", blurb: "Something to go with your drink.", items: [
    { name: "Bread Omelette", price: 40, desc: "A quick bite alongside a shake." },
    { name: "Cold Coffee",    price: 60, desc: "Chilled, creamy and strong." }
  ]}
];

/* 3. RENDER MENU + FILTERS */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const menuList = document.getElementById("menu-list");
const filters = document.getElementById("filters");

menuList.innerHTML = MENU.map(cat => `
  <section class="cat" data-cat="${esc(cat.id)}" aria-labelledby="cat-${esc(cat.id)}">
    <div><h3 id="cat-${esc(cat.id)}">${esc(cat.title)}</h3><p class="blurb">${esc(cat.blurb)}</p>${cat.photo ? `<figure class="cat-photo">${document.getElementById(cat.photo).innerHTML}</figure>` : ""}</div>
    <ul class="items">${cat.items.map(i => `
      <li>
        <div class="row">
          <span class="name">${esc(i.name)}</span>
          ${i.tag ? `<span class="tag">${esc(i.tag)}</span>` : ""}
          ${i.price != null ? `<span class="dots" aria-hidden="true"></span><span class="price">&#8377;${esc(i.price)}</span>` : ""}
        </div>
        ${i.desc ? `<p class="desc">${esc(i.desc)}</p>` : ""}
      </li>`).join("")}
    </ul>
  </section>`).join("");

filters.innerHTML = [{ id: "all", title: "All" }, ...MENU].map(f =>
  `<button class="pill" type="button" data-filter="${esc(f.id)}" aria-pressed="${f.id === "all"}">${esc(f.title)}</button>`).join("");

filters.addEventListener("click", e => {
  const btn = e.target.closest(".pill");
  if (!btn) return;
  filters.querySelectorAll(".pill").forEach(p => p.setAttribute("aria-pressed", String(p === btn)));
  menuList.querySelectorAll(".cat").forEach(c => { c.hidden = btn.dataset.filter !== "all" && c.dataset.cat !== btn.dataset.filter; });
});

/* 4. MOBILE NAVIGATION */
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("nav");
const setNav = open => { nav.classList.toggle("open", open); toggle.setAttribute("aria-expanded", String(open)); };
toggle.addEventListener("click", () => setNav(toggle.getAttribute("aria-expanded") !== "true"));
nav.addEventListener("click", e => { if (e.target.closest("a")) setNav(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { setNav(false); toggle.focus(); } });
window.matchMedia("(min-width: 881px)").addEventListener("change", e => { if (e.matches) setNav(false); });

/* 4b. SURPRISE ME: the sticker and the button both pick a random drink */
const sticker = document.getElementById("sticker");
const stBtn = document.getElementById("stickerBtn");
const stLink = sticker.querySelector(".st-link");
const heroArt = sticker.parentElement;
const allItems = MENU.flatMap(c => c.items.map(i => ({ ...i, cat: c.id })));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const FRUITS = ["\u{1F34A}", "\u{1F353}", "\u{1F96D}", "\u{1F349}", "\u{1F347}", "\u{1F34B}", "\u{1F34D}"];
let lastPick = -1, busy = false;

function showPick(title, p, withLink) {
  stBtn.innerHTML = `<p class="st-top">${title}</p>
    <p class="st-main">${esc(p.name)}${p.price != null ? `<span>&#8377;${esc(p.price)}</span>` : ""}</p>`;
  stLink.hidden = !withLink;
  if (withLink) stLink.dataset.cat = p.cat;
}

function burst() {
  const x = sticker.offsetLeft + sticker.offsetWidth / 2;
  const y = sticker.offsetTop + sticker.offsetHeight / 2;
  for (let i = 0; i < 9; i++) {
    const s = document.createElement("span");
    s.className = "fx";
    s.textContent = FRUITS[Math.floor(Math.random() * FRUITS.length)];
    s.style.left = x + "px";
    s.style.top = y + "px";
    const a = (Math.PI * 2 * i) / 9 + Math.random() * 0.5;
    const d = 90 + Math.random() * 70;
    s.style.setProperty("--dx", Math.cos(a) * d + "px");
    s.style.setProperty("--dy", Math.sin(a) * d - 40 + "px");
    s.style.setProperty("--r", Math.random() * 120 - 60 + "deg");
    s.addEventListener("animationend", () => s.remove());
    heroArt.appendChild(s);
  }
}

function surprise() {
  if (busy) return;
  busy = true;
  sticker.classList.remove("idle", "pop");
  let n;
  do { n = Math.floor(Math.random() * allItems.length); } while (n === lastPick && allItems.length > 1);
  lastPick = n;
  const finish = () => {
    showPick("Today&#8217;s pick", allItems[n], true);
    void sticker.offsetWidth;
    sticker.classList.add("pop");
    if (!reduceMotion) burst();
    busy = false;
  };
  if (reduceMotion) { finish(); return; }
  let t = 0;
  const timer = setInterval(() => {
    showPick("Picking&hellip;", allItems[Math.floor(Math.random() * allItems.length)], false);
    if (++t >= 9) { clearInterval(timer); finish(); }
  }, 95);
}

document.getElementById("surprise").addEventListener("click", surprise);
stBtn.addEventListener("click", surprise);
stLink.addEventListener("click", () => {
  const b = filters.querySelector(`[data-filter="${stLink.dataset.cat}"]`);
  if (b) b.click();
});

/* 5. NOTICES + YEAR */
document.querySelectorAll("[data-unverified]").forEach(el => { if (VERIFIED[el.dataset.unverified]) el.remove(); });
document.getElementById("year").textContent = new Date().getFullYear();
