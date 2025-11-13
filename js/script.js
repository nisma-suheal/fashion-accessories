// Header
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('header nav');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// back to top
let backTop = document.getElementById('back-to-top');

window.onscroll = () => {
    if(scrollY > 300){
        backTop.style.opacity = '1';
    }else{
        backTop.style.opacity = '0';
    }
}

backTop.addEventListener("click", function(){
    window.scroll({
        top:0,
        behavior:"smooth",
    })
})

// Modal
const modal = document.getElementById("productModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const closeBtn = document.querySelector(".modal .close");

document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
       if(e.target.tagName.toLowerCase() === 'button') return;
        const img = card.querySelector('img').src;
        const title = card.querySelector('h3').textContent;
        const desc = card.querySelector('p').textContent;

        modalImg.src = img;
        modalTitle.textContent = title;
        modalDesc.textContent = desc;

        modal.style.display = 'block';
    });
});

closeBtn.onclick = () => {
    modal.style.display = 'none';
}

window.onclick = (e) => {
    if(e.target === modal) modal.style.display = 'none';
}


const cartIcon = document.querySelector('.cart-icon');
const cartBox = document.getElementById('cartBox');
const cartItemsContainer = cartBox.querySelector('.cart-box-items');
const cartCountEl = document.querySelector('.cart-count');
const emptyCartMsg = cartBox.querySelector('.cart-box-empty');
const cartCloseBtn = cartBox.querySelector('.cart-box-close');

const productModalEl = document.getElementById("productModal");
const productModalImg = document.getElementById("modalImg");
const productModalTitle = document.getElementById("modalTitle");
const productModalDesc = document.getElementById("modalDesc");
const productModalClose = productModalEl.querySelector(".close");
const productAddToCartBtn = document.getElementById("addToCartBtn");

let cart = JSON.parse(localStorage.getItem('cart')) || [];
cartCountEl.textContent = cart.length;
renderCart();

cartIcon.addEventListener('click', e => {
  e.stopPropagation();
  renderCart();
  cartBox.style.display = 'flex';
});

cartCloseBtn.addEventListener('click', () => cartBox.style.display = 'none');
window.addEventListener('click', e => {
  if (e.target === cartBox) cartBox.style.display = 'none';
});

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function addProductToCart(img, title, desc) {
  cart.push({ img, title, desc });
  cartCountEl.textContent = cart.length;
  saveCart();
  renderCart();
}

function renderCart() {
  cartItemsContainer.innerHTML = '';
  if (cart.length === 0) {
    emptyCartMsg.style.display = 'block';
  } else {
    emptyCartMsg.style.display = 'none';
    cart.forEach((item, index) => {
      const div = document.createElement('div');
      div.classList.add('cart-box-item');
      div.innerHTML = `
        <div class="item-info">
          <img src="${item.img}" alt="${item.title}">
          <div>
            <h4>${item.title}</h4>
            <p>${item.desc}</p>
          </div>
        </div>
        <button class="cart-box-remove" data-index="${index}">
           <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
             <line x1="18" y1="6" x2="6" y2="18"/>
             <line x1="6" y1="6" x2="18" y2="18"/>
           </svg>
        </button>
      `;
      cartItemsContainer.appendChild(div);
    });

    document.querySelectorAll('.cart-box-remove').forEach(btn => {
      btn.addEventListener('click', e => {
        const index = btn.dataset.index;
        cart.splice(index, 1);
        cartCountEl.textContent = cart.length;
        saveCart(); 
        renderCart();
      });
    });
  }
}

document.querySelectorAll('.product-card button').forEach(btn => {
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const card = e.target.closest('.product-card');
    const img = card.querySelector('img').src;
    const title = card.querySelector('h3').textContent;
    const desc = card.querySelector('p').textContent;
    addProductToCart(img, title, desc);
  });
});

document.querySelectorAll('.featured-card button').forEach(btn => {
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const card = e.target.closest('.featured-card');
    const img = card.querySelector('img').src;
    const title = card.querySelector('h3').textContent;
    const desc = card.querySelector('.featured-info p')?.textContent || 'منتج مميز من مجموعتنا الفاخرة';
    addProductToCart(img, title, desc);
  });
});

document.querySelectorAll('.product-card img').forEach(img => {
  img.addEventListener('click', e => {
    const card = img.closest('.product-card');
    productModalImg.src = img.src;
    productModalTitle.textContent = card.querySelector('h3').textContent;
    productModalDesc.textContent = card.querySelector('p').textContent;
    productModalEl.style.display = 'block';
  });
});

productModalClose.addEventListener('click', () => productModalEl.style.display = 'none');
window.addEventListener('click', e => {
  if (e.target === productModalEl) productModalEl.style.display = 'none';
});

productAddToCartBtn.addEventListener('click', () => {
  addProductToCart(productModalImg.src, productModalTitle.textContent, productModalDesc.textContent);
});


// Hero
const canvas = document.getElementById('heroCanvas');
const ctx = canvas.getContext('2d');

let width = canvas.width = canvas.offsetWidth;
let height = canvas.height = canvas.offsetHeight;

window.addEventListener('resize', () => {
  width = canvas.width = canvas.offsetWidth;
  height = canvas.height = canvas.offsetHeight;
});

let mouse = { x: width / 2, y: height / 2 };
let isMoving = false;
let fadeTimeout = null;

document.querySelector('.hero').addEventListener('mousemove', (e) => {
  const rect = canvas.getBoundingClientRect();
  mouse.x = e.clientX - rect.left;
  mouse.y = e.clientY - rect.top;
  isMoving = true;
  canvas.style.opacity = 1;

  clearTimeout(fadeTimeout);
  fadeTimeout = setTimeout(() => {
    isMoving = false;
  }, 1000);
});

let t = 0;

function animate() {
  ctx.clearRect(0, 0, width, height);

  if (isMoving) {
    const gradient = ctx.createLinearGradient(
      mouse.x - 200, mouse.y - 200,
      mouse.x + 200, mouse.y + 200
    );

    gradient.addColorStop(0, 'rgba(245,179,92,0.08)');
    gradient.addColorStop(0.5 + Math.sin(t) * 0.2, 'rgba(230,162,60,0.25)');
    gradient.addColorStop(1, 'rgba(245,179,92,0.08)');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  } else {
    canvas.style.opacity = 0;
  }

  t += 0.02;
  requestAnimationFrame(animate);
}

animate();
