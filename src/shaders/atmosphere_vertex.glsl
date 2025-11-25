varying vec3 vNormal;

void main() {
    // Passamos a normal para o fragment shader
    vNormal = normalize(normalMatrix * normal);
    
    // Calculamos a posição padrão
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}