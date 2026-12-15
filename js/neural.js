export class NeuralTracking {
    constructor() {
        this.hands = new Hands({
            locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
        });

        this.hands.setOptions({
            maxNumHands: 2,
            modelComplexity: 1, // Alta precisão nos nós
            minDetectionConfidence: 0.7,
            minTrackingConfidence: 0.7
        });
    }

    onResults(callback) {
        this.hands.onResults(callback);
    }

    async send(videoElement) {
        await this.hands.send({ image: videoElement });
    }
}
