precision mediump float;

varying vec3 vNormal;

void main() {
    // Define a cor da atmosfera (Um azul claro "Ciano/Celeste")
    vec3 atmosphereColor = vec3(0.3, 0.6, 1.0);

    // Calculamos a intensidade baseada no ângulo de visão
    // viewDirection é (0,0,1) no espaço da câmera.
    // O cálculo abaixo cria um brilho forte nas bordas e fraco no centro (Fresnel effect)
    float intensity = pow(0.65 - dot(vNormal, vec3(0, 0, 1.0)), 4.0);

    // Aplicamos a cor e a intensidade (Alpha)
    gl_FragColor = vec4(atmosphereColor, 1.0) * intensity;
}