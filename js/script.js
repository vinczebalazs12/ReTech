
/* ============================================================
   1. TERMÉKKÁRTYA
   Ez a függvény egy termékből HTML-t csinál.
   Mindenhol ezt használjuk, ahol kártya kell.
   ============================================================ */

// Kép helyett ez az ikon látszik, ha egy terméknek nincs képe.
const laptopIcon =
    '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="10" rx="1.5"/><path d="M2 18.5h20"/></svg>';

const pcIcon =
    '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="11" rx="1.5"/><path d="M9 20h6M12 15v5"/></svg>';

// product = a termék adatai, href = a link helye, label = a link szövege
function productCard(product, href, label) {
    // 1. A kép. Ha nincs kép, akkor ikon lesz helyette.
    let pictureBox = "product-card__visual";
    let picture = "";

    if (product.image === "") {
        // Nincs kép: a termék típusához illő ikont rajzoljuk.
        pictureBox = "product-card__visual is-fallback";

        if (product.type === "PC") {
            picture = '<span class="product-card__icon" aria-hidden="true">' + pcIcon + "</span>";
        } else {
            picture = '<span class="product-card__icon" aria-hidden="true">' + laptopIcon + "</span>";
        }
    } else {
        picture =
            '<img class="product-card__photo" src="' +
            product.image +
            '" alt="" width="640" height="400" loading="lazy">';
    }

    // 2. A specifikációk. Csak azt írjuk ki, ami létezik.
    let specs = "";

    if (product.processor) {
        specs = specs + "<div><dt>CPU</dt><dd>" + product.processor + "</dd></div>";
    }

    if (product.ram) {
        specs = specs + "<div><dt>RAM</dt><dd>" + product.ram + "</dd></div>";
    }

    if (product.storage) {
        specs = specs + "<div><dt>Storage</dt><dd>" + product.storage + "</dd></div>";
    }

    if (product.display) {
        specs = specs + "<div><dt>Display</dt><dd>" + product.display + "</dd></div>";
    }

    // 3. Az ár: euró jel és két tizedesjegy.
    const price = "€" + product.price.toFixed(2);

    // 4. Az egész kártya egy hosszú szövegként.
    return (
        '<article class="product-card" aria-label="' +
        product.type +
        ": " +
        product.name +
        '">' +
        '<div class="' +
        pictureBox +
        '">' +
        picture +
        '<span class="product-card__chip">' +
        product.type +
        "</span>" +
        '<p class="product-card__price">' +
        price +
        "</p>" +
        "</div>" +
        '<div class="product-card__body">' +
        '<h3 class="product-card__name">' +
        product.name +
        "</h3>" +
        '<dl class="product-card__specs">' +
        specs +
        "</dl>" +
        '<div class="product-card__foot">' +
        '<span class="product-card__condition">' +
        product.condition +
        "</span>" +
        '<a class="product-card__link" href="' +
        href +
        '">' +
        label +
        ' <span aria-hidden="true">→</span></a>' +
        "</div>" +
        "</div>" +
        "</article>"
    );
}

/* ============================================================
   2. FŐOLDALI NAGY SLIDER (a három nagy kép szöveggel)
   ============================================================ */

const heroSlider = document.querySelector("[data-hero-slider]");

