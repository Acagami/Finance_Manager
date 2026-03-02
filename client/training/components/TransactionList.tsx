import { List, ListItem, ListItemText, Typography, Divider, Box, CircularProgress } from '@mui/material';
import { Transaction } from '../types/transaction';

interface Props {
    transactions: Transaction[];
    loading: boolean;
}

export const TransactionList = ({ transactions, loading }: Props) => {
    if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}><CircularProgress /></Box>;

    return (
        <List sx={{ bgcolor: 'background.paper', borderRadius: 2 }}>
            {transactions.length === 0 ? (
                <Typography sx={{ p: 2, textAlign: 'center' }} color="textSecondary">Транзакцій ще немає</Typography>
            ) : (
                transactions.map((t, index) => (
                    <Box key={t.id}>
                        <ListItem>
                            <ListItemText primary={t.category} secondary={new Date(t.date).toLocaleDateString()} />
                            <Typography color={t.type === 'income' ? 'success.main' : 'error.main'} fontWeight="bold">
                                {t.type === 'income' ? '+' : '-'}{t.amount} грн
                            </Typography>
                        </ListItem>
                        {index < transactions.length - 1 && <Divider />}
                    </Box>
                ))
            )}
        </List>
    );
};