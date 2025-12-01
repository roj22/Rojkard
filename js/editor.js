// Editor Logic

class Editor {
    constructor() {
        this.state = {
            name: 'محەمەد ئەحمەد',
            title: 'بەڕێوەبەری جێبەجێکار',
            company: 'کۆمپانیای تەکنەلۆژیا',
            phone: '0750 123 4567',
            email: 'hello@example.com',
            website: 'www.example.com',
            address: 'سلێمانی، شەقامی سالم',
            logo: null,
            customBackground: null, // For custom uploaded designs
            color: '#2563eb',
            textColor: '#1f2937', // Default text color
            font: 'font-sans',
            fontSize: 'medium', // small, medium, large, xl
            textAlign: 'right', // left, center, right
            templateId: 'modern-1',
            positions: {
                logo: { x: 0, y: 0 },
                qr: { x: 0, y: 0 },
                text: { x: 0, y: 0 }
            }
        };

        this.history = [];
        this.historyIndex = -1;
        this.isBackSide = false;

        this.canvas = document.getElementById('cardCanvas');

        // Save initial state
        this.pushState();
    }

    pushState() {
        // Remove future history if we are in the middle
        if (this.historyIndex < this.history.length - 1) {
            this.history = this.history.slice(0, this.historyIndex + 1);
        }

        // Deep copy state
        const stateCopy = JSON.parse(JSON.stringify(this.state));
        this.history.push(stateCopy);
        this.historyIndex++;

        // Limit history size (optional, e.g., 50 steps)
        if (this.history.length > 50) {
            this.history.shift();
            this.historyIndex--;
        }
    }

    undo() {
        if (this.historyIndex > 0) {
            this.historyIndex--;
            this.state = JSON.parse(JSON.stringify(this.history[this.historyIndex]));
            this.render();
            this.syncInputs();
        }
    }

    redo() {
        if (this.historyIndex < this.history.length - 1) {
            this.historyIndex++;
            this.state = JSON.parse(JSON.stringify(this.history[this.historyIndex]));
            this.render();
            this.syncInputs();
        }
    }

    flip() {
        this.isBackSide = !this.isBackSide;
        this.render();
    }

    reset() {
        // Reset to default state but keep history? Or clear history?
        // Let's just reset to a default state and push it.
        const defaultState = {
            name: 'محەمەد ئەحمەد',
            title: 'بەڕێوەبەری جێبەجێکار',
            company: 'کۆمپانیای تەکنەلۆژیا',
            phone: '0750 123 4567',
            email: 'hello@example.com',
            website: 'www.example.com',
            address: 'سلێمانی، شەقامی سالم',
            logo: null,
            customBackground: null,
            color: '#2563eb',
            textColor: '#1f2937',
            font: 'font-sans',
            fontSize: 'medium',
            textAlign: 'right',
            templateId: 'modern-1',
            positions: {
                logo: { x: 0, y: 0 },
                qr: { x: 0, y: 0 },
                text: { x: 0, y: 0 }
            }
        };
        this.state = defaultState;
        this.isBackSide = false;
        this.pushState();
        this.render();
        this.syncInputs();
    }

    updateState(key, value) {
        // If changing template, reset positions
        if (key === 'templateId') {
            this.state.positions = {
                logo: { x: 0, y: 0 },
                qr: { x: 0, y: 0 },
                text: { x: 0, y: 0 }
            };
        }

        this.state[key] = value;
        this.pushState(); // Save to history
        this.render();
    }

    updatePosition(element, pos) {
        this.state.positions[element] = pos;
        // We don't push state on every drag move to avoid spamming history, 
        // but ideally we should push on drag end. 
        // For now, let's assume Draggable callback is onDragEnd, so we push state there.
        this.pushState();
    }

    getState() {
        return this.state;
    }

    setState(newState) {
        this.state = { ...this.state, ...newState };
        this.pushState();
        this.render();
        // Update inputs to match new state
        this.syncInputs();
    }

    syncInputs() {
        // Helper to update input fields when state changes (e.g. from AI)
        const safeVal = (val) => val || '';
        const setVal = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.value = val;
        };

        setVal('inputName', safeVal(this.state.name));
        setVal('inputTitle', safeVal(this.state.title));
        setVal('inputCompany', safeVal(this.state.company));
        setVal('inputPhone', safeVal(this.state.phone));
        setVal('inputEmail', safeVal(this.state.email));
        setVal('inputWebsite', safeVal(this.state.website));
        setVal('inputAddress', safeVal(this.state.address));
        setVal('customColor', this.state.color || '#2563eb');
        setVal('textColor', this.state.textColor || '#1f2937');
        setVal('fontSelect', this.state.font || 'font-sans');
        setVal('fontSizeSelect', this.state.fontSize || 'medium');

