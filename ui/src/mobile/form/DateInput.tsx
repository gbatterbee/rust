import React from "react";

const DateInput = ({ id, label, value, onChange }:
  { id: string, label: string, value?: string, onChange: React.ChangeEventHandler<HTMLInputElement> }) =>
(<>
  <label htmlFor={id}>{label}</label>
  <input name={id} id={id} type='date' required value={value} onChange={onChange} />
</>);
export default DateInput;
