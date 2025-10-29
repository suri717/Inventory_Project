const express = require('express');
const app = express();
const PORT = 3002;

app.get('/inventory', (req, res) => {
  res.json([{id: 1, name: 'Test Item'}]);
});

app.listen(PORT, () => {
  console.log('TEST Server running on http://localhost:' + PORT);
});
