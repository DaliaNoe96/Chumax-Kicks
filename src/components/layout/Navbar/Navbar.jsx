import { Heart, Search, ShoppingCart, User } from "lucide-react";
import Container from "../../ui/Container";

function Navbar() {
  return (
    <header className="border-b border-(--color-border)">
      <Container>
        <div className="flex h-20 items-center justify-between">
          <h1 className="text-2xl font-black tracking-wider text-(--color-primary)">
            CHUMAX KICKS
          </h1>

          <nav className="hidden gap-8 md:flex">
            <a href="#">Inicio</a>
            <a href="#">Productos</a>
            <a href="#">Marcas</a>
            <a href="#">Contacto</a>
          </nav>

          <div className="flex items-center gap-5">
            <Search size={22} />

            <Heart size={22} />

            <ShoppingCart size={22} />

            <User size={22} />
          </div>
        </div>
      </Container>
    </header>
  );
}

export default Navbar;
