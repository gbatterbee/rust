import { gql, useQuery } from "@apollo/client";
import React from "react";
import Stack from "../../../mobile/layouts/Stack";
import { default as FormPage } from "./common/FormPage";

export default () => {
  const QUERY_ASSETS = gql`
  query getAppData{
    assets{
      id
      name
    }
  }`;

  const save = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log({ target: event.target })
    const formData = new FormData(event.target as HTMLFormElement);
    const dataObject = Object.fromEntries(formData);

    const reader = new FileReader();
    reader.addEventListener("load", () => {
      console.log(reader.result);
    }, false);

    debugger;
    if (dataObject['file']) {
      reader.readAsText(dataObject['file'] as Blob);
    }

    alert(JSON.stringify(dataObject));
  };
  const { data } = useQuery(QUERY_ASSETS);
  return (
    <FormPage title='Add Task' onSubmit={save}>
      <Stack>
        <label htmlFor='assets'>Asset</label>
        <select name='asset'>
          {data.assets.map(({ id, name }: { id: number, name: string }) => (
            <option key={id} value={id}>{name}</option>
          ))}
        </select>
        <label htmlFor='assets'>Cost</label>
        <input name='cost' type='number' required />
        <label htmlFor='assets'>Documents</label>
        <input name='file' type='file' multiple />
        <label htmlFor='assets'>Notes</label>
        <textarea name='notes' />
      </Stack>
    </FormPage>
  )
}
