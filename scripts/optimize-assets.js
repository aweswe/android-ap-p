const fs = require('fs-extra');
const path = require('path');
const sharp = require('sharp');

const DATA_FILE = path.join(__dirname, '../src/data/localImages.ts');
const IMAGES_DIR = path.join(__dirname, '../src/assets/images');
const WEBP_DIR = path.join(__dirname, '../src/assets/images_webp');

async function convertRefImages() {
    console.log('Reading localImages.ts...');
    let content = await fs.readFile(DATA_FILE, 'utf8');

    // Regex to find require('../assets/images/X/Y.jpg')
    const requireRegex = /require\('\.\.\/assets\/images\/(\d+)\/(\d+)\.(jpg|jpeg|png)'\)/g;
    const matches = [...content.matchAll(requireRegex)];

    console.log(`Found ${matches.length} image references.`);

    await fs.ensureDir(WEBP_DIR);

    for (const match of matches) {
        const fullMatch = match[0];
        const categoryId = match[1];
        const filename = match[2];
        const ext = match[3];

        const srcPath = path.join(IMAGES_DIR, categoryId, `${filename}.${ext}`);
        const destDir = path.join(WEBP_DIR, categoryId);
        const destPath = path.join(destDir, `${filename}.webp`);

        await fs.ensureDir(destDir);

        if (await fs.exists(srcPath)) {
            console.log(`Converting: ${categoryId}/${filename}.${ext} -> webp`);
            await sharp(srcPath)
                .webp({ quality: 85 })
                .toFile(destPath);

            // Update content string
            const newRequire = `require('../assets/images/${categoryId}/${filename}.webp')`;
            content = content.replace(fullMatch, newRequire);
        } else {
            console.warn(`File not found: ${srcPath}`);
        }
    }

    // Write the updated file
    // Note: We need to coordinate the folder rename or just update the path in the require
    // Let's just update the path to the same folder but with .webp extension
    // And then we will replace the original images folder with the webp one.

    await fs.writeFile(DATA_FILE, content);
    console.log('Updated localImages.ts with .webp references.');

    // Now replace the original folder
    console.log('Replacing original images folder with optimized webp folder...');
    const backupDir = path.join(__dirname, '../src/assets/images_backup');
    if (await fs.exists(backupDir)) await fs.remove(backupDir);

    await fs.move(IMAGES_DIR, backupDir);
    await fs.move(WEBP_DIR, IMAGES_DIR);

    console.log('Successfully optimized images and updated references!');
    console.log('Unused images are preserved in src/assets/images_backup');
}

convertRefImages().catch(console.error);
