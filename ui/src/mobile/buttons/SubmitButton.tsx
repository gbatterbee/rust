import React from "react";

const MENU_NAVIGATION =
{
  textAlign: 'center' as const, textDecoration: 'none', backgroundColor: 'lightblue',
  width: '100%', marginBottom: '5px', cursor: 'pointer', display: 'flex',
  flexDirection: 'column' as const, marginLeft: '2px',
  border: 0,
};

export default ({ children }: { children: React.ReactNode }) => {
  return (
    <button type='submit' style={MENU_NAVIGATION}>
      {children}
    </button>
  )
}
