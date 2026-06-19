export class Visualizer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.animSpeed = 500;
    }

    setSpeed(speedMs) {
        this.animSpeed = speedMs;
        document.documentElement.style.setProperty('--animation-speed', `${speedMs}ms`);
    }

    async sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // STACK VISUALIZATION
    async pushStack(value, id) {
        const el = document.createElement('div');
        el.className = 'data-element anim-enter-stack';
        el.id = `el-${id}`;
        el.innerText = value;
        
        // Stack adds to the end, but visually top (prepended because flex-direction column-reverse)
        this.container.appendChild(el);
        
        // Trigger reflow
        void el.offsetWidth;
        
        el.classList.remove('anim-enter-stack');
        el.classList.add('highlight');
        await this.sleep(this.animSpeed);
        el.classList.remove('highlight');
    }

    async popStack(id) {
        const el = document.getElementById(`el-${id}`);
        if (!el) return;

        el.classList.add('highlight');
        await this.sleep(this.animSpeed);
        
        el.classList.add('anim-leave-stack');
        await this.sleep(this.animSpeed);
        
        el.remove();
    }

    // QUEUE VISUALIZATION
    async enqueue(value, id) {
        const el = document.createElement('div');
        el.className = 'data-element anim-enter-queue';
        el.id = `el-${id}`;
        el.innerText = value;

        this.container.appendChild(el);
        
        void el.offsetWidth;
        
        el.classList.remove('anim-enter-queue');
        el.classList.add('highlight');
        await this.sleep(this.animSpeed);
        el.classList.remove('highlight');
    }

    async dequeue(id) {
        const el = document.getElementById(`el-${id}`);
        if (!el) return;

        el.classList.add('highlight');
        await this.sleep(this.animSpeed);
        
        el.classList.add('anim-leave-queue');
        await this.sleep(this.animSpeed);
        
        el.remove();
    }

    clear() {
        this.container.innerHTML = '';
    }

    setLayout(type) {
        if (type === 'stack') {
            this.container.className = 'container-stack';
        } else {
            this.container.className = 'container-queue';
        }
    }
}
