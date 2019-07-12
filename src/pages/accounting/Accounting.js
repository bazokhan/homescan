import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { useFirebaseContext } from 'app/App';

const useField = type => {
  const [fieldState, setFieldState] = useState('');
  const Field = ({ name = '', placeholder = name }) => (
    <input
      type={type}
      name={name}
      value={fieldState}
      placeholder={placeholder}
      onChange={e => setFieldState(e.target.value)}
    />
  );
  Field.propTypes = {
    name: PropTypes.string.isRequired,
    placeholder: PropTypes.string.isRequired
  };
  return [fieldState, Field];
};

const Accounting = () => {
  const contextValue = useFirebaseContext();
  const [amount, AmountField] = useField('number');
  const [fromEntity, FromEntityField] = useField('text');
  const [toEntity, ToEntityField] = useField('text');
  console.log(contextValue);
  return (
    <div>
      <form
        onSubmit={e => {
          e.preventDefault();
          console.log({ amount, fromEntity, toEntity });
        }}
      >
        <AmountField />
        <FromEntityField />
        <ToEntityField />
        <button type="submit" disabled={!amount || !fromEntity || !toEntity}>
          Save
        </button>
      </form>
    </div>
  );
};

export default Accounting;
