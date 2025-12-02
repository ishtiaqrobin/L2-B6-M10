const crypto = require('crypto');

console.log("\n MD5 Hash: ");
const md5Hash = crypto.createHash('md5').update('password123').digest('hex'); //* Not recommended for secure hashing
const md5Hash2 = crypto.createHash('md5').update('password123').digest('hex'); 2

console.log('Input: password1234');
console.log('MD5 HashedPassword: ', md5Hash);
console.log('MD5 HashedPassword: ', md5Hash2);

console.log("\n" + "_".repeat(60) + "\n");

const sha256Hash = crypto.createHash('sha256').update('password123').digest('hex'); //* More secure than MD5
const sha512Hash = crypto.createHash('sha512').update('password123').digest('hex');

console.log("\n SHA-256 Hash: ");
console.log('Input: password1234');
console.log('SHA-256 HashedPassword: ', sha256Hash);
console.log('SHA-256 HashedPassword: ', sha512Hash);

console.log("\n" + "_".repeat(60) + "\n");