const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const products = [
    {
        "id": 1,
        "type": "Laptop",
        "name": "Lenovo ThinkPad T480",
        "processor": "Intel Core i5-8350U",
        "ram": "16GB",
        "storage": "512GB SSD",
        "display": "14\" Full HD",
        "condition": "Grade A",
        "price": 249.99,
        "image": "/assets/img/products/lenovothinkpadt480.jfif"
    },
    {
        "id": 2,
        "type": "PC",
        "name": "Dell OptiPlex 7070 Micro",
        "processor": "Intel Core i5-9500T",
        "ram": "16GB",
        "storage": "256GB SSD",
        "condition": "Grade A",
        "price": 219.00,
        "image": "/assets/img/products/Dell OptiPlex 7070 Micro.webp"
    },
    {
        "id": 3,
        "type": "Laptop",
        "name": "Dell Latitude 7490",
        "processor": "Intel Core i7-8650U",
        "ram": "16GB",
        "storage": "512GB SSD",
        "display": "14\" Full HD",
        "condition": "Grade A",
        "price": 269.00,
        "image": "/assets/img/products/Dell Latitude 7490.jfif"
    },
    {
        "id": 4,
        "type": "PC",
        "name": "HP EliteDesk 800 G5 Mini",
        "processor": "Intel Core i7-9700T",
        "ram": "16GB",
        "storage": "512GB SSD",
        "condition": "Grade A",
        "price": 289.00,
        "image": "/assets/img/products/HP EliteDesk 800 G5 Mini.jfif"
    },
    {
        "id": 5,
        "type": "Laptop",
        "name": "Apple MacBook Air M1 (2020)",
        "processor": "Apple M1",
        "ram": "8GB",
        "storage": "256GB SSD",
        "display": "13.3\" Retina",
        "condition": "Excellent",
        "price": 479.00,
        "image": "/assets/img/products/Apple MacBook Air M1 (2020).jpg"
    },
    {
        "id": 6,
        "type": "PC",
        "name": "Lenovo ThinkCentre M720q Tiny",
        "processor": "Intel Core i5-8400T",
        "ram": "8GB",
        "storage": "256GB SSD",
        "condition": "Grade A",
        "price": 179.99,
        "image": "/assets/img/products/Lenovo ThinkCentre M720q Tiny.jfif"
    },
    {
        "id": 7,
        "type": "Laptop",
        "name": "HP EliteBook 840 G6",
        "processor": "Intel Core i5-8365U",
        "ram": "16GB",
        "storage": "256GB SSD",
        "display": "14\" Full HD",
        "condition": "Grade A",
        "price": 259.50,
        "image": "/assets/img/products/HP EliteBook 840 G6.webp"
    },
    {
        "id": 8,
        "type": "PC",
        "name": "Apple Mac Mini M1 (2020)",
        "processor": "Apple M1",
        "ram": "8GB",
        "storage": "256GB SSD",
        "condition": "Excellent",
        "price": 389.00,
        "image": "/assets/img/products/Apple Mac Mini M1 (2020).jfif"
    },
    {
        "id": 9,
        "type": "Laptop",
        "name": "Lenovo ThinkPad X1 Carbon Gen 8",
        "processor": "Intel Core i7-10610U",
        "ram": "16GB",
        "storage": "512GB SSD",
        "display": "14\" Full HD",
        "condition": "Grade A",
        "price": 369.99,
        "image": "/assets/img/products/Lenovo ThinkPad X1 Carbon Gen 8.jpg"
    },
    {
        "id": 10,
        "type": "PC",
        "name": "Dell Precision 3630 Tower",
        "processor": "Intel Core i7-8700",
        "ram": "32GB",
        "storage": "1TB SSD",
        "condition": "Grade A",
        "price": 399.00,
        "image": "/assets/img/products/Dell Precision 3630 Tower.jpg"
    },
    {
        "id": 11,
        "type": "Laptop",
        "name": "Dell XPS 13 9310",
        "processor": "Intel Core i7-1185G7",
        "ram": "16GB",
        "storage": "512GB SSD",
        "display": "13.4\" Full HD+",
        "condition": "Grade A",
        "price": 449.00,
        "image": "/assets/img/products/Dell XPS 13 9310.jpg"
    },
    {
        "id": 12,
        "type": "PC",
        "name": "HP Z2 G4 Workstation",
        "processor": "Intel Xeon E-2144G",
        "ram": "32GB",
        "storage": "512GB SSD",
        "condition": "Grade A",
        "price": 359.00,
        "image": "/assets/img/products/HP Z2 G4 Workstation.webp"
    },
    {
        "id": 13,
        "type": "Laptop",
        "name": "Lenovo ThinkPad T14 Gen 2",
        "processor": "AMD Ryzen 5 PRO 5650U",
        "ram": "16GB",
        "storage": "512GB SSD",
        "display": "14\" Full HD",
        "condition": "Grade A",
        "price": 349.00,
        "image": "/assets/img/products/Lenovo ThinkPad T14 Gen 2.jpg"
    },
    {
        "id": 14,
        "type": "PC",
        "name": "Lenovo ThinkCentre M90q Gen 2",
        "processor": "Intel Core i5-11500T",
        "ram": "16GB",
        "storage": "512GB SSD",
        "condition": "Grade A",
        "price": 329.00,
        "image": "/assets/img/products/Lenovo ThinkCentre M90q Gen 2.jpg"
    },
    {
        "id": 15,
        "type": "Laptop",
        "name": "ASUS ZenBook 14 UM425",
        "processor": "AMD Ryzen 7 5700U",
        "ram": "16GB",
        "storage": "512GB SSD",
        "display": "14\" Full HD",
        "condition": "Grade B",
        "price": 310.00,
        "image": "/assets/img/products/ASUS ZenBook 14 UM425.jpg"
    },
    {
        "id": 16,
        "type": "PC",
        "name": "Dell OptiPlex 5090 SFF",
        "processor": "Intel Core i7-11700",
        "ram": "16GB",
        "storage": "512GB SSD",
        "condition": "Grade A",
        "price": 379.00,
        "image": "/assets/img/products/Dell OptiPlex 5090 SFF.jfif"
    },
    {
        "id": 17,
        "type": "Laptop",
        "name": "Apple MacBook Pro 14 (2021)",
        "processor": "Apple M1 Pro",
        "ram": "16GB",
        "storage": "512GB SSD",
        "display": "14.2\" Liquid Retina XDR",
        "condition": "Excellent",
        "price": 849.00,
        "image": "/assets/img/products/Apple MacBook Pro 14 (2021).jpg"
    },
    {
        "id": 18,
        "type": "PC",
        "name": "HP ProDesk 600 G6 SFF",
        "processor": "Intel Core i5-10500",
        "ram": "16GB",
        "storage": "256GB SSD",
        "condition": "Grade A",
        "price": 249.00,
        "image": "/assets/img/products/HP ProDesk 600 G6 SFF.jfif"
    },
    {
        "id": 19,
        "type": "Laptop",
        "name": "HP ProBook 450 G8",
        "processor": "Intel Core i5-1135G7",
        "ram": "16GB",
        "storage": "256GB SSD",
        "display": "15.6\" Full HD",
        "condition": "Grade A",
        "price": 299.00,
        "image": "/assets/img/products/HP ProBook 450 G8.jpg"
    },
    {

        "id": 20,
        "type": "Laptop",
        "name": "Lenovo LOQ 15AHP10 (2025)",
        "processor": "AMD Ryzen 7 250",
        "ram": "16GB",
        "storage": "1TB SSD",
        "display": "15.6\" Full HD",
        "condition": "Excellent",
        "price": 799.00,
        "image": "/assets/img/products/lenovo_loq_15ahp10.png"
    }
]



