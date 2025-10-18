import { GameBoard } from '../game/GameBoard.js';

describe('GameBoard', () => {
    let gameBoard;

    beforeEach(() => {
        document.body.innerHTML = '<div id="game-board"></div>';
        gameBoard = new GameBoard(4, 4);
        gameBoard.create();
    });

    test('should create correct number of cells', () => {
        expect(gameBoard.cells.length).toBe(16);
        expect(gameBoard.rows).toBe(4);
        expect(gameBoard.cols).toBe(4);
    });

    test('should get random cell', () => {
        const cell = gameBoard.getRandomCell();
        expect(cell).toBeDefined();
        expect(cell.className).toBe('cell');
        expect(gameBoard.cells).toContain(cell);
    });

    test('should get different cell when excluding previous', () => {
        const firstCell = gameBoard.cells[0];
        const randomCell = gameBoard.getRandomCell(firstCell);

        expect(randomCell).not.toBe(firstCell);
        expect(gameBoard.cells).toContain(randomCell);
    });

    test('should clear goblin from board', () => {
        const testGoblin = document.createElement('div');
        testGoblin.className = 'goblin';
        gameBoard.cells[0].append(testGoblin);

        gameBoard.clearGoblin();

        const remainingGoblins = gameBoard.element.querySelectorAll('.goblin');
        expect(remainingGoblins.length).toBe(0);
    });

    test('should handle empty board when clearing goblin', () => {
        expect(() => {
            gameBoard.clearGoblin();
        }).not.toThrow();
    });
});
