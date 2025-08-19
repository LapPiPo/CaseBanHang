import React, { useEffect, useState } from "react";
import {
    Box, Grid, Typography, Paper,
    List, ListItem, InputLabel, Select, MenuItem, IconButton,
} from "@mui/material";
import { getOrder, getProducts } from "../../API/apiSevice";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {Navigate, useNavigate} from "react-router-dom";

export default function OrdersAdmin() {
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState("all");
    const navigate = useNavigate();
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));



    useEffect(() => {
        if (!currentUser || currentUser.role !== "admin") {
            return <Navigate to="/" />;
        }
        Promise.all([getOrder(), getProducts()])
            .then(([ordersRes, productsRes]) => {
                setOrders(ordersRes);
                setProducts(productsRes);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Lỗi khi tải dữ liệu:", err);
                setLoading(false);
            });
    }, []);

    function filterOrdersByStatus() {
        return orders.filter((order) => {
            if (statusFilter === "all") return true;
            return order.status === statusFilter;
        });
    }

    function handle(e) {
        setStatusFilter(e.target.value);
    }

    function getProductName(productId) {
        const product = products.find((p) => p.id === productId);
        if (product) {
            return product.name;
        } else {
            return "Sản phẩm không tồn tại";
        }
    }


    if (loading) {
        return <Typography sx={{ p: 3 }}>Đang tải dữ liệu...</Typography>;
    }


    return (
        <Box sx={{ px: 3, py: 2 }}>
            <IconButton
                onClick={() => navigate(-1)}
                sx={{color: "primary.main", "&:hover": {backgroundColor: "primary.light", transform: "scale(1.05)",}, transition: "all 0.3s ease",}}>
                <ArrowBackIcon />
                <Typography sx={{ ml: 1 }}>Quay lại</Typography>
            </IconButton>
            <Typography variant="h5" gutterBottom>
                Đơn hàng của {currentUser.name}
            </Typography>
            <Grid container spacing={2}>
                <Grid item xs={12} md={2}>
                    <Paper sx={{ p: 2, }}>
                        <InputLabel>Trạng thái</InputLabel>
                        <Select
                            value={statusFilter}
                            label="Trạng thái"
                            onChange={handle}
                        >
                            <MenuItem value="all">Tất cả</MenuItem>
                            <MenuItem value="pending">Đang xử lý</MenuItem>
                            <MenuItem value="cancelled">Đã hủy</MenuItem>
                            <MenuItem value="delivered">Đã giao</MenuItem>
                        </Select>
                    </Paper>
                </Grid>

                {/* Main giữa */}
                <Grid item xs={12} md={8}>
                    <List>
                        {filterOrdersByStatus(orders).map((order) => (
                            <React.Fragment key={order.id}>
                                <ListItem
                                    sx={{display: "flex", flexDirection: "column", alignItems: "flex-start", border: "1px solid #ddd", borderRadius: 2, mb: 2, p: 2,
                                    }}
                                >
                                    <Typography variant="subtitle1" fontWeight={600}>
                                        Mã đơn: {order.id}
                                    </Typography>
                                    <Typography variant="body2">
                                        Trạng thái: {order.status}
                                    </Typography>
                                    <Typography variant="body2">
                                        Ngày đặt: {new Date(order.createdAt).toLocaleString()}
                                    </Typography>
                                    <Typography variant="body2" sx={{ mt: 1 }}>
                                        Sản phẩm:
                                    </Typography>
                                    <ul style={{ margin: 0, paddingLeft: 16 }}>
                                        {order.items.map((item) => (
                                            <li key={item.productId}>
                                                {getProductName(item.productId)} - SL: {item.quantity}
                                            </li>
                                        ))}
                                    </ul>
                                </ListItem>
                            </React.Fragment>
                        ))}
                    </List>
                </Grid>

                {/* Sidebar phải */}
                <Grid item xs={12} md={2}>

                </Grid>
            </Grid>
        </Box>
    );
}