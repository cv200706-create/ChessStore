const cart = [];
const cartButton = document.getElementById('cartButton');
const cartPanel = document.getElementById('cartPanel');
const overlay = document.getElementById('overlay');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');

function renderCart() {
  cartCount.textContent = cart.length;
  if (cart.length === 0) {
    cartItems.textContent = 'Корзина пока пуста.';
  } else {
    cartItems.innerHTML = cart.map((item, index) =>
      `<div class="cart-row"><span>${item.name}</span><span>${item.price} BYN <button onclick="removeItem(${index})" aria-label="Удалить">×</button></span></div>`
    ).join('');
  }
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = `${total} BYN`;
}
function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}
function openCart() {
  cartPanel.classList.add('open');
  overlay.classList.add('show');
}
function closeCart() {
  cartPanel.classList.remove('open');
  overlay.classList.remove('show');
}
document.querySelectorAll('.add-button').forEach(button => {
  button.addEventListener('click', () => {
    cart.push({ name: button.dataset.name, price: Number(button.dataset.price) });
    renderCart();
    openCart();
  });
});
cartButton.addEventListener('click', openCart);
document.getElementById('closeCart').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);
renderCart();