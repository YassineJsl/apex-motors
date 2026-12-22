"use strict";
const vehicles = [
    {
        id: "porsche",
        brand: "Porsche",
        model: "911 Turbo S",
        variant: "992 · Coupé",
        category: "Sportive",
        year: 2022,
        km: 18500,
        fuel: "Essence",
        gear: "PDK automatique",
        drive: "4 roues motrices",
        power: "650 ch",
        engine: "Flat-6 3.8 biturbo",
        seats: 4,
        price: 189900,
        profile: ["sport"],
        desc: "La 911 Turbo S associe l'élégance intemporelle du design Porsche à une mécanique sophistiquée. Son moteur flat-six biturbo, sa transmission intégrale et son habitacle raffiné en font une sportive polyvalente.",
    },
    {
        id: "audi",
        brand: "Audi",
        model: "RS 6 Avant",
        variant: "C8 · Quattro",
        category: "Berline",
        year: 2021,
        km: 41000,
        fuel: "Essence",
        gear: "Automatique",
        drive: "Quattro",
        power: "600 ch",
        engine: "V8 4.0 biturbo",
        seats: 5,
        price: 104900,
        profile: ["daily", "family", "sport"],
        desc: "Le RS 6 Avant allie le caractère d'une sportive à la praticité d'un break premium. L'habitacle spacieux et la transmission intégrale offrent une expérience automobile polyvalente.",
    },
    {
        id: "mercedes",
        brand: "Mercedes-Benz",
        model: "AMG GT 63",
        variant: "C192 · 4MATIC+",
        category: "Sportive",
        year: 2024,
        km: 12500,
        fuel: "Essence",
        gear: "Automatique",
        drive: "4MATIC+",
        power: "585 ch",
        engine: "V8 4.0 biturbo",
        seats: 4,
        price: 149900,
        profile: ["sport", "comfort"],
        desc: "L'AMG GT propose une silhouette de grand tourisme, un intérieur technologique et une mécanique expressive. Un coupé premium pensé pour associer sportivité et agrément.",
    },
    {
        id: "bmw",
        brand: "BMW",
        model: "M4 Competition",
        variant: "G82 · Coupé",
        category: "Sportive",
        year: 2022,
        km: 28900,
        fuel: "Essence",
        gear: "Automatique",
        drive: "Propulsion",
        power: "510 ch",
        engine: "6 cylindres 3.0 biturbo",
        seats: 4,
        price: 76900,
        profile: ["sport", "daily"],
        desc: "La M4 Competition combine le langage stylistique BMW M, un habitacle sportif et un six-cylindres dynamique. Un coupé de caractère qui conserve de la polyvalence.",
    },
    {
        id: "lambo",
        brand: "Lamborghini",
        model: "Huracán EVO Spyder",
        variant: "LP 640-4 · Cabriolet",
        category: "Sportive",
        year: 2020,
        km: 19500,
        fuel: "Essence",
        gear: "Automatique",
        drive: "4 roues motrices",
        power: "640 ch",
        engine: "V10 5.2",
        seats: 2,
        price: 229900,
        profile: ["sport"],
        desc: "L'Huracán EVO Spyder se distingue par ses lignes sculpturales, son moteur V10 atmosphérique et son toit découvrable. Un modèle spectaculaire, emblématique du design italien.",
    },
    {
        id: "ferrari",
        brand: "Ferrari",
        model: "Roma",
        variant: "Coupé · Grand tourisme",
        category: "Sportive",
        year: 2022,
        km: 15600,
        fuel: "Essence",
        gear: "Automatique",
        drive: "Propulsion",
        power: "620 ch",
        engine: "V8 3.9 biturbo",
        seats: 4,
        price: 199900,
        profile: ["sport", "comfort"],
        desc: "La Roma réinterprète l'esprit des coupés grand tourisme italiens avec des lignes fluides, une finition élégante et un cockpit contemporain.",
    },
    {
        id: "range",
        brand: "Land Rover",
        model: "Range Rover Sport",
        variant: "P400 · Dynamic SE",
        category: "SUV",
        year: 2023,
        km: 25000,
        fuel: "Hybride",
        gear: "Automatique",
        drive: "4 roues motrices",
        power: "400 ch",
        engine: "6 cylindres 3.0 MHEV",
        seats: 5,
        price: 92900,
        profile: ["family", "comfort", "daily"],
        desc: "Le Range Rover Sport mise sur le confort, une silhouette épurée et un intérieur généreux. Sa motorisation à hybridation légère convient à une utilisation polyvalente.",
    },
    {
        id: "taycan",
        brand: "Porsche",
        model: "Taycan Turbo",
        variant: "Berline · Électrique",
        category: "Électrique",
        year: 2021,
        km: 31500,
        fuel: "Électrique",
        gear: "Automatique",
        drive: "4 roues motrices",
        power: "680 ch (overboost)",
        engine: "Deux moteurs électriques",
        seats: 4,
        price: 79900,
        profile: ["daily", "sport", "comfort"],
        desc: "Le Taycan Turbo traduit l'identité Porsche dans une berline entièrement électrique. L'habitacle numérique et le design fluide en font une alternative premium.",
    },
    {
        id: "rs7",
        brand: "Audi",
        model: "RS 7 Sportback",
        variant: "C8 · Quattro",
        category: "Berline",
        year: 2021,
        km: 38500,
        fuel: "Essence",
        gear: "Automatique",
        drive: "Quattro",
        power: "600 ch",
        engine: "V8 4.0 biturbo",
        seats: 5,
        price: 99900,
        profile: ["daily", "sport", "comfort"],
        desc: "La RS 7 Sportback associe une silhouette de coupé à la polyvalence d'une grande berline. Son intérieur premium et sa transmission intégrale lui donnent une personnalité à la fois élégante et sportive.",
    },
    {
        id: "m5",
        brand: "BMW",
        model: "M5 Competition",
        variant: "F90 · M xDrive",
        category: "Berline",
        year: 2022,
        km: 33200,
        fuel: "Essence",
        gear: "Automatique",
        drive: "M xDrive",
        power: "625 ch",
        engine: "V8 4.4 biturbo",
        seats: 5,
        price: 89900,
        profile: ["daily", "sport", "family"],
        desc: "La BMW M5 Competition conjugue le confort d'une berline d'affaires avec l'esprit BMW M. Elle bénéficie d'un habitacle soigné et de cinq places pour une utilisation polyvalente.",
    },
    {
        id: "e63",
        brand: "Mercedes-Benz",
        model: "AMG E 63 S",
        variant: "W213 · 4MATIC+",
        category: "Berline",
        year: 2021,
        km: 42800,
        fuel: "Essence",
        gear: "Automatique",
        drive: "4MATIC+",
        power: "612 ch",
        engine: "V8 4.0 biturbo",
        seats: 5,
        price: 82900,
        profile: ["sport", "comfort", "daily"],
        desc: "L'E 63 S réunit le savoir-faire AMG et le confort de la Classe E. Son intérieur raffiné et sa mécanique V8 en font une grande berline sportive de caractère.",
    },
    {
        id: "urus",
        brand: "Lamborghini",
        model: "Urus",
        variant: "SUV · V8",
        category: "SUV",
        year: 2020,
        km: 31800,
        fuel: "Essence",
        gear: "Automatique",
        drive: "4 roues motrices",
        power: "650 ch",
        engine: "V8 4.0 biturbo",
        seats: 5,
        price: 189900,
        profile: ["sport", "family", "comfort"],
        desc: "L'Urus transpose les lignes angulaires de Lamborghini dans un SUV luxueux. Son espace intérieur et ses finitions haut de gamme illustrent l'approche sportive de la marque italienne.",
    },
    {
        id: "cayenne",
        brand: "Porsche",
        model: "Cayenne Turbo",
        variant: "E3 · SUV",
        category: "SUV",
        year: 2019,
        km: 54200,
        fuel: "Essence",
        gear: "Tiptronic automatique",
        drive: "4 roues motrices",
        power: "550 ch",
        engine: "V8 4.0 biturbo",
        seats: 5,
        price: 72900,
        profile: ["daily", "family", "comfort"],
        desc: "Le Cayenne Turbo est un SUV de prestige à l'identité Porsche affirmée. Son habitacle accueillant et sa polyvalence en font un modèle adapté aux longs trajets.",
    },
    {
        id: "rsq8",
        brand: "Audi",
        model: "RS Q8",
        variant: "Quattro · SUV",
        category: "SUV",
        year: 2021,
        km: 36900,
        fuel: "Essence",
        gear: "Automatique",
        drive: "Quattro",
        power: "600 ch",
        engine: "V8 4.0 biturbo",
        seats: 5,
        price: 104900,
        profile: ["sport", "family", "comfort", "daily"],
        desc: "Le RS Q8 allie la silhouette imposante d'un SUV coupé aux lignes distinctives d'Audi Sport. Il propose cinq places et un intérieur technologique.",
    },
    {
        id: "i5",
        brand: "BMW",
        model: "i5 M60 xDrive",
        variant: "G60 · Berline électrique",
        category: "Électrique",
        year: 2024,
        km: 18900,
        fuel: "Électrique",
        gear: "Automatique",
        drive: "xDrive",
        power: "601 ch",
        engine: "Deux moteurs électriques",
        seats: 5,
        price: 76900,
        profile: ["daily", "comfort", "family"],
        desc: "La i5 M60 modernise la Série 5 avec une motorisation entièrement électrique et un habitacle numérique. Elle offre une alternative premium aux grandes berlines thermiques.",
    },
    {
        id: "eqs",
        brand: "Mercedes-Benz",
        model: "EQS 580 4MATIC",
        variant: "V297 · Berline électrique",
        category: "Électrique",
        year: 2023,
        km: 29700,
        fuel: "Électrique",
        gear: "Automatique",
        drive: "4MATIC",
        power: "523 ch",
        engine: "Deux moteurs électriques",
        seats: 5,
        price: 84900,
        profile: ["daily", "comfort", "family"],
        desc: "L'EQS explore le luxe électrique avec une silhouette aérodynamique, un habitacle spacieux et une attention particulière au confort et à la technologie.",
    },
    {
        id: "etron",
        brand: "Audi",
        model: "RS e-tron GT",
        variant: "Quattro · Grand tourisme électrique",
        category: "Électrique",
        year: 2022,
        km: 24900,
        fuel: "Électrique",
        gear: "Automatique",
        drive: "Quattro",
        power: "646 ch (boost)",
        engine: "Deux moteurs électriques",
        seats: 5,
        price: 82900,
        profile: ["sport", "daily", "comfort"],
        desc: "La RS e-tron GT reprend l'esprit des grands coupés Audi avec une silhouette basse et une motorisation électrique. L'intérieur associe sportivité et finitions premium.",
    },
];
const credits = [
    ["Porsche 911 Turbo S", "Mr.choppers", "2023 Porsche 992 Turbo S in Peridot Metallic, front left.jpg", "CC BY-SA 3.0"],
    ["Audi RS 6 Avant", "Mr.choppers", "2021 Audi RS6 Avant in Nardo Gray, front right.jpg", "CC BY-SA 3.0"],
    [
        "Mercedes-AMG GT",
        "Teves 9",
        "2024 Mercedes-Benz AMG GT front.jpg",
        "CC BY-SA 4.0",
    ],
    ["BMW M4 Competition", "Calreyn88", "2021 BMW M4 Competition.jpg", "CC BY 4.0"],
    ["Lamborghini Huracán", "Alexander Migl", "Lamborghini Huracan Evo IMG 3679.jpg", "CC BY-SA 4.0"],
    ["Ferrari Roma", "Tokumeigakarinoaoshima", "Ferrari Roma (7BA-F164BAA) front.jpg", "CC BY-SA 4.0"],
    [
        "Range Rover Sport",
        "Mr.choppers",
        "2023 Range Rover Sport P400 Dynamic SE in Fuji White, front left.jpg",
        "CC BY-SA 3.0",
    ],
    ["Porsche Taycan", "Alexander Migl", "Porsche Taycan Turbo IMG 2958.jpg", "CC BY-SA 4.0"],
    [
        "Showroom",
        "Ice Professor",
        "Silver Porsche Boxster in a Porsche Showroom.jpg",
        "CC BY 2.0",
    ],
    [
        "Audi RS 7 Sportback",
        "Charles",
        "Audi RS 7 Sportback (2020) (54856900292).jpg",
        "CC0 1.0",
    ],
    ["BMW M5 Competition", "MrWalkr", "2022 BMW M5 Competition Red F90.jpg", "CC BY-SA 4.0"],
    [
        "Mercedes-AMG E 63 S",
        "Alexander Migl",
        "Mercedes-AMG E 63 S 4MATIC+ (W213) FL IMG 3422.jpg",
        "CC BY-SA 4.0",
    ],
    [
        "Lamborghini Urus",
        "Kevauto",
        "2019 Lamborghini Urus, front 7.20.19.jpg",
        "CC BY-SA 4.0",
    ],
    ["Porsche Cayenne Turbo", "Alexander Migl", "Porsche Cayenne Turbo IMG 0681.jpg", "CC BY-SA 4.0"],
    ["Audi RS Q8", "Vauxford", "2020 Audi RS Q8 Front (1).jpg", "CC BY-SA 4.0"],
    ["BMW i5 M60", "MrWalkr", "2023 BMW i5 M60.jpg", "CC BY-SA 4.0"],
    ["Mercedes-Benz EQS", "Elise240SX", "2022 Mercedes-Benz EQS580 4Matic in Obsidian Black Metallic, Front Right, 09-06-2022.jpg", "CC BY-SA 4.0"],
    ["Audi RS e-tron GT", "Calreyn88", "2022 Audi e-tron GT RS.jpg", "CC BY-SA 4.0"],
];
const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)];
const money = (n) =>
    new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 0,
    }).format(n);
