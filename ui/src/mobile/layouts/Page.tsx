import React from "react";
import "./page.scss";
import Stack, { Direction } from "./Stack";

export default ({ title, tabs, children }: { title: string, tabs: string[], children: JSX.Element | JSX.Element[] }) => {
  return (
    <Stack>
      <header className='page--header'>{title}</header>
      <main className='page--main'>
        {children}
      </main>
      <footer className='page--footer'>
        <Stack dir={Direction.Horizontal}>
          {tabs.map(tab => <div key={tab}>{`[${tab}]`}</div>)}
        </Stack>
      </footer >
    </Stack>
  )
}
