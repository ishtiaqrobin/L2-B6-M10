const fs = require('fs');
// "fs" হলো Node.js এর File System module।
// এটি ব্যবহার করে ফাইল পড়া, লেখা, ডিলিট করা ইত্যাদি করা যায়।

console.log("Start reading...");
// প্রথমে এই লাইনটি দেখাবে যে পড়া শুরু হবে।
// Node.js কোডকে উপরে থেকে নিচে (synchronously) execute করে,
// তাই এটি সবচেয়ে আগে রান করবে।

// fs.readFile হলো asynchronous (Non-blocking) function।
// এর মানে: এই ফাংশনটি কল করার সঙ্গে সঙ্গে Node.js ফাইল পড়ার কাজ
// ব্যাকগ্রাউন্ডে Thread Pool-এ (background worker-এ) পাঠিয়ে দেয় এবং main thread কে ফ্রি রাখে।
// ফলে main thread পরবর্তী কোডগুলিও সাথে সাথে execute করতে পারে।
//
// Asynchronous execution flow:
// 1) এই ফাংশন কল হয়
// 2) Node.js কাজটি Thread Pool-এ দেয়
// 3) main thread পরবর্তী লাইনগুলো চালিয়ে যায়
// 4) ফাইল পড়া শেষ হলে callback queue → event loop → এই callback function execute হয়

fs.readFile("./data/diary.txt", "utf8", (error, data) => {
    // এই callback শুধুমাত্র তখনই execute হবে যখন Thread Pool (background worker) ফাইল পড়া শেষ করবে।

    if (error) {
        console.error(error.message);
        // ফাইল পাওয়া না গেলে বা পড়তে সমস্যা হলে এখানে error দেখাবে।
    } else {
        console.log("File content:");
        console.log(data);
        // সফলভাবে ফাইল পড়া হলে এখানে কনটেন্ট প্রিন্ট হবে।
        console.log("Finished reading.");
        // এই লাইনটি সবশেষে execute হবে,
    }
});

console.log("This runs immediately - no blocking here.");
// এই লাইনটি দ্বিতীয় console.log-এর মতোই তৎক্ষণাৎ execute হবে,
// কারণ fs.readFile non-blocking।
// অর্থাৎ main thread ফাইল পড়ার অপেক্ষায় থেমে থাকে না।
// তাই এই লাইনটি fs.readFile কল করার সাথে সাথেই চলে যায়।

//* Output Explanation:
// 1) প্রথমে "Start reading..." প্রিন্ট হবে।
// 2) তারপর "This runs immediately - no blocking here." প্রিন্ট হবে।
// 3) কিছুক্ষণ পর, যখন ফাইল পড়া শেষ হবে,
//    তখন "File content:" এবং ফাইলের কনটেন্ট প্রিন্ট হবে।
// 4) সবশেষে "Finished reading." প্রিন্ট হবে।