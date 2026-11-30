const { exec } = require('child_process');
const express = require('express');
const os = require('os');

const app = express();
const port = 3001;

// Serve the project root so the form's ../build and ../assets references resolve
app.use(express.static(__dirname));

// Function to launch the website in the default browser
function launchWebsite() {
    const cmd = { win32: 'start ""', darwin: 'open' }[os.platform()] || 'xdg-open';
    exec(`${cmd} http://localhost:${port}/src/discharge-importer-form.html`);
}

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
    launchWebsite();
});
