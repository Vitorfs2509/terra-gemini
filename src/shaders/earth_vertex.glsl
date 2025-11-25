varying vec2 vUv;
varying vec3 vNormal; // Passamos a normal para o fragment shader
varying vec3 vPosition; // Passamos a posição

void main() {
    vUv = uv;
    
    // 'normal' e 'normalMatrix' vêm do Three.js
    // Normalizamos para garantir que o vetor tenha tamanho 1
    vNormal = normalize(normalMatrix * normal);
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}