if (heroSlider !== null) {
    // A slider elemei. Ezeket a HTML-ből keressük ki.
    const heroSlides = heroSlider.querySelectorAll("[data-slide]");
    const heroDotsBox = heroSlider.querySelector("[data-dots]");
    const heroPrev = heroSlider.querySelector("[data-prev]");
    const heroNext = heroSlider.querySelector("[data-next]");
    const heroBar = heroSlider.querySelector("[data-progress]");

    // A pöttyök listája. Ide kerülnek a létrehozott gombok.
    const dotList = [];

    // Ez mondja meg, hányadik slide látszik (0 = az első).
    let heroIndex = 0;

    // Ez tartja az automatikus léptetés időzítőjét.
    let heroTimer = null;

    // --- Pöttyök létrehozása (egy pötty minden slide-hoz) ---
    for (let i = 0; i < heroSlides.length; i++) {
        const dot = document.createElement("button");

        dot.type = "button";
        dot.className = "hero-dot";
        dot.setAttribute("aria-label", "Go to slide " + (i + 1));

        // Ha valaki a pöttyre kattint, arra a slide-ra ugrunk.
        dot.addEventListener("click", function () {
            showHeroSlide(i);
        });

        heroDotsBox.appendChild(dot);
        dotList.push(dot);
    }

    // --- Ez a függvény mutatja meg a kért slide-ot ---
    function showHeroSlide(number) {
        // Ha a szám túl nagy, kezdjük elölről.
        if (number > heroSlides.length - 1) {
            number = 0;
        }

        // Ha a szám negatív, ugorjunk az utolsóra.
        if (number < 0) {
            number = heroSlides.length - 1;
        }

        heroIndex = number;

        // Minden slide-ról leakasztjuk az "ez látszik" jelet.
        for (let i = 0; i < heroSlides.length; i++) {
            heroSlides[i].classList.remove("is-active");
            heroSlides[i].setAttribute("aria-hidden", "true");
            heroSlides[i].setAttribute("inert", "");
            dotList[i].removeAttribute("aria-current");
        }

        // Az aktív slide felveszi az "ez látszik" jelet.
        heroSlides[heroIndex].classList.add("is-active");
        heroSlides[heroIndex].setAttribute("aria-hidden", "false");
        heroSlides[heroIndex].removeAttribute("inert");
        dotList[heroIndex].setAttribute("aria-current", "true");

        // Az alsó csík újraindul az elejéről.
        // A böngésző csak akkor indítja újra a CSS animációt, ha előbb kikapcsoljuk.
        heroBar.style.animation = "none";
        heroBar.getBoundingClientRect();
        heroBar.style.animation = "";

        // Az automatikus léptetés is újraindul.
        startHeroTimer();
    }

    // --- Automatikus léptetés: 6,5 másodperc ---
    function startHeroTimer() {
        stopHeroTimer();

        heroTimer = window.setTimeout(function () {
            showHeroSlide(heroIndex + 1);
        }, 6500);
    }

    // --- Az időzítő leállítása ---
    function stopHeroTimer() {
        window.clearTimeout(heroTimer);
        heroTimer = null;
    }

    // --- A két nyíl gomb ---
    heroPrev.addEventListener("click", function () {
        showHeroSlide(heroIndex - 1);
    });

    heroNext.addEventListener("click", function () {
        showHeroSlide(heroIndex + 1);
    });

    // --- Ha az egér a slider fölött van, álljunk meg ---
    heroSlider.addEventListener("mouseenter", function () {
        heroSlider.classList.add("is-paused");
        stopHeroTimer();
    });

    // --- Ha az egér elmegy, induljunk tovább ---
    heroSlider.addEventListener("mouseleave", function () {
        heroSlider.classList.remove("is-paused");
        startHeroTimer();
    });

    // --- Indulás: bekapcsoljuk a megjelenő animációt, és megmutatjuk az első slide-ot ---
    heroSlider.classList.add("is-ready");
    showHeroSlide(0);
}

/* ============================================================
   3. FŐOLDALI TERMÉKSOR (három kártya)
   A szervertől kérjük le a termékeket, és kirajzoljuk őket.
   ============================================================ */

const productSlider = document.querySelector("[data-product-slider]");

if (productSlider !== null) {
    const track = productSlider.querySelector("[data-ps-track]");
    const note = productSlider.querySelector("[data-ps-note]");

    // Kérjük el a termékeket a szervertől.
    fetch("/api/products")
        .then(function (response) {
            return response.json();
        })
        .then(function (products) {
            // Véletlen sorrend, hogy mindig más kártyák jöjjenek.
            products.sort(function () {
                return Math.random() - 0.5;
            });

            // Csak az első három termék kell.
            const shown = products.slice(0, 3);
            let html = "";

            for (let i = 0; i < shown.length; i++) {
                html = html + productCard(shown[i], "/products.html", "See all products");
            }

            track.innerHTML = html;
            note.hidden = true;
        })
        .catch(function () {
            // Ha a kérés nem sikerült, ezt írjuk ki.
            note.textContent = "The product list could not be loaded right now.";
        });
}

/* ============================================================
   4. TERMÉKEK OLDAL (szűrés, keresés, rendezés)
   ============================================================ */

const catalog = document.querySelector("[data-product-grid]");

