const fs = require('fs');
// "fs" হলো Node.js এর File System module।
// এটি ব্যবহার করে ফাইল পড়া, লেখা, ডিলিট করা ইত্যাদি করা যায়।

fs.writeFileSync('./output/app.log', 'Application started.\n');
console.log("File created");
// fs.writeFileSync হলো synchronous (blocking) ফাংশন।
// এর মানে: Node.js এই লাইনে এসে থেমে যাবে যতক্ষণ না ফাইল পুরোপুরি লেখা হয়।

// Append log entries
const logEntry1 = `\n${new Date().toISOString()} - User logged in.\n`;
fs.appendFileSync('./output/app.log', logEntry1);
console.log("File updated with log entry.");
// fs.appendFileSync হলো synchronous (blocking) ফাংশন।

// Append another log entry
const logEntry2 = `\n${new Date().toISOString()} - User data fetched.\n`;
fs.appendFileSync('./output/app.log', logEntry2);
console.log("File updated with log entry.");
// fs.appendFileSync হলো synchronous (blocking) ফাংশন।