import React, {useState,useEffect} from 'react'
function todoList(){
    const [tasks, setTasks]= useState([]);
    const [newTask, setnewTask]=useState("");
    useEffect(() => {
        const storedTasks = localStorage.getItem("tasks");
        if (storedTasks) {
            setTasks(JSON.parse(storedTasks));
        }
    }, []);

    // Save tasks whenever they change
    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    function handleInputChange(event){
        setnewTask(event.target.value);
    }
    
    function addTask(){
        if(newTask.trim()!==""){
            setTasks(t=>[...tasks, newTask]);
            setnewTask("");
        }
    }
    function deleteTask(index){
        const updatedTasks=tasks.filter((element,i)=> i!== index );
        setTasks(updatedTasks);
    }
    function moveUp(index){
        const updatedTasks=[...tasks];
        if(index>0){
            [updatedTasks[index-1],updatedTasks[index]]=[updatedTasks[index],updatedTasks[index-1]];
            setTasks(updatedTasks);
        }

    }
    function moveDown(index){
        const updatedTasks=[...tasks];
        if(index<tasks.length-1){
            [updatedTasks[index+1],updatedTasks[index]]=[updatedTasks[index],updatedTasks[index+1]];
            setTasks(updatedTasks);
        }

    }
    return (<div className="todo">
        <h1>Todo List</h1>
        <input  className="inputbox" type="text" placeholder="Enter new task" value={newTask} onChange={handleInputChange}></input>
        <button className="add-btn" onClick={addTask}>Add</button>
        <ol>
            {tasks.map((task,index)=>
                <li key={index}>
                    <span className='text'>{task}</span>
                    <button className='del-btn' onClick={()=>deleteTask(index)}>Delete ❌</button>
                    <button className='move-up' onClick={()=>moveUp(index)}>Move Up☝️</button>
                    <button className='move-down' onClick={()=>moveDown(index)}>Move Down👇</button>
                </li>
            )}
        </ol>
    </div>);
}
export default todoList;