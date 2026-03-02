import { useState } from 'react';
import { Box, TextField, Button, MenuItem, Paper, Typography } from '@mui/material';

interface Props {
    onAdd: (transaction: { amount: string; category: string; type: string }) => void;
}

export const TransactionForm = ({ onAdd }: Props) => {
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('');
    const [type, setType] = useState('expense');

    const handleSubmit = () => {
        if (!amount || !category) return alert("Заповни всі поля!");
        onAdd({ amount, category, type });
        setAmount('');
        setCategory('');
    };

    return (
        <Paper sx={{ p: 2, mb: 3 }}>
            <Typography variant="h6" gutterBottom>Нова операція</Typography>
            <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
                <TextField label="Сума" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} fullWidth />
                <TextField label="Категорія" value={category} onChange={(e) => setCategory(e.target.value)} fullWidth />
                <TextField select label="Тип" value={type} onChange={(e) => setType(e.target.value)} sx={{ minWidth: 120 }}>
                    <MenuItem value="expense">Витрата</MenuItem>
                    <MenuItem value="income">Дохід</MenuItem>
                </TextField>
                <Button variant="contained" onClick={handleSubmit} sx={{ minWidth: 120 }}>Додати</Button>
            </Box>
        </Paper>
    );
};