import React from "react";

export default ({ onSubmit, children }:
  { onSubmit: (e: React.FormEvent<HTMLFormElement>) => void, children: JSX.Element }) => {
  return (
    <form onSubmit={onSubmit}>
      {children}
    </form>

  );
}
