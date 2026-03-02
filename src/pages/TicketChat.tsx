import { useParams } from "react-router-dom"
import { useState, useEffect, useRef } from "react"
import { Container, Paper, Typography, TextField, Button, Box } from "@mui/material"
import { getMessages, saveMessages, type Message } from "../utils/storage"

const TicketChat = () => {
  const { id } = useParams<{ id: string }>()
  const [messages, setMessages] = useState<Message[]>([])
  const [text, setText] = useState("")
  const scrollRef = useRef<HTMLDivElement>(null)

  // Load messages
  useEffect(() => {
    const all = getMessages()
    setMessages(all.filter(m => m.ticketId === id))
  }, [id])

  // Scroll to bottom on new message
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
  }, [messages])

  const send = () => {
    const user = localStorage.getItem("user")
    if (!user) return alert("Please login first")

    const all = getMessages()
    const newMsg: Message = {
      id: Date.now().toString(),
      ticketId: id!,
      sender: user,
      content: text,
      createdAt: new Date().toISOString()
    }

    all.push(newMsg)
    saveMessages(all)
    setMessages([...messages, newMsg])
    setText("")
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Typography variant="h5" mb={2}>Ticket Chat</Typography>

      <Paper ref={scrollRef} sx={{ p:2, height:300, overflowY:"auto", mb:2 }}>
        {messages.map(m => (
          <Box key={m.id} mb={1}>
            <strong>{m.sender}:</strong> {m.content}
          </Box>
        ))}
      </Paper>

      <TextField
        fullWidth
        label="Type a message"
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <Button variant="contained" sx={{ mt:1 }} onClick={send}>
        Send
      </Button>
    </Container>
  )
}

export default TicketChat