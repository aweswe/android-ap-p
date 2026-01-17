const fs = require('fs-extra');
const path = require('path');
const sharp = require('sharp');

const SOURCE_DIR = 'C:/Users/adars/Desktop/android app/OfflineGallery/Aupam';
const DEST_DIR = 'C:/Users/adars/Desktop/android app/OfflineGallery/src/assets/images';
const DATA_FILE = 'C:/Users/adars/Desktop/android app/OfflineGallery/src/data/localImages.ts';

const MAPPING = {
    'Corporate pages': '1',
    'Maxvida HP DT': '2',
    'Mxvida HP PUL': '3',
    'Maxvida HPHF SURG': '4',
    'Maxvida HPHF ONCO': '5',
    'Maxvida Advance': '6',
    'Maxvida': '7',
    'Vidavance INT': '8',
    'Vidavance ENDO': '9',
    'Vidaslim': '10',
    'Groviva Advance PD': '11',
    'Groviva Advance PDIN': '12',
    'Groviva lite': '13',
    'Groviva Gold': '14',
    'Vivamom': '15',
    'Vivamom SF': '16',
    'Nutramil': '17',
};

async function processImages() {
    console.log('Starting high-quality WebP conversion (Scale: 30%, Quality: 90%)...');

    // Ensure destination exists
    await fs.ensureDir(DEST_DIR);

    const folders = await fs.readdir(SOURCE_DIR);
    const imageMap = {};

    for (const folder of folders) {
        const categoryId = MAPPING[folder];
        if (!categoryId) {
            console.warn(`Skipping unknown folder: ${folder}`);
            continue;
        }

        console.log(`Processing category: ${folder} (ID: ${categoryId})`);

        // Create category directory
        const categoryDir = path.join(DEST_DIR, categoryId);
        await fs.ensureDir(categoryDir);
        await fs.emptyDir(categoryDir); // Clear existing images

        const folderPath = path.join(SOURCE_DIR, folder);
        const files = await fs.readdir(folderPath);

        // Filter and sort image files
        let imageFiles = files
            .filter(file => /\.(jpg|jpeg|png)$/i.test(file))
            .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

        imageMap[categoryId] = [];

        for (let i = 0; i < imageFiles.length; i++) {
            const filename = imageFiles[i];
            const srcPath = path.join(folderPath, filename);
            const destFilename = `${i + 1}.webp`;
            const destPath = path.join(categoryDir, destFilename);

            try {
                // Get image metadata to calculate dimensions
                const metadata = await sharp(srcPath).metadata();
                const newWidth = Math.round(metadata.width * 0.30);

                // Resize to 30% and convert to WebP at 90% quality
                await sharp(srcPath)
                    .resize({ width: newWidth })
                    .webp({ quality: 90 })
                    .toFile(destPath);

                imageMap[categoryId].push({
                    id: `${i + 1}`,
                    requirePath: `require('../assets/images/${categoryId}/${destFilename}')`,
                    title: folder,
                    refText: filename.replace(/\.(jpg|jpeg|png|webp)$/i, '')
                });

                process.stdout.write('.');
            } catch (err) {
                console.error(`\nError processing ${filename}:`, err);
            }
        }
        console.log('\nDone.');
    }

    // Generate localImages.ts with .webp references
    let fileContent = `// Auto-generated image imports\n\n`;
    fileContent += `export const LOCAL_IMAGES: Record<string, any[]> = {\n`;

    for (const [id, images] of Object.entries(imageMap)) {
        fileContent += `  '${id}': [\n`;
        for (const img of images) {
            fileContent += `    { id: '${img.id}', source: ${img.requirePath}, title: '${img.title}', refText: '${img.refText}' },\n`;
        }
        fileContent += `  ],\n`;
    }
    fileContent += `};\n`;

    await fs.writeFile(DATA_FILE, fileContent);
    console.log(`Generated ${DATA_FILE}`);
}

processImages().catch(console.error);
