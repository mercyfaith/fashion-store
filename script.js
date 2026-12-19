const products = [
    {
        id: 1,
        name: "Elegant Floral Summer Dress",
        category: "Summer Collection",
        price: 45,
        description: "A beautiful floral summer dress designed for elegance and comfort. Perfect for vacations, casual outings and special occasions.",
        images: [
            "./images/red-dress-white-girl.png",
            "./images/red-flare-dress.png",
            "./images/sky-blue.png"
        ],
        sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
        id: 2,
        name: "Black Luxe Tiered Mini Dress",
        category: "Autumn collection",
        price: 120,
        description: "A bold fashion-forward dress crafted for women who love sophisticated drama.Perfect for upscale events, fashion gatherings, dinner parties, and holiday celebrations.",
        images: [ 
            "./images/heroimg.png", 
            "./images/black-dress.png"
        ],
        sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
        id: 3,
        name: "Sky-blue summer dress",
        category: "Casual Collection",
        price: 65,
        description: "A timeless every day dress with an elegant silhouette. Perfect for every day occasions.",
        images: [
            "./images/sky-blue.png",
            "./images/red-flare-dress.png"
        ],
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 4,
        name: "Camel Belted Shirt Midi Dress",
        category: "Spring collection",
        price: 90,
        description: "Sophisticated and effortlessly chic, this belted midi dress combines classic tailoring with feminine movement.It is ideal for brunches, office wear, church events, and special occasions.",
        images:[
            "./images/brow-dress.png",
            "./images/black-brown-dress.png"
        ],
        sizes: ["S", "M", "L", "XL"]

    },
    {
        id: 5,
        name: "Royal Gold Classic Women's Watch",
        category: "Summer Collection",
        price: 65,
        description: "Designed with a beautifully detailed golden dial, polished metallic bracelet, and sophisticated finish, this watch is perfect for women who appreciate classic fashion.",
        images: [
            "./images/watch03.png",
            "./images/watch04.png",
            "./images/watch01.png"
        ],
        sizes: ["S", "M", "L", "XL"]
    },
    
    {
      
        id: 6,
        name: "Emerald Off-Shoulder Wrap Peplum Statement Blouse",
        category: "Summer Collection",
        price: 49,
        description: "Ideal for office wear, dinner dates, church events, and special occasions.",
        images: [
            "./images/top2.png",
            "./images/top3.png",
            "./images/top4.png"
        ],
        sizes: ["S", "M", "L", "XL"]
    
    },
    {
        id: 7,
        name: "Lightweight Casual Comfort Sneakers",
        category: "Summer casual wear",
        price: 55,
        description: "Combining comfort and style, these lightweight sneakers are designed for active days and casual wear.",
        images: [
            "./images/sneakers02.png",
            "./images/sneakers01.png",
            "./images/sneakers05.png",
            "./images/sneakers03.png"
        ],
        sizes: ["XS", "S", "M", "L"]
    },
    
    {
        id: 8,
        name: "Emerald Cascade Ruffle Midi Dress",
        category: "Spring Collection",
        price: 85,
        description: "A sophisticated midi bodycon dress designed to accentuate a sleek silhouette.Perfect for office wear, church events, business meetings, luncheons, and special daytime occasions.",
        images: [
            "./images/green-dress.png",
            "./images/pink_dress.png"
        ],
        sizes: ["S", "M", "L", "XL"]
    },
    {
     id: 9,
        name: "Glam Oversized Fashion Sunglasses",
        category: "Summer luxury accessories",
        price: 40,
        description: "A must-have accessory for vacations, brunch dates, shopping trips, and sunny-day glamour.",
        images: [ 
            "./images/sunglass01.png", 
            "./images/sunglass03.png",
            "./images/sunglass05.png"
        ],
        sizes: ["S", "M", "L", "XL"]
    },
    {
     id: 10,
        name: "Mocha Quilted Executive Tote Handbag",
        category: "Executive Collection",
        price: 75,
        description: "Spacious enough for daily essentials yet stylish enough for professional settings, making it the perfect companion for work and special occasions.",
        images: [ 
            "./images/bag02.png", 
            "./images/bag06.png",
            "./images/bag07.png"
        ],
        sizes: ["S", "M", "L", "XL"]
    },
    {
     id: 11,
        name:"Gold Handbag & Sneakers Set",
        category: "Executive Collection",
        price: 75,
        description: "Spacious enough for daily essentials yet stylish enough for professional settings, making it the perfect companion for work and special occasions.",
        images: [ 
            "./images/bag07.png",
            "./images/bag03.png", 
            "./images/bag04.png",
            
        ],
        sizes: ["S", "M", "L", "XL"]
    },
    {
     id: 12,
        name:"Rose Gold Glitter Stiletto Pumps",
        category: "Premium Collection",
        price: 85,
        description: "These dazzling glitter-covered stiletto pumps add instant glamour to formal ensembles. The pointed-toe silhouette and sleek high heel create an elegant finish for weddings, parties, galas, and special occasions",
        images: [ 
            "./images/heels01.png",
            "./images/hero02.png", 
            "./images/heels02.png",
            
        ],
        sizes: ["S", "M", "L", "XL"]
    },
    {
     id: 13,
        name:"black bag and shoes",
        category: "Premium Collection",
        price: 90,
        description: "Designed for the modern woman, this statement piece seamlessly transitions from office meetings to evening occasions.",
        images: [ 

            "./images/hero02.png",
            "./images/heels02.png",
            "./images/heels01.png",
             
            
        ],
        sizes: ["S", "M", "L", "XL"]
    },
    {
     id: 14,
        name: "Amber Luxe Oversized Fashion Sunglasses",
        category: "Spring luxury accessories",
        price: 30,
        description: "Perfect for vacations, brunch outings, beach days, and elevating everyday looks with a touch of glamour.",
        images: [ 
            "./images/sunglass06.png", 
            "./images/sunglass03.png",
            "./images/sunglass01.png"
        ],
        sizes: ["S", "M", "L", "XL"]
    },
    {
     id: 15,
        name: "Classic Navy Ballet Flats",
        category: "Every day essentials",
        price: 30,
        description: "Simple, versatile, and effortlessly stylish, these ballet flats are crafted for all-day comfort.",
        images: [ 
            "./images/flats02.png", 
            "./images/flats01.png",
            
        ],
        sizes: ["S", "M", "L", "XL"]
    },
    {
     id: 16,
        name: "Classic Flats",
        category: "Every day essentials",
        price: 30,
        description: "Simple, versatile, and effortlessly stylish, these ballet flats are crafted for all-day comfort.",
        images: [ 
            "./images/flats01.png", 
            "./images/flats02.png",
            
        ],
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 17,
        name: "Chic Casual Dress",
        category: "Casual Collection",
        price: 49,
        description: "A versatile everyday dress that combines comfort with modern style.",
        images: [
            "./images/purple-dress.png",
            "./images/sky-blue.png"
        ],
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 18,
        name: "Women's Digital Smartwatch",
        category: "Summer Collection",
        price: 45,
        description: "Stay stylish and connected with this modern digital smartwatch. Featuring a sleek rectangular touchscreen design, a beautiful sky-blue strap, and a colorful digital display, this watch offers the perfect combination of fashion and modern technology.",
        images: [
            "./images/watch01.png",
            "./images/watch04.png",
            "./images/watch01.png"
        ],
        sizes: ["S", "M", "L", "XL"]
    },
    {
     id: 19,
        name:"Elegant Vintage Monogram Shoulder Bag",
        category: "spring Collection",
        price: 85,
        description: "This handbag combines elegance with practicality. Its adjustable shoulder strap makes it a fashionable accessory for casual outings, shopping, and special occasions.",
        images: [ 
            "./images/bag01 (2).png",
            "./images/bag03.png", 
            "./images/bag06.png",
            
        ],
        sizes: ["S", "M", "L", "XL"]
    },
    {
     id: 20,
        name:"Nike T-shirt",
        category: "casual Collection",
        price: 25,
        description: "This versatile piece combines sporty fashion with everyday elegance. Perfect for pairing with jeans, leggings, shorts, or sneakers for a relaxed and trendy look.",
        images: [ 
            "./images/T-shirt (2).png",
            "./images/T-shirt.png", 
            
        ],
        sizes: ["S", "M", "L", "XL"]
    },
    
];


