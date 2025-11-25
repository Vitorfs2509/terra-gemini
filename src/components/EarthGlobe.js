import * as THREE from 'three';
import earthVertexShader from '../shaders/earth_vertex.glsl';
import earthFragmentShader from '../shaders/earth_fragment.glsl';
import { loadTexture } from '../utils/TextureLoader';

export default class EarthGlobe {
    constructor() {
        this.init();
    }

    init() {
        const geometry = new THREE.IcosahedronGeometry(1, 64);

        // Carregamos o Dia e a Noite
        const dayTexture = loadTexture('/assets/textures/earth_day.jpg');
        const nightTexture = loadTexture('/assets/textures/earth_night.jpg');
        // (A specular carregaremos depois para dar brilho no oceano, vamos focar no dia/noite agora)

        const material = new THREE.ShaderMaterial({
            vertexShader: earthVertexShader,
            fragmentShader: earthFragmentShader,
            uniforms: {
                dayTexture: { value: dayTexture },
                nightTexture: { value: nightTexture },
                // Definimos a direção do Sol (Vindo da direita, eixo X)
                sunDirection: { value: new THREE.Vector3(1.0, 0.5, 1.0).normalize() }
            }
        });

        this.mesh = new THREE.Mesh(geometry, material);
    }
}