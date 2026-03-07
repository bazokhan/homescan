import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useTransactions } from '../TransactionContext';

const validate = values => {
  const errors = {};
  if (!values.amount || values.amount < 0) {
    errors.amount = 'Amount must be more than 0';
  } else if (values.amount > 1000000) {
    errors.amount = 'Max amount per transaction is 1M';
  }
  if (!values.from) {
    errors.from = 'Required';
  }
  if (!values.to) {
    errors.to = 'Required';
  }
  return errors;
};

const EditTransaction = ({ match }) => {
  const {
    activeTransaction,
    setActiveTransaction,
    transactions,
    setTransactions
  } = useTransactions();

  useEffect(() => {
    setActiveTransaction(
      transactions.find(transaction => transaction.id === match.params.id)
    );
  }, [transactions, match]);

  if (
    !transactions.length ||
    !activeTransaction ||
    activeTransaction.id !== match.params.id
  )
    return <div>Loading..</div>;
  return (
    <Formik
      initialValues={activeTransaction}
      validate={validate}
      onSubmit={(values, { setSubmitting }) => {
        setTransactions([
          ...transactions.filter(
            transaction => transaction.id !== activeTransaction.id
          ),
          values
        ]);
        setSubmitting(false);
      }}
    >
      {({ isSubmitting }) => {
        return (
          <Form>
            <Field type="number" name="amount" />
            <ErrorMessage name="amount" component="div" />
            <Field type="text" name="from" />
            <ErrorMessage name="from" component="div" />
            <Field type="text" name="to" />
            <ErrorMessage name="to" component="div" />
            <Field type="text" name="category" />
            <ErrorMessage name="category" component="div" />
            <Field type="date" name="time" />
            <ErrorMessage name="time" component="div" />
            <Field type="textarea" name="notes" />
            <ErrorMessage name="notes" component="div" />
            <button type="submit" disabled={isSubmitting}>
              Save
            </button>
          </Form>
        );
      }}
    </Formik>
  );
};

EditTransaction.propTypes = {
  match: PropTypes.object.isRequired
};

export default EditTransaction;
