const http = require("http");

const PORT = process.env.PORT || 3000;

const allowedOrigins = [
    "http://localhost:5500",
    "http://127.0.0.1:5500",
    "https://your-frontend.vercel.app"
];

function sendJSON(res, status, data) {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
    const origin = req.headers.origin;
    if (allowedOrigins.includes(origin)) {
        res.setHeader("Access-Control-Allow-Origin", origin);
    }
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        res.writeHead(204);
        res.end();
        return;
    }

    const url = new URL(req.url, "http://localhost");

    if (req.method === "POST" && url.pathname === "/notes") {
        let body = "";
        req.on("data", (chunk) => {
            body += chunk;
        });
        req.on("end", () => {
            let data;
            try {
                data = JSON.parse(body);
            } catch {
                return sendJSON(res, 400, { error: "Invalid JSON" });
            }

            if (typeof data?.title !== "string" || data.title.trim() === "") {
                return sendJSON(res, 400, { error: "Title is required" });
            }

            sendJSON(res, 201, { id: Date.now(), title: data.title, body: data.body });
        });
    } else {
        sendJSON(res, 404, { error: "Route not found" });
    }
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});