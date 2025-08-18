import {
    Box, TextField, Button, Typography, Dialog, DialogTitle, DialogContent, DialogActions, Snackbar, IconButton,
} from "@mui/material";
import {useNavigate, useParams} from "react-router-dom";
import { useState, useEffect } from "react";
import {getProducts, putProducts} from "../../API/apiSevice";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";


export default function EditProductPage() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [openConfirm, setOpenConfirm] = useState(false);
    const [openSnackbar, setOpenSnackbar] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        getProducts().then(data => {
            const found = data.find((p) => p.id === id);
            if (found) {
                setProduct(found);
            }
        })

    }, [id]);

    function handleChange(e) {
        setProduct({ ...product, [e.target.name]: e.target.value });
    }

    function handleSaveClick() {
        setOpenConfirm(true);
    }

    function handleConfirmYes() {
        setOpenConfirm(false);
        putProducts(id, product).then(()=>{
            setOpenSnackbar(true)
        })
    }

    function handleConfirmNo() {
        setOpenConfirm(false);
    }

    if (!product) {
        return (
            <Box sx={{ px: "20%", py: 4 }}>
                <Typography variant="h6">Không tìm thấy sản phẩm để sửa.</Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ maxWidth: 600, margin: "auto", mt: 4 }}>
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

            <Typography variant="h5" gutterBottom>
                Sửa sản phẩm
            </Typography>

            <TextField label="Tên sản phẩm" margin="normal" fullWidth
                       name="name" value={product.name} onChange={handleChange}
            />
            <TextField label="Mô tả" rows={3} fullWidth margin="normal" multiline
                       name="description" value={product.description} onChange={handleChange}
            />
            <TextField
                label="Giá" fullWidth margin="normal"
                name="price" type="number" value={product.price} onChange={handleChange}
            />
            <TextField label="Số lượng" fullWidth margin="normal"
                       name="stock" type="number" value={product.stock} onChange={handleChange}
            />
            <TextField label="Link ảnh" fullWidth margin="normal"
                       name="image" value={product.image} onChange={handleChange}
            />

            {/* Preview ảnh */}
            {product.image && (
                <Box sx={{ mt: 2 }}>
                    <Typography variant="subtitle2">Xem trước ảnh:</Typography>
                    <img
                        src={product.image}
                        alt="Preview"
                        style={{ maxWidth: "100%", maxHeight: 300, marginTop: 8 }}
                    />
                </Box>
            )}

            <Box sx={{ textAlign: "right", mt: 3 }}>
                <Button variant="contained" color="primary" onClick={handleSaveClick}>
                    Lưu
                </Button>
            </Box>

            {/* Hộp thoại xác nhận */}
            <Dialog open={openConfirm} onClose={handleConfirmNo}>
                <DialogTitle>Xác nhận</DialogTitle>
                <DialogContent>
                    <Typography>Bạn có muốn lưu thay đổi sản phẩm?</Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleConfirmNo}>Không</Button>
                    <Button onClick={handleConfirmYes} autoFocus>
                        Có
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Thông báo đã lưu */}
            <Snackbar
                open={openSnackbar}
                autoHideDuration={3000}
                onClose={() => setOpenSnackbar(false)}
                message="Đã lưu sản phẩm"
                anchorOrigin={{ vertical: "top", horizontal: "center" }}
            />
        </Box>
    );
}
