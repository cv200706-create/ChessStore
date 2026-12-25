const cart = [];

const cartButton = document.getElementById('cartButton');
const cartPanel = document.getElementById('cartPanel');
const overlay = document.getElementById('overlay');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');

function renderCart() {
    cartCount.textContent = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    if (cart.length === 0) {
        cartItems.textContent = 'Корзина пока пуста.';
    } else {
        cartItems.innerHTML = cart.map((item, index) =>
            `<div class="cart-row">
                <span>${item.name} × ${item.quantity}</span>
                <span>${item.price * item.quantity} BYN</span>
                <button onclick="removeItem(${index})">Удалить</button>
            </div>`
        ).join('');
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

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
        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        renderCart();
        openCart();
    });
});

cartButton.addEventListener('click', openCart);
document.getElementById('closeCart').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);

renderCart();
