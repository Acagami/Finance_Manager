import express from 'express';
import cors from 'cors';
import transactionRoutes from './routes/transactionRoutes.js';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());


app.use('/api/transactions', transactionRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Сервер працює на: http://localhost:${PORT}`);
});