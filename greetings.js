const args = process.argv;

// process.argv[0] = is the path to the Node.js executable
// process.argv[1] = is the path to the script file
// process.argv[2] = and onwards are the command line arguments

const name = args[2] || 'Guest'; // Default to 'Guest' if no name is provided
const time = new Date().getHours();

let greeting;

if (time < 12) {
    greeting = 'Good morning';
} else if (time < 18) {
    greeting = 'Good afternoon';
} else {
    greeting = 'Good evening';
}

console.log(`${greeting} ${name}`);