const km = (n) => new Intl.NumberFormat("fr-FR").format(n) + " km";
const normalize = (s) =>
    s
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
const safe = (s) =>
    String(s).replace(
        /[&<>"']/g,
        (c) =>
            ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
            })[c],
    );
let favorites = new Set();
try {
    favorites = new Set(
        JSON.parse(localStorage.getItem("apex-favorites") || "[]").filter((x) =>
            vehicles.some((v) => v.id === x),
        ),
    );
} catch {}
let category = "Tous";
let cataloguePage = 1;
const catalogueMobile = window.matchMedia("(max-width: 760px)");
const catalogueTablet = window.matchMedia("(max-width: 1100px)");

// Une seule rangée à la fois, quelle que soit la largeur de l'écran.
function cataloguePageSize() {
    return catalogueMobile.matches ? 1 : catalogueTablet.matches ? 2 : 3;
}
const card = (v) =>
    `<article class="vehicle-card"><div class="card-media"><button class="card-image" data-detail="${v.id}" aria-label="Voir la fiche ${safe(v.brand + " " + v.model)}"><img src="assets/${v.id}.jpg" alt="${safe(v.brand + " " + v.model)}" loading="lazy"><span class="photo-credit">Photo d'illustration</span></button><span class="category-tag">${v.id === "audi" ? "Break" : v.category}</span><button class="fav ${favorites.has(v.id) ? "selected" : ""}" data-fav="${v.id}" aria-label="${favorites.has(v.id) ? "Retirer des" : "Ajouter aux"} favoris : ${safe(v.model)}" aria-pressed="${favorites.has(v.id)}">${favorites.has(v.id) ? "♥" : "♡"}</button></div><div class="card-content"><span class="card-brand">${v.brand}</span><h3>${v.model}</h3><span class="card-variant">${v.variant}</span><div class="specs"><span>Année <b>${v.year}</b></span><span><b>${km(v.km)}</b></span><span>${v.fuel}</span><span>${v.gear.includes("automatique") ? "Automatique" : v.gear}</span></div><div class="price-row"><span class="price">${money(v.price)}</span><button class="detail-btn" data-detail="${v.id}">Voir le véhicule</button></div></div></article>`;
