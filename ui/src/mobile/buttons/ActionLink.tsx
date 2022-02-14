import React from "react";
import { Link } from "react-router-dom";

const MENU_NAVIGATION =
{
  textAlign: 'center' as const, textDecoration: 'none', backgroundColor: 'lightblue',
  width: '100%', height: '100%', marginBottom: '5px', cursor: 'pointer', display: 'flex',
  flexDirection: 'column' as const, marginLeft: '2px'
};

export default ({ to, children }: { to: string, children: React.ReactNode }) => {
  return (
    <Link to={to} style={MENU_NAVIGATION}>
      {children}
    </Link>
  )
}
