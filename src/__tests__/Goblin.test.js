import { Goblin } from '../game/Goblin.js';

// Mock для изображения
jest.mock('../assets/goblin.png', () => 'test-goblin.png');

describe('Goblin', () => {
    let goblin;
    let testCell;

    beforeEach(() => {
        document.body.innerHTML = '<div class="cell"></div>';
        testCell = document.querySelector('.cell');
        goblin = new Goblin();
    });

    test('should create goblin element as img tag', () => {
        expect(goblin.element).toBeDefined();
        expect(goblin.element.tagName).toBe('IMG');
        expect(goblin.element.className).toBe('goblin');
        expect(goblin.element.alt).toBe('Goblin');
    });

    test('should show goblin in cell', () => {
        goblin.showInCell(testCell);

        expect(goblin.currentCell).toBe(testCell);
        expect(testCell.querySelector('.goblin')).toBe(goblin.element);
        expect(goblin.isVisible()).toBe(true);
    });

    test('should hide goblin', () => {
        goblin.showInCell(testCell);
        goblin.hide();

        expect(goblin.currentCell).toBeNull();
        expect(testCell.querySelector('.goblin')).toBeNull();
        expect(goblin.isVisible()).toBe(false);
    });

    test('should handle multiple hide calls', () => {
        goblin.showInCell(testCell);
        goblin.hide();
        goblin.hide(); // Повторный вызов не должен ломать

        expect(goblin.currentCell).toBeNull();
    });

    test('should check visibility correctly', () => {
        expect(goblin.isVisible()).toBe(false);

        goblin.showInCell(testCell);
        expect(goblin.isVisible()).toBe(true);

        goblin.hide();
        expect(goblin.isVisible()).toBe(false);
    });
});