function filtered() {
    const brand = $("#brand-filter").value,
        limit = Number($("#price-filter").value) || Infinity,
        query = normalize($("#query").value.trim()),
        sort = $("#sort").value;
    const list = [...new Map(vehicles.map((v) => [v.id, v])).values()].filter(
        (v) =>
            (category === "Tous" || v.category === category) &&
            (!brand || v.brand === brand) &&
            v.price <= limit &&
            (!query ||
                normalize(
                    [v.brand, v.model, v.variant, v.category, v.fuel].join(" "),
                ).includes(query)),
    );
    if (sort === "asc") list.sort((a, b) => a.price - b.price);
    if (sort === "desc") list.sort((a, b) => b.price - a.price);
    if (sort === "recent") list.sort((a, b) => b.year - a.year);
    if (sort === "mileage") list.sort((a, b) => a.km - b.km);
    if (sort === "default" && category === "Sportive") {
    const ordre = [
        "bmw",
        "lambo",
        "ferrari",
        "porsche",
        "mercedes"
    ];

    list.sort((a, b) => ordre.indexOf(a.id) - ordre.indexOf(b.id));
}

return list;
}
function render() {
    const list = filtered();
    const pageSize = cataloguePageSize();
    const pageCount = Math.max(1, Math.ceil(list.length / pageSize));
    cataloguePage = Math.max(1, Math.min(cataloguePage, pageCount));
    const start = (cataloguePage - 1) * pageSize;
    const end = Math.min(start + pageSize, list.length);
    const visible = list.slice(start, end);

    $("#results-count").textContent = list.length
        ? `${start + 1 === end ? end : `${start + 1}–${end}`} sur ${list.length} véhicule${list.length > 1 ? "s" : ""}`
        : "0 véhicule";
    $("#vehicles").innerHTML = visible.length
        ? visible.map(card).join("")
        : `<div class="empty"><h3>Aucun véhicule correspondant</h3><p>Modifiez votre recherche ou réinitialisez les filtres.</p></div>`;
    $("#catalogue-pagination").hidden = pageCount <= 1;
    $("#catalogue-page").textContent = `Page ${cataloguePage} / ${pageCount}`;
    $("#catalogue-prev").disabled = cataloguePage <= 1;
    $("#catalogue-next").disabled = cataloguePage >= pageCount;
    $("#favorite-count").textContent = favorites.size;
}

