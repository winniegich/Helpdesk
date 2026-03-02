import { useEffect, useState } from "react"
import { getTickets } from "../utils/storage"
import { type Ticket } from "../types/types"
import { Container, Typography, Button, Table, TableBody, TableCell, TableHead, TableRow, Paper } from "@mui/material"
import { Link } from "react-router-dom"

function Dashboard() {
  const [tickets, setTickets] = useState<Ticket[]>([])

  useEffect(() => {
    setTickets(getTickets())
  }, [])

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" mb={2}>IT Support Tickets</Typography>

      <Button variant="contained" color="success" component={Link} to="/create-ticket">
        Create Ticket
      </Button>

      <Paper sx={{ mt: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Priority</TableCell>
              <TableCell>User</TableCell>
              <TableCell>Chat</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {tickets.map(t => (
              <TableRow key={t.id}>
                <TableCell>{t.title}</TableCell>
                <TableCell>{t.status}</TableCell>
                <TableCell>{t.priority}</TableCell>
                <TableCell>{t.user}</TableCell>
                <TableCell>
                  <Button variant="text" component={Link} to={`/ticket/${t.id}`}>
                    Open
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  )
}

export default Dashboard