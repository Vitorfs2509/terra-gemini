import * as THREE from 'three';
import gsap from 'gsap'; // Biblioteca de animação
import RenderLoop from './RenderLoop.js';
import EarthGlobe from '../components/EarthGlobe.js';
import Atmosphere from '../components/Atmosphere.js';
import CloudLayer from '../components/CloudLayer.js';
import InteractionManager from './InteractionManager.js';
import Starfield from '../components/Starfield.js';
import ShootingStars from '../components/ShootingStars.js'; // ✨ Estrelas Cadentes

// --- IMPORTAÇÕES DE PÓS-PROCESSAMENTO (EFEITOS DE CINEMA) ---
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

export default class SceneManager {
    constructor(canvas) {
        this.canvas = canvas;

        // 1. Configuração da Cena
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x000005); // Preto profundo

        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            // "high-performance" é crucial para o Bloom funcionar bem com o fundo preto
            powerPreference: "high-performance"
        });

        this.clock = new THREE.Clock();
        
        // O RenderLoop gerencia a atualização de frames
        this.renderLoop = new RenderLoop(this.scene, this.camera, this.renderer, this.clock, null);

        // 2. Instanciando todos os Componentes
        this.earthGlobe = new EarthGlobe();
        this.atmosphere = new Atmosphere();
        this.cloudLayer = new CloudLayer();
        this.starfield = new Starfield();
        this.shootingStars = new ShootingStars(); // ✨
        this.interactionManager = new InteractionManager(this.camera, this.canvas);

        // 3. Iniciando a Cena
        this.init();
        
        // 4. Iniciando a Interface (Botões Dia/Noite)
        this.setupUI();
    }

    init() {
        // Ajuste de Tela e Pixel Ratio
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        
        // --- CORREÇÃO DE CORES E LUZ (TONE MAPPING) ---
        // Isso evita que o brilho "estoure" e fique tudo branco.
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping; 
        this.renderer.toneMappingExposure = 0.6; 
        
        // --- POSIÇÃO INICIAL DA CÂMERA (Para o Fly-in) ---
        this.camera.position.set(0, 0, 20); // Começa longe

        // --- ILUMINAÇÃO ---
        const sunLight = new THREE.DirectionalLight(0xffffff, 1.5);
        sunLight.position.set(5, 3, 5);
        this.scene.add(sunLight);
        
        // Guardamos a referência para poder mover o sol depois
        this.sunLight = sunLight; 
        
        const ambientLight = new THREE.AmbientLight(0x404040, 0.2); 
        this.scene.add(ambientLight);

        // --- ADICIONANDO OBJETOS À CENA ---
        this.scene.add(this.starfield.mesh);      // Fundo Estelar
        this.scene.add(this.shootingStars.mesh);  // ✨ Estrelas Cadentes
        this.scene.add(this.earthGlobe.mesh);     // Terra
        this.scene.add(this.cloudLayer.mesh);     // Nuvens
        this.scene.add(this.atmosphere.mesh);     // Atmosfera

        // --- CONFIGURAÇÃO DO BLOOM (NEON/BRILHO) ---
        const renderScene = new RenderPass(this.scene, this.camera);

        const bloomPass = new UnrealBloomPass(
            new THREE.Vector2(window.innerWidth, window.innerHeight),
            0.8,   // Força (Strength): Sutil
            0.4,   // Raio (Radius): Médio
            0.75   // Limite (Threshold): Só brilha o que for muito claro
        );

        this.composer = new EffectComposer(this.renderer);
        this.composer.addPass(renderScene);
        this.composer.addPass(bloomPass);

        // Conectamos o composer ao loop
        this.renderLoop.composer = this.composer;

        // --- LOOP DE ANIMAÇÕES ---
        
        // 1. Terra Girando
        this.renderLoop.addUpdatable(this.earthGlobe.mesh);
        this.earthGlobe.mesh.tick = (delta) => {
             this.earthGlobe.mesh.rotation.y += 0.02 * delta;
        };

        // 2. Nuvens Girando (Levemente mais rápido)
        this.renderLoop.addUpdatable(this.cloudLayer.mesh);
        this.cloudLayer.mesh.tick = (delta) => {
            this.cloudLayer.mesh.rotation.y += 0.025 * delta; 
        };
        
        // 3. Universo Girando (Muito lento, para dar profundidade)
        this.renderLoop.addUpdatable(this.starfield.mesh);
        this.starfield.mesh.tick = (delta) => {
            this.starfield.mesh.rotation.y -= 0.002 * delta;
        };

        // 4. Estrelas Cadentes (Lógica interna da classe)
        this.renderLoop.addUpdatable(this.shootingStars);

        // 5. Controles de Mouse
        this.renderLoop.addUpdatable(this.interactionManager);

        // --- DISPARAR A INTRODUÇÃO ---
        this.playIntro();
    }

    // Animação de Entrada (Câmera viajando)
    playIntro() {
        if (gsap) {
            // Move a câmera de z=20 para z=2.5
            gsap.to(this.camera.position, {
                z: 2.5,
                duration: 3.5,
                ease: "power2.out",
                onUpdate: () => {
                    this.camera.lookAt(0, 0, 0);
                }
            });

            // Gira a Terra rapidamente no início
            this.earthGlobe.mesh.rotation.y = 4; 
            gsap.to(this.earthGlobe.mesh.rotation, {
                y: 0,
                duration: 4.0,
                ease: "power2.out"
            });
        }
    }

    // Configuração dos Botões HTML
    setupUI() {
        const btnDay = document.getElementById('btn-day');
        const btnNight = document.getElementById('btn-night');

        if(btnDay && btnNight) {
            btnDay.addEventListener('click', () => this.switchTheme('day'));
            btnNight.addEventListener('click', () => this.switchTheme('night'));
        }
    }

    // Lógica de Troca de Dia/Noite
    switchTheme(mode) {
        // Atualiza classe dos botões
        document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
        document.getElementById(`btn-${mode}`).classList.add('active');

        // Define posição alvo do Sol
        let newSunPos;
        if (mode === 'day') {
            newSunPos = { x: 5, y: 3, z: 5 }; // Sol na frente
        } else {
            newSunPos = { x: -10, y: 2, z: -5 }; // Sol atrás
        }

        // Anima a luz
        if (gsap && this.sunLight) {
            gsap.to(this.sunLight.position, {
                x: newSunPos.x,
                y: newSunPos.y,
                z: newSunPos.z,
                duration: 2.0,
                ease: "power2.inOut",
                onUpdate: () => {
                    // Atualiza o Shader da Terra em tempo real para calcular a sombra
                    if (this.earthGlobe && this.earthGlobe.mesh.material.uniforms) {
                        const sunDir = this.sunLight.position.clone().normalize();
                        this.earthGlobe.mesh.material.uniforms.sunDirection.value.copy(sunDir);
                    }
                }
            });
        }
    }

    start() { this.renderLoop.start(); }
    stop() { this.renderLoop.stop(); }
    
    onWindowResize = () => {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        
        if (this.composer) {
            this.composer.setSize(window.innerWidth, window.innerHeight);
        }
    }
}