import React from "react";
import AccordionItem from "../../../components/accordion/AccordionItem";
import Page from "../../../mobile/layouts/Page";
import Stack from "../../../mobile/layouts/Stack";
import "../../../styles/mobile/mobile.scss";

export default () => {
  return (
    <Page
      title='Tasks'
      tabs={['assets', 'tasks', 'docs']}
    >
      <Stack>
        <AccordionItem title="Pending" expanded>
          <div>hello</div>
        </AccordionItem>
        <AccordionItem title="History tasks" expanded>
          <div>hello</div>
        </AccordionItem>
      </Stack>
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
