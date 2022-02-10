import React from "react";
import { hot } from "react-hot-loader";
import MobileTasksPage from "./pages/tasks/mobile/MobileTasksPage";

const App = () => {
  return (
    <div>
      <MobileTasksPage />
    </div>
  );
};

export default hot(module)(App);
