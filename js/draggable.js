class Draggable {
    constructor(elementId, initialPosition, onDragEnd) {
        this.element = document.getElementById(elementId);
        this.onDragEnd = onDragEnd;
        this.isDragging = false;
        this.startPos = { x: 0, y: 0 };
        this.currentTranslate = initialPosition || { x: 0, y: 0 };

        if (!this.element) return;

        this.init();
    }

    init() {
        this.element.style.cursor = 'move';
        this.element.style.userSelect = 'none';
        this.element.style.touchAction = 'none'; // Prevent scrolling on touch

        // Apply initial position
        this.updatePosition();

        // Mouse Events
        this.element.addEventListener('mousedown', this.dragStart.bind(this));
        document.addEventListener('mousemove', this.drag.bind(this));
        document.addEventListener('mouseup', this.dragEnd.bind(this));

        // Touch Events
        this.element.addEventListener('touchstart', this.dragStart.bind(this));
        document.addEventListener('touchmove', this.drag.bind(this));
        document.addEventListener('touchend', this.dragEnd.bind(this));
    }

    dragStart(e) {
        if (e.type === 'touchstart') {
            this.startPos.x = e.touches[0].clientX - this.currentTranslate.x;
            this.startPos.y = e.touches[0].clientY - this.currentTranslate.y;
        } else {
            this.startPos.x = e.clientX - this.currentTranslate.x;
            this.startPos.y = e.clientY - this.currentTranslate.y;
        }

        // Ignore if clicking on input elements inside (if any)
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

        this.isDragging = true;
        this.element.classList.add('dragging');
    }

    drag(e) {
        if (!this.isDragging) return;

        e.preventDefault();

        let clientX, clientY;
        if (e.type === 'touchmove') {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        } else {
            clientX = e.clientX;
            clientY = e.clientY;
        }

        this.currentTranslate.x = clientX - this.startPos.x;
        this.currentTranslate.y = clientY - this.startPos.y;

        this.updatePosition();
    }

    dragEnd() {
        if (!this.isDragging) return;

        this.isDragging = false;
        this.element.classList.remove('dragging');

        if (this.onDragEnd) {
            this.onDragEnd(this.currentTranslate);
        }
    }

    updatePosition() {
        this.element.style.transform = `translate(${this.currentTranslate.x}px, ${this.currentTranslate.y}px)`;
    }
}
