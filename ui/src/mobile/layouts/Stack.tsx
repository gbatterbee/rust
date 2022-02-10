import React from "react";
import "./stack.scss";

export default ({ children }: { children: JSX.Element | JSX.Element[] }) => {
  return (
    <div className='stack--style'>
      {children}
    </div>
  )
}
