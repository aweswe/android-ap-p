const fs = require('fs-extra');
const path = require('path');
const sharp = require('sharp');

const IMAGES_DIR = 'C:/Users/adars/Desktop/android app/OfflineGallery/src/assets/images';
const DATA_FILE = 'C:/Users/adars/Desktop/android app/OfflineGallery/src/data/localImages.ts';

async function convertPngToWebp() {
    console.log('Targeting PNG files in src/assets/images...');
    console.log('Config: 30% Scale, 90% WebP Quality');

    const categories = await fs.readdir(IMAGES_DIR);
    let updatedCount = 0;

    for (const categoryId of categories) {
        const categoryPath = path.join(IMAGES_DIR, categoryId);
        if (!(await fs.stat(categoryPath)).isDirectory()) continue;

        const files = await fs.readdir(categoryPath);
        const pngFiles = files.filter(f => f.toLowerCase().endsWith('.png'));

        for (const pngFile of pngFiles) {
            const srcPath = path.join(categoryPath, pngFile);
            const destFilename = pngFile.replace(/\.png$/i, '.webp');
            const destPath = path.join(categoryPath, destFilename);

            try {
                const metadata = await sharp(srcPath).metadata();
                const newWidth = Math.round(metadata.width * 0.30);

                console.log(`Converting ${categoryId}/${pngFile} (${metadata.width}px -> ${newWidth}px)`);

                await sharp(srcPath)
                    .resize({ width: newWidth })
                    .webp({ quality: 90 })
                    .toFile(destPath);

                // Delete original PNG
                await fs.remove(srcPath);
                updatedCount++;
                process.stdout.write(' [OK] ');
            } catch (err) {
                console.error(`\nError processing ${pngFile}:`, err);
            }
        }
    }

    console.log(`\nSuccessfully converted ${updatedCount} PNG files to WebP.`);

    // Sync localImages.ts references (replace .png with .webp if any exist)
    console.log('Syncing localImages.ts references...');
    let content = await fs.readFile(DATA_FILE, 'utf8');
    const newContent = content.replace(/\.png'\)/g, ".webp')");

    if (content !== newContent) {
        await fs.writeFile(DATA_FILE, newContent);
        console.log('Updated localImages.ts references.');
    } else {
        console.log('No PNG references found in localImages.ts to update.');
    }
}

convertPngToWebp().catch(console.error);
