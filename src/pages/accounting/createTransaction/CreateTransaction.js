import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useTransactions } from '../TransactionContext';

const initialValues = {
  amount: 0,
  from: '',
  to: '',
  category: '',
  time: '',
  notes: ''
};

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

let id = 1;
const uuid = () => {
  id += 1;
  return `${id}`;
};

const CreateTransaction = () => {
  const { transactions, setTransactions } = useTransactions();
  return (
    <Formik
      initialValues={initialValues}
      validate={validate}
      onSubmit={(values, { setSubmitting }) => {
        setTransactions([...transactions, { id: uuid(), ...values }]);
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

export default CreateTransaction;
