const WebSocket = require("ws");
const server = new WebSocket.Server({ port: 8080 });
const clients = new Set();
console.log("WebSocket 서버가 포트 8080에서 실행 중입니다.");
server.on("connection", function connection(ws) {
  console.log("새로운 클라이언트가 연결되었습니다.");
  clients.add(ws);
  broadcastToAll({
    username: "시스템",
    message: `현재 접속자 수: ${clients.size}명`,
    timestamp: new Date().toISOString(),
  });
  ws.on("message", function incoming(data) {
    try {
      const messageData = JSON.parse(data);
      console.log("받은 메시지:", messageData);

      broadcastToAll(messageData);
    } catch (error) {
      console.error("메시지 파싱 오류:", error);
    }
  });
  ws.on("close", function close() {
    console.log("클라이언트 연결이 종료되었습니다.");
    clients.delete(ws);
    if (clients > 0) {
      broadcastToAll({
        username: "시스템",
        message: `현재 접속자 수: ${client.size}명`,
        timestamp: new Date().toISOString(),
      });
    }
  });
  ws.on("error", function error(err) {
    console.error("WebSocket 오류:", err);
    clients.delete(ws);
  });
});
function broadcastToAll(messageData) {
  const messageJson = JSON.stringify(messageData);
  clients.forEach(function (client) {
    if (client.readyState == WebSocket.OPEN) {
      client.send(messageJson);
    } else {
      clients.delete(client);
    }
  });
}
process.on("SIGNIT", function () {
  console.log("\nWebSocket 서버를 종료합니다.");
  clients.forEach(function (client) {
    if (client.readyState === WebSocket.OPEN) {
      client.close(1000, "서버가 종료됩니다.");
    }
  });
  server.close(function () {
    console.log("서버가 정상적으로 종료되었습니다.");
    process.exit(0);
  });
});
