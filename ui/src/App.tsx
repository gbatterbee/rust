import { gql, useQuery } from "@apollo/client";
import React from "react";
import { hot } from "react-hot-loader";
import MobileTasks from "./pages/tasks/mobile/MobileTasks";

const App = () => {
  const QUERY_ASSETS = gql`
  query getAppData{
    assets{
      id
      name
    }
  }`;

  const { loading } = useQuery(QUERY_ASSETS);
  if (loading) return <>Loading ...</>;
  return (
    <MobileTasks />
  );
};

export default hot(module)(App);


  // const QUERY_ASSETS = gql`
  // query getAppData{
  //   assets{
  //     ...assetListItem
  //   }
  // }`;

  // const { loading } = useQuery(QUERY_ASSETS);
  // if (loading) return <>Loading ...</>;


  // return (
