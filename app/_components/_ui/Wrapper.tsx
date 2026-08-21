export default function Wrapper({children}: {children: React.ReactNode}) {
  return <div className="bg-black">{children}</div>;
}