        // Update Alignment Buttons
        document.querySelectorAll('.align-btn').forEach(btn => {
            if (btn.dataset.align === this.state.textAlign) {
                btn.classList.add('bg-gray-200', 'text-primary');
            } else {
                btn.classList.remove('bg-gray-200', 'text-primary');
            }
        });
    }

    render() {
        // Handle Back Side
        if (this.isBackSide) {
            this.renderBackSide();
            return;
        }

        const template = Templates.find(t => t.id === this.state.templateId);
        if (!template) return;

        // 1. Render HTML
        this.canvas.innerHTML = template.render(this.state);

        // 2. Apply Font Class
        this.canvas.className = `relative bg-white shadow-2xl transition-all duration-300 transform hover:scale-105 origin-center ${this.state.font}`;

        // 2.5 Apply Font Size & Alignment
        const textBlock = this.canvas.querySelector('#card-text');
        if (textBlock) {
            // Font Size
            const sizeMap = {
                'small': '0.85',
                'medium': '1',
                'large': '1.15',
                'xl': '1.3'
            };
            textBlock.style.transform = `scale(${sizeMap[this.state.fontSize] || '1'})`;
            textBlock.style.transformOrigin = this.state.textAlign === 'right' ? 'right center' : (this.state.textAlign === 'left' ? 'left center' : 'center center');

            // Text Align
            textBlock.style.textAlign = this.state.textAlign;
        }

        // 3. Initialize Draggables & Restore Positions
        this.initDraggable('card-logo', 'logo');
        this.initDraggable('card-qr', 'qr');
        this.initDraggable('card-text', 'text');

        // 4. Generate QR Code (if target exists in template)
        // We wait a tick for DOM to update
        setTimeout(() => {
            const qrTarget = this.canvas.querySelector('#qr-target');
            if (qrTarget) {
                // Generate QR for website or phone
                const qrContent = this.state.website || this.state.phone || this.state.email;
                if (qrContent) {
                    // Clear previous content manually if needed, but generateQRCode handles it
                    qrTarget.innerHTML = '';
                    new QRCode(qrTarget, {
                        text: qrContent,
                        width: qrTarget.clientWidth,
                        height: qrTarget.clientHeight,
                        colorDark: "#000000",
                        colorLight: "#ffffff",
                        correctLevel: QRCode.CorrectLevel.M
                    });
                }
            }
        }, 0);
    }

    renderBackSide() {
        // Simple Generic Back Side
        // Center the Logo or Company Name
        const logoHtml = this.state.logo
            ? `<img src="${this.state.logo}" class="w-32 h-32 object-contain mb-4">`
            : `<div class="text-4xl font-bold text-white mb-4">${this.state.company || 'Company'}</div>`;

        this.canvas.innerHTML = `
            <div class="w-full h-full flex flex-col items-center justify-center" style="background-color: ${this.state.color}">
                ${logoHtml}
                <div class="text-white opacity-80 text-sm">${this.state.website || ''}</div>
            </div>
        `;
        this.canvas.className = `relative shadow-2xl transition-all duration-300 transform hover:scale-105 origin-center ${this.state.font}`;
    }

    initDraggable(elementId, stateKey) {
        const el = document.getElementById(elementId);
        if (el) {
            // Restore position
            const pos = this.state.positions[stateKey];
            el.style.transform = `translate(${pos.x}px, ${pos.y}px)`;

            // Init Draggable
            new Draggable(elementId, pos, (newPos) => {
                this.updatePosition(stateKey, newPos);
            });
        }
    }

    // --- Persistence ---
    saveProject(name) {
        const projects = this.getSavedProjects();
        const newProject = {
            id: Date.now().toString(),
            name: name,
            state: this.state,
            date: new Date().toLocaleDateString('ckb')
        };
        projects.push(newProject);
        localStorage.setItem('bcs_projects', JSON.stringify(projects));
        return newProject;
    }

    getSavedProjects() {
        const stored = localStorage.getItem('bcs_projects');
        return stored ? JSON.parse(stored) : [];
    }

    loadProject(projectId) {
        const projects = this.getSavedProjects();
        const project = projects.find(p => p.id === projectId);
        if (project) {
            this.setState(project.state);
            return true;
        }
        return false;
    }

    deleteProject(projectId) {
        let projects = this.getSavedProjects();
        projects = projects.filter(p => p.id !== projectId);
        localStorage.setItem('bcs_projects', JSON.stringify(projects));
    }
}

const editor = new Editor();
