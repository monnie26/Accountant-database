const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const entriesRoutes = require('./routes/entries');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/api/entries', entriesRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
