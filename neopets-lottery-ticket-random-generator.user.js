// ==UserScript==
// @name         Neopets Lottery Random Ticket Generator
// @version      v1.0.0
// @description  Generates random lottery tickets for Neopets. 
// @author       Danny [amulthate]
// @match        https://www.neopets.com/games/lottery.phtml
// ==/UserScript==

(function() {
    'use strict';

  function getRandomNumber(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function generateRandomLotteryTicket() {
    const ticket = new Set()
    while(ticket.size < 6) {
      ticket.add(getRandomNumber(1, 30));
    }
    return [...ticket];
  }

  const lotteryInputs = document.querySelectorAll('form[action="process_lottery.phtml"] table input[type="text"]');
  const lotteryFormTable = document.querySelector('form[action="process_lottery.phtml"] table');
  const lotteryFormRow = document.querySelector('form[action="process_lottery.phtml"] table tr');
  const ticketNumbers = generateRandomLotteryTicket();

  if (lotteryFormTable) {
    lotteryFormTable.style.width = 'auto';
  }

  if (lotteryFormRow) {
    const newCell = lotteryFormRow.insertCell(-1);
    newCell.innerHTML = '<button>Random</button>';
    newCell.style.paddingLeft = '10px';
    newCell.addEventListener('click', (event) => {
      event.preventDefault();
      let count = 0;
      lotteryInputs.forEach(input => {
        input.value = ticketNumbers[count];
        count++;
      });
    });
  }

})(); 