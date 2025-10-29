// app/components/ParticleBackground.tsx
"use client"; // Este componente debe ejecutarse solo en el lado del cliente

import React, { useCallback } from "react";
import Particles from "react-particles";
import type { Container, Engine } from "tsparticles-engine";
import { loadSlim } from "tsparticles-slim"; // Carga la versión ligera de la librería

const ParticleBackground = () => {
  // Esta función carga el motor de partículas
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  const particlesLoaded = useCallback(async (container: Container | undefined) => {
    // Puedes hacer algo aquí una vez que las partículas se cargan
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      loaded={particlesLoaded}
      options={{
        background: {
          color: {
            value: "transparent", // El fondo del lienzo de partículas es transparente
          },
        },
        fpsLimit: 60, // Limita los FPS para no sobrecargar el navegador
        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "repulse", // Las partículas se alejan del cursor
            },
            resize: true,
          },
          modes: {
            repulse: {
              distance: 100,
              duration: 0.4,
            },
          },
        },
        particles: {
          color: {
            value: "#ffffff", // Partículas blancas
          },
          links: {
            color: "#ffffff",
            distance: 150,
            enable: true,
            opacity: 0.2, // Líneas muy sutiles
            width: 1,
          },
          collisions: {
            enable: true,
          },
          move: {
            direction: "none",
            enable: true,
            outModes: {
              default: "bounce", // Rebotan en los bordes
            },
            random: false,
            speed: 1, // Movimiento lento y calmado
            straight: false,
          },
          number: {
            density: {
              enable: true,
              area: 800,
            },
            value: 80, // Número de partículas
          },
          opacity: {
            value: 0.3, // Partículas semi-transparentes
          },
          shape: {
            type: "circle",
          },
          size: {
            value: { min: 1, max: 3 }, // Tamaño pequeño y variado
          },
        },
        detectRetina: true,
      }}
    />
  );
};

export default ParticleBackground;