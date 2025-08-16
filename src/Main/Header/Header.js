import { useEffect, useState} from 'react';
import {AppBar, Toolbar, Typography, IconButton, Button, Badge, Box,
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {useNavigate} from "react-router-dom";
import { Link } from "react-router-dom";


export default function Header() {
    const [currentUser, setCurrentUser] = useState(null);
    const navigate = useNavigate();
    const [cartCount, setCartCount] = useState(0);

    useEffect(() => {
        const strUser = localStorage.getItem("currentUser");
        if (strUser) {
            const user = JSON.parse(strUser);
            setCurrentUser(user);
            updateCartCount(user.id);
        } else {
            navigate("/");
        }

        function handleCartUpdate() {
            const user = JSON.parse(localStorage.getItem("currentUser"));
            if (user && user.id) {
                updateCartCount(user.id);
            }
        }

        // theo dõi sự kiện cập nhật giỏ hàng
        window.addEventListener("cartUpdated", handleCartUpdate);

        return () => {
            window.removeEventListener("cartUpdated", handleCartUpdate);
        };
    }, []);

    function updateCartCount(userId) {
        const cartKey = `cart_${userId}`;
        const cart = JSON.parse(localStorage.getItem(cartKey)) || [];

        let total = 0;
        for (let i = 0; i < cart.length; i++) {
            total += cart[i].quantity;
        }

        setCartCount(total);
    }

    function handleLogOut(){
        localStorage.removeItem('currentUser');
        setCurrentUser(null);
        navigate('/');
    }

    return (
        <AppBar position="static" color="primary" elevation={2}>
            <Toolbar sx={{ justifyContent: 'space-between' }}>

                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Button color="inherit" component={Link} to="/"> Trang chủ </Button>
                    {currentUser && currentUser.role === 'admin' && (
                        <Button
                            variant="outlined"
                            color="inherit"
                            component={Link}
                            to="/add-product"
                            sx={{borderColor: 'white', color: 'white', '&:hover': {borderColor: 'lightgray', backgroundColor: 'rgba(255,255,255,0.1)',},}}
                        >
                            Thêm sản phẩm
                        </Button>
                    )}

                </Box>



                <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2 }}>

                    {/*<Button color="inherit">Sản phẩm</Button>*/}
                    {/*<Button color="inherit">Khuyến mãi</Button>*/}
                    {/*<Button color="inherit">Liên hệ</Button>*/}
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    {currentUser && (
                        <>
                            <IconButton color="primary" onClick={() => navigate("cart-page/:id")}>
                                <Badge badgeContent={cartCount} color="error">
                                    <ShoppingCartIcon style={{ color: 'black', fontSize: 24 }} />

                                </Badge>
                            </IconButton>

                            <Button onClick={handleLogOut} color="inherit">Đăng Xuất ({currentUser.name})</Button>
                        </> )}

                    {!currentUser && (
                        <Button color="inherit" component={Link} to="/login">Đăng Nhập</Button>
                    )}

                </Box>
            </Toolbar>
        </AppBar>
    );
};
