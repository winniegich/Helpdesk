import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material"
import { Link, useNavigate } from "react-router-dom"

const Navbar = () => {
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem("user")
    navigate("/")
  }

  return (
    <AppBar position="static">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* App Name / Logo */}
        <Typography variant="h6" component={Link} to="/dashboard" sx={{ color: "inherit", textDecoration: "none" }}>
          HelpDesk System
        </Typography>

        {/* Navigation Buttons */}
        <Box>
          <Button color="inherit" component={Link} to="/dashboard">
            Dashboard
          </Button>
          <Button color="inherit" component={Link} to="/create-ticket">
            Create Ticket
          </Button>
          <Button color="inherit" onClick={logout}>
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Navbar