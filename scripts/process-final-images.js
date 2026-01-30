const fs = require('fs-extra');
const path = require('path');

const SOURCE_DIR = 'C:/Users/adars/Desktop/android app/OfflineGallery/Resized signutra without Ref';
const DEST_DIR = 'C:/Users/adars/Desktop/android app/OfflineGallery/src/assets/images';
const DATA_FILE = 'C:/Users/adars/Desktop/android app/OfflineGallery/src/data/localImages.ts';

// Mapping from folder name to category ID and display title
const MAPPING = {
    'corporate': { id: '1', title: 'Corporate Pages' },
    'Maxvida HP DT': { id: '2', title: 'Maxvida HP DT' },
    'Maxvida HP PUL': { id: '3', title: 'Maxvida HP PUL' },
    'Maxvida HPHP SURG': { id: '4', title: 'Maxvida HPHF SURG' },
    'Maxvida HPHF ONCO': { id: '5', title: 'Maxvida HPHF ONCO' },
    'Maxvida advance': { id: '6', title: 'Maxvida Advance' },
    'Maxvida': { id: '7', title: 'Maxvida' },
    'Vidavance INT': { id: '8', title: 'Vidavance INT' },
    'Vidavance ENDO': { id: '9', title: 'Vidavance ENDO' },
    'Vidaslim': { id: '10', title: 'Vidaslim' },
    'Groviva advance PD': { id: '11', title: 'Groviva ADV PD' },
    'Groviva advance PDIN': { id: '12', title: 'Groviva ADV PDIN' },
    'Groviva Lite': { id: '13', title: 'Groviva Lite' },
    'Groviva Gold': { id: '14', title: 'Groviva Gold' },
    'Vivamom': { id: '15', title: 'Vivamom' },
    'Vivamom SF': { id: '16', title: 'Vivamom SF' },
    'Nutramil': { id: '17', title: 'Nutramil' },
};

async function processImages() {
    console.log('Processing final WebP images from "Resized signutra without Ref"...\n');

    // Clear and recreate destination
    await fs.emptyDir(DEST_DIR);

    const folders = await fs.readdir(SOURCE_DIR);
    const imageMap = {};

    for (const folder of folders) {
        const mapping = MAPPING[folder];
        if (!mapping) {
            console.warn(`⚠ Skipping unknown folder: ${folder}`);
            continue;
        }

        const { id: categoryId, title } = mapping;
        console.log(`Processing: ${folder} → Category ${categoryId} (${title})`);

        // Create category directory
        const categoryDir = path.join(DEST_DIR, categoryId);
        await fs.ensureDir(categoryDir);

        const folderPath = path.join(SOURCE_DIR, folder);
        const files = await fs.readdir(folderPath);

        // Filter and sort WebP files
        let webpFiles = files
            .filter(file => /\.webp$/i.test(file))
            .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

        imageMap[categoryId] = [];

        for (let i = 0; i < webpFiles.length; i++) {
            const originalFilename = webpFiles[i];
            const srcPath = path.join(folderPath, originalFilename);
            const destFilename = `${i + 1}.webp`;
            const destPath = path.join(categoryDir, destFilename);

            // Copy file with new name
            await fs.copy(srcPath, destPath);

            // Extract refText from original filename (without extension)
            const refText = originalFilename.replace(/\.webp$/i, '');

            imageMap[categoryId].push({
                id: `${i + 1}`,
                requirePath: `require('../assets/images/${categoryId}/${destFilename}')`,
                title: title,
                refText: refText.replace(/'/g, "\\'") // Escape single quotes
            });

            process.stdout.write('.');
        }
        console.log(` [${webpFiles.length} files]`);
    }

    // Generate localImages.ts
    console.log('\nGenerating localImages.ts...');

    let fileContent = `// Auto-generated image imports - Final Source of Truth\n\n`;
    fileContent += `export interface ImageObject {\n`;
    fileContent += `  id: string;\n`;
    fileContent += `  source: any;\n`;
    fileContent += `  title: string;\n`;
    fileContent += `  refText: string;\n`;
    fileContent += `}\n\n`;
    fileContent += `export const LOCAL_IMAGES: Record<string, ImageObject[]> = {\n`;

    // Sort by category ID numerically
    const sortedIds = Object.keys(imageMap).sort((a, b) => parseInt(a) - parseInt(b));

    for (const id of sortedIds) {
        const images = imageMap[id];
        fileContent += `  '${id}': [\n`;
        for (const img of images) {
            fileContent += `    { id: '${img.id}', source: ${img.requirePath}, title: '${img.title}', refText: '${img.refText}' },\n`;
        }
        fileContent += `  ],\n`;
    }
    fileContent += `};\n`;

    await fs.writeFile(DATA_FILE, fileContent);
    console.log(`✓ Generated ${DATA_FILE}`);
    console.log('\n✅ Done! All images processed successfully.');
}

processImages().catch(console.error);
