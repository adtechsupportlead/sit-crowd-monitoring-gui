const {
    importDirectory,
    cleanupSVG,
    runSVGO,
    parseColors,
    isEmptyColor,
} = require('@iconify/tools');
const fs = require('fs');

let output = 'src/assets/js/custom-icon-bundle.js';

(async () => {
    // Import icons
    const iconSet = await importDirectory('src/assets/icons/custom', {
        prefix: 'custom',
    });
 
    // Validate, clean up, fix palette and optimise
    await iconSet.forEach(async (name, type) => {
        if (type !== 'icon') {
            return;
        }
 
        const svg = iconSet.toSVG(name);
        if (!svg) {
            // Invalid icon
            iconSet.remove(name);
            return;
        }
 
        // Clean up and optimise icons
        try {
            // Clean up icon code
            await cleanupSVG(svg);
 
            // Assume icon is monotone: replace color with currentColor, add if missing
            // If icon is not monotone, remove this code
            await parseColors(svg, {
                defaultColor: 'currentColor',
                callback: (attr, colorStr, color) => {
                    return !color || isEmptyColor(color) ? colorStr : 'currentColor';
                },
            });
 
            // Optimise
            await runSVGO(svg);
        } catch (err) {
            // Invalid icon
            console.error(`Error parsing ${name}:`, err);
            iconSet.remove(name);
            return;
        }
 
        // Update icon
        iconSet.fromSVG(name, svg);
    });
 
    // Export
    fs.writeFileSync(output, `Iconify.addCollection(${JSON.stringify(iconSet.export())});`, 'utf8');
 })();