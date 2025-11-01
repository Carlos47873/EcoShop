const productsEl = document.getElementById('products')
const cartToggle = document.getElementById('cart-toggle')
const cartEl = document.getElementById('cart')
const cartItemsEl = document.getElementById('cart-items')
const cartCountEl = document.getElementById('cart-count')
const cartTotalEl = document.getElementById('cart-total')
const clearCartBtn = document.getElementById('clear-cart')

let products = []
let cart = JSON.parse(localStorage.getItem('ecoshop_cart') || '[]')

function formatPrice(n){return Number(n).toFixed(2)}

function renderProducts(){
  productsEl.innerHTML = ''
  products.forEach(p=>{
    const card = document.createElement('article')
    card.className = 'product'
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p class="price">$${formatPrice(p.price)}</p>
      <button class="btn" data-id="${p.id}">Añadir</button>
    `
    productsEl.appendChild(card)
  })
}

function renderCart(){
  cartItemsEl.innerHTML = ''
  let total = 0
  cart.forEach(item=>{
    const li = document.createElement('li')
    li.textContent = `${item.name} x${item.qty} `
    const span = document.createElement('span')
    span.textContent = `$${formatPrice(item.qty * item.price)}`
    li.appendChild(span)
    cartItemsEl.appendChild(li)
    total += item.qty * item.price
  })
  cartCountEl.textContent = cart.reduce((s,i)=>s+i.qty,0)
  cartTotalEl.textContent = formatPrice(total)
  localStorage.setItem('ecoshop_cart', JSON.stringify(cart))
}

function addToCart(id){
  const p = products.find(x=>x.id===id)
  if(!p) return
  const existing = cart.find(c=>c.id===id)
  if(existing){ existing.qty += 1 } else { cart.push({id:p.id,name:p.name,price:p.price,qty:1}) }
  renderCart()
}

cartToggle.addEventListener('click', ()=>{
  cartEl.classList.toggle('open')
})

clearCartBtn.addEventListener('click', ()=>{ cart = []; renderCart() })

productsEl.addEventListener('click', e=>{
  if(e.target.matches('.btn')){
    const id = Number(e.target.dataset.id)
    addToCart(id)
  }
})

// Try load products.json; if fails, use inline fallback
fetch('./products.json')
  .then(r=>r.json())
  .then(data=>{ products = data; renderProducts(); renderCart() })
  .catch(err=>{
    console.warn('No se pudo cargar products.json, usando fallback', err)
    products = [
      {id:1,name:'Producto A',price:1.5,image:'https://via.placeholder.com/300x200?text=A'},
      {id:2,name:'Producto B',price:2.0,image:'https://via.placeholder.com/300x200?text=B'}
    ]
    renderProducts(); renderCart()
  })