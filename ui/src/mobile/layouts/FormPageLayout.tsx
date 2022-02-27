import React from "react";

const FormPageLayout = ({ onSubmit, children }:
  { onSubmit: (e: React.FormEvent<HTMLFormElement>) => void, children: JSX.Element }) => {
  return (
    <form onSubmit={onSubmit}>
      {children}
    </form>

  );
}
export default FormPageLayout;
