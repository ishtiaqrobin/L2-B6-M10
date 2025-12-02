const fs = require('fs');
const { get } = require('http');
const path = require('path');

const sourceDir = path.join(__dirname, 'output', "massey-files");
const organizedDir = path.join(__dirname, 'output', "organized");

const categories = {
    images: ['.jpg', '.jpeg', '.png', '.gif', '.bmp'],
    documents: ['.pdf', '.docx', '.txt', '.xlsx', '.pptx'],
    videos: ['.mp4', '.avi', '.mov', '.mkv'],
    audio: ['.mp3', '.wav', '.aac'],
    code: ['.js', '.py', '.java', '.cpp', '.html', '.css'],
    archives: ['.zip', '.rar', '.7z', '.tar', '.gz'],
    spreadsheets: ['.xls', '.xlsx', '.csv'],
    others: []
};

const testFiles = [
    'photo.jpg',
    'document.pdf',
    'video.mp4',
    'audio.mp3',
    'code.js',
    'archive.zip',
    'spreadsheet.xls',
    'other.txt',
    'image.png',
    'document.docx',
    'video.mov',
    'audio.wav',
    'code.py',
    'archive.rar',
    'spreadsheet.csv',
    'other.docx',
    'image.gif',
    'document.xyz',
    'video.mkv',
    'audio.aac',
    'code.java',
    'archive.7z',
];

function initializeDirectories() {
    if (!fs.existsSync(sourceDir)) {
        fs.mkdirSync(sourceDir, { recursive: true });

        testFiles.forEach(file => {
            fs.writeFileSync(path.join(sourceDir, file), `Content of ${file}`);
        })
    }

    console.log("Messy directories files are created.\n");

    if (!fs.existsSync(organizedDir)) {
        fs.mkdirSync(organizedDir, { recursive: true });
    }

    Object.keys(categories).forEach(category => {
        const categoryDir = path.join(organizedDir, category);
        if (!fs.existsSync(categoryDir)) {
            fs.mkdirSync(categoryDir, { recursive: true });
        }
    });

    console.log("Organized directories are created.\n");
}

initializeDirectories();

function getCategory(filename) {
    const ext = path.extname(filename).toLowerCase();
    for (const [category, extensions] of Object.entries(categories)) {
        if (extensions.includes(ext)) {
            return category;
        }
    }
    return 'others';

}

function organizeFiles() {
    console.log("file organizer \n");
    console.log("source: ", sourceDir);
    console.log("destination: ", organizedDir);
    console.log("\n" + "-".repeat(60) + "\n");

    const files = fs.readdirSync(sourceDir);

    if (files.length === 0) {
        console.log("No files to work on");
        return;
    }
    console.log(`found ${files.length} files to organize \n`);

    const stats = {
        total: 0,
        byCategory: {}
    }

    files.forEach(file => {
        const sourcePath = path.join(sourceDir, file);
        const stat = fs.statSync(sourcePath);
        if (stat.isDirectory()) {
            return;
        }

        const category = getCategory(file);
        const destDir = path.join(organizedDir, category);
        const destPath = path.join(destDir, file);

        fs.copyFileSync(sourcePath, destPath);

        stats.total += 1;
        stats.byCategory[category] = (stats.byCategory[category] || 0) + 1;

        console.log(`${file}`);
        console.log(`${category}`);
        console.log(`${stat.size}`);
    });
}

function showHelp() {
    console.log(`
        file organizer - usage:

        commands:
        init - create files
        organize - organize files into categories

        example:
        node file-organizer init
        node file-organizer organize
        `);
}

const command = process.argv[2];

switch (command) {
    case 'init':
        initializeDirectories();
        break;

    case 'organize':
        organizeFiles();
        break

    default:
        showHelp();
        break;
}
