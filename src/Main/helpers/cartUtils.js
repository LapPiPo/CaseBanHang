// utils/cartUtils.js

export function addToCart(product) {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (!user || !user.id) return;

    const cartKey = `cart_${user.id}`;
    const cart = JSON.parse(localStorage.getItem(cartKey)) || [];

    let updatedCart = [];

    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        for (let i = 0; i < cart.length; i++) {
            const item = cart[i];
            if (item.id === product.id) {
                updatedCart.push({ ...item, quantity: item.quantity + 1 });
            } else {
                updatedCart.push(item);
            }
        }
    } else {
        updatedCart = cart.concat([{ ...product, quantity: 1 }]);
    }

    localStorage.setItem(cartKey, JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));
}