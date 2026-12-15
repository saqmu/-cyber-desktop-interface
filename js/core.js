export class SystemCore {
    constructor(canvasElement) {
        this.canvas = canvasElement;
        this.ctx = this.canvas.getContext('2d');
        this.resize();
        
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    render(results) {
        this.ctx.save();
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Renderiza o feed da câmera ao fundo
        if (results.image) {
            this.ctx.drawImage(results.image, 0, 0, this.canvas.width, this.canvas.height);
        }

        // Renderiza as luvas cibernéticas nas mãos detectadas
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            for (const landmarks of results.multiHandLandmarks) {
                drawConnectors(this.ctx, landmarks, HAND_CONNECTIONS, {
                    color: '#00ffcc', 
                    lineWidth: 3
                });
                drawLandmarks(this.ctx, landmarks, {
                    color: '#ff0055', 
                    lineWidth: 1, 
                    radius: 5
                });
            }
        }

        this.ctx.restore();
    }
}
