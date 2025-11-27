const fs = require('fs');
const path = require('path');

const htmlDir = path.join(__dirname, 'frontend', 'html');

// Get all HTML files in the html directory
const htmlFiles = fs.readdirSync(htmlDir).filter(file => file.endsWith('.html'));

htmlFiles.forEach(file => {
    const filePath = path.join(htmlDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Update CSS and JS paths
    content = content.replace(/href="\.\.\/(css\/[^"]+\.css)"/g, 'href="/$1"');
    content = content.replace(/src="\.\.\/(js\/[^"]+\.js)"/g, 'src="/$1"');
    
    // Update any image paths if needed
    content = content.replace(/src="\.\.\/(images\/[^"]+)"/g, 'src="/$1"');
    
    // Write the updated content back to the file
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated paths in ${file}`);
});

console.log('All HTML files have been updated!');
