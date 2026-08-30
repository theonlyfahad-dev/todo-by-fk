import ToDoInput from "../ToDoInput/ToDoInput";
function ToDoApp() {

    function addTask() {
        console.log("Add Task Button Clicked")
        
    }
    return(
        <div>
            <h1>ToDo Application</h1>

            <ToDoInput addTask={addTask}/>
        </div>
    );
    
}
export default ToDoApp;