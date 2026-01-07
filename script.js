document.addEventListener('DOMContentLoaded',() => {
    const products =[
        {id: 1, name: 'Laptop ', price : 49999.99 },
        {id: 2, name: 'SmartPhone ', price : 21000.00 },
        {id: 3, name: 'HeadPhone ', price : 5999.99 },
        {id: 4, name: 'SmartWatch ', price : 2999.99 },
        {id: 5, name: 'LED TV ', price : 79999.99 }
    ];

    const cart =[];

    const productList = document.getElementById('product-list');
    const cartItems = document.getElementById('cart-item');
    const emptyCartMessage = document.getElementById('empty-cart');
    const cartTotalMessage = document.getElementById('cart-total');
    const totalPriceDisplay = document.getElementById('total-price');
    const checkoutBtn = document.getElementById('checkout-btn');

    products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.classList.add('product');
        productDiv.innerHTML = `
        <span>${product.name} - Rs.${product.price.toFixed(2)}</span>
        <button data-id="${product.id}">Add to Cart</button>
        `;
        productList.appendChild(productDiv);

        //
    });

    productList.addEventListener('click',(e) => {
        if(e.target.tagName === 'BUTTON') {
            const productId =parseInt(e.target.getAttribute('data-id'))
            const product = products.find(p => p.id === productId)
            addToCart(product)
        }
    })

    function addToCart(product) {
        cart.push(product)
        renderCart()
    }

    function renderCart() {
        cartItems.innerHTML = ''
        let totalPrice = 0
        if (cart.length) {
            emptyCartMessage.classList.add('hidden')
            cartTotalMessage.classList.remove('hidden')
            cart.forEach((item) => {
                totalPrice += item.price
                const cartItem = document.createElement('div')
                cartItem.textContent = `${item.name} - Rs.${item.price.toFixed(2)}`
                cartItems.appendChild(cartItem)
            })
            totalPriceDisplay.textContent = totalPrice.toFixed(2)
        } else {
            emptyCartMessage.classList.remove('hidden')
            cartTotalMessage.classList.add('hidden')
        }
    }

    checkoutBtn.addEventListener('click', () => {
        cart.length = 0
        alert('Thank you for your purchase!')
        totalPriceDisplay.textContent = (0).toFixed(2)

        renderCart()
    })

})