import axios from "axios";
import "./TaskCard.css";

const API_URL = "http://localhost:5000/api/tasks";

function TaskCard({ task, fetchTasks, setEditingTask }) {
    const deleteTask = async () => {
        try {
            await axios.delete(`${API_URL}/${task._id}`);
            fetchTasks();
        } catch (error) {
            console.log(error);
        }
    };

    const completeTask = async () => {
        try {
            await axios.put(`${API_URL}/${task._id}`, {
                title: task.title,
                description: task.description,
                status: "completed",
            });

            fetchTasks();
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="task-card">
            <div className="task-header">
                <h3>{task.title}</h3>

                <span
                    className={`status ${task.status === "completed"
                            ? "completed"
                            : task.status === "in progress"
                                ? "progress"
                                : "pending"
                        }`}
                >
                    {task.status}
                </span>
            </div>

            <p className="task-description">{task.description}</p>

            <div className="task-actions">
                <button
                    className="btn btn-edit"
                    onClick={() => setEditingTask(task)}
                >
                    Edit
                </button>

                <button
                    className="btn btn-delete"
                    onClick={deleteTask}
                >
                    Delete
                </button>

                {task.status !== "completed" && (
                    <button
                        className="btn btn-complete"
                        onClick={completeTask}
                    >
                        Complete
                    </button>
                )}
            </div>
        </div>
    );
}

export default TaskCard;