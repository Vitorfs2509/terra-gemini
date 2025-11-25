import * as THREE from 'three';
import vertexShader from '../shaders/atmosphere_vertex.glsl';
import fragmentShader from '../shaders/atmosphere_fragment.glsl';

export default class Atmosphere {
    constructor() {
        this.init();
    }

    init() {
        // A geometria é ligeiramente maior que a da Terra (1.0 -> 1.1)
        // Isso cria a camada externa
        const geometry = new THREE.IcosahedronGeometry(1, 64);
        geometry.scale(1.2, 1.2, 1.2); // Aumenta o tamanho em 20%

        const material = new THREE.ShaderMaterial({
            vertexShader: vertexShader,
            fragmentShader: fragmentShader,
            // Configurações cruciais para transparência e brilho
            blending: THREE.AdditiveBlending, // O brilho se "soma" ao fundo (efeito de luz)
            side: THREE.BackSide, // Renderiza o lado de dentro da esfera (para o halo ficar atrás)
            transparent: true,
            depthWrite: false // Não escreve no buffer de profundidade (evita bugs visuais)
        });

        this.mesh = new THREE.Mesh(geometry, material);
    }
}