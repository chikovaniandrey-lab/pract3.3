require('dotenv').config();
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// GET /api/copyright
app.get('/api/copyright', (req, res) => {
  try {
    const companyName = process.env.COMPANY_NAME;
    const currentYear = new Date().getFullYear();

    res.json({
      company: companyName,
      year: currentYear
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
