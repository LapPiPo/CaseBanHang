import {
    MenuItem, Select, Card, CardMedia, CardContent, Typography, CardActions, Button,
    Box, Paper, FormControl, Collapse, ListItemText, IconButton, List, ListItemButton, ListItem
} from '@mui/material';
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import {Divider, Stack} from "@mui/joy";
import {useEffect, useState} from "react";
import {getProducts} from "../../API/apiSevice";
import Grid from "@mui/material/Grid";
import {addToCart} from "../helpers/cartUtils";
import NotiDeleteAction from "../helpers/notiDeleteAction";
import {Link} from "react-router-dom";
import TextField from "@mui/material/TextField";


export default function ListProducts(){

    const [products, setProducts] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);
    const [search, setSearch] = useState("");
    const [sortProduct, setSortProduct] = useState(null);
    const [expanded, setExpanded] = useState(false);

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


    function filteredProducts(products) {
        const list = products.filter((p) =>
            p.name.toLowerCase().includes(search.toLowerCase())
        );

        if(sortProduct === 'ASC') {
                return [...list].sort((a, b) => a.price - b.price);}
        if(sortProduct ==="DESC") {
                return [...list].sort((a, b) => b.price - a.price);}
        return list;
        }

    return (
        <Box sx={{ display: "flex", gap: 3, px: 3, py: 2 }}>
            {/* Sidebar trái */}
            <Box sx={{ width: "20%", minWidth: 200 }}>
                <Typography variant="h6" gutterBottom>
                    Bộ lọc
                </Typography>

                <TextField
                    label="Tìm kiếm" fullWidth sx={{ mb: 2 }}
                    value={search} onChange={(e) => setSearch(e.target.value)}

                />

                <FormControl fullWidth sx={{ mb: 2 }}>
                    <Select
                        labelId="sort-label"
                        value={sortProduct}
                        onChange={(e) => setSortProduct(e.target.value)}
                        displayEmpty
                        renderValue={(selected) => {
                            if (selected === "") {
                                return <em>-- Lọc theo giá --</em>;
                            }
                            return selected === "ASC" ? "Giá tăng dần" : "Giá giảm dần";
                        }}
                    >
                        <MenuItem value="">
                            <em>-- Lọc theo giá --</em>
                        </MenuItem>
                        <MenuItem value="ASC">Giá tăng dần</MenuItem>
                        <MenuItem value="DESC">Giá giảm dần</MenuItem>
                    </Select>
                </FormControl>
            </Box>

            {/* Main */}
            <Box sx={{ flex: 1 }}>
                <Grid container spacing={3}>
                    {filteredProducts(products).map((product) => (
                        <Grid item xs={12} sm={6} md={4} key={product.id}>
                            <Card sx={{borderRadius: 4, boxShadow: 2, transition: "transform 0.3s", "&:hover": { transform: "scale(1.03)" },}}>
                                <CardMedia
                                    height="200" sx={{ objectFit: "contain", backgroundColor: "#fff" }}
                                    component="img"
                                    image={product.image}
                                    alt={product.name}
                                />
                                <CardContent>
                                    <Typography variant="h6" fontWeight={700} gutterBottom color="primary">
                                        {product.name}
                                    </Typography>

                                    <Divider sx={{ my: 1 }} />

                                    <Typography variant="body1" fontWeight={600} color="error" gutterBottom
                                    >
                                        Giá: {Number(product.price).toLocaleString()} đ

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
                                        <Button component={Link} to={`/detail-product/${product.id}`}
                                            size="small" variant="outlined" color="info">
                                            Chi tiết
                                        </Button>

                                        {currentUser?.role === "user" && (
                                            <Button size="small" variant="contained" color="primary"
                                                onClick={() => addToCart(product)}>
                                                Thêm vào giỏ
                                            </Button>
                                        )}

                                        {currentUser !== null && (currentUser.role === "admin" && (
                                            <>
                                                <Button component={Link} to={`/edit-product/${product.id}`}
                                                    size="small" variant="outlined" color="warning"
                                                >
                                                    Sửa
                                                </Button>
                                                <NotiDeleteAction productId={product.id} onDeleted={loadProduct}
                                                />
                                            </>
                                        ))}
                                    </Stack>
                                </CardActions>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Box>

            {/* Sidebar phải */}
            <Box sx={{ width: "20%", minWidth: 200 }}>
                <Paper sx={{ p: 2, mb: 3 }}>
                    {currentUser && (
                        <List dense>
                            {/* USER SECTION */}
                            {currentUser.role === "user" && (
                                <>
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
                                </>
                            )}

                            {/* ADMIN SECTION */}
                            {currentUser.role === "admin" && (
                                <>
                                    <ListItem disablePadding>
                                        <ListItemButton onClick={() => setExpanded(expanded === "admin" ? null : "admin")}>
                                            <ListItemText primary="Admin quản lý thông tin" />
                                            <IconButton edge="end">
                                                {expanded === "admin" ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                                            </IconButton>
                                        </ListItemButton>
                                    </ListItem>

                                    <Collapse in={expanded === "admin"} timeout="auto" unmountOnExit>
                                        <List component="div" disablePadding dense>
                                            <ListItem disablePadding>
                                                <ListItemButton component={Link} to={`/edit-user/${currentUser.id}`}>
                                                    <ListItemText primary="Chỉnh sửa thông tin cá nhân" />
                                                </ListItemButton>
                                            </ListItem>
                                            <ListItem disablePadding>
                                                <ListItemButton component={Link} to="/customers">
                                                    <ListItemText primary="Thông tin khách hàng" />
                                                </ListItemButton>
                                            </ListItem>
                                            <ListItem disablePadding>
                                                <ListItemButton component={Link} to={`/orders-admin/${currentUser.id}`}>
                                                    <ListItemText primary="Danh sách đơn hàng" />
                                                </ListItemButton>
                                            </ListItem>
                                        </List>
                                    </Collapse>
                                </>
                            )}
                        </List>
                    )}
                </Paper>
            </Box>
        </Box>
    );
}
