const path = require('path');
// "path" হলো Node.js এর Path module।
// এটি ব্যবহার করে ফাইল এবং ডিরেক্টরির পাথ নিয়ে কাজ করা যায়।

console.log("Current file info: \n");
console.log("Filename: ", __filename);
console.log("Directory: ", __dirname);

console.log("\n" + "_".repeat(60), "\n");

const filePath = '/ishtiaq_robin/documents/nextLevel.pdf';

console.log("Analyzing path: ", filePath, "\n");
console.log("Directory: ", path.dirname(filePath));
console.log("Base Name: ", path.basename(filePath));
console.log("File Extension: ", path.extname(filePath));
console.log("File Name: ", path.basename(filePath, path.extname(filePath)));

console.log("\n" + "_".repeat(60), "\n");

const parsePath = path.parse(filePath);
console.log("Parsed Path Object: ", parsePath);

console.log("\n" + "_".repeat(60), "\n");

console.log("Formatted Path: ", path.format(parsePath));