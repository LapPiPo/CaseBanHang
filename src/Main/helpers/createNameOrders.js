// utils.js
import {postOrder} from "../../API/apiSevice";

export function generateOrderId(orderCount, userId, productId) {
    const orderNumber = String(orderCount).padStart(3, "0");
    return `DH-${orderNumber}-${userId}-${productId}`;
}

export function newOrder(product, quantity = 1) {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
        alert("Bạn cần đăng nhập trước khi mua hàng!");
        return;
    }

    if (!product || !product.id) {
        alert("Không thể tạo đơn hàng vì sản phẩm không hợp lệ.");
        return;
    }

    const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const orderCount = storedOrders.length + 1;

    const newOrder = {
        id: generateOrderId(orderCount, currentUser.id, product.id),
        userId: currentUser.id,
        items: [{ productId: product.id, quantity }],
        status: "pending",
        createdAt: new Date().toISOString(),
    };

    postOrder(newOrder)
        .then(() => {
            alert("Đơn hàng của bạn đã được tạo và đang chờ xử lý!");

            // ✅ Cập nhật lại danh sách đơn hàng trong localStorage nếu cần
            storedOrders.push(newOrder);
            localStorage.setItem("orders", JSON.stringify(storedOrders));
        })
        .catch((err) => {
            console.error("Lỗi khi tạo đơn hàng:", err);
            alert("Có lỗi xảy ra khi tạo đơn hàng.");
        });
}