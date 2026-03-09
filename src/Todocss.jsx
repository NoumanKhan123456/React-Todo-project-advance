.todo - container {
    max - width: 400px;
    margin: 50px auto;
    text - align: center;
    font - family: Arial, sans - serif;
}

h1 {
    color: #333;
}

.todo - form input {
    padding: 10px;
    width: 70 %;
    border - radius: 4px;
    border: 1px solid #ccc;
    outline: none;
}

.todo - form button {
    padding: 10px 15px;
    margin - left: 5px;
    border: none;
    background - color: #007bff;
    color: white;
    border - radius: 4px;
    cursor: pointer;
    transition: 0.3s;
}

.todo - form button:hover {
    background - color: #0056b3;
}

.todo - list {
    list - style: none;
    padding: 0;
    margin - top: 20px;
}

.todo - item {
    display: flex;
    justify - content: space - between;
    padding: 10px;
    margin - bottom: 10px;
    border - radius: 6px;
    border: 1px solid #ccc;
    background - color: #f9f9f9;
    /* Animation for fade-in */
    animation: fadeIn 0.5s ease;
}

.todo - item button {
    background - color: red;
    color: white;
    border: none;
    border - radius: 4px;
    padding: 5px 10px;
    cursor: pointer;
    transition: 0.3s;
}

.todo - item button:hover {
    background - color: darkred;
}

/* Keyframes for fade-in animation */
@keyframes fadeIn{
  from {
        opacity: 0;
        transform: translateY(-10px);
    }
  to {
        opacity: 1;
        transform: translateY(0);
    }
}