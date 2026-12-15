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

    // Desenha o vídeo da câmera real (sem inversão)
    if (results.image) {
        canvasCtx.drawImage(results.image, 0, 0, canvasElement.width, canvasElement.height);
    }

    // Desenha as luvas cibernéticas por cima das mãos detectadas
    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        for (const landmarks of results.multiHandLandmarks) {
            
            // Conexões da mão (Ciano Neon)
            drawConnectors(canvasCtx, landmarks, HAND_CONNECTIONS, {
                color: '#00ffcc', 
                lineWidth: 3
            });
            
            // Nós dos dedos (Rosa Magenta)
            drawLandmarks(canvasCtx, landmarks, {
                color: '#ff0055', 
                lineWidth: 1, 
                radius: 4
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
    modelComplexity: 0, // Reduzido para 0 para garantir máxima velocidade e zero lag
    minDetectionConfidence: 0.6,
    minTrackingConfidence: 0.6
});

hands.onResults(onResults);

// Resolução otimizada para rodar liso, sem lentidão
const camera = new Camera(videoElement, {
    onFrame: async () => {
        await hands.send({ image: videoElement });
    },
    width: 640,
    height: 360
});

camera.start().catch(err => {
    console.error("Erro ao iniciar os sensores ópticos:", err);
});
