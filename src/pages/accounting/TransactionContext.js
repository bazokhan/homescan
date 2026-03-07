import React, { useContext } from 'react';

const TransactionContext = React.createContext();

const useTransactions = () => useContext(TransactionContext);

export { TransactionContext, useTransactions };
