import { createServer, IncomingMessage, Server, ServerResponse } from "http";
import { routeHandler } from "./routes/route";
import config from "./config/index";

const server : Server = createServer(
      (req : IncomingMessage,res :ServerResponse)=>{
            routeHandler(req,res)
//             // console.log(req.url);// "/","/user","products"
//             // console.log(req.method);// "GET", "POST", "DELETE"
//     const url = req.url
//     const method = req.method
//     if(url === '/' && method === "GET"){
//       // console.log("This is Root route");
//       res.writeHead(200,{"content-type" : "application/json"});
//       res.end(JSON.stringify({message:"This is rood route"}))
//     }else if(url?.startsWith('/products')){
//        res.writeHead(200,{"content-type" : "application/json"});
//       res.end(JSON.stringify({message:"This is products route"}))

//     }  else{
//      res.writeHead(400,{"content-type" : "application/json"});
//       res.end(JSON.stringify({message:"Route not found"}))

//     }

})

server.listen(config.port, () => {
  console.log(`The server is running on the port ${config.port}`);
});