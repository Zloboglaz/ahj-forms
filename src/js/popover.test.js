const fs = require('node:fs');
const path = require('node:path');
const setupPopover = require('./popover');

const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
let button;

beforeEach(() => {
  document.body.innerHTML = html;
  button = document.querySelector('.popover-button');
  const template = document.querySelector('#popover-template');
  setupPopover(button, template);
});

afterEach(() => {
  if (document.querySelector('.popover')) {
    button.click();
  }
  jest.restoreAllMocks();
});

test('подсказка изначально отсутствует', () => {
  expect(document.querySelector('.popover')).toBeNull();
});

test('подсказка появляется при нажатии', () => {
  button.click();

  expect(document.querySelector('.popover')).not.toBeNull();
});

test('подсказка содержит заголовок и текст', () => {
  button.click();

  expect(document.querySelector('.popover-title').textContent).toBe('Popover title');
  expect(document.querySelector('.popover-content').textContent).toBe(
    "And here's some amazing content. It's very engaging. Right?",
  );
});

test('подсказка исчезает при повторном нажатии', () => {
  button.click();
  button.click();

  expect(document.querySelector('.popover')).toBeNull();
});

test('подсказка располагается по центру над кнопкой', () => {
  jest.spyOn(button, 'getBoundingClientRect').mockReturnValue({
    left: 100,
    top: 200,
    width: 120,
  });
  jest.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(200);
  jest.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(80);

  button.click();

  const popover = document.querySelector('.popover');
  expect(popover.style.left).toBe('60px');
  expect(popover.style.top).toBe('110px');
});
