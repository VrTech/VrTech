import { shaderMaterial } from "@react-three/drei";
import { extend } from "@react-three/fiber";
const MatrixShaderMaterial = shaderMaterial(
  {
    time: 0.0,
    speed: 40.0,
    charSize: [0.6, 1.0],
    charResolution: 1.0,
    // matrixColor: [0.23, 0.71, 0.96],
    matrixColor: [1, 1, 1],
    backgroundColor: [0.0, 0.0, 0.0, 0.0],
    matrixResolution: [10.0, 10.0],
  },
  `precision highp float;
precision highp int;

// Default THREE.js uniforms available to both fragment and vertex shader

uniform float time;
attribute vec2 uv2;

varying vec2 vUv;

void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`,
  `
precision highp float;
precision highp int;

uniform float time;
uniform float speed;

uniform vec2 charSize;
uniform float charResolution;
uniform vec3 matrixColor;
uniform vec4 backgroundColor;
uniform vec2 matrixResolution;

varying vec2 vUv;

float seed = 2.0;

float random( float x ) {
    return fract( sin( x ) * 43758.5453 );
}

float random( vec2 st ) {
    return fract( sin( dot( st.xy, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
}

float randomChar( vec2 outer, vec2 inner ) {
    vec2 margin = 1.0 - charSize;
    vec2 borders = step( margin, inner ) * step( margin, 1.0 - inner );
    return step(
        0.5,
        random( outer * seed + floor( inner * charResolution ) )
    ) * borders.x * borders.y;
}

vec4 matrix( vec2 st ) {
    float rows = 50.0;
    vec2 ipos = floor( st * rows ) + vec2( 1.0, 0.0 );

    ipos += vec2( 0.0, floor( time * speed * random( ipos.x ) ) );

    vec2 fpos = fract( st * rows );
    vec2 center = 0.5 - fpos;

    float pct = random( ipos );
    float glow = ( 1.0 - dot(center,center) * 3.0 ) * 2.0;

    float result = randomChar( ipos, fpos ) * pct * glow;
    return vec4( matrixColor * 1.5 * result, result );
}

void main() {
    
	vec2 st = vUv * matrixResolution;
	gl_FragColor = backgroundColor + matrix( st );
	
}`
);

export default MatrixShaderMaterial;
