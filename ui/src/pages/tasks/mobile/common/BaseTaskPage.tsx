import React from "react";
import { Link, useLocation } from "react-router-dom";
import Page from "../../../../mobile/layouts/Page";
import Stack, { Direction } from "../../../../mobile/layouts/Stack";

const TABS = ['assets', 'tasks', 'docs'];
export default ({ title, element }: { title: string, element: JSX.Element }) => {
  const { pathname } = useLocation();
  const linkStyle = { width: '100%', textAlign: 'center' as const, height: '50px' }
  return (
    <Page title={title} tabs={TABS} >
      <Stack>
        <Stack dir={Direction.Horizontal}>
          {pathname === '/' ? <div style={linkStyle} /> : <Link to="/" style={linkStyle}>go Back</Link>}
          {pathname === '/add' ? <div style={linkStyle} /> : <Link to="/add" style={linkStyle}>Add Task</Link>}
        </Stack>
        {element}
      </Stack>
    </Page >
  );
}