function resetCataloguePage() {
    cataloguePage = 1;
    render();
}

function changeCataloguePage(direction) {
    cataloguePage += direction;
    render();
    const grid = $("#vehicles");
    grid.focus({ preventScroll: true });
    grid.scrollIntoView({ block: "start", behavior: "instant" });
}

$("#catalogue-prev").addEventListener("click", () => changeCataloguePage(-1));
$("#catalogue-next").addEventListener("click", () => changeCataloguePage(1));

[catalogueMobile, catalogueTablet].forEach((breakpoint) => {
    breakpoint.addEventListener("change", resetCataloguePage);
});
function refreshFavorites() {
    try {
        localStorage.setItem("apex-favorites", JSON.stringify([...favorites]));
    } catch {}
    $("#favorite-count").textContent = favorites.size;
    $$("[data-fav]").forEach((b) => {
        const added = favorites.has(b.dataset.fav);
        b.classList.toggle("selected", added);
        b.setAttribute("aria-pressed", added);
        b.setAttribute(
            "aria-label",
            (added ? "Retirer des" : "Ajouter aux") +
                " favoris : " +
                vehicles.find((v) => v.id === b.dataset.fav)?.model,
        );
        b.textContent = b.classList.contains("fav")
            ? added
                ? "♥"
                : "♡"
            : added
              ? "Retirer des favoris"
              : "Ajouter aux favoris";
    });
    if ($("#favorites-dialog").open) renderFavorites();
}
function toggleFav(id) {
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);
    refreshFavorites();
}
function showDetail(id) {
    const v = vehicles.find((v) => v.id === id);
    if (!v) return;
    if ($("#favorites-dialog").open) $("#favorites-dialog").close();
    const fields = [
        ["Année", v.year],
        ["Kilométrage", km(v.km)],
        ["Carburant", v.fuel],
        ["Boîte de vitesses", v.gear],
        ["Transmission", v.drive],
        ["Puissance", v.power],
        ["Motorisation", v.engine],
        ["Places", v.seats],
        ["Carrosserie", v.variant],
    ];
    $("#vehicle-detail").innerHTML =
        `<img class="detail-hero" src="assets/${v.id}.jpg" alt="${v.brand} ${v.model}"><div class="detail-body"><span class="card-brand">${v.brand}</span><h2>${v.brand} ${v.model}</h2><div class="detail-summary"><p>${v.variant} · ${v.year}</p><span class="detail-price">${money(v.price)}</span></div><div class="detail-specs">${fields.map((f) => `<div><span>${f[0]}</span><b>${f[1]}</b></div>`).join("")}</div><h3>À propos de ce modèle</h3><p class="detail-description">${v.desc}</p><div class="detail-actions"><button class="button dark" data-interest="${v.id}">Préparer une demande</button><button class="detail-btn" data-fav="${v.id}" aria-pressed="${favorites.has(v.id)}">${favorites.has(v.id) ? "Retirer des favoris" : "Ajouter aux favoris"}</button></div><p class="demo-note">Fiche fictive, photographie d'illustration. Prix et caractéristiques non contractuels.</p></div>`;
    $("#vehicle-dialog").showModal();
}
function renderFavorites() {
    const list = vehicles.filter((v) => favorites.has(v.id));
    $("#favorites-list").innerHTML = list.length
        ? `<div class="mini-favs">${list.map((v) => `<article><img src="assets/${v.id}.jpg" alt=""><div><h3>${v.brand} ${v.model}</h3><p>${money(v.price)}</p><button data-detail="${v.id}">Voir la fiche</button></div><button data-remove="${v.id}">Retirer</button></article>`).join("")}</div>`
        : "<p>Vous n'avez pas encore de favoris. Ajoutez un véhicule avec le cœur du catalogue.</p>";
}
for (const v of [...new Set(vehicles.map((v) => v.brand))].sort())
    $("#brand-filter").add(new Option(v, v));
