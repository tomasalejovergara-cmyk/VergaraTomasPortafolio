import React from "react";

export default function App() {
  return (
    <div className="container">
      {/* PRESENTACIÓN */}
      <section className="hero">
        <h1>Tomas Vergara</h1>
        <p>Video Creator · Contenido que vende en redes</p>

        <div className="video-presentacion">
          <iframe
            src="https://www.youtube.com/embed/yxGc4OMHAEo?autoplay=1&mute=1&loop=1&playlist=yxGc4OMHAEo&controls=0&modestbranding=1&rel=0"
            title="Video presentación"
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
        </div>
      </section>

      {/* TRABAJOS DESTACADOS */}
      <section className="max-w-7xl mx-auto mb-24">
        <h2 className="text-2xl font-semibold mb-8">Trabajos destacados</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          <div className="video-wrap">
            <iframe
              className="w-full aspect-[9/16]"
              src="https://www.youtube.com/embed/l78cKsFha44?autoplay=1&mute=1&loop=1&playlist=l78cKsFha44"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
            <div className="p-4">
              <h3 className="font-semibold">Canarios Mates</h3>
              <p className="text-sm text-neutral-400">Contenido para redes</p>
            </div>
          </div>
          <div className="video-wrap">
            <iframe
              className="w-full aspect-[9/16]"
              src="https://www.youtube.com/embed/h7buBx4y50s?autoplay=1&mute=1&loop=1&playlist=h7buBx4y50s"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
            <div className="p-4">
              <h3 className="font-semibold">Big Club Colonia</h3>
              <p className="text-sm text-neutral-400">Empanadas</p>
            </div>
          </div>

          <div className="video-wrap">
            <iframe
              className="w-full aspect-[9/16]"
              src="https://www.youtube.com/embed/psSUJWbzVKQ?autoplay=1&mute=1&loop=1&playlist=psSUJWbzVKQ"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
            <div className="p-4">
              <h3 className="font-semibold">Big Club Colonia</h3>
              <p className="text-sm text-neutral-400">Hamburguesas</p>
            </div>
          </div>
          <div className="video-wrap">
            <iframe
              className="w-full aspect-[9/16]"
              src="https://www.youtube.com/embed/UidleZJOzQk?autoplay=1&mute=1&loop=1&playlist=UidleZJOzQk"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
            <div className="p-4">
              <h3 className="font-semibold">15 años de Ari</h3>
              <p className="text-sm text-neutral-400">Evento</p>
            </div>
          </div>

          <div className="video-wrap">
            <iframe
              className="w-full aspect-[9/16]"
              src="https://www.youtube.com/embed/BEj_ieGCAPk?autoplay=1&mute=1&loop=1&playlist=BEj_ieGCAPk"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
            <div className="p-4">
              <h3 className="font-semibold">Salón Benevento</h3>
              <p className="text-sm text-neutral-400">Eventos</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section className="contacto">
        <h2>¿Trabajamos juntos?</h2>
        <p>Escribime o mirá más trabajos en mis redes</p>

        <div className="botones">
          <a href="mailto:tomasalejovergara@gmail.com" className="btn mail">
            📧 Email
          </a>

          <a
            href="https://instagram.com/tomy_vergara"
            target="_blank"
            rel="noopener noreferrer"
            className="btn insta"
          >
            📸 Instagram
          </a>
        </div>
      </section>
    </div>
  );
}