// CART STORAGE

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    document.querySelectorAll("#cart-count").forEach(el => {
        el.textContent = count;
    });
}


// PRODUCT COLLECTION PAGE

const productGrid = document.getElementById("product-grid");

if (productGrid) {

    products.forEach(product => {

        const card = document.createElement("a");

        card.className = "product-card";
        card.href = `product.html?id=${product.id}`;

        card.innerHTML = `
            <img src="${product.images[0]}" alt="${product.name}">
            <div class="product-info">
                <p>${product.category}</p>
                <h3>${product.name}</h3>
                <strong>$${product.price.toFixed(2)}</strong>
            </div>
        `;

        productGrid.appendChild(card);

    });

}


// PRODUCT DETAILS PAGE

const mainImage = document.getElementById("main-image");

if (mainImage) {

    const params = new URLSearchParams(window.location.search);
    const productId = Number(params.get("id"));

    const product = products.find(p => p.id === productId);

    if (!product) {

        document.querySelector(".details-page").innerHTML =
            `<h2>Product not found.</h2><a href="index.html">Go shopping</a>`;

    } else {

        let quantity = 1;
        let selectedSize = product.sizes[0];

        const name = document.getElementById("product-name");
        const price = document.getElementById("product-price");
        const description = document.getElementById("description");
        const category = document.getElementById("category");
        const thumbnails = document.getElementById("thumbnails");
        const sizes = document.getElementById("sizes");
        const quantityDisplay = document.getElementById("quantity");
        const totalPrice = document.getElementById("total-price");

        name.textContent = product.name;
        price.textContent = `$${product.price.toFixed(2)}`;
        description.textContent = product.description;
        category.textContent = product.category;

        // MAIN IMAGE

        mainImage.src = product.images[0];

        // IMAGE THUMBNAILS

        product.images.forEach((image, index) => {

            const thumb = document.createElement("img");

            thumb.src = image;
            thumb.alt = `${product.name} image ${index + 1}`;

            thumb.addEventListener("click", () => {

                mainImage.src = image;

                document.querySelectorAll(".thumbnails img")
                    .forEach(img => img.classList.remove("active"));

                thumb.classList.add("active");

            });

            if (index === 0) thumb.classList.add("active");

            thumbnails.appendChild(thumb);

        });


        // SIZE SELECTION

        product.sizes.forEach(size => {

            const button = document.createElement("button");

            button.textContent = size;

            if (size === selectedSize) {
                button.classList.add("selected");
            }

            button.addEventListener("click", () => {

                selectedSize = size;

                document.querySelectorAll(".sizes button")
                    .forEach(btn => btn.classList.remove("selected"));

                button.classList.add("selected");

            });

            sizes.appendChild(button);

        });


        // UPDATE QUANTITY AND PRICE

        function updateQuantity() {

            quantityDisplay.textContent = quantity;

            totalPrice.textContent =
                `$${(product.price * quantity).toFixed(2)}`;

        }

        document.getElementById("increase").addEventListener("click", () => {

            quantity++;
            updateQuantity();

        });

        document.getElementById("decrease").addEventListener("click", () => {

            if (quantity > 1) {
                quantity--;
                updateQuantity();
            }

        });

        updateQuantity();


        // ADD TO CART

        document.getElementById("add-cart").addEventListener("click", () => {

            const existingItem = cart.find(item =>
                item.id === product.id && item.size === selectedSize
            );

            if (existingItem) {

                existingItem.quantity += quantity;

            } else {

                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.images[0],
                    size: selectedSize,
                    quantity: quantity
                });

            }

            saveCart();

            alert("Your item has been added to the cart!");

        });


        // SIMILAR PRODUCTS

        const similarContainer =
            document.getElementById("similar-products");

        products
            .filter(item => item.id !== product.id)
            .forEach(item => {

                const card = document.createElement("a");

                card.href = `product.html?id=${item.id}`;
                card.className = "similar-card";

                card.innerHTML = `
                    <img src="${item.images[0]}" alt="${item.name}">
                    <h3>${item.name}</h3>
                    <strong>$${item.price.toFixed(2)}</strong>
                `;

                similarContainer.appendChild(card);

            });


        // CAROUSEL BUTTONS

        document.getElementById("next").addEventListener("click", () => {

            similarContainer.scrollBy({
                left: 260,
                behavior: "smooth"
            });

        });

        document.getElementById("prev").addEventListener("click", () => {

            similarContainer.scrollBy({
                left: -260,
                behavior: "smooth"
            });

        });

    }

}


