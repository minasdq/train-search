import type { PropsWithChildren } from "react";

type FieldProps = {
  label: string;
  htmlFor: string;
};

const Field = ({ label, htmlFor, children }: PropsWithChildren<FieldProps>) => (
  <div>
    <label htmlFor={htmlFor} className="mb-1.5 block text-[13px] text-muted">
      {label}
    </label>
    {children}
  </div>
);

export default Field;
