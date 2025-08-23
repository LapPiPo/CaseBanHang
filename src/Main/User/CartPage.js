import { useEffect, useState } from "react";
import {Typography, Card, CardContent, CardMedia, Button, IconButton, Box} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {useNavigate} from "react-router-dom";
import Grid from "@mui/material/Grid";
import {newOrder} from "../helpers/createNameOrders";

export default function CartPage() {
    const [cartItems, setCartItems] = useState([]);
    const navigate = useNavigate();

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

        const updatedCart = cart.filter(item => item.id !== id); //xóa
        localStorage.setItem(cartKey, JSON.stringify(updatedCart)); //ghi đè
        setCartItems(updatedCart);

        window.dispatchEvent(new Event("cartUpdated")); // cập nhật Header
    }
    function handleOrder(item, quantity) {
        newOrder(item, quantity);
        deletedCart(item.id);
    }
    return (
        <Box sx={{ px: "5%", py: 4 }}>
            <Grid container spacing={2}>
                {/* Bên trái: nút quay lại */}
                <Grid item xs={12} md={2}>
                    <IconButton
                        onClick={() => navigate(-1)}
                        sx={{color: "primary.main", "&:hover": {backgroundColor: "primary.light", transform: "scale(1.05)",}, transition: "all 0.3s ease",
                        }}
                    >
                        <ArrowBackIcon />
                        <Typography sx={{ ml: 1 }}>Quay lại</Typography>
                    </IconButton>
                </Grid>

                {/* Giữa: nội dung giỏ hàng */}
                <Grid item xs={12} md={8}>
                    <Typography variant="h4" gutterBottom>
                        Giỏ hàng của bạn
                    </Typography>
                    {cartItems.length === 0 ? (
                        <Typography>Giỏ hàng đang trống.</Typography>
                    ) : (
                        cartItems.map(item => (
                            <Card key={item.id} sx={{ display: "flex", mb: 2 }}>
                                <CardMedia
                                    component="img"
                                    image={item.image}
                                    alt={item.name}
                                    sx={{ width: 150 }}
                                />
                                <CardContent sx={{ flex: 1 }}>
                                    <Typography variant="h6">{item.name}</Typography>
                                    <Typography>Số lượng: {item.quantity}</Typography>
                                    <Typography>Giá: {item.price}₫</Typography>

                                    <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
                                        <Button onClick={() => deletedCart(item.id)}
                                            variant="outlined" color="secondary" sx={{"&:hover": {backgroundColor: "secondary.light", transform: "scale(1.05)",}, transition: "all 0.3s ease",}}>
                                            Xóa khỏi giỏ
                                        </Button>

                                        <Button onClick={() => handleOrder(item, item.quantity)}
                                            variant="outlined" sx={{"&:hover": {backgroundColor: "secondary.light", transform: "scale(1.05)",}, transition: "all 0.3s ease",}} color="secondary">
                                            Đặt Hàng
                                        </Button>
                                    </Box>
                                </CardContent>
                            </Card>
                        ))
                    )}
                </Grid>

                {/* Bên phải: để trống */}
                <Grid item xs={12} md={2}>

                </Grid>
            </Grid>
        </Box>
    );
}
