
import { Gamepad2, Play, Globe } from "lucide-react";

function Download() {
  return (
    <section
      className="w-full max-w-7xl mx-auto
      px-5 sm:px-8 lg:px-12
      py-12 sm:py-16 lg:py-20"
    >
      {/* TÍTULO */}
      <h1
        className="text-3xl sm:text-4xl lg:text-5xl
        font-bold text-center mb-4"
      >
        Juega{" "}
        <span className="text-green-400">
          Nature Defender
        </span>
      </h1>

      {/* DESCRIPCIÓN */}
      <p
        className="text-center text-gray-400
        text-sm sm:text-base lg:text-lg
        mb-10 sm:mb-14"
      >
        Comienza tu aventura y protege el planeta
        directamente desde tu navegador.
      </p>

      {/* TARJETA DEL VIDEOJUEGO */}
      <div className="max-w-xl mx-auto">
        <div
          className="bg-[#0b1810]
          border border-green-500/30
          rounded-3xl p-8 sm:p-12
          text-center shadow-xl
          hover:shadow-green-500/10
          hover:border-green-500/60
          transition-all duration-300"
        >
          {/* LOGO CIRCULAR */}
          <img
            src="/img/Nature Defender.png"
            alt="Nature Defender"
            className="w-28 h-28 sm:w-36 sm:h-36
            rounded-full object-cover mx-auto mb-6
            border-2 border-green-500/50
            shadow-lg shadow-green-500/20
            hover:scale-110
            transition-transform duration-300"
          />

          {/* NOMBRE DEL JUEGO */}
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Nature{" "}
            <span className="text-green-400">
              Defender
            </span>
          </h2>

          <p className="text-gray-400 text-sm sm:text-base mb-6">
            Explora diferentes escenarios, supera desafíos
            y ayuda a proteger el medio ambiente.
          </p>

          {/* INFORMACIÓN */}
          <div
            className="flex flex-wrap items-center
            justify-center gap-4 mb-8"
          >
            <span
              className="flex items-center gap-2
              text-green-400 text-sm
              bg-green-500/10 rounded-full px-4 py-2"
            >
              <Globe size={18} />
              Juego web
            </span>

            <span
              className="flex items-center gap-2
              text-green-400 text-sm
              bg-green-500/10 rounded-full px-4 py-2"
            >
              <Gamepad2 size={18} />
              Gratis
            </span>
          </div>

          {/* BOTÓN JUGAR */}
          <a
            href="/game/NatureDefender_web/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center
            gap-3 w-full
            bg-green-500 hover:bg-green-400
            text-black font-bold text-lg
            px-6 py-4 rounded-xl
            hover:scale-105 active:scale-95
            shadow-lg shadow-green-500/20
            transition-all duration-300"
          >
            <Play size={24} fill="currentColor" />
            Jugar ahora
          </a>

          <p className="text-gray-500 text-xs mt-5">
            No necesitas descargar ni instalar el videojuego.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Download;
