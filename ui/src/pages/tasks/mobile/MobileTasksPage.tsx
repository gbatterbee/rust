import React from "react";
import Page from "../../../mobile/layouts/Page";
import "../../../styles/mobile/mobile.scss";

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
export default () => {
  return (
    <Page>
      <div>Mobile Tasks Some</div>
      <div>
        - Pending Tasks
      </div>
      <div>
        - Task history
      </div>
      <div>[assets] [tasks] [docs]</div>
    </Page>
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
