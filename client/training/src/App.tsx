import { useEffect, useState } from 'react';
import { Container, Typography } from '@mui/material';
import type {Transaction} from '../types/transaction';
import { TransactionForm } from '../components/TransactionForm';
import { TransactionList } from '../components/TransactionList';

function App() {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/api/transactions')
            .then(res => res.json())
            .then(data => { setTransactions(data); setLoading(false); });
    }, []);

    const handleAdd = async (newData: { amount: string; category: string; type: string }) => {
        const res = await fetch('http://localhost:5000/api/transactions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newData),
        });
        if (res.ok) {
            const added = await res.json();
            setTransactions([...transactions, added]);
        }
    };

    return (
        <Container maxWidth="sm" sx={{ mt: 5 }}>
            <Typography variant="h4" align="center" gutterBottom>Мій Гаманець</Typography>
            <TransactionForm onAdd={handleAdd} />
            <TransactionList transactions={transactions} loading={loading} />
        </Container>
    );
}

export default App;