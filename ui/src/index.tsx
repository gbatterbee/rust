import {
  ApolloClient, ApolloProvider, HttpLink, InMemoryCache
} from "@apollo/client";
import React from "react";
import { render } from "react-dom";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

const httpLink = new HttpLink({
  uri: 'http://localhost:8000/api/graphql',
});

const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});

const root = document.getElementById("root");
render(
  <ApolloProvider client={client}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ApolloProvider>, root);
