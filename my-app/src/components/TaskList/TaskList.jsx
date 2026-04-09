import styles from './TaskList.module.scss';

function TaskList({ tasks, onDelete }) {
  return (
    <div className={styles.container}>
      <h2>Task List</h2>
      <ul className={styles.list}>
        {tasks.map(task => (
          <li key={task.id} className={styles.item}>
            {task.text}
            <button 
              className={styles.deleteButton} 
              onClick={() => onDelete(task.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;

