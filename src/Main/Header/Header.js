import {Component, useEffect, useState} from 'react';
import {AppBar, Toolbar, Typography, IconButton, Button, Badge, Box,
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import MenuIcon from '@mui/icons-material/Menu';
import {useNavigate} from "react-router-dom";
import { Link } from "react-router-dom";


export default function Header() {
    const [currentUser, setCurrentUser] = useState(null);
    const navigate = useNavigate();

    useEffect(()=>{
        let struser = localStorage.getItem('currentUser');
        if(struser){
            setCurrentUser(JSON.parse(struser));
        }
        else{
            navigate('/login');
        }
    },[])

    function handleLogOut(){
        localStorage.removeItem('currentUser');
        navigate('/login');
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
                    <Button color="inherit"> <Link to='/'>Trang chủ</Link> </Button>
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
                    <Button color="inherit">Đăng nhập</Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
};
