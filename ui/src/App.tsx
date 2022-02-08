import React from "react";
import { hot } from "react-hot-loader";
import AssetList from "./components/assets/AssetList";

const App = () => {
  return (
    <div>
      <AssetList />
    </div>
  );
};

export default hot(module)(App);
