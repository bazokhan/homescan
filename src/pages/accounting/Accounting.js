import React, { createContext, useState, useEffect, useContext } from 'react';
import { Switch, Route } from 'react-router-dom';
import CreateTransaction from './createTransaction';
import EditTransaction from './editTransaction';
import TransactionList from './transactionList';
import TransactionsReport from './transactionsReport';

const TransactionContext = createContext();

const useTransactions = () => useContext(TransactionContext);

const Accounting = () => {
  const [transactions, setTransactions] = useState([]);
  const [activeTransaction, setActiveTransaction] = useState(null);

  useEffect(() => {
    setTransactions([
      { id: '1', amount: 10, from: 'Mohamed', to: 'Ahmed' },
      { id: '2', amount: 10, from: 'Ahmed', to: 'Telescan' },
      { id: '3', amount: 10, from: 'Telescan', to: 'Mohamed' },
      { id: '4', amount: 10, from: 'Mohamed', to: 'Ahmed' }
    ]);
    setActiveTransaction(transactions[0]);
  }, []);
  return (
    <TransactionContext.Provider
      value={{
        transactions,
        activeTransaction,
        setTransactions,
        setActiveTransaction
      }}
    >
      <Switch>
        <Route path="/accounting/create" component={CreateTransaction} />
        <Route path="/accounting/report" component={TransactionsReport} />
        <Route path="/accounting/:id" component={EditTransaction} />
        <Route path="/accounting" component={TransactionList} />
      </Switch>
    </TransactionContext.Provider>
  );
};

export { useTransactions };
export default Accounting;
