import React from "react";
import { Link } from "react-router-dom";
import Stack from "../../../mobile/layouts/Stack";

export default () => {
  return (
    <Stack>
      <Link to="/todo">To do</Link>
      <Link to="/history">History</Link>
    </Stack>
  )
}
