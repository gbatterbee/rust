import React from "react";
import { Route, Routes } from "react-router-dom";
import Page from "../../../mobile/layouts/Page";
import Stack from "../../../mobile/layouts/Stack";
import "../../../styles/mobile/mobile.scss";
import History from "./History";
import MainMenu from "./MainMenu";
import Pending from "./Pending";

const TABS = ['assets', 'tasks', 'docs'];

const RouteElement = ({ title, element }: { title: string, element: JSX.Element }) => (
  <Page title={title} tabs={TABS} >
    <Stack>
      {element}
    </Stack>
  </Page >
)

export default () => {
  return (
    <Routes>
      <Route path="/" element={<RouteElement title='Tasks' element={<MainMenu />} />} />
      <Route path="/todo" element={<RouteElement title='Tasks to do' element={<Pending />} />} />
      <Route path="/history" element={<RouteElement title='Task history' element={<History />} />} />
      <Route path="*" element={<RouteElement title='Tasks' element={<MainMenu />} />} />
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
