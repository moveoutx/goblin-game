import { GameBoard } from './GameBoard.js';
import { Goblin } from './Goblin.js';
import { ScoreManager } from './ScoreManager.js';

export class Game {
    constructor() {
        this.board = new GameBoard(4, 4);
        this.goblin = new Goblin();
        this.scoreManager = new ScoreManager();
        this.isRunning = false;
        this.gameInterval = null;
        this.missedCount = 0;
        this.maxMissed = 5;
        this.currentGoblinTimeout = null;
        this.lastGoblinPosition = null;
        this.currentGoblinCell = null;
    }

    init() {
        this.board.create();
        this.scoreManager.init();
        this.bindEvents();
        this.start();
    }

    bindEvents() {
        this.board.cells.forEach(cell => {
            cell.addEventListener('click', () => {
                if (!this.isRunning) return;

                if (this.goblin.currentCell === cell) {
                    this.onGoblinHit();
                } else {
                    this.onMiss();
                }
            });
        });
    }

    start() {
        this.isRunning = true;
        this.scoreManager.reset();
        this.missedCount = 0;
        this.lastGoblinPosition = null;
        this.currentGoblinCell = null;
        this.startGameLoop();
    }

    startGameLoop() {
        if (this.gameInterval) {
            clearInterval(this.gameInterval);
        }

        this.gameInterval = setInterval(() => {
            this.spawnGoblin();
        }, 1100);
    }

    spawnGoblin() {
        if (this.currentGoblinTimeout) {
            clearTimeout(this.currentGoblinTimeout);
        }

        this.goblin.hide();

        const randomCell = this.board.getRandomCell(this.lastGoblinPosition);
        this.goblin.showInCell(randomCell);
        this.lastGoblinPosition = randomCell;

        this.currentGoblinTimeout = setTimeout(() => {
            if (this.isRunning && this.goblin.isVisible()) {
                this.onAutoMiss();
            }
        }, 1000);
    }

    onGoblinHit() {
        this.scoreManager.addScore(1);
        this.goblin.hide();
        this.currentGoblinCell = null;

        if (this.currentGoblinTimeout) {
            clearTimeout(this.currentGoblinTimeout);
        }

        this.spawnGoblin();
    }

    onMiss() {
        this.incrementMisses();
    }

    onAutoMiss() {
        this.incrementMisses();
        this.currentGoblinCell = null;
    }

    incrementMisses() {
        this.missedCount++;
        this.scoreManager.updateMisses(this.missedCount);

        if (this.missedCount >= this.maxMissed) {
            this.gameOver();
        }
    }

    gameOver() {
        this.isRunning = false;

        if (this.gameInterval) {
            clearInterval(this.gameInterval);
        }

        if (this.currentGoblinTimeout) {
            clearTimeout(this.currentGoblinTimeout);
        }

        this.goblin.hide();
        this.scoreManager.showGameOver();
    }

    restart() {
        this.goblin.hide();

        if (this.gameInterval) {
            clearInterval(this.gameInterval);
        }

        if (this.currentGoblinTimeout) {
            clearTimeout(this.currentGoblinTimeout);
        }

        this.start();
    }
}
