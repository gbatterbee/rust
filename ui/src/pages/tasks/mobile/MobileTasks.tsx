import React from "react";
import { Route, Routes } from "react-router-dom";
import "../../../styles/mobile/mobile.scss";
import AddTask from "./AddTask";
import BaseAddTaskPage from "./common/BaseAddTaskPage";
import BaseMenuPage from "./common/BaseMenuPage";
import BaseTaskPage from "./common/BaseTaskPage";
import History from "./History";
import MainMenu from "./MainMenu";
import Pending from "./Pending";

export default () => {
  return (
    <Routes>
      <Route path="/" element={<BaseMenuPage title='Tasks' element={<MainMenu />} />} />
      <Route path="/todo" element={<BaseTaskPage title='Tasks to do' element={<Pending />} />} />
      <Route path="/history" element={<BaseTaskPage title='Task history' element={<History />} />} />
      <Route path="/add" element={<BaseAddTaskPage title='Add Task' element={<AddTask />} />} />
      <Route path="*" element={<BaseTaskPage title='Tasks' element={<MainMenu />} />} />
    </Routes>
  )
}

{/* <div>Mobile Tasks</div>
<div>
  - Pending Tasks
</div>
<div>
  - Task history
  <div>- - filter - by asset</div>
  <div>- - filter - by type</div>
  <div>- - filter - by financial year</div>
  <div>- - filter - by tenancy</div>
  <div>- - sort</div>
  <div>- - Task List</div>
  <div>- - Task Details</div>
  <div>- - Task Documents</div>
</div>
<div>[assets] [tasks] [docs]</div> */}


// const { loading, error, data } = useQuery(QUERY_ASSETS);
// console.log({ error });

// if (loading) return <p>Loading...</p>;
// console.log('error of');
// if (error) return <p>Error : {error.message} </p>;

// console.log('end of');

// return data.assets.map(({ id, name }: { id: number, name: string }) => (
//   <div key={id}>
//     <p>
//       {id}: {name}
//     </p>
//   </div>
// ));
