import { useEffect, useState } from "react";
import "./MainForm.css";
import TaskList from "../task-list/TaskList";

function MainForm() {

  const [taskList, setTaskList] = useState([
    {
      id: 1,
      title: "Walk with dog",
      description: "Go for a walk with dog",
      date: "2024-08-16",
      time: "12:40",
      priority: 1,
      isComplete: false
    },
    {
      id: 2,
      title: "Go to the gym",
      description: "Go for training to the near gym",
      date: "2024-08-09",
      time: "10:00",
      priority: 2,
      isComplete: false
    },
    {
      id: 3,
      title: "Buy milk",
      description: "Go to the supermarket and buy milk",
      date: "2024-08-08",
      time: "14:00",
      priority: 3,
      isComplete: true
    }
  ])

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [priority, setPriority] = useState("");

  function onFormSubmit(event) {
    event.preventDefault();
    const newTask = {
      id: taskList.length + 1,
      title: title,
      description: description,
      date: date,
      time: time,
      priority: parseInt(priority),
      isComplete: false
    }
    setTaskList([...taskList, newTask]);
  }

  return (
    <>
      <form onSubmit={onFormSubmit}>
        <div className="form-title">
          <h1>Create task</h1>
        </div>
        <div className="input-wrapper">
          <div className="input-block">
            <label htmlFor="">Task title</label>
            <input type="text" onChange={function (event) { setTitle(event.target.value); }} />
          </div>
          <div className="input-block">
            <label htmlFor="">Description</label>
            <textarea name="" id="" onChange={function (event) { setDescription(event.target.value); }}></textarea>
          </div>
          <div className="input-block">
            <label htmlFor="">Date</label>
            <input type="date" onChange={function (event) { setDate(event.target.value); }} />
          </div>
          <div className="input-block">
            <label htmlFor="">Time</label>
            <input type="time" onChange={function (event) { setTime(event.target.value); }} />
          </div>
          <div className="input-block">
            <label htmlFor="">Priority</label>
            <select name="" id="" onChange={function (event) { setPriority(event.target.value); }}>
              <option value="1">Important</option>
              <option value="2">Medium</option>
              <option value="3">Not important</option>
            </select>
          </div>
          <button type="submit">Create</button>
        </div>
      </form>
      <TaskList list={taskList}  updateTaskList={setTaskList}/>

    </>
  );
}

export default MainForm;