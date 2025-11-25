import * as THREE from 'three';
import { loadTexture } from '../utils/TextureLoader';

export default class CloudLayer {
    constructor() {
        this.init();
    }

    init() {
        // A geometria é um pouco maior que a Terra e menor que a atmosfera
        const geometry = new THREE.IcosahedronGeometry(1, 64);
        geometry.scale(1.02, 1.02, 1.02); // 2% maior que a Terra

        const cloudTexture = loadTexture('/assets/textures/earth_clouds.jpg');

        // Usaremos MeshLambertMaterial para simplicidade e performance com luzes
        // O "segredo" aqui é o transparente e o blending
        const material = new THREE.MeshLambertMaterial({
            map: cloudTexture,
            transparent: true,
            opacity: 0.9,
            blending: THREE.AdditiveBlending, // Faz o preto da imagem ficar transparente e o branco brilhar
            side: THREE.DoubleSide
        });

        this.mesh = new THREE.Mesh(geometry, material);
    }
}