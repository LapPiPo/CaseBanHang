import { useEffect, useState } from "react";
import { Typography, Card, CardContent, CardMedia, Button } from "@mui/material";
import {deleteProducts} from "../../API/apiSevice";

export default function CartPage() {
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("currentUser"));
        if (!user || !user.id) return;

        const cartKey = `cart_${user.id}`;
        const cart = JSON.parse(localStorage.getItem(cartKey)) || [];
        setCartItems(cart);
    }, []);

    function deletedCart(id) {
        const user = JSON.parse(localStorage.getItem("currentUser"));
        const cartKey = `cart_${user.id}`;
        const cart = JSON.parse(localStorage.getItem(cartKey)) || [];

        const updatedCart = cart.filter(item => item.id !== id);
        localStorage.setItem(cartKey, JSON.stringify(updatedCart));
        setCartItems(updatedCart);

        window.dispatchEvent(new Event("cartUpdated")); // cập nhật Header
    }



    return (
        <div>
            <Typography variant="h4" gutterBottom>Giỏ hàng của bạn</Typography>
            {cartItems.length === 0 ? (
                <Typography>Giỏ hàng đang trống.</Typography>
            ) : (
                cartItems.map(item => (
                    <Card key={item.id} style={{ display: "flex", marginBottom: 16 }}>
                        <CardMedia
                            component="img"
                            image={item.image}
                            alt={item.name}
                            style={{ width: 150 }}
                        />
                        <CardContent style={{ flex: 1 }}>
                            <Typography variant="h6">{item.name}</Typography>
                            <Typography>Số lượng: {item.quantity}</Typography>
                            <Typography>Giá: {item.price}₫</Typography>
                            <Button onClick={()=>deletedCart(item.id)} variant="outlined" color="secondary">Xóa khỏi giỏ</Button>
                            <Button variant="outlined" color="secondary"> Đặt Hàng </Button>
                        </CardContent>
                    </Card>
                ))
            )}
        </div>
    );
}