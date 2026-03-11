<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="aman.css">
    <title>Document</title>
</head>
<body>
<div class="right">
    <img src="https://th.bing.com/th/id/OIP.9S5Sg6x9t6j4sNHS4o46owHaHa?w=180&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7" id="go"><br>
    <p id="wwq">Welcome to our website<br> It helps you book farming-related <a style="color: red;">vehicles and equipment</a></p>
</div>
<form action="meracode.php" method="post">
<div class="pttt">
    <input type="text" placeholder="Enter your name" id="p" name="Uname"><br>
    <input type="text" placeholder="Enter your Gmail" id="px" name="Umail"><br>
    <input type="password" placeholder="Enter your password" id="pp" name="Upassword"><br>
    <button type="submit">Sign Up</button>
</div>
</form>
<script>
    function jai() {
        let pp = document.querySelector("#pp").value;
        let p = document.querySelector("#p").value;
        let px = document.querySelector("#px").value;

        const correctPassword = "123";
        const correctName = "amanshukla";
        const correctEmail = "aman0567@gmail.com";

        if (pp === correctPassword && p === correctName && px === correctEmail) {
            window.location.href = "INDEX.html";
        } else {
            if (pp !== correctPassword) {
                alert("Enter the correct password");
            }
            if (p !== correctName) {
                alert("Enter the correct name");
            }
            if (px !== correctEmail) {
                alert("Enter the correct email");
            }
        }
    }
</script>
</body>
</html>

<!-- Save the following PHP code in a separate file named 'meracode.php' -->
<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "mydata";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Create table if not exists
$tableCreateQuery = "CREATE TABLE IF NOT EXISTS agro (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50),
    email VARCHAR(50),
    password VARCHAR(50)
);";

if ($conn->query($tableCreateQuery) === FALSE) {
    echo "Error creating table: " . $conn->error;
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $uname = $_POST['Uname'];
    $umail = $_POST['Umail'];
    $upassword = $_POST['Upassword'];

    $sql = "INSERT INTO agro (name, email, password) VALUES ('$uname', '$umail', '$upassword')";

    if ($conn->query($sql) === TRUE) {
        echo "<script>alert('New record created successfully'); window.location.href='login.html';</script>";
    } else {
        echo "Error: " . $sql . "<br>" . $conn->error;
    }
}

$conn->close();
?>







