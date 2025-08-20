import React, { useEffect, useState } from "react";
import {Box, Grid, Typography, Paper, List,
    InputLabel, Select, MenuItem, IconButton, FormControl,
} from "@mui/material";
import { getOrder, getProducts } from "../../API/apiSevice";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState("all");
    const navigate = useNavigate();

    const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};

    useEffect(() => {
        getOrder()
            .then((ordersRes) => {
                getProducts()
                    .then((productsRes) => {
                        LoadData(ordersRes, productsRes);
                    })
                    .catch((err) => {
                        console.error("Lỗi khi lấy products:", err);
                        setLoading(false);
                    });
            })
            .catch((err) => {
                console.error("Lỗi khi lấy orders:", err);
                setLoading(false);
            });
    }, [currentUser.id]);

    function LoadData(ordersRes, productsRes) {
        const userOrders = ordersRes.filter(
            (order) => order.userId === currentUser.id
        );
        setOrders(userOrders);
        setProducts(productsRes);
        setLoading(false);
    }

    function filterOrdersByStatus() {
        return orders.filter((order) => {
            if (statusFilter === "all") return true;
            return order.status === statusFilter;
        });
    }

    function handleStatusChange(e) {
        setStatusFilter(e.target.value);
    }

    function getProductById(productId) {
        return products.find((p) => p.id === productId);
    }

    if (loading) {
        return <Typography sx={{ p: 3 }}>Đang tải dữ liệu...</Typography>;
    }

    return (
        <Box sx={{ px: 3, py: 2 }}>
            <Grid container spacing={2}>
                {/* Nội dung chính bên trái */}
                <Grid item xs={12} md={10}>
                    <Box sx={{ px: 3, py: 2 }}>
                        {/* Bộ lọc trạng thái */}
                        <Box
                            sx={{
                                mb: 3,
                                display: "flex",
                                alignItems: "center",
                                gap: 2,
                                flexWrap: "wrap",
                            }}
                        >
                            <IconButton
                                onClick={() => navigate(-1)}
                                sx={{
                                    color: "primary.main",
                                    "&:hover": {
                                        backgroundColor: "primary.light",
                                        transform: "scale(1.05)",
                                    },
                                    transition: "all 0.3s ease",
                                }}
                            >
                                <ArrowBackIcon />
                                <Typography sx={{ ml: 1 }}>Quay lại</Typography>
                            </IconButton>
                            <FormControl sx={{ minWidth: 200 }}>
                                <InputLabel>Trạng thái</InputLabel>
                                <Select
                                    value={statusFilter}
                                    label="Trạng thái"
                                    onChange={handleStatusChange}
                                >
                                    <MenuItem value="all">Tất cả</MenuItem>
                                    <MenuItem value="pending">Đang xử lý</MenuItem>
                                    <MenuItem value="cancelled">Đã hủy</MenuItem>
                                    <MenuItem value="delivered">Đã giao</MenuItem>
                                </Select>
                            </FormControl>
                        </Box>

                        {/* Tiêu đề */}
                        <Typography variant="h5" gutterBottom>
                            Đơn hàng của {currentUser.name}
                        </Typography>

                        {/* Danh sách đơn hàng */}
                        <List>
                            {filterOrdersByStatus().map((order) => {
                                let statusColor = "text.primary";
                                if (order.status === "pending") statusColor = "blue";
                                else if (order.status === "cancelled") statusColor = "red";
                                else if (order.status === "delivered") statusColor = "green";

                                return (
                                    <Paper
                                        key={order.id}
                                        elevation={2}
                                        sx={{
                                            mb: 2,
                                            p: 2,
                                            borderRadius: 2,
                                            backgroundColor: "#fff",
                                        }}
                                    >
                                        {/* Thông tin đơn hàng */}
                                        <Grid container spacing={1} sx={{ mb: 1 }}>
                                            <Grid item xs={12} sm={6}>
                                                <Typography>
                                                    <strong>Mã đơn:</strong> {order.id}
                                                </Typography>
                                            </Grid>
                                            <Grid item xs={12} sm={6}>
                                                <Typography>
                                                    <strong>Ngày đặt:</strong>{" "}
                                                    {new Date(order.createdAt).toLocaleString()}
                                                </Typography>
                                            </Grid>
                                            <Grid item xs={12}>
                                                <Typography sx={{ color: statusColor }}>
                                                    <strong>Trạng thái:</strong> {order.status}
                                                </Typography>
                                            </Grid>
                                        </Grid>

                                        {/* Danh sách sản phẩm */}
                                        <Box sx={{ pl: 2 }}>
                                            {order.items.map((item, index) => {
                                                const product = getProductById(item.productId);
                                                return (
                                                    <Box
                                                        key={index}
                                                        sx={{
                                                            display: "flex",
                                                            justifyContent: "space-between",
                                                            alignItems: "center",
                                                            py: 1,
                                                            borderBottom: "1px dashed #ccc",
                                                            flexWrap: "wrap",
                                                        }}
                                                    >
                                                        <Typography sx={{ flex: 2 }}>
                                                            {product ? product.name : "Sản phẩm không tồn tại"}
                                                        </Typography>
                                                        <Typography sx={{ flex: 1, textAlign: "right" }}>
                                                            Số lượng: {item.quantity}
                                                        </Typography>
                                                    </Box>
                                                );
                                            })}
                                        </Box>
                                    </Paper>
                                );
                            })}
                        </List>
                    </Box>
                </Grid>

                {/* Sidebar bên phải */}
                <Grid item xs={12} md={2}>
                    <Box
                        sx={{
                            p: 2,
                            borderLeft: "1px solid #ccc",
                            height: "100%",
                            backgroundColor: "#f9f9f9",
                        }}
                    >
                        {/* Bạn có thể thêm thống kê, ghi chú, hoặc nút chức năng tại đây */}
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
}