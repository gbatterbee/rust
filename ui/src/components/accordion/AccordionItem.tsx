import React from "react";
import './accordion.scss';

export default ({ title, expanded, children }: { title: string, expanded: boolean, children: JSX.Element }) => {
  return (
    <details className="small-margin-bottom accordion-detail">
      <summary className="accordion-item--header">{title}</summary>
      {!!expanded && <main className="accordion-item--content">
        {children}
      </main>
      }
    </details>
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
