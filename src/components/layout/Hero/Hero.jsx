import Button from "../../ui/Button";
function Hero() {
  return (
    <section className="bg-black text-white">
      <div className="mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-red-500">
          Nueva Colección 2026
        </p>

        <h1 className="mb-6 max-w-4xl text-5xl font-black leading-tight md:text-7xl">
          Encuentra las mejores zapatillas para elevar tu estilo.
        </h1>

        <p className="mb-10 max-w-2xl text-lg text-gray-400">
          Nike, Jordan, New Balance y mucho más. Compra con seguridad y lleva tu
          estilo al siguiente nivel.
        </p>

        <div className="flex gap-5">
          <Button>Comprar Ahora</Button>

          <Button variant="secondary">Explorar</Button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
