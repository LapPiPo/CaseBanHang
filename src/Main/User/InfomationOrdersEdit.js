import {
    Box, TextField, Button, Typography, Dialog, DialogTitle, DialogContent, DialogActions, Snackbar,
} from "@mui/material";
import {useNavigate, useParams} from "react-router-dom";
import { useState, useEffect } from "react";
import {getUser, putUser} from "../../API/apiSevice";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";


export default function InfomationOrdersEdit() {
    const { id } = useParams();
    const [user, setUser] = useState(null);
    const [openConfirm, setOpenConfirm] = useState(false);
    const [openSnackbar, setOpenSnackbar] = useState(false);
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        address: "",
    });


    useEffect(() => {
        getUser().then(data => {
            const found = data.find((p) => p.id === id);
            if (found) {
                setUser(found);
            }
        })

    }, [id]);

    function handleChange(e) {
        setUser({ ...user, [e.target.name]: e.target.value });
    }

    function handleSaveClick() {
        setOpenConfirm(true);
    }

    function handleConfirmYes() {
        setOpenConfirm(false);
        putUser(id, user).then(()=>{
            setOpenSnackbar(true)
            setIsEditing(false)
        })
    }

    function handleConfirmNo() {
        setOpenConfirm(false);
    }

    const handleEditToggle = () => {
        setIsEditing((prev) => !prev);
    };



    if (!user) {
        return (
            <Box sx={{ px: "20%", py: 4 }}>
                <Typography variant="h6">Không tìm thấy sản phẩm để sửa.</Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ maxWidth: 500, margin: "auto", mt: 4, px: 2 }}>
            <Typography variant="h6">Tên người nhận hàng: {user.name}</Typography>
            <Typography variant="h6">Số điện thoại: {formData.phone}</Typography>
            <Typography variant="h6">Địa chỉ: {formData.address}</Typography>

            {isEditing && (
                <Box sx={{ mt: 2 }}>
                    <TextField
                        label="Tên người nhận hàng"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        fullWidth
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        label="Số điện thoại"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        fullWidth
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        label="Địa chỉ"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        fullWidth
                        sx={{ mb: 2 }}
                    />
                     <Button variant="contained" color="primary" sx={{ minWidth: 120 }}
                               onClick={handleSaveClick}
                >Lưu thay đổi
                </Button>
                </Box>
            )}

            {!isEditing && (<>
                <Button variant="contained" sx={{ mt: 2 }} onClick={handleEditToggle}>
                    Chỉnh sửa
                </Button>

                </>
            )}


            <Box sx={{ display: "flex", justifyContent: "space-between", mt: 4 }}>
                <Button variant="outlined" color="primary" sx={{ minWidth: 120 }}
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate(-1)}
                >
                    Quay lại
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
