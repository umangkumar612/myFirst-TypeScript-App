import React from 'react';
import ToDoItem from './ToDoItems';
import './style.css';

const ToDo : React.FC=()=>{
    return (
        <div className='todo-container'>
            <ol>
                <ToDoItem/>
                <ToDoItem/>
                <ToDoItem/>
                <ToDoItem/>
            </ol>
        </div>
    )
}

export default ToDo;