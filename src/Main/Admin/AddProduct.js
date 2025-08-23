import {
    Box,
    TextField,
    Button,
    Typography,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Snackbar,
    ToggleButton,
    ToggleButtonGroup,
    IconButton,
}
    from "@mui/material";
import { useState } from "react";
import {postProducts} from "../../API/apiSevice";
import {useNavigate} from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

export default function AddProduct(){
    const [product, setProduct] = useState(
        {name: "", description: "", price: "", stock: "", image: "", imageFile: null,});
    const navigate = useNavigate();

    const [imageMode, setImageMode] = useState("link"); // 'link' or 'upload'
    const [openConfirm, setOpenConfirm] = useState(false);
    const [openSnackbar, setOpenSnackbar] = useState(false);

    function handleChange(e) {
        setProduct({ ...product, [e.target.name]: e.target.value });
    }

    function handleImageFileChange(e) {
        const file = e.target.files[0];
        if (file) {
            setProduct({ ...product, imageFile: file });
        }
    }

    function handleSaveClick() {
        setOpenConfirm(true);
    }

    function handleConfirmYes() {
        setOpenConfirm(false);
        // Logic lưu sản phẩm sẽ viết sau
        postProducts(product).then(() => {
            setOpenSnackbar(true);
            navigate("/")
        })
    }
    function handleConfirmNo() {
        setOpenConfirm(false);
    }

    function getImagePreview() {
        if (imageMode === "link" && product.image) {
            return product.image;
        }
        if (imageMode === "upload" && product.imageFile) {
            return URL.createObjectURL(product.imageFile);
        }
        return null;
    }

    return (
        <Box sx={{ maxWidth: 600, margin: "auto", mt: 4 }}>
            <IconButton onClick={() => navigate(-1)} sx={{color: "primary.main", "&:hover": {backgroundColor: "primary.light", transform: "scale(1.05)",}, transition: "all 0.3s ease", mb: 2,}}
            >
                <ArrowBackIcon />
                <Typography sx={{ ml: 1 }}>Quay lại</Typography>
            </IconButton>
            <Typography variant="h5" gutterBottom>

                Thêm sản phẩm mới
            </Typography>

            <TextField label="Tên sản phẩm" name="name" fullWidth margin="normal"
                       value={product.name} onChange={handleChange}
            />
            <TextField label="Mô tả" name="description" fullWidth margin="normal" multiline rows={3}
                       value={product.description} onChange={handleChange}
            />
            <TextField label="Giá" name="price" type="number" fullWidth margin="normal"
                       value={product.price} onChange={handleChange}
            />
            <TextField label="Số lượng" name="stock" type="number" fullWidth margin="normal"
                       value={product.stock} onChange={handleChange}
            />

            {/* Chọn kiểu thêm ảnh */}
            <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle1">Thêm ảnh sản phẩm:</Typography>
                <ToggleButtonGroup value={imageMode} exclusive
                    onChange={(e, val) => val && setImageMode(val)}
                    sx={{ mt: 1 }}
                >
                    <ToggleButton value="link">Link ảnh</ToggleButton>
                    <ToggleButton value="upload">Tải ảnh lên</ToggleButton>
                </ToggleButtonGroup>

                {imageMode === "link" && (
                    <TextField label="Link ảnh" name="image" fullWidth margin="normal"
                               value={product.image} onChange={handleChange}
                    />
                )}

                {imageMode === "upload" && (
                    <Box sx={{ mt: 2 }}>
                        <input type="file" accept="image/*" onChange={handleImageFileChange} />
                    </Box>
                )}

                {/* Preview ảnh */}
                {getImagePreview() && (
                    <Box sx={{ mt: 2 }}>
                        <Typography variant="subtitle2">Xem trước ảnh:</Typography>
                        <img alt="Preview" style={{ maxWidth: "100%", maxHeight: 300, marginTop: 8 }}
                            src={getImagePreview()}
                        />
                    </Box>
                )}
            </Box>

            <Box sx={{ textAlign: "right", mt: 3 }}>
                <Button variant="contained" color="primary" onClick={handleSaveClick}> Lưu </Button>
            </Box>
            {/* Hộp thoại xác nhận */}
            <Dialog open={openConfirm} onClose={handleConfirmNo}>
                <DialogTitle>Xác nhận</DialogTitle>
                <DialogContent>
                    <Typography>Bạn có muốn thêm sản phẩm mới?</Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleConfirmNo}>Không</Button>
                    <Button onClick={handleConfirmYes} autoFocus>
                        Có
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Thông báo đã lưu */}
            <Snackbar open={openSnackbar} autoHideDuration={3000} anchorOrigin={{ vertical: "top", horizontal: "center" }}
                onClose={() => setOpenSnackbar(false)}
                message="Đã lưu sản phẩm"
            />
        </Box>
    );
}

