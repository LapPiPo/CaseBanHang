import { useEffect, useState} from 'react';
import {AppBar, Toolbar, Typography, IconButton, Button, Badge, Box,
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {useNavigate} from "react-router-dom";
import { Link } from "react-router-dom";


export default function Header() {
    const [currentUser, setCurrentUser] = useState(null);
    const navigate = useNavigate();

    useEffect(()=>{
        let strUser = localStorage.getItem('currentUser');
        if(strUser){
            setCurrentUser(JSON.parse(strUser));
        }
        else{
            navigate('/');
        }
    },[])

    function handleLogOut(){
        localStorage.removeItem('currentUser');
        setCurrentUser(null);
        navigate('/');
    }

    return (
        <AppBar position="static" color="primary" elevation={2}>
            <Toolbar sx={{ justifyContent: 'space-between' }}>

                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Typography variant="h6" component="div">
                        ShopLap
                    </Typography>
                </Box>


                <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2 }}>
                    <Button color="inherit" component={Link} to="/"> Trang chủ </Button>
                    {/*<Button color="inherit">Sản phẩm</Button>*/}
                    {/*<Button color="inherit">Khuyến mãi</Button>*/}
                    <Button color="inherit">Liên hệ</Button>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <IconButton color="inherit">
                        <Badge badgeContent={3} color="error">
                            <ShoppingCartIcon />
                        </Badge>
                    </IconButton>
                    {!currentUser && (
                        <Button color="inherit" component={Link} to="/login">Đăng Nhập</Button>
                    )}
                    {currentUser && (
                        <>
                            <Typography variant="body1">Xin chào, {currentUser.name}</Typography>
                            <Button onClick={handleLogOut} color="inherit">Đăng Xuất</Button>
                        </>
                    )}
                </Box>
            </Toolbar>
        </AppBar>
    );
};
