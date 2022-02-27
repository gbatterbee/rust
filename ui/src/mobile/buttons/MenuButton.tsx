import React from "react";

const MENU_BUTTON =
{
  textAlign: 'center' as const, textDecoration: 'none', backgroundColor: 'pink',
  width: '100%', marginBottom: '5px', cursor: 'pointer', display: 'flex',
  flexDirection: 'column' as const, marginLeft: '2px',
  border: 0,
};

const MenuButton = ({ onClick, children }: { children: React.ReactNode, onClick: React.MouseEventHandler<HTMLButtonElement> }) => {
  return (
    <button type='button' style={MENU_BUTTON} onClick={onClick}>
      {children}
    </button>
  )
}

export default MenuButton;
