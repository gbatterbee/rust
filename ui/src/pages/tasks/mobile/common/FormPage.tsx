import React from "react";
import CancelLink from "../../../../mobile/buttons/CancelLink";
import SubmitButton from "../../../../mobile/buttons/SubmitButton";
import FormPage from "../../../../mobile/layouts/FormPage";
import Page from "../../../../mobile/layouts/Page";
import Stack, { Direction } from "../../../../mobile/layouts/Stack";

const TABS = ['assets', 'tasks', 'docs'];

export default ({ onSubmit, title, children }:
  { onSubmit: (e: React.FormEvent<HTMLFormElement>) => void, title: string, children: JSX.Element }) => {
  return (
    <FormPage onSubmit={onSubmit}>
      <Page title={title} tabs={TABS} >
        <Stack>
          <Stack dir={Direction.Horizontal}>
            <CancelLink to="/">Go Back</CancelLink>
            <SubmitButton>Save</SubmitButton>
          </Stack>
          {children}
        </Stack>
      </Page >
    </FormPage>

  );
}
