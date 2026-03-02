// export const getTickets = () => JSON.parse(localStorage.getItem("tickets") || "[]")
// export const saveTickets = (tickets:any) => localStorage.setItem("tickets", JSON.stringify(tickets))

// export const getMessages = () => JSON.parse(localStorage.getItem("messages") || "[]")
// export const saveMessages = (messages:any) => localStorage.setItem("messages", JSON.stringify(messages))

// Define types for your tickets and messages
export interface Ticket {
  id: number | string
  title: string
  description: string          // include description
  priority: "Low" | "Medium" | "High"
  status: "open" | "closed" | "pending"
  user: string
  createdAt: string
  // add more fields as needed
}

export interface Message {
  id: number | string
  ticketId: number | string
  content: string
  sender: string
  createdAt: string
  // add more fields as needed
}

// Tickets
export const getTickets = (): Ticket[] => {
  const data = localStorage.getItem("tickets")
  return data ? JSON.parse(data) as Ticket[] : []
}

export const saveTickets = (tickets: Ticket[]): void => {
  localStorage.setItem("tickets", JSON.stringify(tickets))
}

// Messages
export const getMessages = (): Message[] => {
  const data = localStorage.getItem("messages")
  return data ? JSON.parse(data) as Message[] : []
}

export const saveMessages = (messages: Message[]): void => {
  localStorage.setItem("messages", JSON.stringify(messages))
}