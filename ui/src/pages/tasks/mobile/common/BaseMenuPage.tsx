import React from "react";
import ActionLink from "../../../../mobile/buttons/ActionLink";
import Page from "../../../../mobile/layouts/Page";
import Stack, { Direction } from "../../../../mobile/layouts/Stack";

const TABS = ['assets', 'tasks', 'docs'];

const BaseMenuPage = ({ title, element }: { title: string, element: JSX.Element }) => {
  return (
    <Page title={title} tabs={TABS} >
      <Stack>
        <Stack dir={Direction.Horizontal}>
          <ActionLink to="/add" >Add Task</ActionLink>
        </Stack>
        {element}
      </Stack>
    </Page >
  );
}
export default BaseMenuPage;
