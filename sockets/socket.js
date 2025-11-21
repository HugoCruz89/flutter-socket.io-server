
const { io } = require("../index");
// mensaje de sockets
io.on("connection", (client) => {
  console.log("a user connected");

  client.on("disconnect", () => {
    console.log("user disconnected");
  });
  client.on("mensaje", (payload) => {
    console.log(payload);
    io.emit("mensaje", payload);
  });
});