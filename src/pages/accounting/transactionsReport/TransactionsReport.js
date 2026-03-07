import React from 'react';
// import PropTypes from 'prop-types';
import ReactTable from 'react-table';
import { Link } from 'react-router-dom';
import { Main } from 'layout';
import { useTransactions } from '../Accounting';
import 'react-table/react-table.css';

const columns = [
  {
    Header: '#',
    accessor: 'id'
  },
  {
    Header: 'From',
    accessor: 'from'
  },
  {
    Header: 'To',
    accessor: 'to',
    aggregate: vals => `${vals.length} (count)`
  },
  {
    Header: 'Amount',
    accessor: 'amount',
    aggregate: vals =>
      vals.reduce((total, next) => {
        const newTotal = total + next;
        return newTotal;
      }, 0)
  },
  {
    Header: 'Date',
    accessor: 'time'
  },
  { Header: 'Notes', accessor: 'notes' },
  {
    Header: '',
    accessor: 'id',
    Cell: ({ value }) => {
      return <Link to={`/accounting/${value}`}>Edit</Link>;
    }
  }
];

const getPivotData = (data = []) => {
  const hashTable = data.reduce((acc, next) => {
    const accessor = next.from;
    if (!acc[accessor]) {
      acc[accessor] = [{ to: next.to, amount: next.amount }];
    } else {
      acc[accessor] = [
        ...acc[(accessor, { to: next.to, amount: next.amount })]
      ];
    }
    return acc;
  }, {});
  //   let resolvedData = [];
  //   for (const payee in hashTable) {
  //     resolvedData.push({ payee, payments: hashTable[payee] });
  //   }
  const resolvedData = Object.entries(hashTable).map(entry => ({
    payee: entry[0],
    payments: entry[1]
  }));
  console.log(resolvedData);
  return resolvedData;
};

const TransactionsReport = () => {
  const { transactions } = useTransactions();
  const data = transactions;

  return (
    <Main>
      <Link to="/accounting/create">+</Link>
      <ReactTable
        data={data}
        columns={columns}
        defaultPageSize={5}
        minRows={5}
        pivotBy={['from', 'to']}
        className="-striped -highlight"
      />
    </Main>
  );
};

export default TransactionsReport;
