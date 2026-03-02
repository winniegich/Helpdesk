import { BrowserRouter, Routes, Route } from "react-router-dom"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import CreateTicket from "./pages/CreateTicket"
import TicketChat from "./pages/TicketChat"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-ticket" element={<CreateTicket />} />
        <Route path="/ticket/:id" element={<TicketChat />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App