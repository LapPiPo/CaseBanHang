
import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Link from '@mui/material/Link';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import {useState} from "react";
import {getUser, postUser} from "../../API/apiSevice";
import {useNavigate} from "react-router-dom";
import {Snackbar} from "@mui/joy";


function Copyright(props) {
    return (
        <Typography variant="body2" color="text.secondary" align="center" {...props}>
            {'Copyright © '}
            <Link color="inherit" href="https://mui.com/">
                Your Website
            </Link>{' '}
            {new Date().getFullYear()}
            {'.'}
        </Typography>
    );
}

// TODO remove, this demo shouldn't need to reset the theme.

const defaultTheme = createTheme();

export default function Register() {
    const [users, setUsers] = useState({name:'', username:'',password:'',role:'user'});
    const navigate = useNavigate();

    function handleCreatAccount(e){
        setUsers({...users, [e.target.name]: e.target.value});}

    const handleSubmit = (event) => {
        event.preventDefault();
        if(users.name.trim() ==='' || users.username.trim() === '' || users.password.trim() ==='' ){
            return(alert('không được để trống'));
        }
        getUser().then((usersFromAPI)=>{
            console.log((usersFromAPI));
            const dataUser = Array.isArray((usersFromAPI)) &&
                (usersFromAPI).some(x => x.username.trim().toLowerCase() === users.username.trim().toLowerCase());
            if(dataUser){
              alert('tên người dùng đã tồn tại');
            }
            else{
                postUser(users).then(()=>{
                    alert('tạo tài khoản thành công')
                    navigate('/login');
                })
            }
        })
    };

    return (
        <ThemeProvider theme={defaultTheme}>
            <Container component="main" maxWidth="xs">
                <CssBaseline />
                <Box
                    sx={{
                        marginTop: 8,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}
                >
                    <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
                        <LockOutlinedIcon />
                    </Avatar>
                    <Typography component="h1" variant="h5">
                        Đăng Ký
                    </Typography>
                    <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 3 }}>
                        <Grid container spacing={2}>
                            <Grid item xs={12}>
                                <TextField
                                    autoComplete="given-name"
                                    value={users.name}
                                    name="name"
                                    onChange={handleCreatAccount}
                                    required
                                    fullWidth
                                    label="Tên"
                                    autoFocus
                                />
                            </Grid>

                            <Grid item xs={12}>
                                <TextField
                                    required
                                    fullWidth
                                    value={users.username}
                                    onChange={handleCreatAccount}
                                    name="username"
                                    id="username"
                                    label="Tên đăng nhập"
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    required
                                    fullWidth
                                    value={users.password}
                                    onChange={handleCreatAccount}
                                    name="password"
                                    label="Password"
                                    type="password"
                                    id="password"
                                    autoComplete="new-password"
                                />
                            </Grid>

                        </Grid>
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            sx={{ mt: 3, mb: 2 }}
                        >
                            Sign Up
                        </Button>
                        <Grid container justifyContent="flex-end">
                            <Grid item>
                                <Link href={'login'} variant="body2">
                                    Bạn đã có tài khoản? Đăng nhập
                                </Link>
                            </Grid>
                        </Grid>

                    </Box>
                </Box>
                <Copyright sx={{ mt: 5 }} />
            </Container>
        </ThemeProvider>

    );
}