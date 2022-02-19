import { ApolloError, OperationVariables, useQuery } from "@apollo/client";
import { DocumentNode } from "graphql";

interface ApolloResponse<R> {
  data: R,
  loading: boolean,
  error: ApolloError | undefined
}

export default <R>(query: DocumentNode, variables?: OperationVariables): ApolloResponse<R> => {
  const { data, loading, error } = useQuery(query, variables);
  return { data, loading, error }
}
