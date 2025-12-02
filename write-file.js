const fs = require('fs');
// "fs" হলো Node.js এর File System module।
// এটি ব্যবহার করে ফাইল পড়া, লেখা, ডিলিট করা ইত্যাদি করা যায়।

const content1 = "This is a sample text written to the file by synchronous operation.\n";
// ফাইলে লেখার জন্য কিছু টেক্সট ডিফাইন করা হলো।

try {
    fs.writeFileSync("./output/test-sync.txt", content1);
    // fs.writeFileSync হলো synchronous (blocking) ফাংশন।
    // এর মানে: Node.js এই লাইনে এসে থেমে যাবে যতক্ষণ না ফাইল পুরোপুরি লেখা হয়।
    // এই সময় main thread ব্লক হয়ে যায় এবং অন্য কোনো লাইন execute হয় না।
    //
    // Synchronous I/O operation workflow:
    // 1) ফাংশন কল হয়
    // 2) Node.js থেমে থাকে এবং ফাইল লেখা শেষ হওয়া পর্যন্ত অপেক্ষা করে
    // 3) ফাইল লেখা সম্পন্ন হলে control রিটার্ন করে
    // 4) তারপর পরবর্তী লাইনে execution এগোতে পারে
    console.log("File written successfully (sync).");
    // সফলভাবে ফাইল লেখা হলে এখানে মেসেজ দেখাবে।
} catch (error) {
    console.error("Error writing file (sync):", error.message);
    // যদি synchronous লেখার সময় কোনো সমস্যা হয়, তাহলে এখানে error দেখাবে।
}

//* Output Explanation:
// 1) প্রথমে Node.js ফাইল লেখার কাজ শুরু করবে এবং এই সময় অন্য কাজ থেমে থাকবে।
// 2) ফাইল লেখা শেষ হলে "File written successfully (sync)." প্রিন্ট হবে।


//? ========================================================================


const content2 = "This is a sample text written to the file by asynchronous operation.\n";
// ফাইলে লেখার জন্য কিছু টেক্সট ডিফাইন করা হলো।

fs.writeFile("./output/test-async.txt", content2, (err) => {
    // fs.writeFile হলো asynchronous (non-blocking) ফাংশন।
    // এর মানে: এই ফাংশন কল করার সঙ্গে সঙ্গে Node.js
    // লেখার কাজ ব্যাকগ্রাউন্ডে (Thread Pool-এ) পাঠিয়ে দেয় এবং main thread কে ফ্রি রাখে।
    //
    // Asynchronous execution flow:
    // 1) এই ফাংশন কল হয়
    // 2) Node.js কাজটি Thread Pool-এ দেয়
    // 3) main thread পরবর্তী লাইনগুলো চালিয়ে যায়
    // 4) লেখা শেষ হলে callback queue → event loop → এই callback function execute হয়

    if (err) {
        console.error("Error writing file:", err.message);
        // যদি লেখার সময় কোনো সমস্যা হয়, তাহলে এখানে error দেখাবে।
    } else {
        console.log("File written successfully (async).");
        // সফলভাবে ফাইল লেখা হলে এখানে মেসেজ দেখাবে।
    }
});

console.log("This runs immediately - no blocking here.");
// এই লাইনটি তৎক্ষণাৎ execute হবে,
// কারণ fs.writeFile non-blocking।
// অর্থাৎ main thread লেখার অপেক্ষায় থেমে থাকে না।
// তাই এই লাইনটি fs.writeFile কল করার সাথে সাথেই চলে যায়।

//* Output Explanation:
// 1) প্রথমে "This runs immediately - no blocking here." প্রিন্ট হবে।
// 2) কিছুক্ষণ পর, যখন ফাইল লেখা শেষ হবে,
//    তখন "File written successfully (async)." অথবা error মেসেজ প্রিন্ট হবে।