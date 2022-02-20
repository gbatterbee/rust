import React from "react";

export default ({ id, label, value, onChange }:
  { id: string, label: string, value?: string, onChange: React.ChangeEventHandler<HTMLInputElement> }) =>
(<>
  <label htmlFor={id}>{label}</label>
  <input name={id} id={id} type='number' required value={value} onChange={onChange} />
</>);
