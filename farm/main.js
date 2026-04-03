// 1. فحص الحماية: يمنع دخول صفحات المنتجات بدون تسجيل دخول
const protectedPages = ['animals.html', 'crops.html', 'trees.html', 'poultry.html', 'cart.html'];
const isProtected = protectedPages.some(page => window.location.pathname.includes(page));

if (isProtected && localStorage.getItem('isLoggedIn') !== 'true') {
    window.location.replace("login.html");
}

document.addEventListener('DOMContentLoaded', () => {
    
    // --- تحديث عداد السلة فور التحميل ---
    updateCartCounter();

    // --- وظيفة تسجيل الدخول التجريبية ---
    const loginBtn = document.getElementById('submitLogin');
    if (loginBtn) {
        loginBtn.onclick = function() {
            const email = document.getElementById('userEmail').value;
            const pass = document.getElementById('userPass').value;
            if (email === "admin@farm.com" && pass === "123456") {
                localStorage.setItem('isLoggedIn', 'true');
                window.location.replace("animals.html");
            } else {
                alert("البيانات خاطئة! جرب البريد المكتوب في الصفحة.");
            }
        };
    }

    // --- وظيفة إضافة المنتجات للسلة ---
    const buyButtons = document.querySelectorAll('.buy-btn');
    buyButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const card = e.target.closest('.card');
            const productName = card.querySelector('h3').innerText;
            const productPrice = card.querySelector('.price').innerText;

            let cart = JSON.parse(localStorage.getItem('farmCart')) || [];
            cart.push({ name: productName, price: productPrice });
            
            localStorage.setItem('farmCart', JSON.stringify(cart));
            localStorage.setItem('cartCount', cart.length);
            
            updateCartCounter();

            // تأثير بصري للزر
            button.innerText = "تمت الإضافة! ✅";
            setTimeout(() => { button.innerText = "شراء الآن"; }, 1000);
        });
    });

    // --- وظيفة البحث الذكي ---
    const searchInput = document.querySelector('input[placeholder="ابحث عن منتج..."]');
    if (searchInput) {
        searchInput.addEventListener('keyup', (e) => {
            const term = e.target.value.toLowerCase();
            const cards = document.querySelectorAll('.card');
            cards.forEach(card => {
                const title = card.querySelector('h3').innerText.toLowerCase();
                card.style.display = title.includes(term) ? "block" : "none";
            });
        });
    }
});

// وظيفة تحديث العداد
function updateCartCounter() {
    const counter = document.getElementById('cart-counter');
    if (counter) {
        const count = localStorage.getItem('cartCount') || 0;
        counter.innerText = count;
    }
}