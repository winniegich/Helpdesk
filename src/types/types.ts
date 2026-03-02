export interface User {
  name: string
}

// export interface Ticket {
//   id: number
//   title: string
//   description: string
//   priority: string
//   status: string
//   user: string
// }

export interface Ticket {
  id: number 
  title: string
  description: string
  priority: "Low" | "Medium" | "High"  // stricter typing
  status: "open" | "closed" | "pending" // stricter typing
  user: string
  createdAt: string // add this!
}

export interface Message {
  id: number
  ticketId: number
  sender: string
  text: string
  createdAt: string
}