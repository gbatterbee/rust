import React from "react";
import ActionLink from "../../../../mobile/buttons/ActionLink";
import CancelLink from "../../../../mobile/buttons/CancelLink";
import Page from "../../../../mobile/layouts/Page";
import Stack, { Direction } from "../../../../mobile/layouts/Stack";

const TABS = ['assets', 'tasks', 'docs'];

export default ({ title, element }: { title: string, element: JSX.Element }) => {
  return (
    <Page title={title} tabs={TABS} >
      <Stack>
        <Stack dir={Direction.Horizontal}>
          <CancelLink to="/">go Back</CancelLink>
          <ActionLink to="/add" >Save Task</ActionLink>
        </Stack>
        {element}
      </Stack>
    </Page >
  );
}
