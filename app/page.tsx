"use client";

type Step = "inicio" | "carta" | "pregunta" | "respuesta";

import { useState } from "react";

const stars = Array.from({ length: 65 }, (_, i) => ({
  id: i,
  left: `${(i * 37.7) % 100}%`,
  top: `${(i * 19.3) % 100}%`,
  delay: `${(i % 8) * 0.45}s`,
  duration: `${2 + (i % 4)}s`,
  size: `${2 + (i % 3)}px`,
}));

export default function Home() {
  const [step, setStep] = useState<Step>("inicio");

  const startSurprise = () => {
    setStep("carta");
  };

  return (
    <main className="celestial-page">
      <div className="stars">
        {stars.map((star) => (
          <span
            key={star.id}
            className="star"
            style={{
              left: star.left,
              top: star.top,
              animationDelay: star.delay,
              animationDuration: star.duration,
              width: star.size,
              height: star.size,
            }}
          />
        ))}
      </div>

      <div className="moon" />
      <div className="shooting-star" />

      <div className="page-content">
        {step === "inicio" && (
          <section className="scene appear">
            <span className="eyebrow">
              Una pequeña sorpresa para vos
            </span>

            <h1 className="main-title">
              Bajo el mismo
              <span> cielo</span>
            </h1>

            <p className="subtitle">
              Aunque haya kilómetros entre nosotras,
              quiero que sepas que siempre encuentro
              una forma de sentirte cerquita.
            </p>

            <div className="decorative-stars">
              ✦　☾　✧
            </div>

            <button
              className="primary-button"
              onClick={startSurprise}
            >
              Abrí tu sorpresa ♡
            </button>

            <p className="small-note">
              Preparé algo que viene desde mi corazón.
            </p>
          </section>
        )}

        {step === "carta" && (
          <section className="scene appear">
            <span className="eyebrow">
              Para mi persona favorita
            </span>

            <h2 className="section-title">
              Mi Anto, mi osita ♡
            </h2>

            <div className="letter-card">
              <p>
                No sé en qué momento te convertiste en alguien
                tan especial para mí, pero sé que desde que
                llegaste mis días tienen algo diferente.
              </p>

              <p>
                Me encanta tu forma de ser, tus ojitos,
                tu carita, esa manera tan tuya de cuidarme
                y de hacerme sentir querida.
              </p>

              <p>
                Me gusta que puedas ser tierna y dulce,
                pero también tener ese lado que me vuelve
                completamente loca.
              </p>

              <p>
                Quizás todavía nos falten abrazos,
                momentos y muchos lugares por conocer juntas.
                Pero quiero que sepas que tengo muchísimas
                ganas de construir todo eso con vos.
              </p>

              <p>
                No quiero que la distancia sea lo que nos
                defina. Quiero que lo haga todo lo lindo
                que podemos llegar a vivir.
              </p>

              <p className="letter-signature">
                Con muchísimo amor, para vos. ♡
              </p>
            </div>

            <button
              className="primary-button"
              onClick={() => setStep("pregunta")}
            >
              Hay algo que quiero preguntarte...
            </button>
          </section>
        )}

        {step === "pregunta" && (
          <section className="scene appear">
            <span className="eyebrow">
              Mi deseo más bonito
            </span>

            <div className="decorative-stars">
              ✧　☾　✧
            </div>

            <h2 className="proposal-title">
              Mi Anto,
              <br />
              ¿quieres ser mi novia?
            </h2>

            <p className="subtitle">
              Quiero elegirte, cuidarte, acompañarte
              y escribir una historia hermosa juntas.
              Incluso en los días en los que el cielo
              nos encuentre lejos.
            </p>

            <button
              className="primary-button yes-button"
              onClick={() => setStep("respuesta")}
            >
              ¡SÍ, QUIERO SER TU OSITA!
            </button>

            <p className="small-note">
              Hay un universo entero que quiero compartir con vos.
            </p>
          </section>
        )}

        {step === "respuesta" && (
          <section className="scene appear">
            <span className="eyebrow">
              Nuestro comienzo ♡
            </span>

            <div className="decorative-stars">
              ✦ ✧ ☾ ✧ ✦
            </div>

            <h2 className="main-title">
              ¡Sí a nosotras!
            </h2>

            <p className="subtitle">
              Mi Anto, ahora empieza una nueva parte
              de nuestra historia.
            </p>

            <div className="letter-card">
              <h3 className="section-title">
                Una promesa para vos
              </h3>

              <p>
                Te prometo que voy a esperar con muchísima
                ilusión ese día en el que por fin podamos
                mirarnos a los ojos sin una pantalla de por medio.
              </p>

              <p>
                Quiero abrazarte fuerte, tomar tu mano,
                llenarte de besitos y guardar en mi memoria
                cada segundo de nuestro primer encuentro.
              </p>

              <p>
                Quiero que podamos caminar juntas,
                reírnos por cualquier tontería y descubrir
                lo bonito que es tenernos cerquita.
              </p>

              <p>
                Hasta que llegue ese momento, quiero seguir
                eligiéndote cada día, cuidando lo nuestro
                y construyendo este amor con paciencia,
                cariño y mucha ilusión.
              </p>

              <p className="letter-signature">
                Nuestra historia apenas comienza.
              </p>

              <p className="final-signature">
                Con todo mi amor,
                <br />
                tu futura novia. ♡
              </p>
            </div>

            <div className="final-decoration">
              ☾ ✧ ♡ ✧ ☽
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
