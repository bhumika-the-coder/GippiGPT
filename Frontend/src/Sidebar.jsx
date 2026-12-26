import { useContext, useEffect } from "react";
import "./Sidebar.css";
import { MyContext } from "./MyContext";
import { v1 as uuidv1 } from "uuid";
import logo from "./assets/logo.png";



function Sidebar() {
    const {allThreads,setAllThreads ,currthreadId, setNewChat,setPrompt,setReply,setcurrthreadId,setPrevChats} = useContext(MyContext);
    const getAllThreads = async () => {
  try {
    const response = await fetch(
      "https://gippigpt-1.onrender.com/api/thread",
      {
        credentials: "include",
      }
    );

    const res = await response.json();

    if (!response.ok) {
      console.log("THREAD ERROR:", res.message);
      return;
    }

    const filteredData = res.map((thread) => ({
      threadId: thread.threadId,
      title: thread.title,
    }));

    setAllThreads(filteredData);

  } catch (e) {
    console.log(e);
  }
};

    useEffect(()=>{
        getAllThreads();
    },[currthreadId]);

    const createNewChat = () =>{
        setNewChat(true);
        setPrompt("");
        setReply(null);
        setcurrthreadId(uuidv1());
        setPrevChats([]);
    }

    const changeThread = async(newThreadId)=>{
        setcurrthreadId(newThreadId);

        try{
           const response = await fetch(`https://gippigpt-1.onrender.com/api/thread/${newThreadId}`,{credentials:"include"});
           const res = await response.json();
           setPrevChats(res);
           setNewChat(false);
           setReply(null);
        }catch(e){
            console.log(e);
        }
    }

    const deleteThread = async(ThreadId)=>{
        try{
            const response = await fetch(`https://gippigpt-1.onrender.com/api/thread/${ThreadId}`,{method:"DELETE" , credentials:"include",});
            const res = await response.json();
            console.log(res);

            //updated thread re-render
            setAllThreads(prev => prev.filter(thread=> thread.threadId !== ThreadId));

            if(ThreadId  === currthreadId){
                createNewChat();
            }
        }catch(e){
            console.log(e);
        }
    }

    return ( 
        <section className="sidebar">
            <button onClick={createNewChat}>
                <img className="logo" src={logo} alt="logo"/>
                <span>
                <i className="fa-regular fa-pen-to-square"></i>
                </span>
            </button>

            <ul className="history">
                {
                    allThreads.map((thread,idx)=>(
                        <li key={idx} 
                        onClick={()=>changeThread(thread.threadId)}> {thread.title}
                         <i className="fa-solid fa-trash "
                            onClick={(e)=>{
                                e.stopPropagation();//eventBubbling
                                deleteThread(thread.threadId);
                            }}
                        ></i>
                        </li>
                    ))
                }
            </ul>

            <div className="sign">
                <p>By BHUMIKA &hearts;</p>
            </div>
        </section>
     );
}

export default Sidebar;