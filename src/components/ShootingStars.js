import * as THREE from 'three';

export default class ShootingStars {
    constructor() {
        this.stars = [];
        this.init();
    }

    init() {
        // Vamos criar 3 estrelas cadentes que ficam se reciclando
        const geometry = new THREE.BufferGeometry();
        // Uma linha simples com começo e fim
        const vertices = new Float32Array([0, 0, 0, 0, 0, 5]); 
        geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));

        const material = new THREE.LineBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0
        });

        // Criar o objeto 3D para cada estrela
        for(let i = 0; i < 3; i++) {
            const mesh = new THREE.Line(geometry.clone(), material.clone());
            
            // Configuração inicial (escondida)
            this.resetStar(mesh);
            mesh.material.opacity = 0; // Começa invisível
            
            // Adiciona propriedades customizadas para animação
            mesh.userData = {
                velocity: 0,
                active: false,
                delay: Math.random() * 5 // Delay aleatório inicial
            };

            this.stars.push(mesh);
        }
        
        // Grupo para adicionar à cena
        this.mesh = new THREE.Group();
        this.stars.forEach(s => this.mesh.add(s));
    }

    resetStar(star) {
        // Posição aleatória longe da terra
        const r = 150; // Distância
        const theta = 2 * Math.PI * Math.random();
        const phi = Math.acos(2 * Math.random() - 1);

        star.position.x = r * Math.sin(phi) * Math.cos(theta);
        star.position.y = r * Math.sin(phi) * Math.sin(theta);
        star.position.z = r * Math.cos(phi);

        // Aponta para uma direção aleatória (tangente à esfera seria ideal, mas aleatório funciona bem no caos)
        star.lookAt(0, 0, 0); // Aponta para o centro
        star.rotateY(Math.PI / 2); // Vira de lado para passar "raspando"

        star.userData.active = false;
        star.userData.velocity = 2 + Math.random() * 3; // Velocidade variada
        star.material.opacity = 0;
    }

    tick(delta) {
        this.stars.forEach(star => {
            if (star.userData.active) {
                // Mover a estrela (ela se move no eixo Z local dela mesma)
                star.translateZ(star.userData.velocity);
                
                // Fade in e Fade out simples baseado na distância percorrida ou tempo
                // Simplesmente diminuímos a opacidade aos poucos
                star.material.opacity -= 1.5 * delta;

                if (star.material.opacity <= 0) {
                   this.resetStar(star);
                   star.userData.delay = 2 + Math.random() * 8; // Espera um pouco para lançar de novo
                }

            } else {
                // Contagem regressiva para lançar
                star.userData.delay -= delta;
                if (star.userData.delay <= 0) {
                    star.userData.active = true;
                    star.material.opacity = 1; // Brilha!
                }
            }
        });
    }
}