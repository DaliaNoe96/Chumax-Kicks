function Navbar() {
  return (
    <header className="bg-black border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-red-500">CHUMAX KICKS</h1>

        <nav className="hidden md:flex gap-8 text-white">
          <a href="#">Inicio</a>
          <a href="#">Hombre</a>
          <a href="#">Mujer</a>
          <a href="#">Marcas</a>
          <a href="#">Ofertas</a>
        </nav>

        <button className="bg-red-500 px-4 py-2 rounded-lg text-white">
          Carrito
        </button>
      </div>
    </header>
  );
}

export default Navbar;
