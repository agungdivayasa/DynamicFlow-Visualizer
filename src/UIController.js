export class UIController {
    constructor() {
        this.btnNextStep = document.getElementById('btn-next-step');
        this.stepModeCheckbox = document.getElementById('step-mode');
        this.stepControls = document.getElementById('step-controls');
        this.codeSnippet = document.getElementById('code-snippet');
        this.statusMessage = document.getElementById('status-message');
        
        this.resolveStep = null;

        this.initEventListeners();
    }

    initEventListeners() {
        this.stepModeCheckbox.addEventListener('change', (e) => {
            if (e.target.checked) {
                this.stepControls.style.display = 'block';
            } else {
                this.stepControls.style.display = 'none';
                if (this.resolveStep) {
                    this.resolveStep();
                }
            }
        });

        this.btnNextStep.addEventListener('click', () => {
            if (this.resolveStep) {
                this.resolveStep();
            }
        });
    }

    async waitNextStep() {
        if (!this.stepModeCheckbox.checked) return;
        
        this.btnNextStep.classList.add('highlight');
        await new Promise(resolve => {
            this.resolveStep = resolve;
        });
        this.resolveStep = null;
        this.btnNextStep.classList.remove('highlight');
    }

    updateCode(codeLines, activeIndex) {
        let html = '';
        codeLines.forEach((line, index) => {
            const isActive = index === activeIndex ? 'active' : '';
            html += `<div class="code-line ${isActive}">${line}</div>`;
        });
        this.codeSnippet.innerHTML = html;
    }

    setStatus(message, isError = false) {
        this.statusMessage.innerText = message;
        if (isError) {
            this.statusMessage.style.color = '#ef4444';
            this.statusMessage.style.borderColor = '#ef4444';
        } else {
            this.statusMessage.style.color = '#60a5fa';
            this.statusMessage.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        }
    }
}
