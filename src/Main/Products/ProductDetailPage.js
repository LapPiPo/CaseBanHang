import {
    Box, Typography, Button, Paper, IconButton, Alert,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {Link, useNavigate, useParams} from "react-router-dom";
import { useState, useEffect } from "react";
import {getProducts} from "../../API/apiSevice";
import {addToCart} from "../helpers/cartUtils";
import NotiDeleteAction from "../helpers/notiDeleteAction";

export default function ProductDetailPage() {
        const { id } = useParams();
        const navigate = useNavigate();
        const [product, setProduct] = useState(null);
        const [currentUser, setCurrentUser] = useState(null);


    useEffect(() => {
            getProducts().then(data => {
                const found = data.find((p) => String(p.id) === String(id));
                setProduct(found);
                const strUser = localStorage.getItem("currentUser");
                if (strUser) {
                    setCurrentUser(JSON.parse(strUser));
                }
            });
        }, [id]);

        if (!product) {
            return (
                <Box sx={{ px: "20%", py: 4 }}>
                    <Typography variant="h6">Không tìm thấy sản phẩm.</Typography>
                    <Button onClick={() => navigate(-1)}>Quay lại</Button>
                </Box>
            );
        }

        return (
            <Box sx={{ px: "20%", py: 4, position: "relative" }}>
                {/* Nút quay lại */}
                <IconButton
                    onClick={() => navigate(-1)}
                    sx={{color: "primary.main", "&:hover": {backgroundColor: "primary.light", transform: "scale(1.05)",}, transition: "all 0.3s ease",}}>
                    <ArrowBackIcon />
                    <Typography sx={{ ml: 1 }}>Quay lại</Typography>
                </IconButton>

                <Paper elevation={3} sx={{ display: "flex", gap: 4, p: 4 }}>
                    {/* Ảnh sản phẩm */}
                    <Box sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                        <img
                            src={product.image}
                            alt={product.name}
                            style={{ maxWidth: "100%", maxHeight: 300, objectFit: "contain" }}
                        />
                        <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
                            {!currentUser && (
                                <Alert severity="warning" sx={{ mt: 2 }}>
                                    Bạn cần{" "}
                                    <Link to="/login" style={{ fontWeight: "bold", textDecoration: "underline", color: "blue" }}>  đăng nhập
                                     </Link>{" "} để mua hàng.
                                </Alert>
                            )}
                            {currentUser?.role === "user" && (
                                <>
                                    <Button variant="contained" color="primary">
                                        Mua ngay
                                    </Button>
                                    <Button variant="outlined" color="primary"  onClick={() => addToCart(product)}>
                                        Thêm vào giỏ
                                    </Button>
                                </>
                            )}

                            {currentUser?.role === "admin" && (
                                <>
                                    <Button  component={Link} to={`/edit-product/${product.id}`} variant="contained" color="warning">
                                        Sửa
                                    </Button>
                                    <NotiDeleteAction productId={product.id} onDeleted={() => navigate(-1)}
                                        />
                                </>
                            )}
                        </Box>
                    </Box>

                    {/* Thông tin sản phẩm */}
                    <Box sx={{ flex: 1 }}>
                        <Typography variant="h5" fontWeight={600} gutterBottom>
                            {product.name}
                        </Typography>

                        <Typography variant="body1" gutterBottom>
                            {product.description}
                        </Typography>

                        <Typography variant="h6" color="error" gutterBottom>
                            Giá: {product.price.toLocaleString()} đ
                        </Typography>

                        <Typography variant="body2" gutterBottom>
                            Số lượng còn: {product.stock}
                        </Typography>

                    </Box>
                </Paper>
            </Box>
        );
    }
