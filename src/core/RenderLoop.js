export default class RenderLoop {
    constructor(scene, camera, renderer, clock, composer) {
        this.scene = scene;
        this.camera = camera;
        this.renderer = renderer;
        this.clock = clock;
        this.composer = composer; // Recebemos o Compositor de Efeitos
        this.updatables = [];
        this.animationFrameId = null;
    }

    addUpdatable(object) {
        this.updatables.push(object);
    }

    start = () => {
        if (!this.animationFrameId) {
            this.tick();
        }
    }

    stop = () => {
        if (this.animationFrameId) {
            window.cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
    }

    tick = () => {
        const delta = this.clock.getDelta();

        for (const object of this.updatables) {
            if (typeof object.tick === 'function') {
                object.tick(delta);
            }
        }

        // A MUDANÇA CRUCIAL:
        // Se tivermos um compositor, usamos ele. Se não, usamos o renderizador padrão.
        if (this.composer) {
            this.composer.render();
        } else {
            this.renderer.render(this.scene, this.camera);
        }

        this.animationFrameId = window.requestAnimationFrame(this.tick);
    }
}