// SIDERS - script.js
const products = [
  {id:1, title:'Chaqueta Biker Coast', price:850, img:'images/product1.svg'},
  {id:2, title:'Camiseta Rider', price:420, img:'images/product2.svg'},
  {id:3, title:'Gorra SIDERS', price:220, img:'images/product3.svg'}
];

// Render products
const grid = document.getElementById('products-grid');
products.forEach(p=>{
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <img src="${p.img}" alt="${p.title}" />
    <h3>${p.title}</h3>
    <div class="price">$${p.price.toFixed(2)}</div>
    <div class="actions">
      <button class="btn add-to-cart" data-id="${p.id}">Agregar</button>
      <button class="btn outline view" data-id="${p.id}">Ver</button>
    </div>
  `;
  grid.appendChild(card);
});

// Cart logic (simple in-memory)
let cart = [];
const cartBtn = document.getElementById('cart-btn');
const cartPanel = document.getElementById('cart');
const cartCount = document.getElementById('cart-count');
const cartItemsEl = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const closeCart = document.getElementById('close-cart');

function updateCartUI(){
  cartCount.textContent = cart.reduce((s,i)=>s+i.qty,0);
  cartItemsEl.innerHTML = '';
  const total = cart.reduce((s,i)=>s + i.qty * i.price, 0);
  cart.forEach(item=>{
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="${item.img}" alt="${item.title}" />
      <div class="meta">
        <strong>${item.title}</strong>
        <div class="small">Cantidad: ${item.qty} — $${(item.price*item.qty).toFixed(2)}</div>
      </div>
      <div>
        <button class="btn outline decrease" data-id="${item.id}">-</button>
        <button class="btn decrease" style="margin-left:6px" data-id="${item.id}">Eliminar</button>
      </div>
    `;
    cartItemsEl.appendChild(div);
  });
  cartTotalEl.textContent = '$' + total.toFixed(2);
}

document.addEventListener('click', (e)=>{
  if(e.target.matches('.add-to-cart')){
    const id = Number(e.target.dataset.id);
    const prod = products.find(p=>p.id===id);
    const existing = cart.find(c=>c.id===id);
    if(existing) existing.qty++;
    else cart.push({...prod, qty:1});
    updateCartUI();
    cartPanel.classList.add('open');
  }
  if(e.target.matches('#cart-btn')){
    cartPanel.classList.add('open');
  }
  if(e.target.matches('#close-cart')){
    cartPanel.classList.remove('open');
  }
  if(e.target.matches('.decrease')){
    const id = Number(e.target.dataset.id);
    cart = cart.filter(c=>c.id!==id);
    updateCartUI();
  }
  if(e.target.matches('.view')){
    alert('Vista rápida: ' + e.target.closest('.card').querySelector('h3').textContent);
  }
  if(e.target.matches('#checkout-mp')){
    // Simulated checkout flow for Mercado Pago
    if(cart.length === 0){ alert('Tu carrito está vacío'); return; }
    // Build a simple order summary
    const total = cart.reduce((s,i)=>s + i.qty * i.price, 0);
    alert('Simulación: redirigiendo a Mercado Pago. Total: $' + total.toFixed(2) + '\n\n' +
          'Para integrar Mercado Pago real mira README.txt y consigue tus credenciales.');
    // In producción: aquí redirigirías al checkout real de Mercado Pago.
  }
  if(e.target.matches('#checkout-transfer')){
    if(cart.length === 0){ alert('Tu carrito está vacío'); return; }
    // Show bank transfer instructions (placeholder)
    alert('Instrucciones de transferencia:\n\nTitular: SIDERS\nBanco: [TU BANCO]\nCLABE: 000000000000000000\nMonto: Calculado en el carrito');
  }
});

// Contact form handler
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (ev)=>{
  ev.preventDefault();
  alert('Gracias por tu mensaje. Te contactaremos pronto.');
  contactForm.reset();
});

// Init
updateCartUI();
