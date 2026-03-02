import { useState } from "react"
import { getTickets, saveTickets, type Ticket } from "../utils/storage"
import { Container, Paper, TextField, Button, Typography, MenuItem, Select, FormControl, InputLabel } from "@mui/material"
import { useNavigate } from "react-router-dom"

function CreateTicket() {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState<"Low" | "Medium" | "High">("Low")
  const navigate = useNavigate()

  const submit = () => {
    const user = localStorage.getItem("user")
    const tickets: Ticket[] = getTickets()

    // Include 'createdAt' to match the Ticket type
    const newTicket: Ticket = {
      id: Date.now(),
      title,
      description,
      priority,
      status: "open",
      user: user || "unknown",
      createdAt: new Date().toISOString() // <-- this is required
    }

    tickets.push(newTicket)
    saveTickets(tickets)
    navigate("/dashboard")
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" mb={2}>Create Ticket</Typography>

        <TextField label="Title" fullWidth margin="normal" value={title} onChange={e => setTitle(e.target.value)} />
        <TextField label="Description" fullWidth margin="normal" multiline rows={4} value={description} onChange={e => setDescription(e.target.value)} />

        <FormControl fullWidth margin="normal">
          <InputLabel>Priority</InputLabel>
          <Select value={priority} label="Priority" onChange={e => setPriority(e.target.value as "Low" | "Medium" | "High")}>
            <MenuItem value="Low">Low</MenuItem>
            <MenuItem value="Medium">Medium</MenuItem>
            <MenuItem value="High">High</MenuItem>
          </Select>
        </FormControl>

        <Button variant="contained" color="primary" fullWidth onClick={submit}>
          Submit Ticket
        </Button>
      </Paper>
    </Container>
  )
}

export default CreateTicket