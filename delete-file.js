const fs = require('fs');
// "fs" হলো Node.js এর File System module।
// এটি ব্যবহার করে ফাইল পড়া, লেখা, ডিলিট করা ইত্যাদি করা যায়।

// fs.writeFileSync('./output/temp.txt', 'Temporary file content');
// console.log("Temporary file created.");

// if (fs.existsSync('./output/temp.txt')) {
//     console.log("File exists. Proceeding to delete.");

//     fs.unlinkSync('./output/temp.txt');
//     console.log("Temporary file deleted.");
// }

// try {
//     fs.unlinkSync('./output/nonexistent.txt');
//     console.log("Non-existent file deleted.");
// } catch (error) {
//     console.error(error.message);
// }

fs.writeFile('./output/temp2.txt', 'Asynchronous temporary file content', (err) => {
    if (err) return console.error(err.message);

    console.log("Asynchronous temporary file created.");

    fs.unlink('./output/temp2.txt', (err) => {
        if (err) return console.error(err.message)
        else {
            console.log("Asynchronous temporary file deleted.");
        }
    });
});