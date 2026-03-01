import express from 'express';

const app = express();

app.listen(5001, () => {
    console.log('Server is running on port 5001');
});

app.get('/api', (req, res) => {
  res.json({ message: 'Hello from the backend!' });
});