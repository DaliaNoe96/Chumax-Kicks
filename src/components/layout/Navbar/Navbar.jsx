import { Heart, Search, ShoppingCart, User } from "lucide-react";
import { NavLink } from "react-router-dom";

import Container from "../../ui/Container";

function Navbar() {
  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-(--color-primary) font-semibold"
      : "transition hover:text-(--color-primary)";

  return (
    <header className="border-b border-(--color-border)">
      <Container>
        <div className="flex h-20 items-center justify-between">
          <NavLink
            to="/"
            className="text-2xl font-black tracking-wider text-(--color-primary)"
          >
            CHUMAX KICKS
          </NavLink>

          <nav className="hidden gap-8 md:flex">
            <NavLink to="/" className={navLinkClass}>
              Inicio
            </NavLink>

            <NavLink to="/products" className={navLinkClass}>
              Productos
            </NavLink>

            <NavLink to="/brands" className={navLinkClass}>
              Marcas
            </NavLink>

            <NavLink to="/offers" className={navLinkClass}>
              Ofertas
            </NavLink>

            <NavLink to="/contact" className={navLinkClass}>
              Contacto
            </NavLink>
          </nav>

          <div className="flex items-center gap-5">
            <Search
              size={22}
              className="cursor-pointer transition hover:text-(--color-primary)"
            />

            <Heart
              size={22}
              className="cursor-pointer transition hover:text-(--color-primary)"
            />

            <ShoppingCart
              size={22}
              className="cursor-pointer transition hover:text-(--color-primary)"
            />

            <User
              size={22}
              className="cursor-pointer transition hover:text-(--color-primary)"
            />
          </div>
        </div>
      </Container>
    </header>
  );
}

export default Navbar;