// Hírlevél feliratkozók e-mail címei.
const subscribers = [];

// A termék minden szövege egy stringben. Ebben keresünk.
function productText(product) {
    const parts = [
        product.name,
        product.type,
        product.processor,
        product.ram,
        product.storage,
        product.display,
        product.condition
    ];
    const text = [];

    for (let i = 0; i < parts.length; i++) {
        if (parts[i]) {
            text.push(parts[i]);
        }
    }

    return text.join(" ").toLowerCase();
}

// Szűrés és rendezés. Egyszerű for ciklussal.
function findProducts(type, search, sort, priceLimit) {
    const list = [];

    for (let i = 0; i < products.length; i++) {
        const product = products[i];

        if (type && product.type.toLowerCase() !== type) {
            continue;
        }

        if (priceLimit > 0 && product.price > priceLimit) {
            continue;
        }

        if (search && productText(product).indexOf(search) === -1) {
            continue;
        }

        list.push(product);
    }

    list.sort(function (a, b) {
        if (sort === "price-asc") {
            return a.price - b.price;
        }

        if (sort === "price-desc") {
            return b.price - a.price;
        }

        return a.name.localeCompare(b.name);
    });

    return list;
}

const server = http.createServer((request, response) => {

    if (request.method === "OPTIONS") {
        response.writeHead(204);
        response.end();
        return;
    }


    const staticFiles = {
        "/style.css": { file: "css/style.css", contentType: "text/css; charset=utf-8" },
        "/script.js": { file: "js/script.js", contentType: "text/javascript; charset=utf-8" },
        "/js/script.js": { file: "js/script.js", contentType: "text/javascript; charset=utf-8" },
        "/assets/img/logo_withoutbg_blacktext.png": { file: "assets/img/logo_withoutbg_blacktext.png", contentType: "image/png" },
        "/assets/img/hero-desk.jpg": { file: "/assets/img/hero-desk.jpg", contentType: "image/png" },
        "/assets/img/product1.png": { file: "assets/img/product1.png", contentType: "image/png" },
        "/assets/img/product2.png": { file: "assets/img/product2.png", contentType: "image/png" },
        "/assets/img/newsletter.jpg": { file: "assets/img/newsletter.jpg", contentType: "image/jpeg" },
        "/assets/img/logo_withoutbg.png": { file: "/assets/img/logo_withoutbg.png", contentType: "image/png" },
        "/assets/img/contact_bg.jpg": { file: "/assets/img/contact_bg.jpg", contentType: "image/png" },


        // Eszközök

        "/assets/img/products/Apple Mac Mini M1 (2020).jfif": { file: "/assets/img/products/Apple Mac Mini M1 (2020).jfif", contentType: "image/png" },
        "/assets/img/products/Apple MacBook Air M1 (2020).jpg": { file: "/assets/img/products/Apple MacBook Air M1 (2020).jpg", contentType: "image/png" },
        "/assets/img/products/Apple MacBook Pro 14 (2021).jpg": { file: "/assets/img/products/Apple MacBook Pro 14 (2021).jpg", contentType: "image/png" },
        "/assets/img/products/ASUS ZenBook 14 UM425.jpg": { file: "/assets/img/products/ASUS ZenBook 14 UM425.jpg", contentType: "image/png" },
        "/assets/img/products/Dell Latitude 7490.jfif": { file: "/assets/img/products/Dell Latitude 7490.jfif", contentType: "image/png" },
        "/assets/img/products/Dell OptiPlex 5090 SFF.jfif": { file: "/assets/img/products/Dell OptiPlex 5090 SFF.jfif", contentType: "image/png" },
        "/assets/img/products/Dell OptiPlex 7070 Micro.webp": { file: "/assets/img/products/Dell OptiPlex 7070 Micro.webp", contentType: "image/png" },
        "/assets/img/products/Dell Precision 3630 Tower.jpg": { file: "/assets/img/products/Dell Precision 3630 Tower.jpg", contentType: "image/png" },
        "/assets/img/products/Dell XPS 13 9310.jpg": { file: "/assets/img/products/Dell XPS 13 9310.jpg", contentType: "image/png" },
        "/assets/img/products/HP EliteBook 840 G6.webp": { file: "/assets/img/products/HP EliteBook 840 G6.webp", contentType: "image/png" },
        "/assets/img/products/HP EliteDesk 800 G5 Mini.jfif": { file: "/assets/img/products/HP EliteDesk 800 G5 Mini.jfif", contentType: "image/png" },
        "/assets/img/products/HP ProBook 450 G8.jpg": { file: "/assets/img/products/HP ProBook 450 G8.jpg", contentType: "image/png" },
        "/assets/img/products/HP ProDesk 600 G6 SFF.jfif": { file: "/assets/img/products/HP ProDesk 600 G6 SFF.jfif", contentType: "image/png" },
        "/assets/img/products/HP Z2 G4 Workstation.webp": { file: "/assets/img/products/HP Z2 G4 Workstation.webp", contentType: "image/png" },
        "/assets/img/products/Lenovo ThinkCentre M90q Gen 2.jpg": { file: "/assets/img/products/Lenovo ThinkCentre M90q Gen 2.jpg", contentType: "image/png" },
        "/assets/img/products/Lenovo ThinkCentre M720q Tiny.jfif": { file: "/assets/img/products/Lenovo ThinkCentre M720q Tiny.jfif", contentType: "image/png" },
        "/assets/img/products/Lenovo ThinkPad T14 Gen 2.jpg": { file: "/assets/img/products/Lenovo ThinkPad T14 Gen 2.jpg", contentType: "image/png" },
        "/assets/img/products/Lenovo ThinkPad X1 Carbon Gen 8.jpg": { file: "/assets/img/products/Lenovo ThinkPad X1 Carbon Gen 8.jpg", contentType: "image/png" },
        "/assets/img/products/lenovo_loq_15ahp10.png": { file: "/assets/img/products/lenovo_loq_15ahp10.png", contentType: "image/png" },
        "/assets/img/products/lenovothinkpadt480.jfif": { file: "/assets/img/products/lenovothinkpadt480.jfif", contentType: "image/png" },
        
        

    };




    // A böngésző a szóközt %20-nak küldi, ezért visszafejtjük az útvonalat.
    let pathName = request.url.split("?")[0];

    try {
        pathName = decodeURIComponent(pathName);
    } catch (error) {
        pathName = "";
    }

    const staticFile = staticFiles[pathName];

    if (request.method === "GET" && staticFile) {
        fs.readFile(path.join(__dirname, staticFile.file), (error, content) => {
            if (error) {
                response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
                response.end("A felület fájljai most nem érhetők el.");
                return;
            }

            response.writeHead(200, { "Content-Type": staticFile.contentType });
            response.end(content);
        });
        return;
    }


    const url = new URL(request.url, "http://localhost:8080");

    if (request.method === "POST" && url.pathname === "/api/newsletter") {
        let body = "";

        request.on("data", (chunk) => {
            body += chunk;
            if (body.length > 10000) request.destroy();
        });

        request.on("end", () => {
            let email = "";

            try {
                email = String(JSON.parse(body).email || "").trim();
            } catch (error) {
                email = "";
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
                response.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
                response.end(JSON.stringify({ ok: false, error: "invalid_email" }));
                return;
            }

            if (!subscribers.includes(email.toLowerCase())) {
                subscribers.push(email.toLowerCase());
            }

            console.log("Newsletter signups:", subscribers.length);

            response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
            response.end(JSON.stringify({ ok: true }));
        });

        return;
    }

    if (request.method === "GET" && url.pathname === "/api/products") {
        const type = (url.searchParams.get("type") || "").trim().toLowerCase();
        const search = (url.searchParams.get("q") || "").trim().toLowerCase();
        const sort = url.searchParams.get("sort") || "name";
        const maxPrice = Number(url.searchParams.get("maxPrice"));
        let priceLimit = 0;

        if (maxPrice > 0) {
            priceLimit = maxPrice;
        }

        const list = findProducts(type, search, sort, priceLimit);

        response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        response.end(JSON.stringify(list));
        return;
    }





    // Oldalak: a böngésző a fájl nevét kéri.
    const pages = {
        "/": "index.html",
        "/index.html": "index.html",
        "/products.html": "products.html",
        "/trade-in.html": "trade-in.html",
        "/contact.html": "contact.html"
    };

    if (request.method === "GET" && pages[url.pathname]) {
        fs.readFile(path.join(__dirname, pages[url.pathname]), (error, content) => {
            if (error) {
                response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
                response.end("A felület fájljai most nem érhetők el.");
                return;
            }

            response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
            response.end(content);
        });
        return;
    }


    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Nincs ilyen útvonal.");
});

server.listen(8080, "127.0.0.1", () => {
    console.log("A szerver fut: http://127.0.0.1:8080");
});
