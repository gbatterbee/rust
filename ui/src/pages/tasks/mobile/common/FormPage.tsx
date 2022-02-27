import React from "react";
import CancelLink from "../../../../mobile/buttons/CancelLink";
import SubmitButton from "../../../../mobile/buttons/SubmitButton";
import FormPageLayout from "../../../../mobile/layouts/FormPageLayout";
import Page from "../../../../mobile/layouts/Page";
import Stack, { Direction } from "../../../../mobile/layouts/Stack";

const TABS = ['assets', 'tasks', 'docs'];

const TaskForm = ({ onSubmit, title, children }:
  { onSubmit: (e: React.FormEvent<HTMLFormElement>) => void, title: string, children: JSX.Element }) => {
  return (
    <Page title={title} tabs={TABS} >
      <FormPageLayout onSubmit={onSubmit}>
        <Stack>
          <Stack dir={Direction.Horizontal}>
            <CancelLink to="/">Go Back</CancelLink>
            <SubmitButton>Save</SubmitButton>
          </Stack>
          {children}
        </Stack>
      </FormPageLayout>
    </Page >

  );
}

export default TaskForm;
