const express =  require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());

app.get('/', (req, res) => {
  res.send('Intern Dashboard API is running');
});

app.get('/api/user', (req, res) => {
    res.json({
        name : 'Tanmay',
        referralCode: 'Tanmay@14',
        donations: 5000
    });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});