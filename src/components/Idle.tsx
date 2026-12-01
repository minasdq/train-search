import type { PropsWithChildren } from "react";

const Idle = ({ children }: PropsWithChildren) => (
  <p className="text-[15px] text-muted">{children}</p>
);

export default Idle;
