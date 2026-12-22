const http = require("http");
const notes = require("./notes.js");

const PORT = process.env.PORT || 3000 ;

// yahan apne frontend ke URLs add karein (aakhir mein "/" na lagayein)
const allowedOrigins = [
    "http://localhost:3000",
    "http://localhost:5173",
    "https://my-notes-kf9f.vercel.app/",
    "http://127.0.0.1:5500",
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
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        res.writeHead(204);
        res.end();
        return;
    }

    const url = new URL(req.url, "http://localhost");

    // "/notes/" ko bhi "/notes" samjhein
    const pathname = url.pathname.replace(/\/+$/, "") || "/";

    // home
    if (req.method === "GET" && pathname === "/") {
        sendJSON(res, 200, { message: "Notes API chal rahi hai", routes: ["/notes"] });
    }
    // get
    else if (req.method === "GET" && pathname === "/notes") {
        sendJSON(res, 200, notes.listNotes());
    }
    // post
    else if (req.method === "POST" && pathname === "/notes") {
        let body = "";
        req.on("data", (chunk) => {
            body += chunk;
        });
        req.on("end", () => {
            let noteData;
            try {
                noteData = JSON.parse(body);
            } catch {
                return sendJSON(res, 400, { error: "Invalid JSON" });
            }

            if (typeof noteData?.title !== "string" || noteData.title.trim() === "") {
                return sendJSON(res, 400, { error: "Title is required" });
            }

            try {
                const newNote = notes.addNote(noteData.title, noteData.body);
                sendJSON(res, 201, newNote);
            } catch (error) {
                console.error(error);
                sendJSON(res, 500, { error: "Could not save note" });
            }
        });
    }
    // delete
    else if (req.method === "DELETE" && pathname === "/notes") {
        const id = Number(url.searchParams.get("id"));

        try {
            const remaining = notes.deleteNote(id);
            if (remaining === null) {
                return sendJSON(res, 404, { error: "Note not found" });
            }
            sendJSON(res, 200, remaining);
        } catch (error) {
            console.error(error);
            sendJSON(res, 500, { error: "Could not delete note" });
        }
    }
    else {
        sendJSON(res, 404, { error: "Route not found" });
    }
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});