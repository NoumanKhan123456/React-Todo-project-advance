import { useState, useEffect, useRef } from "react";
import "./Todo.css"; // Import your CSS file

// ── Custom Hook for live clock ──
function useClock() {
    const [now, setNow] = useState(new Date());

    useEffect(() => {
        const id = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(id);
    }, []);

    return now;
}

// ── Todo Component ──
export default function Todo() {
    const [newTodo, setNewTodo] = useState("");
    const [category, setCategory] = useState("Personal");
    const [todos, setTodos] = useState([]);
    const [editingIndex, setEditingIndex] = useState(null);
    const [editText, setEditText] = useState("");
    const now = useClock();
    const todoId = useRef(0); // To track unique todo IDs

    const dateStr = now.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });

    const dayStr = now.toLocaleDateString("en-US", { weekday: "long" });

    const timeStr = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
    });

    const hour = now.getHours();
    const greeting =
        hour < 12
            ? "Good morning"
            : hour < 18
                ? "Good afternoon"
                : "Good evening";

    // ── Handlers ──
    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmed = newTodo.trim();
        if (trimmed) {
            todoId.current += 1;
            setTodos([
                ...todos,
                { id: todoId.current, text: trimmed, completed: false, category },
            ]);
            setNewTodo("");
        }
    };

    const handleToggle = (id) => {
        setTodos((prevTodos) =>
            prevTodos.map((t) =>
                t.id === id ? { ...t, completed: !t.completed } : t
            )
        );
    };

    const handleDelete = (id) => {
        setTodos((prevTodos) => prevTodos.filter((t) => t.id !== id));
        setEditingIndex(null);
    };

    const startEdit = (index, text) => {
        setEditingIndex(index);
        setEditText(text);
    };

    const saveEdit = (index) => {
        const trimmed = editText.trim();
        if (trimmed) {
            setTodos((prevTodos) =>
                prevTodos.map((t, idx) => (idx === index ? { ...t, text: trimmed } : t))
            );
        }
        setEditingIndex(null);
    };

    const cancelEdit = () => setEditingIndex(null);

    const clearCompleted = () => {
        setTodos((prevTodos) => prevTodos.filter((t) => !t.completed));
    };

    const remaining = todos.filter((t) => !t.completed).length;
    const completedCount = todos.length - remaining;

    return (
        <div className="root">
            <div className="wrapper">
                {/* ── DATE / TIME CARD ── */}
                <div className="datetime-card">
                    <div className="datetime-date">{dateStr}</div>
                    <div className="datetime-right">
                        <div className="datetime-time">{timeStr}</div>
                        <div className="datetime-day">{dayStr}</div>
                    </div>
                </div>

                {/* ── TODO CARD ── */}
                <div className="todo-card">
                    {/* Greeting Section */}
                    <div className="greeting-section">
                        <img src="" alt="" className="Nomi" />
                        <div>
                            <h2 className="greeting">{greeting}, Nouman! 👋</h2>
                            <p className="quote">
                                "Keep going, Nouman! Today is a great day to achieve your goals."
                            </p>
                        </div>
                    </div>

                    <div className="todo-header">
                        <p className="todo-eyebrow"></p>
                        <h1 className="todo-title">To-do.</h1>
                    </div>

                    <form className="todo-form" onSubmit={handleSubmit}>
                        <input
                            className="todo-input"
                            type="text"
                            placeholder="Write Something..."
                            value={newTodo}
                            onChange={(e) => setNewTodo(e.target.value)}
                        />

                        {/* Category selector */}
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="category-select"
                        >
                            <option value="Personal">Personal 🏡</option>
                            <option value="Work">Work 🖥️</option>
                            <option value="Study">Study 📚</option>
                        </select>

                        <button className="todo-add-btn" type="submit">
                            Add
                        </button>
                    </form>

                    <ul className="todo-list">
                        {todos.length === 0 && (
                            <li className="todo-empty">nothing here yet</li>
                        )}
                        {todos.map((todo, index) => (
                            <li key={todo.id} className="todo-item">
                                <div
                                    className={`checkbox ${todo.completed ? "checked" : ""}`}
                                    onClick={() => handleToggle(todo.id)}
                                >
                                    <div className="checkmark" />
                                </div>

                                <div className="todo-body">
                                    {editingIndex === index ? (
                                        <input
                                            className="edit-input"
                                            value={editText}
                                            autoFocus
                                            onChange={(e) => setEditText(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter") saveEdit(index);
                                                if (e.key === "Escape") cancelEdit();
                                            }}
                                        />
                                    ) : (
                                        <span
                                            className={`todo-text ${todo.completed ? "done" : ""
                                                }`}
                                        >
                                            {todo.text}{" "}
                                            <span
                                                className={`todo-category ${todo.category.toLowerCase()}`}
                                            >
                                                {todo.category}
                                            </span>
                                        </span>
                                    )}
                                </div>

                                <div className="todo-actions">
                                    {editingIndex === index ? (
                                        <>
                                            <button
                                                className="action-btn save-btn"
                                                onClick={() => saveEdit(index)}
                                                title="Save"
                                            >
                                                ✓
                                            </button>
                                            <button
                                                className="action-btn cancel-btn"
                                                onClick={cancelEdit}
                                                title="Cancel"
                                            >
                                                ✕
                                            </button>
                                        </>
                                    ) : (
                                        <button
                                            className="action-btn edit-btn"
                                            onClick={() => startEdit(index, todo.text)}
                                            title="Edit"
                                            disabled={todo.completed}
                                        >
                                            ✎
                                        </button>
                                    )}
                                    <button
                                        className="action-btn delete-btn"
                                        onClick={() => handleDelete(todo.id)}
                                        title="Delete"
                                    >
                                        ⌫
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>

                    {todos.length > 0 && (
                        <div className="todo-footer">
                            <span>{remaining} remaining</span>
                            {completedCount > 0 && (
                                <button className="clear-btn" onClick={clearCompleted}>
                                    Clear {completedCount} done
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}