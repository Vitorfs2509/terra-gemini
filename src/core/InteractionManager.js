import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export default class InteractionManager {
    constructor(camera, canvas) {
        this.controls = new OrbitControls(camera, canvas);
        
        // Configurações para deixar o movimento "manteiga" (suave)
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        
        // Limites para o usuário não dar zoom demais e entrar na terra
        this.controls.minDistance = 1.5;
        this.controls.maxDistance = 10;
        
        // Velocidade de rotação
        this.controls.rotateSpeed = 0.6;
    }

    // Este método será chamado a cada frame para atualizar a inércia
    tick() {
        this.controls.update();
    }
}