import { gql } from "@apollo/client";
import useQuery from "./useQuery";

const QUERY_ASSETS = gql`
query getAssetList{
  assets{
    id
    name
  }
}`;

export interface IdName {
  id: number,
  name: string,
}
export default () => useQuery<{ assets: [IdName] }>(QUERY_ASSETS);
