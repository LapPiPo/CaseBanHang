import {
    Card, CardMedia, CardContent, Typography, CardActions, Button
    } from '@mui/material';
import { Divider, Stack} from "@mui/joy";
import {useEffect, useState} from "react";
import {deleteProducts, getProducts} from "../../API/apiSevice";
import Grid from "@mui/material/Grid";
import {addToCart} from "../helpers/cartUtils";
import NotiDeleteAction from "../helpers/notiDeleteAction";
import {Link} from "react-router-dom";


export default function ListProducts(){

    const [products, setProducts] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);

    function loadProduct() {
        getProducts().then(products =>
            setProducts(products));
    }

    useEffect(()=> {
        loadProduct();
        const user = JSON.parse(localStorage.getItem("currentUser"));
        console.log("Current user từ localStorage:", user)
        if (user) {
            setCurrentUser(user);
        }
    }, []);




    return (
            <Grid container spacing={3} padding={3}>
                {products.map((product) => (
                    <Grid item xs={12} sm={6} md={4}  key={product.id}>
                        <Card sx={{borderRadius: 4, boxShadow: 2, transition: 'transform 0.3s', '&:hover': {transform: 'scale(1.03)',
                                },
                            }}
                        >
                            <CardMedia
                                component="img"
                                height="200"
                                image={product.image}
                                alt={product.name}
                                sx={{ objectFit: "contain", backgroundColor: "#fff" }}

                            />
                            <CardContent>
                                <Typography variant="h6" fontWeight={700} gutterBottom color="primary"
                                >{product.name}
                                </Typography>

                                <Divider sx={{ my: 1 }} />

                                <Typography variant="body1" fontWeight={600} color="error" gutterBottom>
                                    Giá: {product.price.toLocaleString()} đ
                                </Typography>

                                <Typography variant="body2" color="text.secondary" gutterBottom>
                                    Số lượng: {product.stock}
                                </Typography>

                                <Typography variant="body2" color="text.secondary" sx={{ fontStyle: "italic" }}>
                                    {product.description || "Chưa có mô tả"}
                                </Typography>
                            </CardContent>
                            <CardActions>
                                <Stack direction="row" spacing={1}>
                                    <Button  component={Link} to={`/detail-product/${product.id}`} size="small" variant="outlined" color="info">Chi tiết</Button>

                                    {currentUser && currentUser.role === "user" && (
                                    <Button size="small" variant="contained" color="primary"  onClick={() => addToCart(product)}
                                    >Thêm vào giỏ</Button>
                                    )}

                                    {currentUser && currentUser.role === "admin" && (
                                        <>
                                    <Button size="small" variant="outlined" color="warning">Sửa</Button>
                                     <NotiDeleteAction productId={product.id} onDeleted={loadProduct}
                                            />
                                        </>
                                    )}
                                </Stack>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>
    );
}
