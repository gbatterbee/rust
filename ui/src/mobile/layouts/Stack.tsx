import React from "react";
import "./stack.scss";
export enum Direction {
  Vertical = 1,
  Horizontal = 2,
}
const Stack = ({ dir = Direction.Vertical, children }: { dir?: Direction, children: JSX.Element | JSX.Element[] }) => {
  const className = dir === Direction.Vertical ? 'stack--vertical' : 'stack--horizontal';
  return (
    <div className={className}>
      {children}
    </div>
  )
}

export default Stack;
