precision mediump float;

varying vec2 vUv;
varying vec3 vNormal;

uniform sampler2D dayTexture;
uniform sampler2D nightTexture;
uniform vec3 sunDirection;

void main() {
    // Texturas
    vec3 dayColor = texture2D(dayTexture, vUv).rgb;
    vec3 nightColor = texture2D(nightTexture, vUv).rgb;

    // Iluminação (Lambertian)
    // Calculamos o quanto a superfície está virada para o sol
    float sunOrientation = dot(vNormal, sunDirection);

    // Criamos uma transição suave entre dia e noite
    // smoothstep(-0.2, 0.2, ...) cria uma faixa de "pôr do sol" suave
    float dayMix = smoothstep(-0.25, 0.25, sunOrientation);

    // Lógica final da cor:
    // Onde é dia (dayMix = 1), mostramos a textura do dia iluminada.
    // Onde é noite (dayMix = 0), mostramos a textura da noite (cidades).
    
    // Mistura as texturas baseada na iluminação
    vec3 finalColor = mix(nightColor, dayColor, dayMix);

    gl_FragColor = vec4(finalColor, 1.0);
}