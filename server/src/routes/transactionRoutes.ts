import { Router } from 'express';
import { Transaction } from '../types/transaction.js'; // Додаємо .js в кінці!

const router = Router();

// Наше тимчасове сховище даних
let transactions: Transaction[] = [
    { id: 1, amount: 500, category: 'Їжа', type: 'expense', date: new Date().toISOString() },
    { id: 2, amount: 300, category: 'Їжа', type: 'expense', date: new Date().toISOString() }
];


router.get('/', (req, res) => {
    res.json(transactions);
});


router.post('/', (req, res) => {
    const { amount, category, type } = req.body;


    const newTransaction = {
        id: Date.now(),
        amount: Number(amount),
        category,
        type,
        date: new Date().toISOString()
    };


    transactions.push(newTransaction);

    console.log('Нова транзакція додана:', newTransaction);


    res.status(201).json(newTransaction);
});

export default router;