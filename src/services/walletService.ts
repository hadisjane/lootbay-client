import api from './api';

export const walletService = {
  topUp: async (amount: number): Promise<void> => {
    await api.post('/wallet/topup', { amount });
  },

  getBalance: async (): Promise<{ balance: number }> => {
    const { data } = await api.get('/wallet/balance');
    return data;
  }
};