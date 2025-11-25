import * as THREE from 'three';

export default class Starfield {
    constructor() {
        this.init();
    }

    init() {
        // Quantidade de estrelas
        const starsCount = 4000;

        // Geometria do tipo Buffer (Mais performática para milhares de pontos)
        const geometry = new THREE.BufferGeometry();

        // Arrays para guardar as posições (x,y,z) e cores (r,g,b) de cada estrela
        const positions = new Float32Array(starsCount * 3);
        const colors = new Float32Array(starsCount * 3);

        const color = new THREE.Color();

        for (let i = 0; i < starsCount; i++) {
            // Posição Aleatória:
            // Criamos um ponto aleatório numa esfera bem grande (raio entre 100 e 400)
            // (r, theta, phi) -> coordenadas esféricas para cartesianas
            const r = 100 + Math.random() * 300; // Distância da Terra
            const theta = 2 * Math.PI * Math.random();
            const phi = Math.acos(2 * Math.random() - 1);

            const x = r * Math.sin(phi) * Math.cos(theta);
            const y = r * Math.sin(phi) * Math.sin(theta);
            const z = r * Math.cos(phi);

            positions[i * 3] = x;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = z;

            // Cor da Estrela:
            // Variamos levemente entre azulado e branco para realismo
            color.setHSL(0.6, 1.0, Math.random()); // Matiz azul, saturação max, brilho random
            
            // Adicionamos um pouco de variação amarela/branca
            if (Math.random() > 0.8) {
                color.setHex(0xffffff); // 20% de chance de ser branca pura
            } else if (Math.random() > 0.9) {
                color.setHex(0xffeebb); // 10% de chance de ser amarelada
            }

            colors[i * 3] = color.r;
            colors[i * 3 + 1] = color.g;
            colors[i * 3 + 2] = color.b;
        }

        // Atribuímos os dados à geometria
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        // Material das Estrelas (PointsMaterial)
        const material = new THREE.PointsMaterial({
            size: 0.5, // Tamanho do ponto
            vertexColors: true, // Usa as cores que definimos acima
            transparent: true,
            opacity: 0.8,
            sizeAttenuation: true // As estrelas ficam menores se estiverem longe (perspectiva)
        });

        // Criamos o sistema de partículas (Points)
        this.mesh = new THREE.Points(geometry, material);
    }
}