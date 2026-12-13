function setupPopover(button, template) {
  let popover = null;

  function positionPopover() {
    const buttonRect = button.getBoundingClientRect();
    const gap = 10;
    const left = buttonRect.left + window.scrollX + (buttonRect.width - popover.offsetWidth) / 2;
    const top = buttonRect.top + window.scrollY - popover.offsetHeight - gap;

    popover.style.left = `${left}px`;
    popover.style.top = `${top}px`;
  }

  button.addEventListener('click', () => {
    if (popover) {
      window.removeEventListener('resize', positionPopover);
      popover.remove();
      popover = null;
      button.setAttribute('aria-expanded', 'false');
      button.removeAttribute('aria-controls');
      return;
    }

    popover = template.content.firstElementChild.cloneNode(true);
    button.after(popover);
    positionPopover();
    window.addEventListener('resize', positionPopover);
    button.setAttribute('aria-expanded', 'true');
    button.setAttribute('aria-controls', popover.id);
  });
}

module.exports = setupPopover;
