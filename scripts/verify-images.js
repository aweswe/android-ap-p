const fs = require('fs-extra');
const path = require('path');

const IMAGES_DIR = 'C:/Users/adars/Desktop/android app/OfflineGallery/src/assets/images';
const DATA_FILE = 'C:/Users/adars/Desktop/android app/OfflineGallery/src/data/localImages.ts';

async function verifyAndFix() {
    console.log('Verifying localImages.ts references against actual files...\n');

    const content = await fs.readFile(DATA_FILE, 'utf8');

    // Extract all require paths
    const requireRegex = /require\('\.\.\/assets\/images\/(\d+)\/([^']+)'\)/g;
    const matches = [...content.matchAll(requireRegex)];

    let missingFiles = [];

    for (const match of matches) {
        const categoryId = match[1];
        const filename = match[2];
        const fullPath = path.join(IMAGES_DIR, categoryId, filename);

        if (!await fs.pathExists(fullPath)) {
            missingFiles.push({ categoryId, filename, fullPath });
        }
    }

    if (missingFiles.length === 0) {
        console.log('✓ All file references are valid!');
    } else {
        console.log('✗ Found missing files:');
        for (const f of missingFiles) {
            console.log(`  - Category ${f.categoryId}: ${f.filename}`);
        }
    }

    // Also check for extra files not referenced
    console.log('\n--- Checking for extra files in each category ---');
    const categories = await fs.readdir(IMAGES_DIR);

    for (const cat of categories) {
        const catPath = path.join(IMAGES_DIR, cat);
        if (!(await fs.stat(catPath)).isDirectory()) continue;

        const files = await fs.readdir(catPath);
        const webpFiles = files.filter(f => f.endsWith('.webp'));

        for (const file of webpFiles) {
            const searchStr = `require('../assets/images/${cat}/${file}')`;
            if (!content.includes(searchStr)) {
                console.log(`  Extra file not referenced: ${cat}/${file}`);
            }
        }
    }
}

verifyAndFix().catch(console.error);
