//Import the bult_in file system module
//fs module is used to work with files in node js

const { log } = require('console');
const fs= require('fs');

fs.writeFileSync('demo.txt', 'Hello its Node js writing file using fs module');

const data = fs.readFileSync('demo.txt', 'utf-8');

//utf 8 Read this file amnd give me the result as normal redable text
console.log(data);
