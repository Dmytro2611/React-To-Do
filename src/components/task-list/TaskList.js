import "./TaskList.css";
import completeIcon from "../../icons/complete.svg";
import incompleteIcon from "../../icons/incomplete.svg";
import { useEffect, useState } from "react";
import spinner from "../../icons/spinner-ios.svg";

function TaskList({ list, updateTaskList }) {

    const [taskList, setTaskList] = useState(list);

    useEffect(() => {
        setTaskList(list);
    }, [list])

    function prioritySelect(priorityNum) {
        switch (priorityNum) {
            case 1:
                return "important";
                break;
            case 2:
                return "medium";
                break;
            case 3:
                return "not-important";
                break;
        }
    }

    function dateParser(date) {
        const taskDate = new Date(date);
        const currentDate = new Date();

        const taskDay = taskDate.getDate();
        const taskMonth = taskDate.getMonth();
        const taskYear = taskDate.getFullYear();

        const currentDay = currentDate.getDate();
        const currentMonth = currentDate.getMonth();
        const currentYear = currentDate.getFullYear();

        if (currentYear == taskYear && currentMonth == taskMonth) {
            if (taskDay == currentDay) {
                return "Today";
            } else if (currentDay + 1 == taskDay) {
                return "Tomorow";
            } else if (currentDay == 1) {
                return "Yesterday";
            }
        }


    }
    function onTaskDelete(taskId) {
        const newTaskList = taskList.filter((item) => item.id != taskId);
        updateTaskList(newTaskList)
    }
    function onCheckBoxClick(taskId) {
        //     const updatedTask ={
        //         id:taskId,
        //         title: taskList[taskId - 1].title,
        //         description: taskList[taskId - 1].description,
        //         date: taskList[taskId - 1].date,
        //         time: taskList[taskId - 1].time,
        //         priority: taskList[taskId - 1].priority,
        //         isComplete: taskList[taskId - 1].isComplete === true ?false  : true
        //     }

        //     updateList([...taskList,updatedTask])
        // }
        const updatedTaskList = taskList.map(task => {
            if (task.id == taskId) {
                return {
                    ...task,
                    isComplete: task.isComplete == true ? false : true
                }
            } else {
                return task
            }
        })
        updateTaskList(updatedTaskList);
    }
    return (
        <div className="task-list">
            {
                taskList != undefined ?
                    taskList.map(item => (
                        <div className={`task-item ${prioritySelect(item.priority)}`} key={item.id}>
                            <div className="task-title">
                                <h2>{item.title}</h2>
                                <img src={item.isComplete == true ? completeIcon : incompleteIcon} />
                            </div>
                            <p>{item.description}</p>
                            <h3>Date: {dateParser(item.date)}, {item.time}</h3>
                            <h3>{prioritySelect(item.priority)}</h3>
                            <div className="task-check">
                                <label>Complete</label>
                                <input type="checkbox" onClick={() => onCheckBoxClick(item.id)} />
                            </div>
                            <button className="delete-btn" onClick={() => onTaskDelete(item.id)}>Delete</button>
                        </div>
                    ))
                    :
                    <img src={spinner} />
            }
        </div>
    );
}

export default TaskList;