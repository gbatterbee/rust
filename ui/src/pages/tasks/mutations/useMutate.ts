import { ApolloError, useMutation } from "@apollo/client";
import { DocumentNode } from "graphql";

interface ApolloResponse<R> {
  data: R,
  loading: boolean,
  error: ApolloError | undefined
}

export default <T, R>(gql: DocumentNode): [(input: T) => void, ApolloResponse<R>] => {
  const [mutation, { data, loading, error }] = useMutation(gql);
  return [
    (input: T) => mutation({ variables: input }),
    { data, loading, error }
  ];
}
