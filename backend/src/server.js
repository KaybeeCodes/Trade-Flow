const http = require("http");
const {Server} = require("socket.io");

const app = require("./app");
const { startMarketStream } = require("./modules/market/market.stream");

const server = http.createServer(app);

const io = new Server(server , {
    cors: { origin: "*"}
});

io.on("connection" , (socket) => {
    console.log("client connected", socket.id);
});

startMarketStream(io);

server.listen(5000 , ()=>{
    console.log("server running on port 5000");
});
