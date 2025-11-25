import SceneManager from './core/SceneManager.js';

// Seleciona o canvas do nosso HTML
const canvas = document.querySelector('#webgl-canvas');

// Inicializa o gerenciador de cena
const sceneManager = new SceneManager(canvas);

// Inicia o loop de renderização
sceneManager.start();

// Adiciona um listener para redimensionar a tela
window.addEventListener('resize', sceneManager.onWindowResize);