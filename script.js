alert("Welcome to VASTRA! Explore our beautiful collections.");

const greeting = document.getElementById("greeting");

const currentHour = new Date().getHours();

let greetingMessage;

if (currentHour < 12) {
    greetingMessage = "Good Morning! Welcome to VASTRA.";
} 
else if (currentHour < 17) {
    greetingMessage = "Good Afternoon! Explore our collections.";
} 
else {
    greetingMessage = "Good Evening! Discover timeless elegance.";
}

if (greeting) {
    greeting.textContent = greetingMessage;
}

const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

const themeButton = document.getElementById("theme-toggle");

document.body.classList.add("dark");

if (themeButton) {

    themeButton.textContent = "☀️ Light Mode";

    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            themeButton.textContent = "☀️ Light Mode";
        } 
        else {
            themeButton.textContent = "🌙 Dark Mode";
        }

    });

}

const products = [

    {
        name: "Designer Saree",
        category: "Traditional",
        description: "Elegant saree with beautiful traditional work.",
        price: 2500,
        image: "https://cdn.shopify.com/s/files/1/0220/5433/8656/files/Motifs_0007_DSC_0295_600x600.jpg?v=1654239623"
    },

    {
        name: "Anarkali Suit",
        category: "Traditional",
        description: "Beautiful Anarkali suit for special occasions.",
        price: 1800,
        image: "https://cdn.shopify.com/s/files/1/0612/3670/7497/files/drbhsfrynjsty_beautiful_women_wearing_anarkali_suit_1c0b7355-9291-426a-9c03-e4e071bdc997_1024x1024.png?v=1674742110"
    },

    {
        name: "Princess Frock",
        category: "Wedding",
        description: "Stylish lehenga with attractive embroidery.",
        price: 5000,
        image: "https://i.pinimg.com/736x/18/e0/9d/18e09d527385fb06b25a1e0557ce7029.jpg"
    },

    {
        name: "Elegant Kurti",
        category: "Casual",
        description: "Comfortable kurti with a modern design.",
        price: 1200,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpEn4On9PvhrwKvAc9vjrOqVeGR58KEer5o4wesCgRtw&s=10"
    },

    {
        name: "Embroidered Blouse",
        category: "Designer",
        description: "Beautifully embroidered designer blouse.",
        price: 900,
        image: "https://i.pinimg.com/originals/7c/ac/58/7cac58c57d6e257621fdcd2fc238db9f.jpg"
    },

    {
        name: "Party Wear Dress",
        category: "Western",
        description: "Graceful party wear for special events.",
        price: 2200,
        image:"https://i.pinimg.com/564x/36/1f/be/361fbe88a97d3ae0f37ec813c7d9bc6f.jpg"
    }

];

const productContainer = document.getElementById("product-container");

let cartCount = 0;

if (productContainer) {

    products.forEach(function (product) {

        const card = document.createElement("article");

        card.classList.add("product-card");

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <p class="product-category">
                Category: ${product.category}
            </p>

            <h4>₹${product.price}</h4>

            <button class="add-cart-btn" type="button">
                Add to Cart
            </button>
        `;

        productContainer.appendChild(card);

        const addButton = card.querySelector(".add-cart-btn");

        addButton.addEventListener("click", function () {

            cartCount++;

            document.getElementById("cart-count").textContent =
                "Cart (" + cartCount + ")";

            document.getElementById("cart-message").textContent =
                product.name + " added to your cart!";

        });

    });

}

const enquiryForm = document.querySelector(".form-container form");

if (enquiryForm) {

    enquiryForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("customer-name").value.trim();

        const email = document.getElementById("customer-email").value.trim();

        const message = document.getElementById("customer-message").value.trim();

        const formMessage = document.getElementById("form-message");

        if (name.length < 3) {

            formMessage.textContent =
                "Please enter a name with at least 3 characters.";

            formMessage.style.color = "red";

            return;
        }

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formMessage.textContent =
                "Please enter a valid email address.";

            formMessage.style.color = "red";

            return;
        }

        if (message.length < 10) {

            formMessage.textContent =
                "Message must contain at least 10 characters.";

            formMessage.style.color = "red";

            return;
        }

        formMessage.textContent =
            "Thank you, " + name +
            "! Your enquiry has been submitted successfully.";

        formMessage.style.color = "lightgreen";

        enquiryForm.reset();

    });

}

const backToTop = document.createElement("button");

backToTop.id = "back-to-top";

backToTop.textContent = "↑";

backToTop.type = "button";

document.body.appendChild(backToTop);

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backToTop.style.display = "block";

    } 
    else {

        backToTop.style.display = "none";

    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

const externalLinks = document.querySelectorAll(
    ".external-link"
);

externalLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const confirmation = confirm(
            "Do you want to visit " + link.textContent + "?"
        );

        if (!confirmation) {

            event.preventDefault();

        }

    });

});