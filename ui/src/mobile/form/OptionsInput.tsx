import React from "react";
import { IdName } from "../../pages/tasks/queries/useGetAssetList";

const OptionsInput = ({ id, label, options, value, onChange }:
  { id: string, label: string, options: IdName[], value?: number, onChange: React.ChangeEventHandler<HTMLSelectElement> }) =>
(<>
  <label htmlFor={id}>{label}</label>
  <select name={id} id={id} value={value} onChange={onChange}>
    {options.map(({ id, name }: { id: number, name: string }) => (
      <option key={id} value={id}>{name}</option>
    ))}
  </select>
</>);
export default OptionsInput