$$(".tab").forEach((b) =>
    b.addEventListener("click", () => {
        category = b.dataset.category;
        $$(".tab").forEach((t) => {
            t.classList.toggle("active", t === b);
            t.setAttribute("aria-pressed", t === b);
        });
        resetCataloguePage();
    }),
);
$("#query").addEventListener("input", resetCataloguePage);
["#brand-filter", "#price-filter", "#sort"].forEach((s) =>
    $(s).addEventListener("change", resetCataloguePage),
);
$("#reset-filters").addEventListener("click", () => {
    $("#query").value = "";
    $("#brand-filter").value = "";
    $("#price-filter").value = "";
    $("#sort").value = "default";
    $$(".tab")[0].click();
});
document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.detail) showDetail(b.dataset.detail);
    if (b.dataset.fav) toggleFav(b.dataset.fav);
    if (b.dataset.remove) toggleFav(b.dataset.remove);
    if (b.dataset.close) $("#" + b.dataset.close).close();
    if (b.dataset.interest) {
        const v = vehicles.find((v) => v.id === b.dataset.interest);
        $("#vehicle-dialog").close();
        $("#contact-form").elements.message.value =
            "Je souhaite en savoir plus sur la " +
            v.brand +
            " " +
            v.model +
            ".";
        $("#contact").scrollIntoView();
        $("#contact-form").elements.name.focus({ preventScroll: true });
    }
});
$$("dialog").forEach((d) =>
    d.addEventListener("click", (e) => {
        if (e.target === d) {
            const r = d.getBoundingClientRect();
            if (
                e.clientX < r.left ||
                e.clientX > r.right ||
                e.clientY < r.top ||
                e.clientY > r.bottom
            )
                d.close();
        }
    }),
);
$(".favorite-toggle").addEventListener("click", () => {
    renderFavorites();
    $("#favorites-dialog").showModal();
});
$(".menu-toggle").addEventListener("click", () => {
    const open = $(".navigation").classList.toggle("open");
    $(".menu-toggle").setAttribute("aria-expanded", open);
});
$$(".navigation a").forEach((a) =>
    a.addEventListener("click", () => {
        $(".navigation").classList.remove("open");
        $(".menu-toggle").setAttribute("aria-expanded", "false");
    }),
);
$("#valuation-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(e.target),
        year = Number(d.get("year")),
        distance = Number(d.get("km")),
        original = Number(d.get("original")),
        age = Math.max(0, new Date().getFullYear() - year),
        condition = { excellent: 1, bon: 0.92, moyen: 0.78, reparations: 0.58 }[
            d.get("condition")
        ];
    const ageFactor = Math.max(0.16, 0.88 * Math.pow(0.86, age));
    const expected = age * 13000;
    const mileageFactor = Math.max(
        0.45,
        Math.min(1.12, 1 - (distance - expected) / 260000),
    );
    const fuelFactor =
        d.get("fuel") === "Électrique"
            ? 0.9
            : d.get("fuel") === "Diesel"
              ? 0.96
              : 1;
    const mean = original * ageFactor * mileageFactor * condition * fuelFactor;
    const low = Math.max(300, Math.round((mean * 0.88) / 100) * 100),
        high = Math.max(low + 100, Math.round((mean * 1.12) / 100) * 100);
    const result = $("#valuation-result");
    result.hidden = false;
    result.innerHTML = `<span>Estimation illustrative pour votre ${safe(d.get("brand"))} ${safe(d.get("model"))}</span><strong>${money(low)} – ${money(high)}</strong><p>Cette estimation est indicative. La valeur définitive de votre véhicule dépend de son état, de ses équipements, de son historique et des conditions du marché automobile.</p>`;
});
$("#finder-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(e.target),
        budget = Number(d.get("budget")),
        use = d.get("use"),
        fuel = d.get("fuel"),
        type = d.get("type");
    const list = vehicles
        .filter(
            (v) =>
                v.price <= budget &&
                (!fuel || v.fuel === fuel) &&
                (!type || v.category === type),
        )
        .sort(
            (a, b) =>
                Number(b.profile.includes(use)) -
                    Number(a.profile.includes(use)) || a.price - b.price,
        )
        .slice(0, 3);
    const target = $("#finder-result");
    target.hidden = false;
    target.innerHTML = list.length
        ? `<h3>${list.some((v) => v.profile.includes(use)) ? "Votre sélection personnalisée" : "Modèles compatibles avec votre budget et vos critères"}</h3><div class="vehicle-grid">${list.map(card).join("")}</div>`
        : `<div class="empty"><h3>Aucun modèle ne correspond</h3><p>Essayez un autre budget, une autre motorisation ou une autre carrosserie.</p></div>`;
});
$("#contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(e.target),
        r = $("#contact-result");
    r.hidden = false;
    r.innerHTML = `<strong>Demande prévisualisée</strong><p>Merci, ${safe(d.get("name"))}. Cette demande est une simulation : aucune donnée n'a été envoyée et aucun rendez-vous n'a été réservé.</p>`;
});
$("#credits").addEventListener("click", () => {
    const entries = credits.map(([name, artist, file, license]) => {
        const url =
            "https://commons.wikimedia.org/wiki/File:" +
            encodeURIComponent(file.replaceAll(" ", "_"));
        const version = license.match(/([\d.]+)$/)?.[1];
        const licenseUrl = license.startsWith("CC0")
            ? "https://creativecommons.org/publicdomain/zero/1.0/"
            : version
              ? "https://creativecommons.org/licenses/" +
                (license.includes("-SA") ? "by-sa" : "by") +
                "/" +
                version +
                "/"
              : url;
        return `<div class="credits-entry"><b>${name}</b> — ${artist}. <a href="${url}" target="_blank" rel="noopener">Source</a> · <a href="${licenseUrl}" target="_blank" rel="noopener">${license}</a>. Recadrage d'affichage.</div>`;
    });
    entries.push(
        '<div class="credits-entry"><b>Accueil</b> — photographie Unsplash. <a href="https://images.unsplash.com/photo-1503376780353-7e6692767b70" target="_blank" rel="noopener">Photo</a> · <a href="https://unsplash.com/license" target="_blank" rel="noopener">Licence</a>.</div>',
    );
    entries.push(
        ...[2379004, 1181686, 2182970].map(
            (id, i) =>
                `<div class="credits-entry"><b>Portrait illustratif ${i + 1}</b> — <a href="https://www.pexels.com/photo/${id}/" target="_blank" rel="noopener">Pexels</a> · <a href="https://www.pexels.com/license/" target="_blank" rel="noopener">Licence</a>.</div>`,
        ),
    );
    $("#credits-list").innerHTML = entries.join("");
    $("#credits-dialog").showModal();
});
render();

