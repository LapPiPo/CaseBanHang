export function addToCart(product, quantity = 1) {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (!user || !user.id) return;

    const cartKey = `cart_${user.id}`;
    const cart = JSON.parse(localStorage.getItem(cartKey)) || [];

    let updatedCart = [];

    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        updatedCart = cart.map(item =>
            item.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
        );
    } else {
        updatedCart = cart.concat([{ ...product, quantity }]);
    }

    localStorage.setItem(cartKey, JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));
}