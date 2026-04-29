import MoveCard from './Trello/move_card';
import { loadingCards } from './Trello/saving_loading_cards';
import setupCardActions from './Trello/card_management';

export default function taskManagementSystem() {
  loadingCards();

  const board = document.querySelector('.board');
  setupCardActions(board);

  const moveCard = new MoveCard(board);
  moveCard.start();
}
