import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

const sections = [
  {
    id: 'overview',
    title: 'Project Overview',
    icon: '🏗️',
    content: `A production-ready real-time messaging application built with the MERN stack and Socket.io. The project was designed from the ground up with performance and scalability in mind — every architectural decision reflects a conscious trade-off between complexity and maintainability.`,
  },
  {
    id: 'message-lifecycle',
    title: 'Message Lifecycle',
    icon: '🔄',
    content: `When a user sends a message, the flow begins client-side: the UI optimistically renders the message immediately for a snappy UX, then emits a socket event to the server. The Express backend validates the JWT, identifies the sender, persists the message to MongoDB, and broadcasts it to the recipient's connected socket. On receipt, the client updates state through the chat context — triggering a targeted re-render only in the message list component, not the entire tree.`,
    code: `// Socket event flow
client → emit('send_message', { to, content, token })
server → verify JWT → save to DB → broadcast('receive_message', message)
client → updateMessages(msg) → re-render MessageList only`,
  },
  {
    id: 'auth',
    title: 'Authentication Lifecycle',
    icon: '🔐',
    content: `Authentication uses JWT access tokens (short-lived, 15 minutes) paired with refresh tokens (7 days, stored in httpOnly cookies). Axios interceptors silently catch 401 responses, call the /refresh endpoint, update the stored access token, and retry the original request — completely transparent to the user. This eliminates the need to log in repeatedly while keeping the attack surface minimal.`,
    code: `// Axios interceptor pattern
axiosInstance.interceptors.response.use(
  (res) => res,
  async (err) => {
    if (err.response?.status === 401 && !err.config._retry) {
      err.config._retry = true
      const { accessToken } = await refreshTokenAPI()
      setAccessToken(accessToken)
      err.config.headers['Authorization'] = \`Bearer \${accessToken}\`
      return axiosInstance(err.config)
    }
    return Promise.reject(err)
  }
)`,
  },
  {
    id: 'socket',
    title: 'Socket Connection Management',
    icon: '🔌',
    content: `The socket connection is initialized once on authentication and stored in a Context. On disconnect (network drop, tab close), Socket.io automatically attempts reconnection with exponential backoff. The server tracks online users in a Map keyed by userId, enabling accurate presence indicators. Socket rooms are created per conversation to ensure messages reach only the intended participants.`,
    code: `// Socket context initialization
const socket = useMemo(() => 
  io(SERVER_URL, { auth: { token: accessToken } }),
  [accessToken]
)

useEffect(() => {
  socket.on('connect', () => updatePresence(userId, 'online'))
  socket.on('disconnect', () => updatePresence(userId, 'offline'))
  return () => socket.disconnect()
}, [socket])`,
  },
  {
    id: 'context',
    title: 'Context Architecture',
    icon: '🧩',
    content: `The app uses three focused contexts to avoid over-rendering: AuthContext (user identity, tokens), ChatContext (active conversation, message list, online users), and SocketContext (the socket instance). Separating these ensures that a new message doesn't re-render the authentication layer, and a token refresh doesn't trigger a chat re-render.`,
    code: `// Context separation
<AuthProvider>          // user, tokens, login/logout
  <SocketProvider>      // socket instance only
    <ChatProvider>      // messages, activeConv, onlineUsers
      <App />
    </ChatProvider>
  </SocketProvider>
</AuthProvider>`,
  },
  {
    id: 'memoization',
    title: 'Memoization Strategy',
    icon: '⚡',
    content: `React.memo wraps presentational components like MessageBubble and UserListItem to prevent re-renders when their props haven't changed. useCallback stabilizes event handlers passed as props. useMemo computes derived state like filtered message lists and sorted user arrays only when their dependencies change. The result is a UI that stays fluid even in conversations with hundreds of messages.`,
    code: `// Memoization applied
const MessageBubble = memo(({ message, isSelf }) => { ... })

const sendMessage = useCallback((content) => {
  socket.emit('send_message', { content, to: activeConv })
}, [socket, activeConv])

const sortedUsers = useMemo(() => 
  users.sort((a, b) => onlineUsers.has(b.id) - onlineUsers.has(a.id)),
  [users, onlineUsers]
)`,
  },
  {
    id: 'date-grouping',
    title: 'Date Grouping & shouldShowDate',
    icon: '📅',
    content: `A subtle but impactful UX detail: messages from the same calendar day are grouped under a single date label. The shouldShowDate function compares each message's timestamp with the previous message's timestamp — if they differ by date, it returns true and the DateDivider component renders. This keeps the message list clean without cluttering each bubble with timestamps.`,
    code: `// shouldShowDate logic
const shouldShowDate = (messages, index) => {
  if (index === 0) return true
  const prev = new Date(messages[index - 1].createdAt)
  const curr = new Date(messages[index].createdAt)
  return prev.toDateString() !== curr.toDateString()
}

// In render
{messages.map((msg, i) => (
  <>
    {shouldShowDate(messages, i) && <DateDivider date={msg.createdAt} />}
    <MessageBubble message={msg} isSelf={msg.sender === userId} />
  </>
))}`,
  },
  {
    id: 'folder',
    title: 'Folder Structure',
    icon: '📁',
    content: `The project follows feature-colocation principles — components, hooks, and utilities that belong to the same feature live together. Shared primitives live in /components/ui. Context providers are centralized in /context. API layer is abstracted into /api, keeping components free of fetch logic.`,
    code: `src/
├── api/           # axios instances & API calls
├── components/
│   ├── ui/        # Button, Avatar, Input, etc.
│   ├── chat/      # MessageBubble, ChatWindow, MessageInput
│   └── layout/    # Navbar, Sidebar
├── context/
│   ├── AuthContext.jsx
│   ├── ChatContext.jsx
│   └── SocketContext.jsx
├── hooks/         # useMessages, useSocket, useAuth
├── pages/         # Login, Chat
└── utils/         # formatDate, shouldShowDate`,
  },
  {
    id: 'deployment',
    title: 'Deployment Architecture',
    icon: '🚀',
    content: `Frontend is deployed on Vercel — leveraging its edge CDN for fast global delivery and seamless preview deployments per branch. The backend runs on Render with a persistent service for WebSocket support (Render's free tier uses long-running processes, unlike serverless). MongoDB Atlas handles the database layer in a shared cluster. Environment variables are managed per environment with .env files and Vercel's secret management.`,
    code: `// Environment configuration
VITE_SOCKET_URL=https://chat-api.onrender.com
VITE_API_URL=https://chat-api.onrender.com/api

// Backend CORS
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true  // required for cookie-based refresh tokens
}))`,
  },
]

