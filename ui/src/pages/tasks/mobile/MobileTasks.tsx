import React from "react";
import { Route, Routes } from "react-router-dom";
import "../../../styles/mobile/mobile.scss";
import AddTask from "./add_task/AddTask";
import BaseMenuPage from "./common/BaseMenuPage";
import BaseTaskPage from "./common/BaseTaskPage";
import History from "./History";
import MainMenu from "./MainMenu";
import Pending from "./Pending";

const MobileTasks = () => {
  return (
    <Routes>
      <Route path="/" element={<BaseMenuPage title='Tasks' element={<MainMenu />} />} />
      <Route path="/todo" element={<BaseTaskPage title='Tasks to do' element={<Pending />} />} />
      <Route path="/history" element={<BaseTaskPage title='Task history' element={<History />} />} />
      <Route path="/add" element={<AddTask />} />
      <Route path="*" element={<BaseTaskPage title='Tasks' element={<MainMenu />} />} />
    </Routes>
  )
}
export default MobileTasks;
