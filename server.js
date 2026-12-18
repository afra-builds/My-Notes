    const http = require("http");
    const notes = require("./notes.js");
        //get
    const server = http.createServer((req,res) => {
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
        res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        res.writeHead(204);
        res.end();
        return;
       }
        const url = new URL(req.url, "http://localhost:3000");
        if(req.method === "GET" && url.pathname === "/notes"){
            res.writeHead(200,{"Content-Type":"application/json"});
            res.end(JSON.stringify(notes.listNotes()));
        }
        //post
        else if(req.method === "POST" && url.pathname === "/notes"){
            let body = "";
            req.on("data",(chunk) => {
                body += chunk;
            });
            req.on("end",() => {
                const noteData= JSON.parse(body);
                if(noteData.title&& noteData.title.trim() !== ""){
                    const newNote = notes.addNote(noteData.title,noteData.body);
                    res.writeHead(201,{"Content-Type":"application/json"});
                    res.end(JSON.stringify(newNote));
                } else {
                    res.writeHead(400,{"Content-Type":"application/json"});
                    res.end(JSON.stringify({error:"Title is required"}));
                    return;
                }
            
            });
        }
        // delete
        
        else if(req.method === "DELETE" && url.pathname ==="/notes") {
        const id = Number(url.searchParams.get("id"));

        const deletedNote = notes.deleteNote(id);

        res.writeHead(200, {"Content-Type": "application/json"});
        res.end(JSON.stringify(deletedNote));
    }

    else{
        res.writeHead(404,{"Content-Type":"application/json"});
        res.end(JSON.stringify({error:"note not found"}));
    }
    });
    server.listen(3000, () => {
    console.log("Server running on port 3000");
    });