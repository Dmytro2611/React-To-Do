import { useState } from "react";
import "./MainForm.css";
import TaskList from "../task-list/TaskList";

function MainForm(){

    const [taskList, setTaskList] = useState([
      {
          id: 1,
          title: "Walk with dog",
          description: "Go for a walk with dog",
          date: "2024-08-16",
          time: "12:40",
          priority: 1,
          isComplete:false
      },
      {
          id: 2,
          title: "Go to the gym",
          description: "Go for training to the near gym",
          date: "2024-08-09",
          time: "10:00",
          priority: 2,
          isComplete:false
      },
      {
          id: 3,
          title: "Buy milk",
          description: "Go to the supermarket and buy milk",
          date: "2024-08-08", 
          time: "14:00",
          priority: 3,
          isComplete:true
      },
  ])

    return(
        <>
        <form >
          <div className="form-title">
            <h1>Create task</h1>
          </div>
          <div className="input-wrapper">
            <div className="input-block">
              <label htmlFor="">Task title</label>
              <input type="text"/>
            </div>
            <div className="input-block">
              <label htmlFor="">Description</label>
              <textarea name="" id=""></textarea>
            </div>
            <div className="input-block">
              <label htmlFor="">Date</label>
              <input type="date" />
            </div>
            <div className="input-block">
              <label htmlFor="">Time</label>
              <input type="time"/>
            </div>
            <div className="input-block">
              <label htmlFor="">Priority</label>
              <select name="" id="">
                <option value="1">Important</option>
                <option value="2">Medium</option>
                <option value="3">Not important</option>
              </select>
            </div>
            <button type="submit">Create</button>
          </div>
        </form>
        <TaskList />
        </>
    );
}

export default MainForm;