// SHOPPING CART PAGE

const cartItems = document.getElementById("cart-items");

if (cartItems) {

    function displayCart() {

        cartItems.innerHTML = "";

        if (cart.length === 0) {

            cartItems.innerHTML = "<p>Your cart is empty.</p>";

        }

        cart.forEach((item, index) => {

            const div = document.createElement("div");

            div.className = "cart-item";

            div.innerHTML = `
                <img src="${item.image}" alt="${item.name}">

                <div>
                    <h3>${item.name}</h3>
                    <p>Size: ${item.size}</p>
                    <p>Price: $${item.price.toFixed(2)}</p>

                    <div class="quantity">
                        <button class="minus">−</button>
                        <span>${item.quantity}</span>
                        <button class="plus">+</button>
                    </div>

                    <strong>
                        $${(item.price * item.quantity).toFixed(2)}
                    </strong>

                    <button class="remove">Remove</button>
                </div>
            `;

            div.querySelector(".minus").addEventListener("click", () => {

                if (item.quantity > 1) {
                    item.quantity--;
                    saveCart();
                    displayCart();
                }

            });

            div.querySelector(".plus").addEventListener("click", () => {

                item.quantity++;
                saveCart();
                displayCart();

            });

            div.querySelector(".remove").addEventListener("click", () => {

                cart.splice(index, 1);
                saveCart();
                displayCart();

            });

            cartItems.appendChild(div);

        });

        const total = cart.reduce(
            (sum, item) => sum + item.price * item.quantity, 0
        );

        document.getElementById("cart-total").textContent =
            `$${total.toFixed(2)}`;

    }

    displayCart();

}


// CHECKOUT DEMO

const checkout = document.getElementById("checkout");

if (checkout) {

    checkout.addEventListener("click", () => {

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        alert("Checkout is ready to be connected to a payment provider.");

    });

}


// INITIALIZE CART COUNT

updateCartCount();
