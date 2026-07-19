import { useContext } from "react";

import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Avatar,
  IconButton,
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

import { ThemeContext } from "../../context/ThemeContext";

function Navbar() {

  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (

    <AppBar position="static">

      <Toolbar>

        <Typography
          variant="h5"
          sx={{
            flexGrow: 1,
            fontWeight: "bold",
          }}
        >

          Employee Management System

        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >

          <IconButton
            color="inherit"
            onClick={toggleTheme}
          >

            {darkMode ? <LightModeIcon /> : <DarkModeIcon />}

          </IconButton>

          <IconButton color="inherit">

            <NotificationsIcon />

          </IconButton>

          <Avatar
            sx={{
              bgcolor: "primary.dark",
            }}
          >

            <AccountCircleIcon />

          </Avatar>

        </Box>

      </Toolbar>

    </AppBar>

  );

}

export default Navbar;