import { useState } from 'react'
import React from 'react'
import './ToDoList.css'

const ToDoLIst = () => {
    const[list, setList] = useState([]);
    const[pid, setpId] = useState(1);
    const[input , setInput] = useState("");

    

    function handleSubmit(e){
        e.preventDefault();
        const data= {
            id:pid,
            post:input,
        }
        setList(pre=>[...pre,data]);
        setpId(pre=>pre+1);
        setInput("");
    }

    function handleDelete(e){
        const {id} = e.target;
        setList(pre=>{
            let start =1;
            const newList =  pre
            .filter((item)=>item["id"]!=id)
            .map((item,index)=>({...item,id:index+1}))
            setpId(newList.length+1);
            return newList;
    });
    }

    return (
        <div className="todolist">
            <form onSubmit={handleSubmit}>
                <div>
                    <input type="text" placeholder="Enter Your Task Here....." name="post" value={input} onChange={(e)=>(setInput(e.target.value))} />
                </div>
                <button type="submit">Add</button>
            </form>

            <section>
                <h1>ToDo's: </h1>
                {list.map((item)=>(
                    <div key={item.id}>
                        <p>{item.id}-{item.post} <button id={item.id} type="button" onClick={handleDelete} >❌</button> </p>
                    </div>
                ))}
            </section>

        </div>
    )
}


export default ToDoLIst