// ===== EFFETS DYNAMIQUES APEX MOTORS =====
const apexMotionPreference = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
);

if (!apexMotionPreference.matches && "IntersectionObserver" in window) {
    const apexElements = document.querySelectorAll(
        ".section-title, .team-grid article, .form-area, .values-content, .questions",
    );
    const apexObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    apexObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08 },
    );

    apexElements.forEach((element) => {
        element.classList.add("reveal");
        apexObserver.observe(element);
    });
}

const apexHeader = document.querySelector(".header");
const apexHero = document.querySelector(".hero-image");
const apexHeroSection = document.querySelector(".hero");
let apexScrollQueued = false;

function apexScrollEffects() {
    apexScrollQueued = false;
    const scrollPosition = window.scrollY;
    apexHeader.classList.toggle("scrolled", scrollPosition > 50);
    if (
        !apexMotionPreference.matches &&
        window.innerWidth > 760 &&
        scrollPosition < apexHeroSection.offsetHeight
    ) {
        apexHero.style.transform =
            "translateY(" +
            Math.min(scrollPosition * 0.15, 100) +
            "px) scale(1.08)";
    } else {
        apexHero.style.transform = "";
    }
}

function apexScheduleScroll() {
    if (!apexScrollQueued) {
        apexScrollQueued = true;
        requestAnimationFrame(apexScrollEffects);
    }
}

window.addEventListener("scroll", apexScheduleScroll, { passive: true });
window.addEventListener("resize", apexScheduleScroll);
apexMotionPreference.addEventListener?.("change", apexScheduleScroll);
apexScrollEffects();

// ===== SECOURS EN CAS DE PHOTO MANQUANTE =====
// Les photos normales restent dans assets/. La copie intégrée est
// chargée uniquement si une image locale échoue.
let apexPhotoBackupPromise;

