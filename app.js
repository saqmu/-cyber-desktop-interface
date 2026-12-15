const videoElement = document.querySelector('.input_video');
const canvasElement = document.getElementById('output_canvas');
const canvasCtx = canvasElement.getContext('2d');

function resizeCanvas() {
    canvasElement.width = window.innerWidth;
    canvasElement.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function onResults(results) {
    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);

    // Renderiza o vídeo em resolução limpa
    if (results.image) {
        canvasCtx.drawImage(results.image, 0, 0, canvasElement.width, canvasElement.height);
    }

    // Desenha as luvas cibernéticas com alta precisão
    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        for (const landmarks of results.multiHandLandmarks) {
            
            // Conexões da luva (Ciano Neon nítido)
            drawConnectors(canvasCtx, landmarks, HAND_CONNECTIONS, {
                color: '#00ffcc', 
                lineWidth: 3
            });
            
            // Nós dos dedos (Rosa Magenta de alta precisão)
            drawLandmarks(canvasCtx, landmarks, {
                color: '#ff0055', 
                lineWidth: 1, 
                radius: 5
            });
        }
    }

    canvasCtx.restore();
}

const hands = new Hands({
    locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
});

hands.setOptions({
    maxNumHands: 2,
    modelComplexity: 1, // Nível 1: Máxima precisão de rastreamento dos dedos
    minDetectionConfidence: 0.7, // Maior rigidez para evitar falsos positivos
    minTrackingConfidence: 0.7
});

hands.onResults(onResults);

// Resolução em HD para imagem limpa e nítida
const camera = new Camera(videoElement, {
    onFrame: async () => {
        await hands.send({ image: videoElement });
    },
    width: 1280,
    height: 720
});

camera.start().catch(err => {
    console.error("Erro ao inicializar os sensores ópticos em HD:", err);
});
