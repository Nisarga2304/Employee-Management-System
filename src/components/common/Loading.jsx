import { Box, CircularProgress, Typography } from "@mui/material";

function Loading() {

  return (

    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      flexDirection="column"
      height="60vh"
      gap={2}
    >

      <CircularProgress size={60} />

      <Typography variant="h6">

        Loading...

      </Typography>

    </Box>

  );

}

export default Loading;