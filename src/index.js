import './styles.css';
import { Game } from './game/Game.js';

document.addEventListener('DOMContentLoaded', () => {
    new Game().init();
});
