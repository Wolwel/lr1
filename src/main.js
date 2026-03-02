import './style.css'
import javascriptLogo from './javascript.svg'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.js'

document.querySelector('#app').innerHTML = `
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
      <img src="${javascriptLogo}" class="logo vanilla" alt="JavaScript logo" />
    </a>
    <h1>Hello Vite!</h1>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <p class="read-the-docs">
      Click on the Vite logo to learn more
    </p>
  </div>
`

setupCounter(document.querySelector('#counter'))

import validator from 'validator';

// Тестові виклики (виведуться в консоль браузера)
console.log('validator.isEmail("test@example.com") →', validator.isEmail('test@example.com'));          // true
console.log('validator.isEmail("invalid") →', validator.isEmail('invalid'));                           // false
console.log('validator.isURL("https://github.com") →', validator.isURL('https://github.com'));         // true
console.log('validator.isMobilePhone("+380501234567", "uk-UA") →', validator.isMobilePhone('+380501234567', 'uk-UA')); // true
console.log('validator.isStrongPassword("P@ssw0rd123!") →', validator.isStrongPassword('P@ssw0rd123!')); // true
