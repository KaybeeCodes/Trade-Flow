const WebSocket = require("ws");

const startMarketStream = (io) => {
    const ws = new WebSocket(
         "wss://stream.binance.com:9443/ws/btcusdt@trade"
    );

    ws.on("open" , ()=>{
        console.log("connected to binance stream");
    });

    ws.on("message", (data)=>{
        const trade = JSON.parse(data.toString());
        
        io.emit("market-price", {
            Symbol: "BTCUSDT",
            price: trade.p,
            time: trade.T
        });
    });

    ws.on("error" , (err)=>{
        console.error("Market stream error:", err);
    });

};


module.exports = {
    startMarketStream
}