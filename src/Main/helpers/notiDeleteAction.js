import React, { useState } from "react";
import {
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    Snackbar,
    Alert,
} from "@mui/material";
import { deleteProducts } from "../../API/apiSevice";

export default function NotiDeleteAction({ productId, onDeleted }) {
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");
    const [snackbarSeverity, setSnackbarSeverity] = useState("success");

    const handleOpenConfirm = () => setConfirmOpen(true);
    const handleCloseConfirm = () => setConfirmOpen(false);
    const handleCloseSnackbar = () => setSnackbarOpen(false);

    const handleConfirmDelete = async () => {
        try {
            await deleteProducts(productId);
            setSnackbarMessage("Đã xóa sản phẩm thành công!");
            setSnackbarSeverity("success");
            setSnackbarOpen(true);
            onDeleted?.(); // Gọi callback để load lại danh sách
        } catch (error) {
            setSnackbarMessage("Xóa sản phẩm thất bại!");
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
        } finally {
            handleCloseConfirm();
        }
    };

    return (
        <>
            <Button
                size="small"
                variant="outlined"
                color="error"
                onClick={handleOpenConfirm}
            >
                Xóa
            </Button>

            <Dialog open={confirmOpen} onClose={handleCloseConfirm}>
                <DialogTitle>Xác nhận xóa</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Bạn có chắc muốn xóa sản phẩm này không?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseConfirm} color="primary">
                        Không
                    </Button>
                    <Button onClick={handleConfirmDelete} color="error" autoFocus>
                        Có
                    </Button>
                </DialogActions>
            </Dialog>

            <Snackbar
                open={snackbarOpen}
                autoHideDuration={3000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: "top", horizontal: "center" }}
            >
                <Alert
                    onClose={handleCloseSnackbar}
                    severity={snackbarSeverity}
                    sx={{ width: "100%" }}
                >
                    {snackbarMessage}
                </Alert>
            </Snackbar>
        </>
    );
}