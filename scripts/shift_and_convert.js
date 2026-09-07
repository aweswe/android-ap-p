const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const baseDir = path.resolve(__dirname, '../src/assets/images');
const scratchDir = 'C:\\Users\\adars\\.gemini\\antigravity-ide\\brain\\a36f7b95-d960-4288-bf69-e0fe94a1eae7\\scratch';

// 1. Safe directory shifts
const tempRenames = [
    ['19', 'temp_19'],
    ['18', 'temp_18'],
    ['17', 'temp_17'],
    ['16', 'temp_16'],
    ['15', 'temp_15']
];

for (const [from, to] of tempRenames) {
    const fromPath = path.join(baseDir, from);
    const toPath = path.join(baseDir, to);
    if (fs.existsSync(fromPath)) {
        fs.renameSync(fromPath, toPath);
        console.log('Renamed: ' + from + ' -> ' + to);
    }
}

const finalRenames = [
    ['temp_17', '16'], // Nutramil
    ['temp_15', '18'], // Vivamom
    ['temp_16', '19'], // Vivamom SF
    ['temp_18', '20'], // Vidavance ONCO
    ['temp_19', '21']  // Groviva ONCO
];

for (const [from, to] of finalRenames) {
    const fromPath = path.join(baseDir, from);
    const toPath = path.join(baseDir, to);
    if (fs.existsSync(fromPath)) {
        fs.renameSync(fromPath, toPath);
        console.log('Renamed: ' + from + ' -> ' + to);
    }
}

// Ensure 15 and 17 exist
fs.mkdirSync(path.join(baseDir, '15'), { recursive: true });
fs.mkdirSync(path.join(baseDir, '17'), { recursive: true });

async function processNutra1() {
    const inputFolder = path.join(scratchDir, 'nutra1_raw', 'Nutramil');
    const files = fs.readdirSync(inputFolder)
        .filter(f => f.toLowerCase().endsWith('.jpg') || f.toLowerCase().endsWith('.png'))
        .sort((a, b) => {
            const numA = parseInt((a.match(/\d+/) || [0])[0], 10);
            const numB = parseInt((b.match(/\d+/) || [0])[0], 10);
            return numA - numB;
        });

    console.log('Nutra 1 files sorted:', files);
    for (let i = 0; i < files.length; i++) {
        const inputPath = path.join(inputFolder, files[i]);
        const outputPath = path.join(baseDir, '15', (i + 1) + '.webp');
        await sharp(inputPath).webp({ quality: 90 }).toFile(outputPath);
        console.log('Nutra 1 Slide ' + (i + 1) + ' -> ' + outputPath);
    }
}

async function processNutraPR() {
    const inputFolder = path.join(scratchDir, 'nutrapr_raw', 'Nutramil PremiumAPK');
    const files = fs.readdirSync(inputFolder)
        .filter(f => f.toLowerCase().endsWith('.jpg') || f.toLowerCase().endsWith('.png'))
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

    console.log('Nutra PR files sorted:', files);
    for (let i = 0; i < files.length; i++) {
        const inputPath = path.join(inputFolder, files[i]);
        const outputPath = path.join(baseDir, '17', (i + 1) + '.webp');
        await sharp(inputPath).webp({ quality: 90 }).toFile(outputPath);
        console.log('Nutra PR Slide ' + (i + 1) + ' -> ' + outputPath);
    }
}

async function run() {
    await processNutra1();
    await processNutraPR();
    console.log('All image operations completed successfully!');
}

run().catch(err => {
    console.error(err);
    process.exit(1);
});
