export class Goblin {
    constructor() {
        this.currentCell = null;
        this.element = null;
        this.createElement();
    }

    createElement() {
        this.element = document.createElement('div');
        this.element.className = 'goblin';
        this.element.innerHTML = '👺';
    }

    showInCell(cell) {
        this.hide();
        this.currentCell = cell;
        cell.append(this.element);
    }

    hide() {
        if (this.element && this.element.parentNode) {
            this.element.remove();
            this.currentCell = null;
        }
    }

    isVisible() {
        return this.currentCell !== null;
    }
}
