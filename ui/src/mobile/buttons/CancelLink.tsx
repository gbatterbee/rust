import React from "react";
import { Link } from "react-router-dom";

const MENU_NAVIGATION = { textAlign: 'center' as const, textDecoration: 'none', backgroundColor: 'red', width: '100%', height: '100%', marginBottom: '5px', cursor: 'pointer', display: 'flex', flexGrow: 1, flexDirection: 'column' as const, marginRight: '2px' };

const CancelLink = ({ to, children }: { to: string, children: React.ReactNode }) => {
  return (
    <Link to={to} style={MENU_NAVIGATION}>
      {children}
    </Link>
  )
}

export default CancelLink;
