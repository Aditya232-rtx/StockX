const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the 'html' directory
app.use(express.static(path.join(__dirname, 'frontend', 'html')));
// Serve CSS files from the 'css' directory
app.use('/css', express.static(path.join(__dirname, 'frontend', 'css')));
// Serve JS files from the 'js' directory
app.use('/js', express.static(path.join(__dirname, 'frontend', 'js')));

// Handle all routes to serve index.html for SPA routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'html', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
