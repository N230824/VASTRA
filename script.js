document.addEventListener("DOMContentLoaded", function () {

    const greeting = document.getElementById("greeting");

    const currentHour = new Date().getHours();

    let greetingMessage;

    if (currentHour < 12) {
        greetingMessage = "Good Morning! Welcome to VASTRA.";
    } else if (currentHour < 17) {
        greetingMessage = "Good Afternoon! Explore our collections.";
    } else {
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
            } else {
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
            image: "https://i.pinimg.com/564x/36/1f/be/361fbe88a97d3ae0f37ec813c7d9bc6f.jpg"
        }

    ];

    const productContainer = document.getElementById("product-container");

    let cartCount = 0;

    if (productContainer) {

        products.forEach(function (product) {

            const card = document.createElement("article");

            card.classList.add("product-card");

            const image = document.createElement("img");
            image.src = product.image;
            image.alt = product.name;

            const name = document.createElement("h3");
            name.textContent = product.name;

            const description = document.createElement("p");
            description.textContent = product.description;

            const category = document.createElement("p");
            category.textContent = "Category: " + product.category;

            const price = document.createElement("h4");
            price.textContent = "₹" + product.price;

            const addButton = document.createElement("button");
            addButton.classList.add("add-cart-btn");
            addButton.type = "button";
            addButton.textContent = "Add to Cart";

            card.append(
                image,
                name,
                description,
                category,
                price,
                addButton
            );

            productContainer.appendChild(card);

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

            const address = document.getElementById("customer-address").value.trim();

            const requirements = document.getElementById("customer-requirements").value.trim();

            const design = document.getElementById("customer-design").value;

            const formMessage = document.getElementById("form-message");

            if (name.length < 3) {

                formMessage.textContent =
                    "Please enter a name with at least 3 characters.";

                formMessage.style.color = "red";

                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                formMessage.textContent =
                    "Please enter a valid email address.";

                formMessage.style.color = "red";

                return;
            }

            if (address.length < 5 || requirements.length < 10 || !design) {

                formMessage.textContent =
                    "Please complete your address, requirements and design selection.";

                formMessage.style.color = "red";

                return;
            }

            const confirmation = confirm(
                "Hello " + name + "! Do you want to submit your VASTRA enquiry?"
            );

            if (!confirmation) {

                formMessage.textContent =
                    "Your enquiry submission was cancelled.";

                formMessage.style.color = "#D6AE72";

                return;
            }

            formMessage.textContent =
                "Thank you, " + name +
                "! Your enquiry has been submitted successfully.";

            formMessage.style.color = "lightgreen";

            alert("Thank you for choosing VASTRA, " + name + "!");

            enquiryForm.reset();

        });

    }

    const backToTop = document.createElement("button");

    backToTop.id = "back-to-top";
    backToTop.textContent = "↑";
    backToTop.type = "button";
    backToTop.setAttribute("aria-label", "Back to top");

    document.body.appendChild(backToTop);

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }

    });

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    const externalLinks = document.querySelectorAll(".external-link");

    externalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const confirmation = confirm(
                "Do you want to visit " + link.textContent.trim() + "?"
            );

            if (!confirmation) {
                event.preventDefault();
            }

        });

    });

    const music = document.getElementById("backgroundMusic");

    const musicButton = document.getElementById("musicButton");

    if (music && musicButton) {

        musicButton.addEventListener("click", function () {

            if (music.paused) {

                music.play().then(function () {

                    musicButton.innerHTML =
                        '<i class="fa-solid fa-pause"></i> Music Off';

                }).catch(function () {

                    musicButton.textContent = "Music could not be played";

                });

            } else {

                music.pause();

                musicButton.innerHTML =
                    '<i class="fa-solid fa-play"></i> Music On';

            }

        });

        music.addEventListener("pause", function () {

            musicButton.innerHTML =
                '<i class="fa-solid fa-play"></i> Music On';

        });

        music.addEventListener("play", function () {

            musicButton.innerHTML =
                '<i class="fa-solid fa-pause"></i> Music Off';

        });

    }

    const welcomeButton = document.getElementById("welcomeBtn");

    if (welcomeButton) {

        welcomeButton.addEventListener("click", function () {

            alert("Welcome to VASTRA! Discover the beauty of Indian fashion.");

        });

    }

    const preferenceButton = document.getElementById("preferenceBtn");

    const preferenceMessage = document.getElementById("preference-message");

    if (preferenceButton) {

        preferenceButton.addEventListener("click", function () {

            const visitorName = prompt(
                "Welcome to VASTRA! Please enter your name."
            );

            if (visitorName === null) {
                return;
            }

            if (visitorName.trim() === "") {

                alert("Please enter a valid name.");

                return;
            }

            const preference = prompt(
                "Hello " + visitorName.trim() +
                "! Which fashion do you prefer? Sarees, Kurtis, Lehengas or Dresses?"
            );

            if (preference === null) {
                return;
            }

            if (preference.trim() === "") {

                alert("Please enter your fashion preference.");

                return;
            }

            preferenceMessage.textContent =
                "Thank you, " + visitorName.trim() +
                "! Your preferred fashion style is " +
                preference.trim() + ". Welcome to VASTRA!";

        });

    }

});
