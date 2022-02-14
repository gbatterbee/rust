import React from "react";
import MenuNavigation from "../../../mobile/buttons/MenuNavigation";
import Stack from "../../../mobile/layouts/Stack";

export default () => {
  return (
    <Stack>
      <MenuNavigation to="/todo">To do</MenuNavigation>
      <MenuNavigation to="/history">History</MenuNavigation>
    </Stack >
  )
}
