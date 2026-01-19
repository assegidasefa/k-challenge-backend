const WebSocket = require('ws');

function startWebSocketServer(port) {
  const wss = new WebSocket.Server({ port });

  console.log(`WebSocket server running on ws://localhost:${port}`);

  wss.on('connection', (ws) => {
    console.log('New client connected');

    ws.on('message', (message) => {
      try {
        const data = JSON.parse(message);
        console.log('Received:', data);

        if (data.type === 'INIT_PAYMENT') {
          ws.send(JSON.stringify({
            type: 'PAYMENT_STATUS',
            status: 'PENDING',
            orderId: data.orderId
          }));

          setTimeout(() => {
            const success = Math.random() > 0.5;

            if (success) {
              ws.send(JSON.stringify({
                type: 'PAYMENT_STATUS',
                status: 'SUCCESS',
                orderId: data.orderId,
                reference: `TXN-${Date.now()}`
              }));
            } else {
              ws.send(JSON.stringify({
                type: 'PAYMENT_STATUS',
                status: 'FAILED',
                orderId: data.orderId,
                reason: 'Insufficient balance'
              }));
            }
          }, 3000);
        }
      } catch (err) {
        console.error('Invalid message:', err);
      }
    });

    ws.on('close', () => console.log('Client disconnected'));
  });
}

module.exports = startWebSocketServer;
