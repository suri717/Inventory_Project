const express = require('express');
const path = require('path');
const app = express();
const PORT = 3003;

// Serve static files from public folder
app.use(express.static('public'));

// Root route - serves the HTML page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log('✅ Frontend running on http://localhost:3003');
});
