const http = require("http");
const PORT = 3000;

const server = http.createServer((req,res)=>{
 res.end("Program 6 - Docker CI Pipeline Working!");
});

server.listen(PORT, ()=>{
 console.log("Server running on port 3000");
});
