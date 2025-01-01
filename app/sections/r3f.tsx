"use client";

import { useFrame, useThree, Canvas, extend } from "@react-three/fiber";
import {
  Box,
  Float,
  MeshPortalMaterial,
  PerformanceMonitor,
  Scroll,
  ScrollControls,
  useGLTF,
  useScroll,
} from "@react-three/drei";
import React, { useRef, useState } from "react";
import { MathUtils } from "three";
import { geometry } from "maath";
import GridShaderMaterial from "@/components/shader/GridShaderMaterial";
import MatrixShaderMaterial from "@/components/shader/MatrixShaderMaterial";
import ColorShiftMaterial from "@/components/shader/ColorShiftMaterial";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { KernelSize, Resolution } from "postprocessing";
import { useBreakpoint } from "@/hooks/tailwind";
import { isMobile, isMacOs } from "react-device-detect";
import round from "lodash/round";

extend({
  geometry,
  ColorShiftMaterial,
  MatrixShaderMaterial,
  GridShaderMaterial,
});

export default function R3f() {
  const isDesktop = useBreakpoint("sm");
  const ref = useRef(null);

  function Model({ ref }: any) {
    const gltf = useGLTF("/models/V.glb");
    const { pointer } = useThree();
    const [time, setTime] = useState(0);
    const [x, setX] = useState(0);
    const [z, setZ] = useState(0);
    const scroll = useScroll();
    const offset = 1 - scroll.offset;
    const model: any = gltf.scene.children[0];

    gltf.scene.traverse((object) => {
      if ((object as any).isMesh) {
        object.position.set(-0.2, 0, 0);
        // (object as any).material = new MeshBasicMaterial({ color: "#fff" });
      }
    });

    useFrame(({ clock, camera }) => {
      setX(MathUtils.degToRad(90 + 15 + pointer.y * 200));
      setZ(MathUtils.degToRad(40 + pointer.x * 200));
      setTime(clock.getElapsedTime());
      camera.position.set(0, 0, 10 * (scroll.offset + 0.2));
    });

    return (
      <group
        rotation={[
          MathUtils.degToRad(x + 90 + 30),
          MathUtils.degToRad(x + z),
          MathUtils.degToRad(z + 35),
        ]}
      >
        <mesh
          name={"A"}
          ref={ref}
          geometry={model.geometry}
          position={[offset * 0.5, 0, 0]}
        >
          {/* <meshBasicMaterial color={"#f00"} /> */}
          <MeshPortalMaterial>
            <mesh
              name={"B"}
              position={[
                MathUtils.degToRad(x * 2),
                0,
                MathUtils.degToRad(z * 2),
              ]}
              rotation={[
                MathUtils.degToRad(90),
                MathUtils.degToRad(180),
                MathUtils.degToRad(0),
              ]}
            >
              {/* @ts-ignored */}
              <gridShaderMaterial time={time} />
              <planeGeometry args={[5, 5, 1]} />
            </mesh>
            <mesh
              name={"C"}
              position={[
                MathUtils.degToRad(x * 10),
                (offset - 0.4) * 5,
                MathUtils.degToRad(z * 10) +
                  Math.sin(time) * 0.2 +
                  (offset - 0.4) * 5,
              ]}
              rotation={[0, MathUtils.degToRad(45), 0]}
            >
              {/* @ts-ignored */}
              <matrixShaderMaterial time={time} />
              <sphereGeometry args={[2.5, 64, 64]} />
            </mesh>
            <Box
              name={"D"}
              args={[3.5, 3.5, 3.5]}
              position={[0, (offset - 0.1) * 5, (offset - 0.1) * 5]}
            />
          </MeshPortalMaterial>
        </mesh>
      </group>
    );
  }
  const [dpr, setDpr] = useState(1);
  return (
    <div className="w-full h-[100vh] z-[-1]">
      <Canvas
        dpr={dpr}
        gl={{ antialias: true }}
        ref={ref}
        camera={{ position: [0, 0, 15], fov: 25 }}
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          width: "100%",
          left: "15px !important",
        }}
      >
        <PerformanceMonitor
          onChange={({ factor }) => setDpr(round(1.0 + 1.5 * factor, 1))}
        />

        <ScrollControls
          damping={0.1}
          pages={3}
          style={{ left: isDesktop ? "15px" : "" }}
        >
          <Float floatIntensity={1.2} speed={1} rotationIntensity={0.5}>
            <Model position={[0, 0, 0]} />
          </Float>
          <Scroll html style={{ width: "100%" }}>
            <div
              className={`fixed size-full w-full
              ${isDesktop ? "" : "backdrop-blur-2xl"} h-[300vh] `}
            />
            <div
              className={`
                absolute rounded-xl 
                top-[50vh] ${isDesktop ? "left-[35%]" : "left-[50%]"} 
                bg-transparent 
                bg-opacity-30 
                flex flex-col gap-4
                ${isDesktop ? "max-w-[25rem] p-4" : "w-full p-10"}
                `}
              style={{
                transform: "translate3d(-50%,-50%,0)",
              }}
            >
              <span
                style={{
                  position: "relative",
                  fontSize: `${isDesktop ? "4em" : "2em"}`,
                  fontWeight: 200,
                  textAlign: "left",
                  lineHeight: 1,
                }}
              >
                Plan Strategically
              </span>
              <span>
                I always plan to drive success by anticipating challenges and
                identifying opportunities. My focus is on informed decisions,
                sustainable growth, and scalable solutions.
              </span>
            </div>
            <div
              className={`
                absolute rounded-xl 
                top-[150vh] ${isDesktop ? "left-[35%]" : "left-[50%]"} 
                bg-transparent 
                bg-opacity-30 
                flex flex-col gap-4
                ${isDesktop ? "max-w-[30rem] p-4" : "w-full p-10"}
                `}
              style={{
                transform: "translate3d(-50%,-50%,0)",
              }}
            >
              <span
                style={{
                  position: "relative",
                  fontSize: `${isDesktop ? "4em" : "2em"}`,
                  fontWeight: 200,
                  textAlign: "left",
                  lineHeight: 1,
                }}
              >
                Connects Dots
              </span>
              <span className={`${isDesktop ? "max-w-[24rem]" : "max-w-none"}`}>
                I am ensuring seamless integration between front-end and
                back-end. My approach creates efficient systems that work
                together to achieve optimal results.
              </span>
            </div>

            <div
              style={{
                position: "absolute",
                top: "250vh",
                left: `${isDesktop ? "35%" : "50%"}`,
                transform: "translate3d(-50%,-50%,0)",
                maxWidth: "25rem",
              }}
              className="flex flex-col gap-4 leading-[0.8]"
            >
              <span className="text-[2em]">Introducing</span>
              <span className="font-bold text-[7em]">Neil</span>
            </div>
          </Scroll>
        </ScrollControls>
        {/* {!isMobile && !isMacOs && (
          <EffectComposer>
            <Bloom
              intensity={1.0}
              kernelSize={KernelSize.LARGE}
              luminanceThreshold={0.75}
              luminanceSmoothing={0.025}
              mipmapBlur={false}
              resolutionX={Resolution.AUTO_SIZE}
              resolutionY={Resolution.AUTO_SIZE}
            />
          </EffectComposer>
        )} */}
      </Canvas>
    </div>
  );
}
