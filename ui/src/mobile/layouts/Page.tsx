import React from "react";
import "./page.scss";
import Stack from "./Stack";

export default ({ title, tabs, children }: { title: string, tabs: string[], children: JSX.Element | JSX.Element[] }) => {
  return (
    <Stack>
      <header className='page--header'>{title}</header>
      <main className='page--main'>
        {children}
      </main>
      <footer className='page--footer'>
        {tabs.map(tab => <div key={tab}>{`[${tab}]`}</div>)}
      </footer >
    </Stack>
  )
}
