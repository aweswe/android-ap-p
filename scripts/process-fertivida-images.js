const fs = require('fs-extra');
const path = require('path');
const sharp = require('sharp');

const SRC_DIR = 'C:\\Users\\adars\\Downloads\\images1';
const PROJECT_DIR = 'C:\\Users\\adars\\.gemini\\antigravity-ide\\scratch\\android-ap-p';
const IMAGES_DIR = path.join(PROJECT_DIR, 'src/assets/images');
const DEST_DIR = path.join(IMAGES_DIR, '1');

async function processImages() {
  console.log('Starting Fertivida image conversion process...');

  // Ensure source directory exists
  if (!await fs.exists(SRC_DIR)) {
    throw new Error(`Source directory not found: ${SRC_DIR}`);
  }

  // Get and sort all images in source directory
  const files = await fs.readdir(SRC_DIR);
  // Sort them naturally/alphabetically so they match the sequence (01 to 10)
  const imageFiles = files
    .filter(f => /\.(jpg|jpeg|png)$/i.test(f))
    .sort();

  console.log(`Found ${imageFiles.length} images to process:`);
  console.log(imageFiles);

  if (imageFiles.length === 0) {
    throw new Error('No images found in source directory.');
  }

  // Clear/create dest folder
  if (await fs.exists(DEST_DIR)) {
    console.log(`Clearing existing destination directory: ${DEST_DIR}`);
    await fs.emptyDir(DEST_DIR);
  } else {
    await fs.ensureDir(DEST_DIR);
  }

  // Convert each image
  for (let i = 0; i < imageFiles.length; i++) {
    const file = imageFiles[i];
    const srcPath = path.join(SRC_DIR, file);
    const destFileName = `${i + 1}.webp`;
    const destPath = path.join(DEST_DIR, destFileName);

    console.log(`Converting [${i + 1}/${imageFiles.length}]: ${file} -> ${destFileName}`);
    await sharp(srcPath)
      .webp({ quality: 90 }) // slight reduction, high quality
      .toFile(destPath);
  }

  console.log('Image conversion complete!');

  // Clean up other category directories (2 to 17)
  console.log('Cleaning up other category folders under assets/images...');
  const dirs = await fs.readdir(IMAGES_DIR);
  for (const dir of dirs) {
    if (dir !== '1') {
      const dirPath = path.join(IMAGES_DIR, dir);
      if ((await fs.stat(dirPath)).isDirectory()) {
        console.log(`Deleting unused category directory: ${dir}`);
        await fs.remove(dirPath);
      }
    }
  }

  console.log('Cleanup complete!');
}

processImages().catch(err => {
  console.error('Error during image processing:', err);
  process.exit(1);
});
