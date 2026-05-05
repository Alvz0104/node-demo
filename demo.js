const fs = require('fs');

// Define content
const content = "Moshi Moshi";

// Write to message.txt
fs.writeFile('message.txt', content, (err) => {
    if (err) {
        console.error('Error writing file:', err);
    } else {
        console.log('File created successfully!');
    }
});