export default function ChatAppProject() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="min-h-screen">
        {/* Hero */}
        <div className="pt-28 pb-16 px-6 border-b border-border">
          <div className="max-w-4xl mx-auto">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-muted text-sm font-mono hover:text-accent transition-colors mb-8"
            >
              ← Back to Portfolio
            </Link>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-muted text-xs font-mono">live · real-time chat app</span>
            </div>
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
              Real-Time Chat Application —{' '}
              <span className="text-gradient">Architecture Deep Dive</span>
            </h1>
            <p className="text-muted text-lg leading-relaxed max-w-2xl mb-8">
              A complete walkthrough of the technical decisions, patterns, and implementation
              details behind this production-grade WebSocket application.
            </p>
            <div className="flex flex-wrap gap-3">
              {['React', 'Node.js', 'Socket.io', 'JWT', 'MongoDB', 'Vercel', 'Render'].map((t) => (
                <span key={t} className="px-3 py-1 rounded-full text-xs font-mono border border-border text-muted bg-surface">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-6 py-16">
          <div className="space-y-16">
            {sections.map((section, i) => (
              <motion.div
                key={section.id}
                id={section.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{section.icon}</span>
                  <h2 className="font-display font-bold text-2xl">{section.title}</h2>
                </div>
                <p className="text-muted leading-relaxed mb-4">{section.content}</p>
                {section.code && (
                  <div className="rounded-xl border border-border bg-surface overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                      <span className="ml-2 text-muted text-xs font-mono">code</span>
                    </div>
                    <pre className="p-5 text-xs font-mono text-muted leading-relaxed overflow-x-auto">
                      <code>{section.code}</code>
                    </pre>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Back / CTA */}
          <div className="mt-20 pt-12 border-t border-border flex flex-wrap gap-4">
            <Link
              to="/"
              className="px-6 py-3 rounded-xl text-sm font-display font-semibold border border-border text-muted hover:text-text transition-colors"
            >
              ← Back to Portfolio
            </Link>
            <a
              href="https://github.com/Sahil-Karanje/chat-frontend"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl text-sm font-display font-semibold"
              style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}
            >
              View on GitHub ↗
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </motion.div>
  )
}
