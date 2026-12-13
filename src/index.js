require('./css/style.css');
const setupPopover = require('./js/popover');

const button = document.querySelector('.popover-button');
const template = document.querySelector('#popover-template');

setupPopover(button, template);
