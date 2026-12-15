import { OpticsEngine } from './optics.js';
import { NeuralTracking } from './neural.js';
import { SystemCore } from './core.js';

async function bootSystem() {
    const videoElement = document.querySelector('.input_video');
    const canvasElement = document.getElementById('output_canvas');

    // Inicializa os Agentes
    const optics = new OpticsEngine(videoElement);
    const neural = new NeuralTracking();
    const core = new SystemCore(canvasElement);

    // Conecta o resultado da IA ao renderizador do sistema
    neural.onResults((results) => {
        core.render(results);
    });

    try {
        // Inicia a captura óptica passando os quadros para a IA processar
        await optics.init(async (video) => {
            await neural.send(video);
        });
        console.log("NEURO-DECK // Sistema Operacional Incializado com Sucesso.");
    } catch (error) {
        console.error("Erro crítico ao inicializar os agentes do sistema:", error);
    }
}

bootSystem();
