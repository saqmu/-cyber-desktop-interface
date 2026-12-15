const videoElement = document.querySelector('.input_video');
const canvasElement = document.getElementById('output_canvas');
const canvasCtx = canvasElement.getContext('2d');
const bootScreen = document.getElementById('boot-screen');
const desktop = document.getElementById('desktop');

function resizeCanvas() {
    canvasElement.width = window.innerWidth;
    canvasElement.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function onResults(results) {
    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);

    // Se houver mãos detectadas, desenha as "luvas" cibernéticas
    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        for (const landmarks of results.multiHandLandmarks) {
            
            // Desenho das conexões da mão (esqueleto da luva em Ciano Neon)
            drawConnectors(canvasCtx, landmarks, HAND_CONNECTIONS, {
                color: '#00ffcc', 
                lineWidth: 3
            });
            
            // Desenho das juntas/nós da mão (Pontos em Rosa Magenta Cyberpunk)
            drawLandmarks(canvasCtx, landmarks, {
                color: '#ff0055', 
                lineWidth: 1, 
                radius: 5
            });
        }
    }

    canvasCtx.restore();
}

// Configuração do MediaPipe Hands
const hands = new Hands({
    locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
});

hands.setOptions({
    maxNumHands: 2, // Rastreia até 2 mãos para interação total
    modelComplexity: 1,
    minDetectionConfidence: 0.7,
    minTrackingConfidence: 0.7
});

hands.onResults(onResults);

// Inicialização da Câmera
const camera = new Camera(videoElement, {
    onFrame: async () => {
        await hands.send({ image: videoElement });
    },
    width: 1280,
    height: 720
});

camera.start().then(() => {
    // Some com a tela de boot após 2.5 segundos e revela a interface com a câmera ativa
    setTimeout(() => {
        bootScreen.classList.add('hidden');
        desktop.classList.remove('hidden');
    }, 2500);
}).catch(err => {
    console.error("Erro ao iniciar captura óptica:", err);
});
