import React from 'react';
import { Main } from 'layout';
import { Link } from 'react-router-dom';
import { useTransactions } from '../TransactionContext';

const TransactionList = () => {
  const { transactions } = useTransactions();
  return (
    <Main>
      <Link to="/accounting/create">+</Link>
      <Link to="/accounting/report">Report</Link>
      {transactions.map(transaction => (
        <div key={transaction.id}>
          <p>{transaction.amount}</p>
          <p>{transaction.from}</p>
          <p>{transaction.to}</p>
          <Link to={`/accounting/${transaction.id}`}>Edit</Link>
        </div>
      ))}
    </Main>
  );
};
export default TransactionList;
