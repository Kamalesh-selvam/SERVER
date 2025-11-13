const express = require("express");
const app = express();
const WebSocket = require("ws");
const cors = require("cors");

app.use(cors());
app.use(express.json());

const wss = new WebSocket.Server({ port: 8080 });

wss.on("connection", ws => {
    console.log("Client connected");

    ws.on("message", msg => {
        // Broadcast live location to all dashboards
        wss.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(msg.toString());
            }
        });
    });
});

app.listen(3000, () => console.log("HTTP server running on 3000"));
console.log("WebSocket running on 8080");
