// Load tasks
const loadTasks=()=>fetch("fetch.php").then(r=>r.text()).then(d=>{document.getElementById("taskList").innerHTML=d;attachDelete();});

// Attach delete buttons
const attachDelete=()=>document.querySelectorAll('.deleteBtn').forEach(b=>b.onclick=()=>{if(confirm("Delete this task?"))fetch("delete.php?id="+b.dataset.id).then(loadTasks)});

// Add task
document.getElementById("taskForm").addEventListener("submit",e=>{e.preventDefault();const t=document.getElementById("taskInput").value;fetch("add.php",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:"task="+encodeURIComponent(t)}).then(()=>{document.getElementById("taskInput").value="";loadTasks()})});

// Initial load
loadTasks();