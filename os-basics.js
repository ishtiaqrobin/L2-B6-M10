const os = require('os');

console.log("Operating System Information:");

console.log(`Platform: ${os.platform()}`);
console.log(`Architecture: ${os.arch()}`);
console.log(`CPU Architecture: ${os.arch()}`);
console.log(`CPU Model: ${os.cpus()[0].model}`);
console.log(`CPU Speed: ${os.cpus()[0].speed} GHz`);
console.log(`OS Type: ${os.type()}`);
console.log(`OS Release: ${os.release()}`);
console.log(`Hostname: ${os.hostname()}`);
console.log(`Number of CPUs: ${os.cpus().length}`);
console.log(`Total Memory: ${(os.totalmem() / (1024 ** 3)).toFixed(2)} GB`);
console.log(`Free Memory: ${(os.freemem() / (1024 ** 3)).toFixed(2)} GB`);
console.log(`Home Directory: ${os.homedir()}`);
console.log(`Uptime: ${(os.uptime() / 3600).toFixed(2)} hours`);
console.log(`User Information: ${os.userInfo().username}`);

console.log("\n" + "_".repeat(60) + "\n");