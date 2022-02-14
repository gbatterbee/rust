import React from "react";
import { Link } from "react-router-dom";

const MENU_NAVIGATION = { marginLeft: 2, marginRight: 2, textDecoration: 'none', backgroundColor: 'lightgray', maxHeight: '60px', cursor: 'pointer', display: 'flex', flexGrow: 1, flexDirection: 'column' as const };

export default ({ to, children }: { to: string, children: React.ReactNode }) => {
  return (
    <Link to={to} style={MENU_NAVIGATION}>
      {children}
    </Link>
  )
}
