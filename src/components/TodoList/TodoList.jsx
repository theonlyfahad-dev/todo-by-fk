function TodoList({ tasks, onDeleteTask }) {
  return (
    <div>
      {tasks.map((task, index) => (
        <div key={index}>
          {task}
          <button onClick={() => onDeleteTask(index)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default TodoList;