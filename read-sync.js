const fs = require("fs");
// "fs" হলো Node.js এর File System module।
// এটি ব্যবহার করে ফাইল পড়া, লেখা, ডিলিট করা ইত্যাদি করা যায়।

console.log("Start reading...");
// Node.js উপরে থেকে নিচে কোড execute করে, তাই এই লাইনটি সর্বপ্রথম প্রিন্ট হবে।

try {
    // fs.readFileSync হলো synchronous (blocking) function।
    // এর মানে: Node.js এই লাইনে এসে থেমে যাবে যতক্ষণ না ফাইল পুরোপুরি পড়ে।
    // এই সময় main thread ব্লক হয়ে যায় এবং অন্য কোনো লাইন execute হয় না।
    //
    // Synchronous I/O operation workflow:
    // 1) ফাংশন কল হয়
    // 2) Node.js থেমে থাকে এবং ফাইল পড়া শেষ হওয়া পর্যন্ত অপেক্ষা করে
    // 3) ফাইল পড়া সম্পন্ন হলে ডাটা রিটার্ন করে
    // 4) তারপর পরবর্তী লাইনে execution এগোতে পারে
    const data = fs.readFileSync("./data/diary.txt", "utf8");

    // ফাইল সফলভাবে পড়ার পরে এখানে আসবে
    console.log("File content:");
    console.log(data);

} catch (error) {
    // ফাইল না পাওয়া গেলে, path ভুল হলে, permission error হলে
    // কোড এখানে এসে error message দেখাবে এবং প্রোগ্রাম ক্র্যাশ করবে না।
    console.error(error.message);
}

console.log("Finished reading.");
// এই লাইনটি সবশেষে execute হবে,
// কারণ এর আগের readFileSync পুরো ফাইল পড়া শেষ না হওয়া পর্যন্ত
// main thread অন্য কোনো কাজ করতে পারে না (blocking behavior)।

//* Output Explanation:
// 1) প্রথমে "Start reading..." প্রিন্ট হবে।
// 2) তারপর Node.js ফাইল পড়তে শুরু করবে এবং এই সময় অন্য কাজ থেমে থাকবে।
// 3) ফাইল পড়া শেষ হলে "File content:" এবং ফাইলের কনটেন্ট প্রিন্ট হবে।
// 4) সবশেষে "Finished reading." প্রিন্ট হবে।