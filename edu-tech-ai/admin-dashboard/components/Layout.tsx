type Props = { children: React.ReactNode };

export const Layout = ({ children }: Props) => (
  <div className="min-h-screen bg-slate-900 text-white">{children}</div>
);
