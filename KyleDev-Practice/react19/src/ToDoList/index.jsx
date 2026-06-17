import { element } from "prop-types"
import { useState } from "react"

const Todo = () => {

const [task, setTask] = useState([]);
const [newTask,setNewTask] = useState("")

const handleInputChange = (e) => {
  setNewTask(e.target.value)
}
const addTask = () => {
    if(newTask.trim() !== ""){
       setTask(t => [...t, newTask]);
       setNewTask("");
    }
}
const deleteTask = (index) => {
   
  const updatedTasks = task.filter((_, i) => i !== index);
  setTask(updatedTasks)
}
const moveTaskUp = (index) => {
     
  if(index > 0){
    const updatedTasks = [...task];
    [updatedTasks[index], updatedTasks[index - 1]] =
    [updatedTasks[index - 1], updatedTasks[index]];
     setTask(updatedTasks);
  }
}
const moveTaskDown = (index) => {
         if (index < task.length - 1) {
           const updatedTasks = [...task];
           [updatedTasks[index], updatedTasks[index + 1]] = [
             updatedTasks[index + 1],
             updatedTasks[index],
           ];
           setTask(updatedTasks);
         }
}

  return (
    <div className="w-screen justify-items-center grid  h-screen">
      <div className="items-center w-[50rem] rounded-2xl h-[30rem] mt-[6rem] bg-blue-400 flex flex-col">
        <div className="mt-5 bg-blue-500 px-10 py-3 text-white rounded-2xl">
          <h1 className="">To Do List</h1>
        </div>

        <div>
          <input
            type="text"
            placeholder="Enter a task....."
            value={newTask}
            onChange={handleInputChange}
            className="m-3 px-3 py-2 bg-gray-50 rounded-md"
          />

          <button
            className="rounded-md text-[0.9rem] px-3 py-1 mx-2 text-white font-medium bg-green-400 hover:bg-green-500"
            onClick={addTask}>
            ADD
          </button>
          {/* <p
            className="min-w-56 max-w-7 mx-2 px-5 py-4 font-medium text-[15px] mt-3 bg-gray-100 border-gray-400 border rounded-md"
            placeholder="Data">
            {newTask}
          </p> */}
        </div>

        <div className="w-auto h-auto mx-auto mt-[3rem] gap-6">
          <ol className="gap-6">
            {task.map((task, index) => (
              <li key={index} className="m-7">
                <span className="mx-2 px-5 py-3 bg-gray-100 border-gray-400 border rounded-md">
                  {task}
                </span>

                <button
                  className="rounded-md text-[0.9rem] px-3 py-1 mx-2 bg-red-400 hover:bg-red-500"
                  onClick={() => deleteTask(index)}>
                  Delete
                </button>
                <button
                  className="rounded-md text-[0.9rem] px-3 py-1 mx-2 bg-purple-500 hover:bg-purple-600"
                  onClick={() => moveTaskUp(index)}>
                  UP
                </button>
                <button
                  className="rounded-md text-[0.9rem] px-3 py-1 mx-2 bg-purple-500 hover:bg-purple-600"
                  onClick={() => moveTaskDown(index)}>
                  DOWN
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

export default Todo