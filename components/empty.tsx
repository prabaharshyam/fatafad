import type { ReactNode } from "react";

/** A screen with nothing on it yet: what to do first, beside an example of what will be here. */
export const Empty = ({ title, text, note, rows, children }: { title: string; text: string; note: string; rows: [string, string][]; children: ReactNode }) => (
  <div className="page wide-page"><h2>{title}</h2><div className="empty"><div><p className="lead">{text}</p><div className="row">{children}</div></div>
    <figure><figcaption>{note}</figcaption><dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></figure></div></div>);
