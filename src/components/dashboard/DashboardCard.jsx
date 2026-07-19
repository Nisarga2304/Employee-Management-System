import {
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import PeopleIcon from "@mui/icons-material/People";
import ApartmentIcon from "@mui/icons-material/Apartment";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import BeachAccessIcon from "@mui/icons-material/BeachAccess";

function DashboardCard({ title, value }) {

  const getIcon = () => {

    switch (title) {

      case "Total Employees":
        return <PeopleIcon sx={{ fontSize: 45, color: "#1976d2" }} />;

      case "Departments":
        return <ApartmentIcon sx={{ fontSize: 45, color: "#2e7d32" }} />;

      case "Attendance":
        return <EventAvailableIcon sx={{ fontSize: 45, color: "#ed6c02" }} />;

      case "Leaves":
        return <BeachAccessIcon sx={{ fontSize: 45, color: "#9c27b0" }} />;

      default:
        return null;

    }

  };

  return (

    <Card
      elevation={4}
      sx={{
        borderRadius: 3,
        textAlign: "center",
        p: 2,
      }}
    >

      <CardContent>

        {getIcon()}

        <Typography
          variant="h6"
          mt={2}
        >

          {title}

        </Typography>

        <Typography
          variant="h4"
          fontWeight="bold"
          mt={1}
        >

          {value}

        </Typography>

      </CardContent>

    </Card>

  );

}

export default DashboardCard;