import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");             //Stores current input value
  const [tasks, setTasks] = useState([]);              //Stores all tasks (Initially empty array [])
  const [isLoaded, setIsLoaded] = useState(false);    //Helps prevent saving to localStorage before data is loaded

  //Edit states
  const [editId, setEditId] = useState(null);        //editId → which task is being edited
  const [editText, setEditText] = useState("");      //editText → edited text value

  //Load tasks
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));    //gets tasks from browser storage (converts string to array)
    if (savedTasks) {
      setTasks(savedTasks);
    }                                                     //If tasks exist, store them in state
    setIsLoaded(true);                                    //Marks loading complete
  }, []);                                                 //[] → runs only once (on page load)

  // Save tasks
  useEffect(() => {                                                //Runs when tasks change
    if (isLoaded) {                                                //Only runs after loading is done
      localStorage.setItem("tasks", JSON.stringify(tasks));        //Converts array to string and saves
    }
  }, [tasks, isLoaded]);                                           //Runs whenever tasks or isLoaded changes

  //Add task
  function handleAddTask() {
    if (task.trim() === "") return;                                //Prevents adding empty tasks

    const newTask = {                                              //Creates new task object
      id: Date.now(),                                              //id: unique using time
      text: task,                                                  //task name
      completed: false,                                            //false initially
    };

    setTasks((prev) => [...prev, newTask]);                       //Adds new task to existing tasks (...prev → keeps old tasks)
    setTask("");                                                  //Clears input box
  }

  //Delete
  function handleDeleteTask(id) {                                 //Removes the clicked task
    setTasks(tasks.filter((task) => task.id !== id));             //Keeps all tasks except matching id
  }

  //Toggle complete
  function toggleTask(id) {                                       //If clicked → toggle completed status
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task       //!task.completed → true ↔ false
      )
    );
  }

  // Update task (Edit Save)
  function handleUpdate(id) { 
    const updatedTasks = tasks.map((task) =>                       //Updates only the selected task text
      task.id === id ? { ...task, text: editText } : task         
    );

    setTasks(updatedTasks);                                     //Saves updated list
    setEditId(null);                                            //Exits edit mode
    setEditText("");
  }

  //clears all tasks
  function handleClearAll() {
    setTasks([]);
  }


  return (
    <div className="app">
      <h1>My Todo App</h1>

      <p>Total: {tasks.length}</p>                     {/*Shows number of tasks*/}


      {/* Controlled input */}
      <input                                          
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleAddTask();             //press enter button = adds task
        }}
      />

      <button onClick={handleAddTask}>Add</button>
      <button onClick={handleClearAll}>Clear All</button>

     

      <ul>
        {tasks.map((item) => (                                //Loop through all tasks
          <li key={item.id}>                                  {/*Unique key for React*/}
            {editId === item.id ? (                           //If current task is being edited
              <>
                <input
                  value={editText}                                //edit input
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => handleUpdate(item.id)}>Save</button>      {/*save edited task*/}
              </>
            ) : (
              <span
                onClick={() => toggleTask(item.id)}                          //click → mark complete
                style={{
                  textDecoration: item.completed ? "line-through" : "none",            //If completed → strike line
                  cursor: "pointer",
                }}
              >
                {item.text}                                              {/*Shows task text*/}
              </span>
            )}

            <button
              onClick={() => {
                setEditId(item.id);
                setEditText(item.text);
              }}
            >
              ✏️
            </button>

            <button onClick={() => handleDeleteTask(item.id)}>❌</button>
          </li>
        ))}
      </ul>

      {/* Empty state */}
      {tasks.length === 0 && <p>😊 Add your first task!</p>}
    </div>
  );
}

export default App;