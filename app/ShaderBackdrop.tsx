"use client";

import {
  ShaderGradient,
  ShaderGradientCanvas,
  type GradientT,
} from "@shadergradient/react";

const shaderProps = {
  animate: "on",
  brightness: 1.5,
  cAzimuthAngle: 20,
  cDistance: 7.1,
  cPolarAngle: 90,
  cameraZoom: 15.29,
  color1: "#f4a259",
  color2: "#6db36e",
  color3: "#f4e285",
  control: "props",
  envPreset: "dawn",
  grain: "off",
  enableTransition: false,
  lightType: "3d",
  positionX: 0,
  positionY: -0.15,
  positionZ: 0,
  range: "disabled",
  rangeEnd: 40,
  rangeStart: 0,
  reflection: 0.1,
  rotationX: 0,
  rotationY: 0,
  rotationZ: 0,
  shader: "defaults",
  toggleAxis: false,
  type: "sphere",
  uAmplitude: 1.4,
  uDensity: 1.1,
  uFrequency: 5.5,
  uSpeed: 0.1,
  uStrength: 0.4,
  uTime: 0,
  wireframe: false,
} satisfies GradientT;

export function ShaderBackdrop() {
  return (
    <div className="shader-backdrop" aria-hidden="true">
      <ShaderGradientCanvas
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        lazyLoad={false}
        pointerEvents="none"
        pixelDensity={1}
        fov={45}
      >
        <ShaderGradient {...shaderProps} />
      </ShaderGradientCanvas>
    </div>
  );
}
