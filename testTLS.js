
const tls = require("node:tls");

const hosts = [
  "ac-lsz095b-shard-00-00.umd1riz.mongodb.net",
  "ac-lsz095b-shard-00-01.umd1riz.mongodb.net",
  "ac-lsz095b-shard-00-02.umd1riz.mongodb.net"
];

hosts.forEach((host) => {
  const socket = tls.connect({
    host,
    port: 27017,
    servername: host,
    minVersion: "TLSv1.2",
    timeout: 10000
  });

  socket.on("secureConnect", () => {
    console.log(host, "TLS SUCCESS:", socket.getProtocol());
    socket.end();
  });

  socket.on("error", (err) => {
    console.log(host, "TLS FAILED:", err.code, err.message);
  });

  socket.on("timeout", () => {
    console.log(host, "TLS TIMEOUT");
    socket.destroy();
  });
});
