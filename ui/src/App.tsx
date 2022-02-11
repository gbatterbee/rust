import React from "react";
import { hot } from "react-hot-loader";
import MobileTasksPage from "./pages/tasks/mobile/MobileTasks";

const App = () => {
  return (
    <MobileTasksPage />
  );
};

export default hot(module)(App);
