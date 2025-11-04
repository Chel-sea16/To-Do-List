const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");

function addTask() {
    const task = input.value.trim();
    if (task === "") return;

    const li = document.createElement("li");
    li.innerHTML = `
        <span>${task}</span>
        <button class="remove-btn" onclick="removeTask(this)">✖</button>
      `;
    li.style.animation = 'fadeIn 0.4s ease';
    list.appendChild(li);
    input.value = "";
}

function removeTask(button) {
    const li = button.parentElement;
    li.style.animation = 'fadeOut 0.3s ease';
    setTimeout(() => li.remove(), 280);
}

// Add animations
const style = document.createElement('style');
style.innerHTML = `
      @keyframes fadeIn {
        from { opacity: 0; transform: scale(0.95); }
        to { opacity: 1; transform: scale(1); }
      }
      @keyframes fadeOut {
        from { opacity: 1; transform: scale(1); }
        to { opacity: 0; transform: scale(0.9); }
      }
    `;
document.head.appendChild(style);