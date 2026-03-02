<?php
include "db.php";

$result = $conn->query("SELECT * FROM tasks ORDER BY id DESC");

while($row = $result->fetch_assoc()) {
    echo "<div class='task' data-id='".$row['id']."'>
            ".htmlspecialchars($row['task'])."
            <div>
                <button class='deleteBtn' data-id='".$row['id']."'>Delete</button>
            </div>
          </div>";
}
?>