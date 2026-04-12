
// Back to Top Button
document.addEventListener('DOMContentLoaded', function () {
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Newsletter Form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function (e) {
            e.preventDefault();
            alert('নিউজলেটার সাবস্ক্রাইব করার জন্য ধন্যবাদ!');
            this.reset();
        });
    }
});

// Drink Category Filter
document.addEventListener('DOMContentLoaded', function () {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const drinkItems = document.querySelectorAll('.drink-item');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const category = this.getAttribute('data-category');

            drinkItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
});
// Dessert Category Filter
document.addEventListener('DOMContentLoaded', function () {
    const tabBtns = document.querySelectorAll('.dessert-category-tabs .tab-btn');
    const dessertItems = document.querySelectorAll('.dessert-item');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const category = this.getAttribute('data-category');

            dessertItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
});
// Pizza Category Filter
document.addEventListener('DOMContentLoaded', function () {
    const tabBtns = document.querySelectorAll('.pizza-category-tabs .tab-btn');
    const pizzaItems = document.querySelectorAll('.pizza-item');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const category = this.getAttribute('data-category');

            pizzaItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
});
// Pasta Category Filter
document.addEventListener('DOMContentLoaded', function () {
    const tabBtns = document.querySelectorAll('.pasta-category-tabs .tab-btn');
    const pastaItems = document.querySelectorAll('.pasta-item');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const category = this.getAttribute('data-category');

            pastaItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
});
// Burger Category Filter
document.addEventListener('DOMContentLoaded', function () {
    const tabBtns = document.querySelectorAll('.burger-category-tabs .tab-btn');
    const burgerItems = document.querySelectorAll('.burger-item');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const category = this.getAttribute('data-category');

            burgerItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
});
// Sushi Category Filter
document.addEventListener('DOMContentLoaded', function () {
    const tabBtns = document.querySelectorAll('.sushi-category-tabs .tab-btn');
    const sushiItems = document.querySelectorAll('.sushi-item');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const category = this.getAttribute('data-category');

            sushiItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
});
// Fried Chicken Category Filter
document.addEventListener('DOMContentLoaded', function () {
    const tabBtns = document.querySelectorAll('.chicken-category-tabs .tab-btn');
    const chickenItems = document.querySelectorAll('.chicken-item');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const category = this.getAttribute('data-category');

            chickenItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
});
// Combo Category Filter
document.addEventListener('DOMContentLoaded', function () {
    const tabBtns = document.querySelectorAll('.combo-category-tabs .tab-btn');
    const comboItems = document.querySelectorAll('.combo-item');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const category = this.getAttribute('data-category');

            comboItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
});
// ===== Back to Top Button Functionality =====
document.addEventListener('DOMContentLoaded', function () {
    const backToTopBtn = document.getElementById('backToTop');

    // Check if button exists
    if (!backToTopBtn) return;

    // Show/hide button on scroll
    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) { // 300px স্ক্রল করলে বাটন দেখাবে
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    // Smooth scroll to top on click
    backToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Optional: Show button when user is near bottom this is for recipe
    window.addEventListener('scroll', function () {
        const scrollPosition = window.pageYOffset;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        // পৃষ্ঠার শেষ প্রান্তে 200px এর মধ্যে থাকলে বাটন দেখাবে
        if (documentHeight - (scrollPosition + windowHeight) < 200) {
            backToTopBtn.classList.add('show');
        }
    });
});
// Mobile menu close on link click
document.addEventListener('DOMContentLoaded', function () {
    const navLinks = document.querySelectorAll('.nav-link');
    const navbarToggler = document.querySelector('.navbar-toggler');

    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    });

    // Order button click
    document.querySelectorAll('.order-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const foodName = this.closest('.food-card').querySelector('.food-name').innerText;
            alert(`"${foodName}" আপনার অর্ডার নেওয়া হয়েছে!`);
        });
    });
});
// অর্ডার বাটন ক্লিক করলে অ্যালার্ট
document.querySelectorAll('.trad-order-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        const foodName = this.closest('.traditional-card').querySelector('.trad-name').innerText;
        alert(`"${foodName}" অর্ডার করার জন্য ধন্যবাদ!`);
    });
});
// অর্ডার বাটন ক্লিক ইভেন্ট (ঐতিহ্যবাহী খাবার)
document.addEventListener('DOMContentLoaded', function () {
    const tradOrderBtns = document.querySelectorAll('.trad-order-btn');

    tradOrderBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const foodName = this.closest('.traditional-card').querySelector('.trad-name').innerText;
            alert(`"${foodName}" অর্ডার করার জন্য ধন্যবাদ! আপনার অর্ডার নেওয়া হয়েছে।`);
        });
    });
});
// ===== Back to Top Button Functionality for recipe =====
document.addEventListener('DOMContentLoaded', function () {
    const backToTopBtn = document.getElementById('backToTop');

    if (!backToTopBtn) return;

    // স্ক্রোল ইভেন্ট
    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) { // 300px স্ক্রল করলে বাটন দেখাবে
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    // ক্লিক করলে উপরে যাবে
    backToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

// ===== Auto-active nav link based on current page =====
(function setActiveNav() {
    // Get current page filename (e.g., "index.html", "blog.html")
    let currentPage = window.location.pathname.split('/').pop();
    // If no page (like home) or empty, default to index.html
    if (!currentPage) currentPage = 'index.html';

    document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
        const linkPage = link.getAttribute('href');
        // Compare only the filename (ignore query/hash)
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
})();
// মোবাইল মেনুর বাইরে ক্লিক করলে মেনু বন্ধ হবে
document.addEventListener('click', function (event) {
    const navbar = document.querySelector('.navbar-collapse');
    const toggler = document.querySelector('.navbar-toggler');
    
    // যদি মেনু খোলা থাকে এবং ক্লিক করা জায়গাটি মেনু বা টগল বাটনের ভিতরে না হয়
    if (navbar.classList.contains('show') && 
        !navbar.contains(event.target) && 
        !toggler.contains(event.target)) {
        
        // টগল বাটনে ক্লিক করার মতো ইভেন্ট ট্রিগার করি
        toggler.click();
    }
});


// Auto-active nav links (menu items)
(function setActiveNav() {
    let currentPage = window.location.pathname.split('/').pop();
    if (!currentPage) currentPage = 'index.html';
    const decodedPage = decodeURIComponent(currentPage);
    document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
        if (link.getAttribute('href') === decodedPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
})();

// Auto-active icons (cart, heart, user)
(function setActiveIcons() {
    let currentPage = window.location.pathname.split('/').pop();
    if (!currentPage) currentPage = 'index.html';
    const decodedPage = decodeURIComponent(currentPage);
    document.querySelectorAll('.icon-item').forEach(icon => {
        const href = icon.getAttribute('href');
        if (href === decodedPage) {
            icon.style.color = '#FF6B6B';      // active color (brand red)
        } else {
            icon.style.color = '#2C3E50';      // default color (dark gray)
        }
    });
})();
