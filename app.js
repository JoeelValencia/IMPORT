// Productos con precios en ARS
const products = [
  // iPhone
  { id: 1, name: 'iPhone 17 Pro Max', storage: '256GB', price: 2059200, category: 'iphone', badge: 'Nuevo', img: 'https://www.importcaballito.com.ar/products/iphone-17-pro-max-256.png' },
  { id: 2, name: 'iPhone 17 Pro Max', storage: '512GB', price: 2433600, category: 'iphone', badge: 'Nuevo', img: 'https://www.importcaballito.com.ar/products/iphone-17-pro-max-512.png' },
  { id: 3, name: 'iPhone 17 Pro Max', storage: '1TB', price: 2808000, category: 'iphone', badge: 'Nuevo', img: 'https://www.importcaballito.com.ar/products/iphone-17-pro-max-1tb.png' },

  // Cables
  { id: 4, name: 'Cable iPhone Lightning', storage: 'USB a Lightning', price: 5000, category: 'cables', badge: 'Nuevo', img: 'IMAGENES/CABLES/cable iphone usb a Ligtning/portada .png' },
  { id: 5, name: 'Cable iPhone USB-C', storage: 'Tipo C a Tipo C', price: 5000, category: 'cables', badge: 'Nuevo', img: 'IMAGENES/CABLES/Cable iphone Tipo c a Tipo c/PORTADA.png', img2: 'IMAGENES/CABLES/Cable iphone Tipo c a Tipo c/1.png', img3: 'IMAGENES/CABLES/Cable iphone Tipo c a Tipo c/2.jpg' },
  { id: 6, name: 'Cable iPhone Pro', storage: 'Tipo C a Lightning', price: 5000, category: 'cables', badge: 'Nuevo', img: 'IMAGENES/CABLES/Cable iphone Tipo C a ligthning/1.0 PORTADA.png', img2: 'IMAGENES/CABLES/Cable iphone Tipo C a ligthning/3.2.png', img3: 'IMAGENES/CABLES/Cable iphone Tipo C a ligthning/5.3.png' },

  // Samsung
  { id: 7, name: 'Samsung Z Flip 7', storage: '256GB', price: 1432800, category: 'samsung', badge: 'Nuevo', img: 'https://images.samsung.com/is/image/samsung/p6pim/us/feature/554628/us-galaxy-zflip7-f766-547880088' },
  { id: 8, name: 'Samsung Z Fold 7', storage: '256GB', price: 2440800, category: 'samsung', badge: 'Nuevo', img: 'https://images.samsung.com/is/image/samsung/p6pim/us/feature/554117/us-galaxy-z-fold7-f966-547879983' },

  // iPad
  { id: 9, name: 'iPad Pro M4', storage: '256GB', price: 1368000, category: 'ipad', badge: 'Nuevo', img: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ipad-pro-13-m4-finish-unselect-202405?wid=5120&hei=2880&fmt=jpeg&qlt=70' },

  // Apple Watch
  { id: 10, name: 'Apple Watch Ultra 3', storage: '49mm', price: 1368000, category: 'watch', badge: 'Nuevo', img: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/watch-ultra-2-unselect-gallery-2-202309?wid=5120&hei=2880&fmt=jpeg&qlt=70' },

  // AirPods
  { id: 11, name: 'AirPods Pro 2da Gen', storage: 'USB-C', price: 35000, category: 'airpods', badge: 'Oferta', img: 'IMAGENES/AURICULARES/importia_full_res_1773547371138.png', video: 'IMAGENES/AURICULARES/PORTADA airpods pro 2.mp4' },

  // Cargadores
  { id: 12, name: 'Cargador 20W Apple', storage: 'Power Adapter', price: 25000, category: 'cargadores', badge: 'Nuevo', img: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MHJA3?wid=1144&hei=1144&fmt=jpeg&qlt=95' },
  { id: 13, name: 'Cargador MagSafe', storage: 'Carga Inalámbrica', price: 45000, category: 'cargadores', badge: 'Nuevo', img: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MHXH3?wid=1144&hei=1144&fmt=jpeg&qlt=95' }
];

function renderProducts(category = 'all') {
  const grid = document.getElementById('products-grid');
  const filtered = category === 'all' ? products : products.filter(p => p.category === category);

  grid.innerHTML = filtered.map(product => {
    const productJson = encodeURIComponent(JSON.stringify(product));
    const badgeColor = product.badge === 'Oferta' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(0, 240, 104, 0.1)';
    const badgeText = product.badge === 'Oferta' ? '#f87171' : '#00f068';

    return `
        <article class="glass glow-hover relative flex flex-col rounded-[2.5rem] p-6 cursor-pointer group spotlight-area overflow-hidden" 
                 onclick="openCart(JSON.parse(decodeURIComponent('${productJson}')))">
            
            <div class="absolute top-5 right-5 z-10 px-3 py-1 rounded-full border border-white/5 backdrop-blur-md text-[9px] font-black uppercase tracking-widest"
                 style="background: ${badgeColor}; color: ${badgeText};">
                ${product.badge}
            </div>

            <div class="relative h-48 mb-8 rounded-3xl flex items-center justify-center bg-white/[0.02] border border-white/5 overflow-hidden">
                ${product.video
        ? `<video autoplay muted loop playsinline class="w-full h-full object-cover">
                         <source src="${encodeURI(product.video)}" type="video/mp4">
                       </video>`
        : `<img src="${product.img}" alt="${product.name}" class="h-32 w-auto object-contain transition-transform duration-700 group-hover:scale-110 drop-shadow-2xl">`
      }
            </div>

            <div class="space-y-1 mb-6 text-center">
                <h3 class="text-xl font-black text-white tracking-tighter leading-tight group-hover:text-primary transition-colors font-display">${product.name}</h3>
                <p class="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">${product.storage}</p>
            </div>

            <div class="mt-auto pt-6 border-t border-white/5 flex flex-col gap-1">
                <div class="flex justify-between items-center">
                    <span class="text-[9px] font-black text-white/30 uppercase tracking-widest">Efectivo</span>
                    <span class="text-2xl font-black text-primary text-gradient">$ ${product.price.toLocaleString('es-AR')}</span>
                </div>
            </div>

            <button class="btn-primary w-full mt-6 py-4 text-[10px]" 
                    onclick="event.stopPropagation(); openCart(JSON.parse(decodeURIComponent('${productJson}')))">
                Comprar Ahora
            </button>
        </article>`;
  }).join('');

  // Re-init reveal observer for new elements
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  grid.querySelectorAll('article').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // Re-init spotlight for new products
  initSpotlight();
}

function initSpotlight() {
  document.querySelectorAll('.spotlight-area').forEach(area => {
    area.addEventListener('mousemove', e => {
      const rect = area.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      area.style.setProperty('--mouse-x', `${x}%`);
      area.style.setProperty('--mouse-y', `${y}%`);
    });
  });
}

// Cart Logic (Simplified for Persona)
let cartProduct = null;
let cartQty = 1;

function openCart(product) {
  cartProduct = product;
  cartQty = 1;

  document.getElementById('cart-title').textContent = product.name;
  document.getElementById('cart-name').textContent = product.name;
  document.getElementById('cart-storage').textContent = product.storage;
  document.getElementById('cart-ars').textContent = '$ ' + product.price.toLocaleString('es-AR');

  const img = document.getElementById('cart-img');
  img.src = product.img;
  img.style.display = 'block';

  document.getElementById('cart-overlay').style.display = 'block';
  const modal = document.getElementById('cart-modal');
  modal.style.opacity = '1';
  modal.style.transform = 'translate(-50%, -50%) scale(1)';

  document.body.style.overflow = 'hidden';
  updateTotal();
  updateWhatsAppLink();
}

function closeCart() {
  document.getElementById('cart-overlay').style.display = 'none';
  document.body.style.overflow = '';
}

function changeQty(delta) {
  cartQty = Math.max(1, cartQty + delta);
  document.getElementById('qty-display').textContent = cartQty;
  updateTotal();
  updateWhatsAppLink();
}

function updateTotal() {
  if (!cartProduct) return;
  const payment = document.querySelector('input[name="payment"]:checked')?.value || 'efectivo';
  let base = cartProduct.price * cartQty;
  if (payment === 'transferencia') base = Math.round(base * 1.03);
  document.getElementById('cart-total').textContent = '$ ' + base.toLocaleString('es-AR');
}

function updateWhatsAppLink() {
  if (!cartProduct) return;
  const msg = `Hola! Quiero comprar ${cartQty}x ${cartProduct.name} ${cartProduct.storage}.`;
  document.getElementById('cart-whatsapp-btn').href = `https://wa.me/message/5H2NAGZ7RIJ6C1?text=${encodeURIComponent(msg)}`;
}

function toggleEntrega() {
  const fields = document.getElementById('ship-fields');
  fields.style.display = fields.style.display === 'flex' ? 'none' : 'flex';
}

document.addEventListener('DOMContentLoaded', () => {
  // Initial Render
  renderProducts('airpods');

  // Category click handling
  document.querySelectorAll('.category-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      renderProducts(pill.dataset.category);
    });
  });

  // Close modal on escape
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });
});
