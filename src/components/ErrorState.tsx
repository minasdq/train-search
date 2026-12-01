import type { PropsWithChildren } from "react";

type ErrorStateProps = {
  title: string;
};

const ErrorState = ({
  title,
  children,
}: PropsWithChildren<ErrorStateProps>) => (
  <div
    role="alert"
    className="rounded-2xl border border-danger/20 bg-danger-soft px-4 py-4"
  >
    <p className="text-[15px] font-medium text-danger">{title}</p>
    <p className="mt-1 text-[14px] leading-relaxed text-danger">{children}</p>
  </div>
);

export default ErrorState;
