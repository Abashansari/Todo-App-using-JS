 function addTodo() {
        let input = document.getElementById("input");
        let task = input.value.trim();
        
        if (task === "") {
            alert("Please enter a task!");
            return;
        }

        let ul = document.getElementById("list");

        let li = document.createElement("li");
        li.textContent = task;

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.onclick = function () {
            ul.removeChild(li);
        };

        li.appendChild(deleteBtn);
        ul.appendChild(li);

        input.value = "";
    }
