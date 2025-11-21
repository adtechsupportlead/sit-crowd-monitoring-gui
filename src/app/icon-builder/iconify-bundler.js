"use strict";

const fs = require('fs');
const {Collection} = require('@iconify/json-tools');

// Include all icons
let icons = [
    "gg:menu-left",
    "bx:bx-cctv",
    "ic:baseline-sensors",
    "bx:bx-bell",
    "iconoir:reports",
    "codicon:tools",
    "bx:bx-file",
    "akar-icons:calendar",
    "akar-icons:download",
    "ei:chevron-down",
    "fluent:circle-small-20-filled",
    "twemoji:letter-w",
    "twemoji:letter-e",
    "ep:setting",
    "emojione-monotone:letter-c",
    "emojione-monotone:letter-h",
    "fluent:save-24-regular",
    "uil:edit-alt",
    "vaadin:close-small"
];

let output = 'src/assets/js/icon-bundle.js';
let pretty = false;

// Sort icons by collections: filtered[prefix][array of icons]
let filtered = {};
icons.forEach(icon => {
    let parts = icon.split(':'),
        prefix;

    if (parts.length > 1) {
        prefix = parts.shift();
        icon = parts.join(':');
    } else {
        parts = icon.split('-');
        prefix = parts.shift();
        icon = parts.join('-');
    }
    if (filtered[prefix] === void 0) {
        filtered[prefix] = [];
    }
    if (filtered[prefix].indexOf(icon) === -1) {
        filtered[prefix].push(icon);
    }
});

// Parse each collection
let code = '';
Object.keys(filtered).forEach(prefix => {
    let collection = new Collection();
    if (!collection.loadIconifyCollection(prefix)) {
        console.error('Error loading collection', prefix);
        return;
    }

    code += collection.scriptify({
        icons: filtered[prefix],
        optimize: true,
        pretty: pretty
    });
});

// Save code
fs.writeFileSync(output, code, 'utf8');
console.log('Saved bundle to', output, ' (' + code.length + ' bytes)');