// index.js
const express = require('express');
const cors = require('cors');
const multer = require('multer');
require('dotenv').config();

const app = express();

// Middleware & static
app.use(cors());
app.use('/public', express.static(process.cwd() + '/public'));

// Home page
app.get('/', (req, res) => {
  res.sendFile(process.cwd() + '/views/index.html');
});

// ----- File upload endpoint (FCC spec) -----
const upload = multer({ storage: multer.memoryStorage() }); 
// memoryStorage is fine; we just need metadata (name/type/size)

app.post('/api/fileanalyse', upload.single('upfile'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  const { originalname, mimetype, size } = req.file;
  res.json({
    name: originalname,
    type: mimetype,
    size: size
  });
});

// ----- Start server (keep FCC text OUT of here) -----
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log('Your app is listening on port ' + port);
});
