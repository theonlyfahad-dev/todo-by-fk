function ToDoInput({addTask}) {
    return(
        <div>
            <input type="text" placeholder="Enter Task.."/>

            <button onClick={addTask}>
                Add Task
            </button>
        </div>
    );
    
}
export default ToDoInput;