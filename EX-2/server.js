// server.js
const http = require('http');

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    console.log(`Received ${method} request for ${url}`);

// Using Switch case
    switch (true){
        case url === "/" && method === 'GET':
            res.writeHead(200, { 'Content-Type': 'text/html' });
            return res.end(`
                <html>
                    <head><title>Home</title></head>
                    <body>
                        <h1>Welcome to the Home Page</h1>
                        <p>This is a simple Node.js server.</p>
                    </body>
                </html>
            `);
            break;

        case "/about" && method === 'GET':

            res.writeHead(200, { 'Content-Type': 'text/html' });
            return res.end(`
                <html>
                    <head><title>About</title></head>
                    <body>
                        <p> About us: at CADT, we love node.js! <p>
                    </body>
                </html>
            `);
            break;
            
        case "/contact-us" && method === 'GET':

            res.writeHead(200, { 'Content-Type': 'text/html' });
            return res.end(`
                <html>
                    <head><title>Contact</title></head>
                    <body>
                        <p> You can reach us via email... <p>
                    </body>
                </html>
            `);
            break;

        case "/products" && method === 'GET':

            res.writeHead(200, { 'Content-Type': 'text/html' });
            return res.end(`
                <html>
                    <head><title>Product</title></head>
                    <body>
                        <p> Buy one get one... <p>
                    </body>
                </html>
            `);
            break;

        case "/projects" && method === 'GET':

            res.writeHead(200, { 'Content-Type': 'text/html' });
            return res.end(`
                <html>
                    <head><title>Project</title></head>
                    <body>
                        <p> Here are our awesome projects <p>
                    </body>
                </html>
            `);
            break;

        default:
            if(method === 'GET'){
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                return res.end('404 Not Found');
            }
            break;

    };
});

// Using IF statement

//     if (url === '/' && method === 'GET') {
//         res.writeHead(200, { 'Content-Type': 'text/html' });
//         return res.end(`
//             <html>
//                 <head><title>Home</title></head>
//                 <body>
//                     <h1>Welcome to the Home Page</h1>
//                     <p>This is a simple Node.js server.</p>
//                 </body>
//             </html>
//         `);
//     }
//     // Implement more routes here
//     else if(url === "/about" && method === "GET"){
//         res.writeHead(200, { 'Content-Type': 'text/html' });
//         return res.end(`
//             <html>
//                 <head><title>About</title></head>
//                 <body>
//                     <p> About us: at CADT, we love node.js! <p>
//                 </body>
//             </html>
//         `);
//     }

//     else if(url === "/contact-us" && method === "GET"){
//         res.writeHead(200, { 'Content-Type': 'text/html' });
//         return res.end(`
//             <html>
//                 <head><title>Contact</title></head>
//                 <body>
//                     <p> You can reach us via email... <p>
//                 </body>
//             </html>
//         `);
//     }
    
//     else if(url === "/products" && method === "GET"){
//         res.writeHead(200, { 'Content-Type': 'text/html' });
//         return res.end(`
//             <html>
//                 <head><title>Product</title></head>
//                 <body>
//                     <p> Buy one get one... <p>
//                 </body>
//             </html>
//         `);
//     }

//     else if(url === "/projects" && method === "GET"){
//         res.writeHead(200, { 'Content-Type': 'text/html' });
//         return res.end(`
//             <html>
//                 <head><title>Project</title></head>
//                 <body>
//                     <p> Here are our awesome projects <p>
//                 </body>
//             </html>
//         `);
//     }

//     else {
//         res.writeHead(404, { 'Content-Type': 'text/plain' });
//         return res.end('404 Not Found');
//     }
// });

server.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});
