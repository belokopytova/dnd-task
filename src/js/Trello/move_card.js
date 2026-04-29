import { savingCards } from './saving_loading_cards';

// Классм для управления перемещения карточек
export default class MoveCard {
  constructor(board) {
    this.board = board;
    this.underElem = { underElem: null, higherOrLower: null, changed: null };
  }

  start() {
    this.takeCard = this.takeCardHandler.bind(this);
    this.board.addEventListener('mousedown', this.takeCard);
  }

  takeCardHandler(e) {
    if (e.target.classList.contains('card')) {
      e.preventDefault();
      this.activCard = e.target;

      this.possiblePlace = this.activCard.cloneNode(true);
      this.possiblePlace.classList.add('possible-place');

      const cardСoordinates = this.activCard.getBoundingClientRect();
      this.offsetY = e.clientY - cardСoordinates.y;
      this.offsetX = e.clientX - cardСoordinates.x;
      this.activCard.style.width = getComputedStyle(e.target).width;
      this.activCard.classList.add('dragged');

      this.oldPosition = document.createElement('div');
      this.oldPosition.classList.add('old-position');

      this.activCard = e.target
        .closest('.cards-field')
        .replaceChild(this.oldPosition, e.target);
      document.querySelector('body').append(this.activCard);

      this.mouseMoveHandler(e);

      this.mouseMove = this.mouseMoveHandler.bind(this);
      document.addEventListener('mousemove', this.mouseMove);

      this.mouseUp = this.mouseUpHandler.bind(this);
      document.addEventListener('mouseup', this.mouseUp);
    }
  }

  mouseMoveHandler(e) {
    this.activCard.style.top = `${e.clientY - this.offsetY}px`;
    this.activCard.style.left = `${e.clientX - this.offsetX}px`;

    this.underElemHandler(e);

    if (this.underElem.changed) {
      this.preInsertion();
    }
  }

  mouseUpHandler(e) {
    this.underElemHandler(e);
    this.preInsertion();

    this.possiblePlace.replaceWith(this.activCard);
    this.oldPosition.remove();

    this.activCard.classList.remove('dragged');
    this.activCard.style.width = '';
    this.activCard.style.top = '0px';
    this.activCard.style.left = '0px';

    document.removeEventListener('mouseup', this.mouseUp);
    document.removeEventListener('mousemove', this.mouseMove);

    savingCards();
  }

  underElemHandler(e) {
    this.activCard.style.pointerEvents = 'none';
    const targetElem = document.elementFromPoint(e.clientX, e.clientY);
    this.activCard.style.pointerEvents = 'auto';

    let underElem; let
      higherOrLower;
    if (targetElem.classList.contains('card')) {
      underElem = targetElem;
    } else if (targetElem.closest('.column')) {
      underElem = targetElem.closest('.column');
    } else {
      underElem = null;
    }

    if (underElem) {
      const elemCoor = underElem.getBoundingClientRect();
      const middleUnderElem = elemCoor.y + elemCoor.height / 2;
      if (middleUnderElem > e.clientY) {
        higherOrLower = true;
      } else higherOrLower = false;
    }

    if (
      this.underElem.underElem === underElem
      && this.underElem.higherOrLower === higherOrLower
    ) {
      this.underElem.changed = false;
    } else {
      this.underElem.underElem = underElem;
      this.underElem.higherOrLower = higherOrLower;
      this.underElem.changed = true;
    }
  }

  preInsertion() {
    if (this.underElem.underElem === null) {
      this.oldPosition.after(this.possiblePlace);
    } else if (this.underElem.underElem.classList.contains('card')) {
      if (this.underElem.higherOrLower) {
        this.underElem.underElem.before(this.possiblePlace);
      } else {
        this.underElem.underElem.after(this.possiblePlace);
      }
    } else if (this.underElem.underElem.classList.contains('column')) {
      const cardsField = this.underElem.underElem.querySelector('.cards-field');
      if (this.underElem.higherOrLower) {
        cardsField.prepend(this.possiblePlace);
      } else {
        cardsField.append(this.possiblePlace);
      }
    } else {
      throw new Error('Ошибка при вставке карточки!');
    }
  }
}
