const videoElement = document.querySelector('.input_video');
const canvasElement = document.getElementById('output_canvas');
const canvasCtx = canvasElement.getContext('2d');
const bootScreen = document.getElementById('boot-screen');
const desktop = document.getElementById('desktop');
const cyberCursor = document.getElementById('cyber-cursor');

// Ajusta o tamanho do canvas para tela cheia
function resizeCanvas() {
    canvasElement.width = window.innerWidth;
    canvasElement.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Processamento dos resultados da mão via MediaPipe
function onResults(results) {
    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);

    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        // Pega os pontos da primeira mão detectada
        const landmarks = results.multiHandLandmarks[0];
        
        // Usamos o ponto 8 (ponta do dedo indicador) como referência principal do cursor
        const indexFingerTip = landmarks[8];

        // Converte coordenadas normalizadas (0.0 a 1.0) para pixels da tela
        // Como o vídeo está espelhado, invertemos o eixo X (1.0 - x)
        const x = (1.0 - indexFingerTip.x) * window.innerWidth;
        const y = indexFingerTip.y * window.innerHeight;

        // Atualiza a posição do cursor cibernético na tela
        cyberCursor.style.left = `${x}px`;
        cyberCursor.style.top = `${y}px`;

        // Desenha as linhas da "luva cyberpunk" na mão diretamente no canvas
        drawConnectors(canvasCtx, landmarks, HAND_CONNECTIONS, {color: '#00ffcc', lineWidth: 2});
        drawLandmarks(canvasCtx, landmarks, {color: '#ff0055', lineWidth: 1, radius: 3});
    }

    canvasCtx.restore();
}

// Inicialização do sistema de IA da mão
const hands = new Hands({
    locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
});

hands.setOptions({
    maxNumHands: 1,
    modelComplexity: 1,
    minDetectionConfidence: 0.7,
    minTrackingConfidence: 0.7
});

hands.onResults(onResults);

// Disparo automático da Webcam e transição do Boot para o Desktop
const camera = new Camera(videoElement, {
    onFrame: async () => {
        await hands.send({ image: videoElement });
    },
    width: 1280,
    height: 720
});

camera.start().then(() => {
    // Assim que a câmera liga e o sistema carrega, tira a tela de boot após 2.5 segundos
    setTimeout(() => {
        bootScreen.classList.add('hidden');
        desktop.classList.remove('hidden');
    }, 2500);
}).catch(err => {
    console.error("Erro crítico ao acessar os sensores ópticos (Webcam):", err);
});
