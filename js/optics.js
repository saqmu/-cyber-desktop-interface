export class OpticsEngine {
    constructor(videoElement) {
        this.videoElement = videoElement;
        this.camera = null;
    }

    async init(onFrameCallback) {
        return new Promise((resolve, reject) => {
            this.camera = new Camera(this.videoElement, {
                onFrame: async () => {
                    if (onFrameCallback) {
                        await onFrameCallback(this.videoElement);
                    }
                },
                width: 1280,
                height: 720
            });

            this.camera.start()
                .then(() => resolve(true))
                .catch(err => reject(err));
        });
    }
}
