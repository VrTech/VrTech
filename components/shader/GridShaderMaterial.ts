import { shaderMaterial } from "@react-three/drei";

const GridShaderMaterial = shaderMaterial(
  {
    time: 0.0,
    lineColor: [1.0, 1.0, 1.0],
    lineThickness: 0.3,
    pulseLength: 10.0,
    pulseSpeed: 2.0,
    pulseHeight: 0.041,
    maxDip: 0.01,
  },
  `
precision highp float;
precision highp int;

// uniform mat4 modelMatrix;
// uniform mat4 modelViewMatrix;
// uniform mat4 projectionMatrix;
// uniform mat4 viewMatrix;
// uniform mat3 normalMatrix;

uniform float time;

// attribute vec3 position;
// attribute vec3 normal;
// attribute vec2 uv;
attribute vec2 uv2;

varying vec3 vPosition;
varying vec3 vNormal;
varying vec2 vUv;
varying vec2 vUv2;

void main() {
    vNormal = normal;
    vUv = uv;
    vUv2 = uv2;
    vPosition = position;

    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}

`,
  `
precision highp float;
precision highp int;

varying vec2 vUv;
uniform float time;
uniform vec3 lineColor;
uniform float lineThickness;
uniform float pulseLength;
uniform float pulseSpeed;
uniform float pulseHeight;
uniform float maxDip;

#define PI 3.14159265359

vec2 rotate(vec2 v, float a) {
    float s = sin(a);
    float c = cos(a);
    mat2 m = mat2(c, -s, s, c);
    return m * v;
}

void main() {
    vec2 st = vUv * 16.5 - 1.0;
    // st = rotate(st, time * 0.1);
    
    vec3 color = vec3(0.0);
    
    vec2 grid = fract(st * 5.0);

    vec2 pulse = max(pulseHeight * sin(vUv * pulseLength + time * pulseSpeed), -maxDip);

    float line = smoothstep(
        lineThickness * 0.1,
        lineThickness * 0.1 - 0.01,
        abs(grid.x - 0.5) - pulse.x
    ) + smoothstep(
        lineThickness * 0.1,
        lineThickness * 0.1 - 0.01,
        abs(grid.y - 0.5) - pulse.y
    );
    
    color = mix(color, lineColor, line);
    
    gl_FragColor = vec4(color, 1.0);
}
`
);

export default GridShaderMaterial;
