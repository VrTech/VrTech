"use client";

import { useFrame, useThree, Canvas } from "@react-three/fiber";
import { Float, useGLTF } from "@react-three/drei";
import React, { useRef, useState } from "react";
import { MathUtils } from "three";

export default function R3f() {
  const ref = useRef(null);
  function Model({ ref }: any) {
    const gltf = useGLTF("/models/V.glb");
    const { pointer } = useThree();

    const [x, setX] = useState(0);
    const [z, setZ] = useState(0);

    gltf.scene.traverse((object) => {
      if ((object as any).isMesh) {
        object.position.set(-0.2, 0, 0);
        // (object as any).material = new MeshBasicMaterial({ color: "#fff" });
      }
    });

    useFrame(() => {
      setX(MathUtils.degToRad(90 + 15 + pointer.y * 200));
      setZ(MathUtils.degToRad(40 + pointer.x * 200));
    });

    const model: any = gltf.scene.children[0];

    return (
      <group
        rotation={[
          MathUtils.degToRad(x + 90 + 30),
          MathUtils.degToRad(x + z),
          MathUtils.degToRad(z + 30),
        ]}
      >
        {/* <MeshPortalMaterial blend={1}> */}
        <mesh ref={ref} geometry={model.geometry}></mesh>
        {/* </MeshPortalMaterial> */}
      </group>
    );
  }

  return (
    <div className="w-full h-[100vh] z-[-1]">
      <Canvas
        gl={{ antialias: true }}
        ref={ref}
        camera={{ position: [0, 0, 15], fov: 25 }}
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          width: "100%",
        }}
      >
        <Float floatIntensity={1.2} speed={1} rotationIntensity={0.5}>
          <Model ref={ref} />
        </Float>
      </Canvas>
    </div>
  );
}