function loadApexPhotoBackup() {
    if (window.APEX_PHOTOS) return Promise.resolve(window.APEX_PHOTOS);
    if (!apexPhotoBackupPromise) {
        apexPhotoBackupPromise = new Promise((resolve, reject) => {
            const script = document.createElement("script");
            script.src = "photos-secours.js";
            script.onload = () => resolve(window.APEX_PHOTOS || {});
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }
    return apexPhotoBackupPromise;
}

function recoverApexPhoto(img) {
    if (!(img instanceof HTMLImageElement)) return;
    if (img.dataset.backupTried === "true") return;
    const source = img.getAttribute("src") || "";
    const match = source.match(/^assets\/([^/]+\.jpg)$/i);
    if (!match) return;
    img.dataset.backupTried = "true";

    loadApexPhotoBackup()
        .then((photos) => {
            const fallback = photos[match[1]];
            if (fallback) img.src = fallback;
        })
        .catch(() => {
            console.warn("Photo indisponible :", source);
        });
}

document.addEventListener("error", (event) => {
    recoverApexPhoto(event.target);
}, true);

document.querySelectorAll("img").forEach((img) => {
    if (img.complete && !img.naturalWidth) recoverApexPhoto(img);
});

const apexHeroPhotoCheck = new Image();
apexHeroPhotoCheck.onerror = () => {
    loadApexPhotoBackup()
        .then((photos) => {
            if (photos["hero.jpg"]) {
                apexHero.style.backgroundImage = 'url("' + photos["hero.jpg"] + '")';
            }
        })
        .catch(() => {});
};
apexHeroPhotoCheck.src = "assets/hero.jpg";
// ===== NOUVELLES PHOTOS DU PERSONNEL =====

(() => {
    const photos = [
        {
            id: 8985971,
            position: "center 32%"
        },
        {
            id: 7006697,
            position: "center 32%"
        },
        {
            id: 6870303,
            position: "72% center"
        }
    ];

    document.querySelectorAll(".team-grid img").forEach((img, index) => {
        if (!photos[index]) return;

        const anciennePhoto = img.src;
        const photo = photos[index];

        img.addEventListener("error", () => {
            img.src = anciennePhoto;
        }, { once: true });

        img.src = `https://images.pexels.com/photos/${photo.id}/pexels-photo-${photo.id}.jpeg?auto=compress&cs=tinysrgb&w=900`;

        img.style.width = "100%";
        img.style.height = "auto";
        img.style.aspectRatio = "4 / 4.2";
        img.style.objectFit = "cover";
        img.style.objectPosition = photo.position;
    });

    // Actualisation des crédits photographiques
    document.getElementById("credits")?.addEventListener("click", () => {
        const liens = document.querySelectorAll(
            '#credits-list a[href*="pexels.com/photo/"]'
        );

        liens.forEach((lien, index) => {
            if (photos[index]) {
                lien.href = `https://www.pexels.com/photo/${photos[index].id}/`;
            }
        });
    });
})();
document.querySelectorAll(".team-grid img").forEach(img => {
    img.loading = "eager";
});
// ===== COMPARATEUR ET RENDEZ-VOUS APEX MOTORS =====

(() => {

    if (document.getElementById("apex-comparison")) return;

    const liste = [...new Map(
        vehicles.map(v => [v.id, v])
    ).values()];

    const nom = v => safe(v.brand + " " + v.model);

    const options = liste.map(v => `
        <option value="${v.id}">
            ${nom(v)}
        </option>
    `).join("");

    // ===== DESIGN DES FENÊTRES =====

    const style = document.createElement("style");

    style.textContent = `
        .apex-actions {
            display: flex;
            gap: 12px;
            align-items: center;
            flex-wrap: wrap;
        }

        .results-bar {
            align-items: center;
            flex-wrap: wrap;
            gap: 10px;
        }

        .apex-tool {
            background: #1b1c1f;
            color: #f3efe8;
            border: 1px solid #6f5c43;
            border-radius: 6px;
            width: min(850px, 94vw);
            max-height: 90vh;
            overflow: auto;
        }

        .apex-tool h2 {
            padding-right: 40px;
            color: #d7bc91;
            margin-bottom: 20px;
        }

        .apex-tool-fields {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 15px;
            margin: 20px 0;
        }

        .apex-tool label {
            display: grid;
            gap: 7px;
            font-size: 13px;
            min-width: 0;
        }

        .apex-tool select,
        .apex-tool input {
            width: 100%;
            min-width: 0;
            min-height: 46px;
            padding: 10px;
            color: #f3efe8;
            background-color: #242529;
            border: 1px solid #555047;
            border-radius: 4px;
            color-scheme: dark;
        }

        .apex-table-wrap {
            overflow-x: auto;
        }

        .apex-table {
            width: 100%;
            min-width: 440px;
            border-collapse: collapse;
            text-align: left;
            font-size: 13px;
        }

        .apex-table th,
        .apex-table td {
            padding: 12px;
            border-bottom: 1px solid #393a3d;
            vertical-align: middle;
        }

        .apex-table th {
            color: #d7bc91;
            font-weight: 600;
        }

        .apex-table img {
            aspect-ratio: 16 / 9;
            object-fit: cover;
            width: 100%;
            border-radius: 3px;
            margin-bottom: 8px;
        }

        .apex-note {
            margin: 14px 0;
            color: #d2d0cb;
            font-size: 13px;
        }

        .apex-rdv-result {
            margin-top: 16px;
            padding: 14px;
            border-left: 3px solid #d7bc91;
            background: #30291f;
            color: white;
        }

        @media (max-width: 600px) {
            .apex-tool-fields {
                grid-template-columns: 1fr;
            }
        }
    `;

    document.head.appendChild(style);

    // ===== CRÉATION DES FENÊTRES =====

    document.body.insertAdjacentHTML("beforeend", `
        <dialog id="apex-comparison"
            class="apex-tool"
            aria-labelledby="apex-comparison-title">

            <div class="dialog-pad">

                <h2 id="apex-comparison-title">
                    Comparer les véhicules
                </h2>

                <div class="apex-tool-fields">

                    <label>
                        Premier véhicule

                        <select id="apex-compare-a">
                            <option value="">
                                Choisir un véhicule
                            </option>

                            ${options}
                        </select>
                    </label>

                    <label>
                        Deuxième véhicule

                        <select id="apex-compare-b">
                            <option value="">
                                Choisir un véhicule
                            </option>

                            ${options}
                        </select>
                    </label>

                </div>

                <div id="apex-comparison-result"
                    aria-live="polite">

                    <p class="apex-note">
                        Sélectionnez deux véhicules.
                    </p>

                </div>

            </div>

            <button type="button"
                class="dialog-close"
                data-close="apex-comparison"
                aria-label="Fermer">×</button>

        </dialog>


        <dialog id="apex-rdv"
            class="apex-tool"
            aria-labelledby="apex-rdv-title">

            <div class="dialog-pad">

                <h2 id="apex-rdv-title">
                    Visite au showroom
                </h2>

                <p id="apex-rdv-model"></p>

                <form id="apex-rdv-form">

                    <div class="apex-tool-fields">

                        <label>
                            Date

                            <input id="apex-rdv-date"
                                type="date"
                                required>
                        </label>

                        <label>
                            Heure

                            <select id="apex-rdv-time" required>
                                <option value="">
                                    Choisir un horaire
                                </option>
                            </select>
                        </label>

                    </div>

                    <p class="apex-note">
                        Simulation : lundi au samedi,
                        de 9h à 19h.
                    </p>

                    <button class="button gold" type="submit">
                        Prévisualiser mon rendez-vous
                    </button>

                    <div id="apex-rdv-result"
                        class="apex-rdv-result"
                        role="status"
                        hidden>
                    </div>

                </form>

            </div>

            <button type="button"
                class="dialog-close"
                data-close="apex-rdv"
                aria-label="Fermer">×</button>

        </dialog>
    `);

    const el = id => document.getElementById(id);

    const comparaison = el("apex-comparison");
    const rdv = el("apex-rdv");

    // ===== BOUTON COMPARATEUR =====

    const bouton = document.createElement("button");

    bouton.type = "button";
    bouton.className = "detail-btn";
    bouton.textContent = "Comparer les véhicules";

    const barre = document.querySelector(".results-bar");

    const actions = document.createElement("div");

    actions.className = "apex-actions";
    actions.appendChild(bouton);

    const reset = el("reset-filters");

    if (reset) {
        actions.appendChild(reset);
    }

    barre.appendChild(actions);

    bouton.addEventListener("click", () => {
        comparaison.showModal();
    });

    // ===== COMPARAISON DES CARACTÉRISTIQUES =====

    function comparer() {

        const a = liste.find(
            v => v.id === el("apex-compare-a").value
        );

        const b = liste.find(
            v => v.id === el("apex-compare-b").value
        );

        const resultat = el("apex-comparison-result");

        if (!a || !b || a.id === b.id) {

            resultat.innerHTML = `
                <p class="apex-note">
                    Sélectionnez deux véhicules différents.
                </p>
            `;

            return;
        }

        const lignes = [
            ["Prix", money(a.price), money(b.price)],
            ["Année", a.year, b.year],
            ["Kilométrage", km(a.km), km(b.km)],
            ["Puissance", a.power, b.power],
            ["Motorisation", a.engine, b.engine],
            ["Carburant", a.fuel, b.fuel],
            ["Boîte", a.gear, b.gear],
            ["Transmission", a.drive, b.drive],
            ["Places", a.seats, b.seats]
        ];

        resultat.innerHTML = `
            <div class="apex-table-wrap">

                <table class="apex-table">

                    <thead>
                        <tr>

                            <th scope="col">
                                Caractéristiques
                            </th>

                            <th scope="col">
                                <img src="assets/${a.id}.jpg" alt="">
                                ${nom(a)}
                            </th>

                            <th scope="col">
                                <img src="assets/${b.id}.jpg" alt="">
                                ${nom(b)}
                            </th>

                        </tr>
                    </thead>

                    <tbody>

                        ${lignes.map(l => `
                            <tr>
                                <th scope="row">${safe(l[0])}</th>
                                <td>${safe(l[1])}</td>
                                <td>${safe(l[2])}</td>
                            </tr>
                        `).join("")}

                    </tbody>

                </table>

            </div>
        `;
    }

    el("apex-compare-a").addEventListener(
        "change", comparer
    );

    el("apex-compare-b").addEventListener(
        "change", comparer
    );

    // ===== HORAIRES DU SHOWROOM =====

    for (let h = 9; h < 19; h++) {

        const heure = String(h).padStart(2, "0") + ":00";

        el("apex-rdv-time").add(
            new Option(heure, heure)
        );
    }

    const dateLocale = () => {

        const d = new Date();

        return new Date(
            d.getTime() - d.getTimezoneOffset() * 60000
        ).toISOString().slice(0, 10);
    };

    let vehiculeRdv;

    function ouvrirRdv(id) {

        vehiculeRdv = liste.find(v => v.id === id);

        if (!vehiculeRdv) return;

        el("apex-rdv-form").reset();

        el("apex-rdv-date").min = dateLocale();

        el("apex-rdv-model").textContent =
            vehiculeRdv.brand + " " + vehiculeRdv.model;

        el("apex-rdv-result").hidden = true;

        const fiche = el("vehicle-dialog");

        if (fiche.open) {
            fiche.close();
        }

        rdv.showModal();
    }

    // ===== BOUTON RENDEZ-VOUS DANS LES FICHES =====

    document.addEventListener("click", event => {

        const cible = event.target.closest(
            "button[data-detail]"
        );

        if (!cible) return;

        const zone = document.querySelector(
            "#vehicle-detail .detail-actions"
        );

        if (!zone || zone.querySelector(".apex-rdv-button")) {
            return;
        }

        const boutonRdv = document.createElement("button");

        boutonRdv.type = "button";
        boutonRdv.className = "detail-btn apex-rdv-button";
        boutonRdv.textContent = "Planifier une visite";

        boutonRdv.addEventListener("click", () => {
            ouvrirRdv(cible.dataset.detail);
        });

        zone.appendChild(boutonRdv);

    });

    // ===== CONFIRMATION DU RENDEZ-VOUS =====

    el("apex-rdv-form").addEventListener("submit", event => {

        event.preventDefault();

        const date = el("apex-rdv-date").value;
        const heure = el("apex-rdv-time").value;

        const resultat = el("apex-rdv-result");

        const moment = new Date(date + "T" + heure);

        resultat.hidden = false;

        if (moment.getDay() === 0 || moment <= new Date()) {

            resultat.textContent =
                "Choisissez un créneau futur, du lundi au samedi.";

            return;
        }

        const jour = moment.toLocaleDateString("fr-FR", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        resultat.textContent =
            "Visite simulée : " + jour + " à " + heure +
            ". Aucun rendez-vous réel n'a été réservé.";

    });

})();