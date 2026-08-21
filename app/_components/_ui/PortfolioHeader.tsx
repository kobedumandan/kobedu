const navItems: NavItem[] = [
  {
    name: "Projects",
    link: "#projects",
  },
  {
    name: "Tools",
    link: "#tools-and-technologies",
  },
  {
    name: "About",
    link: "#about",
  },
  {
    name: "Contact",
    link: "#contact",
  },
];

export default function PortfolioHeader({
  headerLogo,
}: {
  headerLogo: string;
}) {
  return (
    <div className="flex justify-center text-green-400">
      <header className="flex justify-between items-center w-8/12 pt-9 pb-7">
        <a href="#top">{headerLogo}</a>
        <nav>
          <ul className="flex gap-4.5">
            {navItems.map((item) => (
              <li key={item.link}>
                <a href={item.link}>{item.name}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </div>
  );
}
