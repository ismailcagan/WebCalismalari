/* http://127.0.0.1:3000/ */
var http = require("http");

const routes = require("./routes")

const { error } = require("console");

// function requestListener(request, response) {
//     //console.log(request.url, request.method)
//     //console.log(response.statusCode)
//     /*
//         response.setHeader("Content-Type","text/html")
//         response.statusCode = 200;
//         response.statusMessage = "OK"
//         response.write("<h1>AnaSayfa</h1>")
//         response.write("<p>Ürünler</p>")
//     */
//     /*
//         if (request.url == "/") {
//             response.writeHead(200, { "Content-Type": "text/html" });
    
//             response.write(`
//                 <html>
//                     <head>
//                     <title>Anasayfa</title>
//                     </head>
//                     <body>
//                         <h1>Anasayfa</h1>
//                     </body>
//                 </html>`)
//         }
//         else if (request.url == "/blogs") {
//             response.writeHead(200, { "Content-Type": "text/html" });
    
//             response.write(`
//                 <html>
//                     <head>
//                     <title>Blogs</title>
//                     </head>
//                     <body>
//                         <h1>Blog Listesi</h1>
//                     </body>
//                 </html>`)
//         }
//         else {
//             response.writeHead(400, { "Content-Type": "text/html" });
    
//             response.write(`
//                 <html>
//                     <head>
//                     <title>404</title>
//                     </head>
//                     <body>
//                         <h1>sayfa bulunamadı</h1>
//                     </body>
//                 </html>`)
//         }
//                 */
//     if (request.url == "/") {
//         fs.readFile("index.html", (error, html) => {
//             response.writeHead(200, { "Content-Type": "text/html" })
//             response.write(html)
//             response.end()
//         })
//     }
//     else if (request.url == "/blogs") {
//         fs.readFile("blogs.html", (error, html) => {
//             response.writeHead(200, { "Content-Type": "text/html" })
//             response.write(html)
//             response.end()
//         })
//     }
//     else if (request.url == "/create" && request.method == "POST") {
//         const data = []
//         request.on("data", (chunk) => {
//             data.push(chunk)
//         })
//         request.on("end", () => {
//             const result = Buffer.concat(data).toString()
//             const parseData = result.split("=")[1];

//             fs.appendFile("blogs.txt", parseData, (error) => {
//                 if (error) {
//                     alert(err)
//                 }
//                 else {
//                     response.statusCode = 302;
//                     response.setHeader("Location", "/");
//                     response.end()
//                 }
//             })
//         })
//     }

//     else if (request.url == "/create") {
//         fs.readFile("create.html", (error, html) => {
//             response.writeHead(200, { "Content-Type": "text/html" })
//             response.write(html)
//             response.end()
//         })
//     }

//     else {
//         fs.readFile("404.html", (error, html) => {
//             response.writeHead(404, { "Content-Type": "text/html" })
//             response.write(html)
//             response.end()
//         })
//     }
//     //response.end()
// }
var server = http.createServer(routes)

server.listen(3000)

console.log("node.js server at port 3000")