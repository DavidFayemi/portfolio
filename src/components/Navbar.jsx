import dayjs from "dayjs";

import { navIcons, navLinks } from "@constants";

const Navbar = () => {
  return (
    <nav>
      {/* Logo & links */}
      <div className="">
        <img src="/images/logo.svg" alt="logo" />
        <p className="font-bold line-clamp-1 text-ellipsis">
          David's Portfolio
        </p>
        <ul>
          {navLinks.map(({ id, name }) => (
            <li key={id} className="">
              <p>{name}</p>
            </li>
          ))}
        </ul>
      </div>
      {/* Icons */}
      <div className="">
        <ul>
          {navIcons.map(({ id, img }) => (
            <li key={id}>
              <img src={img} className="icon " alt={`icon ${id}`} />
            </li>
          ))}
        </ul>
        <time className="line-clamp-1 text-ellipsis">
          {dayjs().format("ddd MMM D h:MM A")}
        </time>
      </div>
    </nav>
  );
};

export default Navbar;
