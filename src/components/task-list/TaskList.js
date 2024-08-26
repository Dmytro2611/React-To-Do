import "./TaskList.css";
import completeIcon from "../../icons/complete.svg";
import incompleteIcon from "../../icons/incomplete.svg";
import { useState } from "react";
import spinner from "../../icons/spinner-ios.svg";

function TaskList({list}){

    const [taskList, setTaskList] = useState(list);

    function prioritySelect(priorityNum){
        switch(priorityNum){
            case 1:
                return "Important";
                break;
            case 2: 
                return "Medium";
                break;
            case 3:
                return "Not important";
                break;
        }
    }

    function dateParser(date){
        const taskDate = new Date(date);
        const currentDate = new Date();
        
        const taskDay = taskDate.getDate();
        const taskMonth = taskDate.getMonth();
        const taskYear = taskDate.getFullYear();

        const currentDay = currentDate.getDate();
        const currentMonth = currentDate.getMonth();
        const currentYear = currentDate.getFullYear();

        if(currentYear == taskYear && currentMonth == taskMonth){
            if(taskDay == currentDay){
                return "Today";
            }else if(currentDay + 1 == taskDay){
                return "Tomorow";
            }else if(currentDay == 1){
                return "Yesterday";
            }
        }

        
    }
    
    return(
        <div className="task-list">
            {
                taskList != undefined ?
                taskList.map(item => (
                    <div className={`task-item`}>
                        <div className="task-title">
                            <h2>{item.title}</h2>
                            <img src={item.isComplete == true ? completeIcon : incompleteIcon}/>
                        </div>
                        <p>{item.description}</p>
                        <h3>Date: {dateParser(item.date)}, {item.time}</h3>
                        <h3>{prioritySelect(item.priority)}</h3>
                        <div className="task-check">
                            <label>Complete</label>
                            <input type="checkbox" />
                        </div>
                        <button className="delete-btn">Delete</button>
                    </div>
                ))
                :
                <img src={spinner}/>
            }
        </div>
    );
}

export default TaskList;