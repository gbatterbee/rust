import { gql, useQuery } from "@apollo/client";
import React from "react";

const QUERY_ASSETS = gql`
query getAssets{
  assets{
    id
    name
  }
}
`;

const AssetList = () => {
  const { loading, error, data } = useQuery(QUERY_ASSETS);
  console.log({ error });

  if (loading) return <p>Loading...</p>;
  console.log('error of');
  if (error) return <p>Error : {error.message} </p>;

  console.log('end of');

  return data.assets.map(({ id, name }: { id: number, name: string }) => (
    <div key={id}>
      <p>
        {id}: {name}
      </p>
    </div>
  ));
}
export default AssetList;
