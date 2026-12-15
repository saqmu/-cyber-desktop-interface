export class NeuralTracking {
    constructor() {
        this.hands = new Hands({
            locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
        });

        this.hands.setOptions({
            maxNumHands: 2,
            modelComplexity: 0, // 0 = ultra rápido (sem travamentos/lag)
            minDetectionConfidence: 0.5,
            minTrackingConfidence: 0.5
        });
    }
    onResults(callback) { this.hands.onResults(callback); }
    async send(videoElement) { await this.hands.send({ image: videoElement }); }
}
