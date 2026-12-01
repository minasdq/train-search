import type { PropsWithChildren } from "react";

type EmptyStateProps = {
  title: string;
};

const EmptyState = ({
  title,
  children,
}: PropsWithChildren<EmptyStateProps>) => (
  <div className="rounded-2xl border border-dashed border-line bg-surface px-4 py-5 shadow-[0_8px_28px_rgba(23,92,171,0.06)]">
    <p className="text-[15px] font-medium">{title}</p>
    <p className="mt-1 text-[14px] leading-relaxed text-muted">{children}</p>
  </div>
);

export default EmptyState;
