 const mssv = "231A010923"; 
    const lastDigit = parseInt(mssv[mssv.length - 1]);
    const storageKey = "tasks_" + mssv;

    // Load tasks từ LocalStorage
    window.onload = function() {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const tasks = JSON.parse(saved);
        tasks.forEach(t => renderTask(t.name, t.priority));
      }
    };

    function addTask() {
      const name = document.getElementById("taskName").value.trim();
      const priority = document.getElementById("priority").value;

      if (!name) return;

      renderTask(name, priority);
      saveTask(name, priority);
      document.getElementById("taskName").value = "";
    }

    function renderTask(name, priority) {
      const task = document.createElement("div");
      task.className = "task";
      task.textContent = name;

      // Logic chống AI
      if (name.length > 10) {
        if (lastDigit % 2 === 0) {
          task.style.color = "red";
        } else {
          task.style.color = "blue";
        }
      }

      document.getElementById("q" + priority).appendChild(task);
    }

    function saveTask(name, priority) {
      let tasks = localStorage.getItem(storageKey);
      tasks = tasks ? JSON.parse(tasks) : [];
      tasks.push({ name, priority });
      localStorage.setItem(storageKey, JSON.stringify(tasks));
    }