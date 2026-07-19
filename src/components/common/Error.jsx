import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

function Error() {

  const navigate = useNavigate();

  return (

    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      flexDirection="column"
      height="70vh"
      gap={3}
    >

      <Typography
        variant="h3"
        color="error"
      >

        Something Went Wrong

      </Typography>

      <Typography>

        The requested data could not be loaded.

      </Typography>

      <Button
        variant="contained"
        onClick={() => navigate("/dashboard")}
      >

        Back to Dashboard

      </Button>

    </Box>

  );

}

export default Error;