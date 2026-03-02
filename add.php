<?php
include "db.php";

if(isset($_POST['task'])) {
    $stmt = $conn->prepare("INSERT INTO tasks (task) VALUES (?)");
    $stmt->bind_param("s", $_POST['task']);
    $stmt->execute();
}
?>