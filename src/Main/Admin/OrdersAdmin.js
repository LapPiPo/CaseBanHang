import React, { useEffect, useState } from "react";
import {
    Box, Grid, Typography, Paper, InputLabel, Select, MenuItem, IconButton,
} from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import {deleteOrder, getOrder, getProducts, getUser} from "../../API/apiSevice";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {Navigate, useNavigate} from "react-router-dom";
import TextField from "@mui/material/TextField";

export default function OrdersAdmin() {
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState("all");
    const navigate = useNavigate();
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const [users, setUsers] = useState([]);
    const [searchName, setSearchName] = useState("");



    useEffect(() => {
        if (!currentUser || currentUser.role !== "admin") {
            return <Navigate to="/" />;
        }

        Promise.all([getOrder(), getProducts(), getUser()])
            .then(([ordersRes, productsRes, usersRes]) => {
                setOrders(ordersRes);
                setProducts(productsRes);
                setUsers(usersRes);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Lỗi khi tải dữ liệu:", err);
                setLoading(false);
            });
    }, []);

    function handle(e) {
        setStatusFilter(e.target.value);
    }

    function filterOrdersByStatus() {
        return orders.filter((order) => {
            const user = users.find((u) => u.id === order.userId);
            const matchStatus = statusFilter === "all" || order.status === statusFilter;
            const matchName = user?.name?.toLowerCase().includes(searchName.toLowerCase());

            return matchStatus && (!searchName || matchName);
        });
    }



    function deleteOrderById(orderId) {
        deleteOrder(orderId)
            .then(() => {
                setOrders((prevOrders) => prevOrders.filter((order) => order.id !== orderId));
            })
            .catch((err) => {
                console.error("Lỗi khi xóa đơn hàng:", err);
            });
    }



    if (loading) {
        return <Typography sx={{ p: 3 }}>Đang tải dữ liệu...</Typography>;
    }



    return (
        <Box sx={{ px: 3, py: 2 }}>
            {/* Nút quay lại */}
            <Box sx={{ mb: 2 }}>
                <IconButton
                    onClick={() => navigate(-1)}
                    sx={{color: "primary.main", "&:hover": {backgroundColor: "primary.light", transform: "scale(1.05)",}, transition: "all 0.3s ease",}}
                >
                    <ArrowBackIcon />
                    <Typography sx={{ ml: 1 }}>Quay lại</Typography>
                </IconButton>
            </Box>

            {/* Bộ lọc trạng thái */}
            <Paper sx={{ mb: 3, p: 2 }}>
                <Grid container spacing={2} alignItems="center">
                    {/* Trạng thái */}
                    <Grid item xs={12} md={4}>
                        <InputLabel>Trạng thái</InputLabel>
                        <Select
                            value={statusFilter}
                            label="Trạng thái"
                            onChange={handle}
                            fullWidth
                        >
                            <MenuItem value="all">Tất cả</MenuItem>
                            <MenuItem value="pending">Đang xử lý</MenuItem>
                            <MenuItem value="cancelled">Đã hủy</MenuItem>
                            <MenuItem value="delivered">Đã giao</MenuItem>
                        </Select>
                    </Grid>

                    {/* Tìm theo tên */}
                    <Grid item xs={12} md={4}>
                        <InputLabel>Tìm theo tên người dùng</InputLabel>
                        <TextField
                            value={searchName}
                            onChange={(e) => setSearchName(e.target.value)}
                            placeholder="Nhập tên người dùng"
                            fullWidth
                        />
                    </Grid>

                    {/* Tìm theo số điện thoại */}
                    <Grid item xs={12} md={4}>
                        <InputLabel>Tìm theo số điện thoại</InputLabel>
                        <TextField
                            placeholder="Chưa có dữ liệu"
                            disabled
                            fullWidth
                        />
                    </Grid>
                </Grid>
            </Paper>

            {/* Tiêu đề */}
            <Typography variant="h5" gutterBottom>
                Đơn hàng của {currentUser.name}
            </Typography>

            {/* Danh sách sản phẩm */}
            <Grid container spacing={2}>
                {filterOrdersByStatus(orders).flatMap((order) =>
                    order.items.map((item, index) => {
                        const product = products.find((p) => p.id === item.productId);
                        const productName = product ? product.name : "Sản phẩm không tồn tại";
                        const productPrice = product ? product.price.toLocaleString("vi-VN") + "₫" : "";

                        return (
                            <Grid item xs={12} key={`${order.id}-${item.productId}-${index}`}>
                                <Paper
                                    sx={{
                                        p: 2,
                                        border: "1px solid #ddd",
                                        borderRadius: 2,
                                        transition: "background-color 0.3s ease",
                                        "&:hover": {
                                            backgroundColor: "primary.light",
                                            color: "white",
                                        },
                                    }}
                                >
                                    <Grid container alignItems="center">
                                        {/* Mã đơn */}
                                        <Grid item xs={2}>
                                            <Typography variant="body2" noWrap>
                                                <strong>Mã đơn:</strong> {order.id}
                                            </Typography>
                                        </Grid>

                                        {/* Ngày đặt */}
                                        <Grid item xs={2}>
                                            <Typography variant="body2" noWrap>
                                                <strong>Ngày đặt:</strong> {new Date(order.createdAt).toLocaleString()}
                                            </Typography>
                                        </Grid>

                                        {/* Sản phẩm */}
                                        <Grid item xs={4}>
                                            <Typography variant="body2" noWrap>
                                                <strong>Sản phẩm:</strong> {productName} - SL: {item.quantity} - Giá: {productPrice}
                                            </Typography>
                                        </Grid>

                                        {/* Trạng thái */}
                                        <Grid item xs={3}>
                                            {order.status !== "delivered" ? (
                                                <Select
                                                    value={order.status}
                                                    size="small"
                                                    sx={{ minWidth: 140 }}
                                                    displayEmpty
                                                >
                                                    <MenuItem value="pending">Đang xử lý</MenuItem>
                                                    <MenuItem value="cancelled">Đã hủy</MenuItem>
                                                    <MenuItem value="delivered">Đã giao</MenuItem>
                                                </Select>
                                            ) : (
                                                <Typography variant="body2" color="success.main">
                                                    Đã giao
                                                </Typography>
                                            )}
                                        </Grid>

                                        {/* Nút xóa */}
                                        <Grid item xs={1}>
                                            <IconButton color="error" onClick={() => deleteOrderById(order.id)}>
                                                <DeleteIcon />
                                            </IconButton>
                                        </Grid>
                                    </Grid>
                                </Paper>
                            </Grid>
                        );
                    })
                )}
            </Grid>

        </Box>
    );
}