if (catalog !== null) {
    const grid = catalog.querySelector("[data-grid]");
    const countLabel = catalog.querySelector("[data-count]");
    const empty = catalog.querySelector("[data-empty]");
    const searchInput = catalog.querySelector("[data-filter-q]");
    const typeSelect = catalog.querySelector("[data-filter-type]");
    const sortSelect = catalog.querySelector("[data-sort]");
    const maxInput = catalog.querySelector("[data-filter-max]");

    // Ha a linkben van szűrő (pl. products.html?type=PC), beírjuk a mezőkbe.
    const params = new URLSearchParams(window.location.search);

    if (params.get("q")) {
        searchInput.value = params.get("q");
    }

    if (params.get("maxPrice")) {
        maxInput.value = params.get("maxPrice");
    }

    if (params.get("type") === "PC" || params.get("type") === "Laptop") {
        typeSelect.value = params.get("type");
    }

    if (params.get("sort") === "price-asc" || params.get("sort") === "price-desc") {
        sortSelect.value = params.get("sort");
    }

    // --- A kérés címe a mezők értékeiből ---
    function requestUrl() {
        const query = new URLSearchParams();

        if (typeSelect.value !== "all") {
            query.set("type", typeSelect.value);
        }

        if (searchInput.value.trim() !== "") {
            query.set("q", searchInput.value.trim());
        }

        if (Number(maxInput.value) > 0) {
            query.set("maxPrice", maxInput.value);
        }

        if (sortSelect.value !== "name") {
            query.set("sort", sortSelect.value);
        }

        const text = query.toString();

        if (text === "") {
            return "/api/products";
        }

        return "/api/products?" + text;
    }

    // --- Termékek betöltése és kirajzolása ---
    function loadProducts() {
        grid.setAttribute("aria-busy", "true");

        fetch(requestUrl())
            .then(function (response) {
                return response.json();
            })
            .then(function (products) {
                let html = "";

                for (let i = 0; i < products.length; i++) {
                    html = html + productCard(products[i], "/contact.html", "Ask about it");
                }

                grid.innerHTML = html;
                grid.removeAttribute("aria-busy");

                if (products.length === 0) {
                    countLabel.textContent = "0 products";
                    empty.hidden = false;
                } else {
                    countLabel.textContent = products.length + " products";
                    empty.hidden = true;
                }
            })
            .catch(function () {
                // Hiba esetén üzenet a felhasználónak.
                grid.removeAttribute("aria-busy");
                countLabel.textContent = "";
                empty.hidden = false;
                empty.textContent = "The product list could not be loaded right now.";
            });
    }

    // --- Gépelés közben várunk 300 ezredmásodpercet, hogy ne legyen túl sok kérés ---
    let waitTimer = null;

    function loadLater() {
        window.clearTimeout(waitTimer);
        waitTimer = window.setTimeout(loadProducts, 300);
    }

    // A mezők figyelése.
    typeSelect.addEventListener("change", loadProducts);
    sortSelect.addEventListener("change", loadProducts);
    searchInput.addEventListener("input", loadLater);
    maxInput.addEventListener("input", loadLater);

    // Első betöltés.
    loadProducts();
}

/* ============================================================
   5. HÍRLEVÉL ŰRLAP
   ============================================================ */

const newsletter = document.querySelector("[data-newsletter]");

if (newsletter !== null) {
    const emailInput = newsletter.querySelector("input[type='email']");
    const sendButton = newsletter.querySelector("button[type='submit']");
    const noteText = document.querySelector("[data-newsletter-note]");

    newsletter.addEventListener("submit", function (event) {
        // Ne töltődjön újra az oldal.
        event.preventDefault();

        const email = emailInput.value.trim();

        // Egyszerű ellenőrzés: van benne @ és pont?
        if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
            noteText.textContent = "Please enter a valid email address.";
            noteText.classList.add("is-error");
            noteText.classList.remove("is-success");
            return;
        }

        // Amíg a szerver válaszol, a gomb nem kattintható.
        sendButton.disabled = true;
        noteText.textContent = "Subscribing…";
        noteText.classList.remove("is-error");
        noteText.classList.remove("is-success");

        // Elküldjük az e-mail címet a szervernek.
        fetch("/api/newsletter", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: email })
        })
            .then(function (response) {
                return response.json();
            })
            .then(function () {
                newsletter.reset();
                noteText.textContent = "Thanks! The next issue lands on Friday.";
                noteText.classList.add("is-success");
            })
            .catch(function () {
                noteText.textContent = "Something went wrong. Please try again later.";
                noteText.classList.add("is-error");
            })
            .finally(function () {
                sendButton.disabled = false;
            });
    });
}
