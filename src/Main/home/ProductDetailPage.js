import {
    Box, Typography, Button, Paper, IconButton, Alert, List, ListItem, ListItemButton, ListItemText, Collapse,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {Link, useNavigate, useParams} from "react-router-dom";
import { useState, useEffect } from "react";
import {getProducts, postOrder} from "../../API/apiSevice";
import {addToCart} from "../helpers/cartUtils";
import NotiDeleteAction from "../helpers/notiDeleteAction";
import { v4 as uuidv4 } from "uuid"

import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Grid from "@mui/material/Grid";

export default function ProductDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [currentUser, setCurrentUser] = useState(null);
    const [expanded, setExpanded] = useState(false);

    useEffect(() => {
        getProducts().then((data) => {
            const found = data.find((p) => String(p.id) === String(id));
            setProduct(found);

            const strUser = localStorage.getItem("currentUser");
            if (strUser) {
                setCurrentUser(JSON.parse(strUser));
            }
        });
    }, [id]);

    function newOrder(product) {
        if (!currentUser) {
            alert("Bạn cần đăng nhập trước khi mua hàng!");
            return;
        }

        if (!product || !product.id) {
            alert("Không thể tạo đơn hàng vì sản phẩm không hợp lệ.");
            return;
        }

        const newOrder = {
            id: uuidv4(), // ✅ ID duy nhất
            userId: currentUser.id,
            items: [{ productId: product.id, quantity: 1 }],
            status: "pending",
            createdAt: new Date().toISOString(),
        };

        postOrder(newOrder)
            .then(() => {
                alert("Đơn hàng của bạn đã được tạo và đang chờ xử lý!");
            })
            .catch((err) => {
                console.error("Lỗi khi tạo đơn hàng:", err);
                alert("Có lỗi xảy ra khi tạo đơn hàng.");
            });
    }

    if (!product) {
        return (
            <Box sx={{ px: "20%", py: 4 }}>
                <Typography variant="h6">Không tìm thấy sản phẩm.</Typography>
                <Button onClick={() => navigate(-1)}>Quay lại</Button>
            </Box>
        );
    }

    return (
        <Box sx={{ px: 3, py: 4 }}>
            <Grid container spacing={2}>
                {/* Sidebar trái */}
                <Grid item xs={12} md={2}>
                    <Box
                        sx={{
                            height: "100%",
                            backgroundColor: "#f5f5f5",
                            p: 2,
                            borderRight: "1px solid #ccc",
                        }}
                    >
                        {/* Bạn có thể thêm nội dung sidebar trái ở đây */}
                    </Box>
                </Grid>

                {/* Nội dung chính */}
                <Grid item xs={12} md={8}>
                    <Box sx={{ position: "relative" }}>
                        {/* Nút quay lại */}
                        <IconButton
                            onClick={() => navigate(-1)}
                            sx={{
                                color: "primary.main",
                                "&:hover": {
                                    backgroundColor: "primary.light",
                                    transform: "scale(1.05)",
                                },
                                transition: "all 0.3s ease",
                                mb: 2,
                            }}
                        >
                            <ArrowBackIcon />
                            <Typography sx={{ ml: 1 }}>Quay lại</Typography>
                        </IconButton>

                        <Paper elevation={3} sx={{ display: "flex", gap: 4, p: 4, flexWrap: "wrap" }}>
                            {/* Ảnh sản phẩm */}
                            <Box
                                sx={{
                                    flex: 1,
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    minWidth: 250,
                                }}
                            >
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    style={{
                                        maxWidth: "100%",
                                        maxHeight: 300,
                                        objectFit: "contain",
                                    }}
                                />
                                <Box sx={{ display: "flex", gap: 2, mt: 2, flexWrap: "wrap" }}>
                                    {!currentUser && (
                                        <Alert severity="warning" sx={{ mt: 2 }}>
                                            Bạn cần{" "}
                                            <Link
                                                to="/login"
                                                style={{
                                                    fontWeight: "bold",
                                                    textDecoration: "underline",
                                                    color: "blue",
                                                }}
                                            >
                                                đăng nhập
                                            </Link>{" "}
                                            để mua hàng.
                                        </Alert>
                                    )}
                                    {currentUser?.role === "user" && (
                                        <>
                                            <Button
                                                onClick={() => newOrder(product)}
                                                variant="contained"
                                                color="primary"
                                            >
                                                Mua ngay
                                            </Button>
                                            <Button
                                                variant="outlined"
                                                color="primary"
                                                onClick={() => addToCart(product)}
                                            >
                                                Thêm vào giỏ
                                            </Button>
                                        </>
                                    )}
                                    {currentUser?.role === "admin" && (
                                        <>
                                            <Button
                                                component={Link}
                                                to={`/edit-product/${product.id}`}
                                                variant="contained"
                                                color="warning"
                                            >
                                                Sửa
                                            </Button>
                                            <NotiDeleteAction
                                                productId={product.id}
                                                onDeleted={() => navigate(-1)}
                                            />
                                        </>
                                    )}
                                </Box>
                            </Box>

                            {/* Thông tin sản phẩm */}
                            <Box sx={{ flex: 1, minWidth: 250 }}>
                                <Typography variant="h5" fontWeight={600} gutterBottom>
                                    {product.name}
                                </Typography>

                                <Typography variant="body1" gutterBottom>
                                    {product.description}
                                </Typography>

                                <Typography variant="h6" color="error" gutterBottom>
                                    Giá: {Number(product.price).toLocaleString()} đ
                                </Typography>

                                <Typography variant="body2" gutterBottom>
                                    Số lượng còn: {product.stock}
                                </Typography>
                            </Box>
                        </Paper>
                    </Box>
                </Grid>

                {/* Sidebar phải */}
                <Grid item xs={12} md={2}>
                    <Box sx={{height: "100%", backgroundColor: "#f5f5f5", p: 2, borderLeft: "1px solid #ccc",}}>
                        <ListItem disablePadding>
                            <ListItemButton onClick={() => setExpanded(expanded === "user" ? null : "user")}>
                                <ListItemText primary="Thông tin khách hàng" />
                                <IconButton edge="end">
                                    {expanded === "user" ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                                </IconButton>
                            </ListItemButton>
                        </ListItem>

                        <Collapse in={expanded === "user"} timeout="auto" unmountOnExit>
                            <List component="div" disablePadding dense>
                                <ListItem disablePadding>
                                    <ListItemButton component={Link} to={`/edit-user/${currentUser.id}`}>
                                        <ListItemText primary="Chỉnh sửa thông tin cá nhân" />
                                    </ListItemButton>
                                </ListItem>
                                <ListItem disablePadding>
                                    <ListItemButton component={Link} to={`/edit-info/${currentUser.id}`}>
                                        <ListItemText primary="Thông tin địa chỉ" />
                                    </ListItemButton>
                                </ListItem>
                                <ListItem disablePadding>
                                    <ListItemButton component={Link}  to={`/orders-user/${currentUser.id}`}>

                                        <ListItemText primary="Thông tin đơn hàng" />
                                    </ListItemButton>
                                </ListItem>
                            </List>
                        </Collapse>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
}

