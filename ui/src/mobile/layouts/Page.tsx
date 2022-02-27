import React from "react";
import TabNavigation from "../buttons/TabNavigation";
import "./page.scss";
import Stack, { Direction } from "./Stack";

const Page = ({ title, tabs, children }: { title: string, tabs: string[], children: JSX.Element | JSX.Element[] }) => {
  return (
    <Stack>
      <header className='page--header'>{title}</header>
      <main className='page--main'>
        {children}
      </main>
      <footer className='page--footer'>
        <Stack dir={Direction.Horizontal}>
          {tabs.map(tab => <TabNavigation to='/somewhere' key={tab}>{`[${tab}]`}</TabNavigation>)}
        </Stack>
      </footer >
    </Stack>
  )
}
export default Page;
