// Part 1

const fs = require('fs');
const path = require('path');
const EventEmitter = require('events');
const os = require('os');
const zlib = require('zlib');
const { pipeline } = require('stream');

// Q1
function logPaths() {
    console.log({
        File: __filename,
        Dir: __dirname
    });
}
logPaths();


// Q2
function getFileName(filePath) {
    return path.basename(filePath);
}
console.log(getFileName("/user/files/report.pdf"));


// Q3
function buildPath(pathObj) {
    return path.format(pathObj);
}
console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));


//q4
function getExtension(filePath) {
    return path.extname(filePath);
}
console.log(getExtension("/docs/readme.md"));


// Q5
function parseFilePath(filePath) {
    const parsed = path.parse(filePath);
    return {
        Name: parsed.name,
        Ext: parsed.ext
    };
}
console.log(parseFilePath("/home/app/main.js"));


// Q6
function isAbsolutePath(filePath) {
    return path.isAbsolute(filePath);
}
console.log(isAbsolutePath("/home/user/file.txt"));


// Q7
function joinSegments(...segments) {
    return path.join(...segments);
}
console.log(joinSegments("src", "components", "App.js"));


// Q8
function getAbsolutePath(relativePath) {
    return path.resolve(relativePath);
}
console.log(getAbsolutePath("./index.js"));


// Q9
function joinTwoPaths(path1, path2) {
    return path.join(path1, path2);
}
console.log(joinTwoPaths("/folder1", "folder2/file.txt"));


// Q10
function deleteFileAsync(filePath) {
    fs.unlink(filePath, (err) => {
        if (err) return console.log(err.message);
        console.log(`The ${path.basename(filePath)} is deleted.`);
    });
}



// Q11
function createFolderSync(folderPath) {
    try {
        if (!fs.existsSync(folderPath)) {
            fs.mkdirSync(folderPath, { recursive: true });
        }
        console.log("Success");
    } catch (err) {
        console.log("Error creating folder");
    }
}



// Q12
const customEmitter = new EventEmitter();

customEmitter.on('start', () => {
    console.log('Welcome event triggered!');
});
customEmitter.emit('start');


// Q13
customEmitter.on('login', (username) => {
    console.log(`User logged in: ${username}`);
});
customEmitter.emit('login', 'Ahmed');


// Q14
function readFileSync(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf-8');
        console.log(`the file content => "${content}"`);
    } catch (err) {
        console.log("Error reading file");
    }
}



// Q15
function writeFileAsync(filePath, content) {
    fs.writeFile(filePath, content, 'utf-8', (err) => {
        if (err) return console.log(err.message);
        console.log("Async save");
    })
}



// Q16
function checkDirExists(dirPath) {
    return fs.existsSync(dirPath);
}
console.log(checkDirExists("./notes.txt"));


// Q17
function getOsInfo() {
    return {
        Platform: os.platform(),
        Arch: os.arch()
    };
}
console.log(getOsInfo());


// Q18
function readFileStream(filePath) {
    const readStream = fs.createReadStream(filePath, { encoding: 'utf-8' });
    readStream.on('data', (chunk) => {
        console.log("Chunk received:", chunk);
    });
}



// Q19
function copyFileStream(source, dest) {
    const readStream = fs.createReadStream(source);
    const writeStream = fs.createWriteStream(dest);

    readStream.pipe(writeStream);
    writeStream.on('finish', () => {
        console.log("File copied using streams");
    });
}



// Q20
function compressFile(source, dest) {
    const readStream = fs.createReadStream(source);
    const writeStream = fs.createWriteStream(dest);
    const gzip = zlib.createGzip();

    pipeline(readStream, gzip, writeStream, (err) => {
        if (err) {
            console.log("Compression failed:", err.message);
        } else {
            console.log("File compressed successfully");
        }
    })
}











// Part 2

const http = require('http');

const filePath = path.join(__dirname, 'users.json');


function readUsersFromFile() {
    try {
        if (!fs.existsSync(filePath)) {
            fs.writeFileSync(filePath, JSON.stringify([]));
        }
        const data = fs.readFileSync(filePath, 'utf-8');
        return JSON.parse(data || '[]');
    } catch (err) {
        return [];
    }
}


function writeUsersToFile(users) {
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2), 'utf-8');
}


const server = http.createServer((req, res) => {
    const { method, url } = req;
    res.setHeader('Content-Type', 'application/json');

    // 1)
    if (method === 'POST' && url === '/user') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            try {
                const newUser = JSON.parse(body);
                const users = readUsersFromFile();

                // Check if email already exists
                const emailExists = users.some(u => u.email === newUser.email);
                if (emailExists) {
                    res.statusCode = 400;
                    return res.end(JSON.stringify({ message: "Email already exists." }));
                }

            
                newUser.id = users.length > 0 ? users[users.length - 1].id + 1 : 1;
                users.push(newUser);
                writeUsersToFile(users);

                res.statusCode = 201;
                res.end(JSON.stringify({ message: "User added successfully." }));
            } catch (err) {
                res.statusCode = 400;
                res.end(JSON.stringify({ message: "Invalid JSON body." }));
            }
        });
    }

    // 2)
    else if (method === 'PATCH' && url.startsWith('/user/')) {
        const id = parseInt(url.split('/')[2]);
        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            try {
                const updates = JSON.parse(body);
                const users = readUsersFromFile();
                const userIndex = users.findIndex(u => u.id === id);

                if (userIndex === -1) {
                    res.statusCode = 404;
                    return res.end(JSON.stringify({ message: "User ID not found." }));
                }

               
                users[userIndex] = { ...users[userIndex], ...updates };
                writeUsersToFile(users);

                res.statusCode = 200;
                res.end(JSON.stringify({ message: "User updated successfully." }));
            } catch (err) {
                res.statusCode = 400;
                res.end(JSON.stringify({ message: "Invalid JSON body." }));
            }
        });
    }

    // 3)
    else if (method === 'DELETE' && url.startsWith('/user/')) {
        const id = parseInt(url.split('/')[2]);
        const users = readUsersFromFile();
        const userIndex = users.findIndex(u => u.id === id);

        if (userIndex === -1) {
            res.statusCode = 404;
            return res.end(JSON.stringify({ message: "User ID not found." }));
        }

        users.splice(userIndex, 1);
        writeUsersToFile(users);

        res.statusCode = 200;
        res.end(JSON.stringify({ message: "User deleted successfully." }));
    }

    // 4)
    else if (method === 'GET' && url === '/user') {
        const users = readUsersFromFile();
        res.statusCode = 200;
        res.end(JSON.stringify(users));
    }

    // 5)
    else if (method === 'GET' && url.startsWith('/user/')) {
        const id = parseInt(url.split('/')[2]);
        const users = readUsersFromFile();
        const user = users.find(u => u.id === id);

        if (!user) {
            res.statusCode = 404;
            return res.end(JSON.stringify({ message: "User not found." }));
        }

        res.statusCode = 200;
        res.end(JSON.stringify(user));
    }


    else {
        res.statusCode = 404;
        res.end(JSON.stringify({ message: "Route not found." }));
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});