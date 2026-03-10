const inputbox = document.getElementById("text-input");
const listbox = document.getElementById('list');

function addtask() {
  if (inputbox.value == '') {
    alert('اضف مهمة');
  }
  else {
    let li = document.createElement('li');
    li.innerHTML = inputbox.value;
    listbox.appendChild(li);
    inputbox.value = '';
    
    let span = document.createElement('span');
    span.innerHTML = "\u00d7";
    li.appendChild(span);
  }
}
  

listbox.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }
});

function saveData() {
    localStorage.setItem("data", listbox.innerHTML);
}

function showTask() {
    listbox.innerHTML = localStorage.getItem("data");
}

showTask();