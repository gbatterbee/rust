import React from "react";
import { Link } from "react-router-dom";

const MENU_NAVIGATION = { textDecoration: 'none', backgroundColor: 'yellow', maxHeight: '60px', marginBottom: '5px', cursor: 'pointer', display: 'flex', flexGrow: 1, flexDirection: 'column' as const };

export default ({ to, children }: { to: string, children: React.ReactNode }) => {
  return (
    <Link to={to} style={MENU_NAVIGATION}>
      {children}
    </Link>
  )
}
