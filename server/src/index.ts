import express from 'express';
const port: number = 3000;
const app = express();

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
})

app.listen(port, () => {
    console.log("Momentum server port: " + port);
})

