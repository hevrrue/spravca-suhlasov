import { ReactNode } from "react";

export default function InfoBox({
  children,
  listItem = false,
}: {
  children: ReactNode;
  listItem?: boolean;
}) {
  return (
    <div className="info-box">
      {listItem ? <ul><li>{children}</li></ul> : children}
    </div>
  );
}
