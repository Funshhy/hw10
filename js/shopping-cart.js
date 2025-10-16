// hw10/js/shopping-cart.js

window.addEventListener('DOMContentLoaded', () => {
  // Elements
  const input = document.getElementById('itemName');
  const addBtn = document.getElementById('addBtn');
  const listEl = document.getElementById('itemList');
  const countEl = document.getElementById('itemCount');

  const groupEl = document.getElementById('group-item');
  const helpEl = document.getElementById('help-item');

  // State
  let count = 0;

  // Helpers
  const setState = (state, message) => {
    groupEl.classList.remove('has-default', 'has-error', 'has-success');
    groupEl.classList.add(state);
    if (message) helpEl.textContent = message;
  };

  const updateCount = () => {
    countEl.textContent = String(count);
  };

  // Add item (with validation)
  const addItem = () => {
    const name = input.value.trim();

    // Validation: text must not be null/empty
    if (!name) {
      setState('has-error', 'Item name cannot be empty.');
      input.focus();
      return;
    }

    // Create list item styled with Bootstrap
    const li = document.createElement('li');
    li.className = 'list-group-item';
    li.textContent = name;

    // Extra credit: click to remove item & decrement counter
    li.addEventListener('click', () => {
      listEl.removeChild(li);
      count = Math.max(0, count - 1);
      updateCount();
    });

    // Add to DOM
    listEl.appendChild(li);

    // Reset input / counters / states
    input.value = '';
    input.focus();

    count += 1;
    updateCount();

    setState('has-success', 'Item added! (Click an item to remove it.)');
  };

  // Wire up events
  addBtn.addEventListener('click', addItem);

  // Allow Enter key in the input to add as well
  input.addEventListener('keydown', (evt) => {
    if (evt.key === 'Enter') {
      evt.preventDefault();
      addItem();
    }
  });

  // Initial
  setState('has-default', 'Enter an item name, then press Add Item.');
  updateCount();
});
