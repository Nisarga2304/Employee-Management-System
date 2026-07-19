import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";

function DeleteDialog({

  open,

  handleClose,

  handleDelete,

  title,

}) {

  return (

    <Dialog
      open={open}
      onClose={handleClose}
    >

      <DialogTitle>

        Delete Confirmation

      </DialogTitle>

      <DialogContent>

        <DialogContentText>

          Are you sure you want to delete {title}?

        </DialogContentText>

      </DialogContent>

      <DialogActions>

        <Button
          onClick={handleClose}
        >

          Cancel

        </Button>

        <Button
          color="error"
          variant="contained"
          onClick={handleDelete}
        >

          Delete

        </Button>

      </DialogActions>

    </Dialog>

  );

}

export default DeleteDialog;