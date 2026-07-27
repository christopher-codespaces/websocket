const { WebSocketServer } = require('ws');

// Spin up a server on port 8080
const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', (socket) => {
  console.log('🎉 A client successfully connected!');

  // Listen for messages sent from the browser/client
  socket.on('message', (message) => {
    // Convert buffer data to text string
    const textMessage = message.toString();
    console.log(`📩 Received message: ${textMessage}`);
    
    // Echo the message back to the client
    socket.send(`Server received: "${textMessage}"`);
  });

  // Handle client disconnection
  socket.on('close', () => {
    console.log('🔌 Client disconnected.');
  });
});

console.log('🚀 WebSocket server running on ws://localhost:8080');
