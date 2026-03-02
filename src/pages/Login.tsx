import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Container, Paper, TextField, Button, Typography } from "@mui/material"

function Login(){
  const [name,setName] = useState("")
  const navigate = useNavigate()

  const login = () => {
    localStorage.setItem("user", name)
    navigate("/dashboard")
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 20 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" mb={2}>Employee Login</Typography>
        <TextField
          label="Enter your name"
          fullWidth
          value={name}
          onChange={e => setName(e.target.value)}
          margin="normal"
        />
        <Button variant="contained" color="primary" fullWidth onClick={login}>
          Login
        </Button>
      </Paper>
    </Container>
  )
}

export default Login