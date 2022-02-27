import React from "react";
import MenuNavigation from "../../../mobile/buttons/MenuNavigation";
import Stack from "../../../mobile/layouts/Stack";

const MainMenu = () => {
  return (
    <Stack>
      <MenuNavigation to="/todo">To do</MenuNavigation>
      <MenuNavigation to="/history">History</MenuNavigation>
    </Stack >
  )
}
export default MainMenu;
