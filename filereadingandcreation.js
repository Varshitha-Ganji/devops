const fs = require('fs');
fs.writeFileSync("sample.txt", "This is a Node.js file");
console.log("File created successfully");
const fs = require('fs');
const data = fs.readFileSync("sample.txt", "utf-8");
console.log(data);
###asynurous file read
const fs = require('fs');
fs.readFile("sample.txt", "utf-8", (err, data) => {
if (err) {
console.log("Error reading file");
} else {
console.log(data);
}
});