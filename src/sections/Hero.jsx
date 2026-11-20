import { Canvas, useFrame } from "@react-three/fiber";
import HeroText from "../components/HeroText";
import ParallaxBackground from "../components/ParallaxBackground";
import { Astronaut } from "../components/Astronaut";
import { Float } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import { easing } from "maath";
import { Suspense } from "react";
import Loader from "../components/Loader";

const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 853 });

  return (
    <section
      id="home"
      className="relative flex items-center justify-start w-full overflow-hidden c-space"
      style={{ height: "100dvh", minHeight: "100vh" }}
    >
      {/* Parallax mountain / sky background */}
      <ParallaxBackground />

      {/* Hero text — sits above 3D canvas */}
      <HeroText />

      {/* Full-bleed 3D Canvas — pointer events ON so mouse tracking works */}
      <div
        className="absolute inset-0"
        style={{ width: "100%", height: "100%" }}
      >
        <Canvas
          camera={{ position: [0, 1, 3] }}
          style={{ width: "100%", height: "100%" }}
        >
          <Suspense fallback={<Loader />}>
            <Float floatIntensity={1.2} rotationIntensity={0.6} speed={2}>
              <Astronaut
                scale={isMobile ? 0.22 : 0.3}
                position={isMobile ? [0, -1.3, 0] : [1.3, -1, 0]}
              />
            </Float>
            {/* Rig smoothly moves camera to follow the cursor */}
            <Rig />
          </Suspense>
        </Canvas>
      </div>
    </section>
  );
};

/**
 * Smoothly shifts the camera toward the cursor using spring damping.
 * Lives inside the Canvas so it has access to R3F state.mouse.
 */
function Rig() {
  return useFrame((state, delta) => {
    easing.damp3(
      state.camera.position,
      [
        state.mouse.x * 0.6,          // horizontal follow
        1 + state.mouse.y * 0.4,       // vertical follow (stays near y=1)
        3,                             // depth stays fixed
      ],
      0.4,
      delta
    );
  });
}

export default Hero;
