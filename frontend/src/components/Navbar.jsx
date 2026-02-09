import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export default function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar className="flex justify-between">
        <Typography variant="h6" fontWeight="bold">
          🇪🇹 Ethiopian Market
        </Typography>

        <ShoppingCartIcon />
      </Toolbar>
    </AppBar>
  );
}
