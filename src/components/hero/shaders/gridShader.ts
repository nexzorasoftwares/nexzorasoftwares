export const GRID_VERTEX_SHADER = /* glsl */ `
varying vec3 vWorldPos;

void main() {
  vec4 worldPosition = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPosition.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
`;

export const GRID_FRAGMENT_SHADER = /* glsl */ `
uniform float uOpacity;
uniform float uCellSize;
uniform vec3 uCenterOffset;
varying vec3 vWorldPos;

void main() {
  vec2 coord = (vWorldPos.xz - uCenterOffset.xz) / uCellSize;
  vec2 grid = abs(fract(coord - 0.5) - 0.5) / fwidth(coord);
  float line = min(grid.x, grid.y);
  float gridAlpha = 1.0 - min(line, 1.0);

  // Subtle major lines every 4 cells
  vec2 majorCoord = coord * 0.25;
  vec2 majorGrid = abs(fract(majorCoord - 0.5) - 0.5) / fwidth(majorCoord);
  float majorLine = 1.0 - min(min(majorGrid.x, majorGrid.y), 1.0);

  float dist = length(vWorldPos.xz - uCenterOffset.xz);
  float radialFade = 1.0 - smoothstep(3.5, 16.5, dist);

  float alpha = (gridAlpha * 0.18 + majorLine * 0.22) * radialFade * uOpacity;
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(vec3(0.92), alpha);
}
`;
