
const CART_KEY = 'cafeOrigen_cart';


let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];


function updateCartCount() {
    
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    
    const elements = document.querySelectorAll('#cartCount');
    elements.forEach(el => el.textContent = count);
}


function showToast(message) {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.textContent = message; 
        toast.classList.add('show'); 
        
        setTimeout(() => toast.classList.remove('show'), 3000);
    }
}


function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount(); 
}


function addToCart(product) {
    
    const existing = cart.find(item => item.id === product.id);
    
    if (existing) {
       
        existing.quantity += 1;
    } else {
        
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart(); 
    showToast('✓ ' + product.name + ' añadido al carrito'); 
    
    
    if (window.location.pathname.includes('cart.html')) {
        renderCartItems();
        updateCartSummary();
    }
}


function removeFromCart(productId) {
    
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    
    if (window.location.pathname.includes('cart.html')) {
        renderCartItems();
        updateCartSummary();
    }
    showToast('Producto eliminado');
}


function updateQuantity(productId, newQty) {
    
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        
        if (newQty <= 0) {
            removeFromCart(productId);
        } else {
            
            item.quantity = newQty;
            saveCart();
            
            if (window.location.pathname.includes('cart.html')) {
                renderCartItems(); 
                updateCartSummary();
            }
        }
    }
}


function getSubtotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}


function getShipping() {
    return getSubtotal() >= 80000 ? 0 : 8900;
}


function getTotal() {
    return getSubtotal() + getShipping();
}


function formatPrice(amount) {
    return '$' + amount.toLocaleString('es-CO');
}


function openProductModal(element) {
   
    const product = {
        id: element.dataset.id,
        name: element.dataset.name,
        origin: element.dataset.origin,
        desc: element.dataset.desc,
        price: element.dataset.price,
        img: element.dataset.img
    };
    
    
    document.getElementById('modalImg').src = product.img;
    document.getElementById('modalName').textContent = product.name;
    document.getElementById('modalOrigin').textContent = product.origin;
    document.getElementById('modalDesc').textContent = product.desc;
    document.getElementById('modalPrice').textContent = formatPrice(product.price);
    
    
    const modalAddBtn = document.getElementById('modalAddBtn');
    modalAddBtn.onclick = function() {
        addToCart({
            id: product.id,
            name: product.name,
            price: parseInt(product.price)
        });
        closeProductModal(); 
    };
    
    
    document.getElementById('productModal').classList.add('active');
    
    
    document.body.style.overflow = 'hidden';
}


function closeProductModal() {
    
    document.getElementById('productModal').classList.remove('active');
    
    
    document.body.style.overflow = '';
}


document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeProductModal();
    }
});


document.querySelector('.modal-content')?.addEventListener('click', function(event) {
    event.stopPropagation(); 
});


function toggleFaq(element) {
    const faqItem = element.parentElement; 
    const wasActive = faqItem.classList.contains('active');  
    
    
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    
    if (!wasActive) {
        faqItem.classList.add('active');
    }
}



