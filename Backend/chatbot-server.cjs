require('dotenv').config({ path: '.env.local' });
const express = require('express');
const cors = require('cors');
const { connectDB } = require('./server/config/db.cjs');
const chatRoutes = require('./server/routes/chat.routes.cjs');

const app = express();
const PORT = process.env.CHATBOT_PORT || 3006;

// Middlewares
app.use(cors());
app.use(express.json());

// Database Connection
connectDB();

// Routes
app.use('/api/chat', chatRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Chatbot server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🤖 Chatbot Server running on port ${PORT}`);
});
