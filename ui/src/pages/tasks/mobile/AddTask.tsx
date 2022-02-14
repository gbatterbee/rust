import { gql, useApolloClient, useQuery } from "@apollo/client";
import React from "react";
import Stack from "../../../mobile/layouts/Stack";

export default () => {
  const QUERY_ASSETS = gql`
  query getAppData{
    assets{
      id
      name
    }
  }`;

  const client = useApolloClient();
  client.refetchQueries({
    include: ["getAppData"],
  })

  const { data } = useQuery(QUERY_ASSETS);
  return (
    <Stack>
      <label htmlFor='assets'>Asset</label>
      <select id='assets'>
        {data.assets.map(({ id, name }: { id: number, name: string }) => (
          <option key={id} value={id}>{name}</option>
        ))}
      </select>
      <label htmlFor='assets'>Task Type</label>
      <select id='assets'>
        {data.assets.map(({ id, name }: { id: number, name: string }) => (
          <option key={id} value={id}>{name}</option>
        ))}
      </select>
      <label htmlFor='assets'>Status</label>
      <select id='assets'>
        {data.assets.map(({ id, name }: { id: number, name: string }) => (
          <option key={id} value={id}>{name}</option>
        ))}
      </select>
      <label htmlFor='assets'>Scheduled Date</label>
      <input type='date' />
      <label htmlFor='assets'>Cost</label>
      <input type='number' />
      <label htmlFor='assets'>Documents</label>
      <input type='file' />
      <label htmlFor='assets'>Notes</label>
      <textarea />
    </Stack>
  )
}