function loadProductsPage() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return; 

    
    const products = [
        { id: '1', name: 'Café Colombia', origin: 'Huila, Colombia', desc: 'Suave y aromático, perfecto para empezar el día. Notas de chocolate y caramelo.', price: 28900, img: 'https://apasionadosporelcafe.com/wp-content/uploads/2021/11/shutterstock_559059673-1.jpg' },
        { id: '2', name: 'Café Etiopía', origin: 'Yirgacheffe', desc: 'Notas florales y cítricas para los amantes del café especial.', price: 32500, img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300' },
        { id: '3', name: 'Café Brasil', origin: 'Santos', desc: 'Cuerpo intenso, ideal para espresso y café con leche. Notas a nuez y cacao.', price: 26900, img: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=300' },
        { id: '4', name: 'Café Guatemala', origin: 'Antigua', desc: 'Especias y chocolate amargo. Cuerpo completo.', price: 31200, img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=300' },
        { id: '5', name: 'Café Kenia', origin: 'Nyeri', desc: 'Frutos rojos y acidez brillante. Perfil vibrante.', price: 34500, img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300' },
        { id: '6', name: 'Blend Espresso', origin: 'Multi-origen', desc: 'Mezcla balanceada para espresso. Crema densa.', price: 27500, img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300' },
        { id: '7', name: 'Café Costa Rica', origin: 'Tarrazú', desc: 'Dulce y equilibrado con notas de miel.', price: 30500, img: 'https://www.yoamoelcafedecolombia.com/wp-content/uploads/2018/07/cafe-de-costa-rica.jpeg' },
        { id: '8', name: 'Café Perú', origin: 'Cajamarca', desc: 'Orgánico con notas de nuez y cacao.', price: 29800, img: 'https://i2.wp.com/juntadelcafe.org.pe/wp-content/uploads/2020/09/el-cafe-de-peru-forum-cafe.png?fit=750%2C411&ssl=1' },
        { id: '9', name: 'Café Descafeinado', origin: 'Colombia', desc: 'Sin cafeína, todo el sabor.', price: 30900, img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300' },
        { id: '10', name: 'Pack Degustación', origin: 'Varios', desc: '3 bolsas de 125g de diferentes orígenes.', price: 45000, img: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=300' }
    ];

    
    function renderProducts(list) {
        grid.innerHTML = list.map(p => `
            <div class="product-card" 
                 data-id="${p.id}" 
                 data-name="${p.name}" 
                 data-origin="${p.origin}"
                 data-desc="${p.desc}"
                 data-price="${p.price}"
                 data-img="${p.img}"
                 onclick="openProductModal(this)">
                <img src="${p.img}" alt="${p.name}">
                <h4>${p.name}</h4>
                <p><small>${p.origin}</small></p>
                <p>${p.desc}</p>
                <p class="price">${formatPrice(p.price)}</p>
                <div class="product-buttons">
                    <button class="btn-details" type="button">Ver detalles</button>
                    <button class="btn-add" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}">
                        Añadir al carrito
                    </button>
                </div>
            </div>
        `).join('');

       
        document.querySelectorAll('.btn-add').forEach(btn => {
            btn.onclick = function(event) {
                event.stopPropagation(); 
                addToCart({
                    id: this.dataset.id,
                    name: this.dataset.name,
                    price: parseInt(this.dataset.price)
                });
            };
        });
        
        
        document.querySelectorAll('.btn-details').forEach(btn => {
            btn.onclick = function(event) {
                event.stopPropagation(); 
                openProductModal(this.closest('.product-card'));
            };
        });
    }

    
    const sortFilter = document.getElementById('sortFilter');
    if (sortFilter) {
        sortFilter.onchange = function() {
            let sorted = [...products]; 
            if (this.value === 'price-low') {
                sorted.sort((a, b) => a.price - b.price); 
            } else if (this.value === 'price-high') {
                sorted.sort((a, b) => b.price - a.price); 
            }
            renderProducts(sorted);
        };
    }

    renderProducts(products); 
}



function loadCartPage() {
    renderCartItems(); 
    updateCartSummary(); 
    
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.onclick = function() {
            
            showToast('¡Pago realizado con éxito!');
            
           
            setTimeout(() => {
                alert('¡Gracias por tu compra!\n\nTu pedido ha sido procesado exitosamente.\n\nTe enviaremos un correo con los detalles del envío.\n\n¡Disfruta tu café!');
                
               
                cart = [];
                saveCart();
                renderCartItems();
                updateCartSummary();
            }, 500);
        };
    }
}


function renderCartItems() {
    const container = document.getElementById('cartItems');
    const emptyMsg = document.getElementById('emptyCartMsg');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    if (!container) return;

    
    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align:center; padding:20px;">Tu carrito está vacío</p>';
        if (emptyMsg) emptyMsg.style.display = 'block';
        if (checkoutBtn) checkoutBtn.disabled = true;
        return;
    }

    
    if (emptyMsg) emptyMsg.style.display = 'none';
    if (checkoutBtn) checkoutBtn.disabled = false;


    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <small>${formatPrice(item.price)} c/u</small>
            </div>
            <div class="cart-controls">
                <button onclick="updateQuantity('${item.id}', ${item.quantity - 1})">−</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                <button onclick="removeFromCart('${item.id}')" style="margin-left:10px; color:#dc2626;">🗑️</button>
            </div>
        </div>
    `).join('');
}


function updateCartSummary() {
    const subtotalEl = document.getElementById('subtotal');
    const shippingEl = document.getElementById('shipping');
    const totalEl = document.getElementById('total');
    
    if (subtotalEl) subtotalEl.textContent = formatPrice(getSubtotal());
    if (shippingEl) {
        const shipping = getShipping();
        shippingEl.textContent = shipping === 0 ? '¡GRATIS!' : formatPrice(shipping);
        if (shipping === 0) shippingEl.style.color = '#16a34a';
    }
    if (totalEl) totalEl.textContent = formatPrice(getTotal());
}



document.addEventListener('DOMContentLoaded', function() {
   
    document.querySelectorAll('.btn-add').forEach(btn => {
        btn.onclick = function(event) {
            event.stopPropagation(); 
            addToCart({
                id: this.dataset.id,
                name: this.dataset.name,
                price: parseInt(this.dataset.price)
            });
        };
    });
});


window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.toggleFaq = toggleFaq;
window.openProductModal = openProductModal;
window.closeProductModal = closeProductModal;