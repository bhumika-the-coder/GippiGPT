import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import { MyContext } from "./MyContext.jsx";
import { useContext, useState , useEffect } from "react";
import { BounceLoader } from "react-spinners";
function ChatWindow() {
  const { prompt, setPrompt, reply, setReply, currthreadId ,prevChats,setPrevChats,setNewChat } =
    useContext(MyContext);
  const [loading, setLoading] = useState(false);

  const getReply = async () => {
    setNewChat(false);
    setLoading(true);
    console.log("message", prompt, "threadId", currthreadId);
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: prompt,
        threadId: currthreadId,
      }),
    };

    try {
      const resp = await fetch("http://localhost:5000/api/chat", options);

      console.log("STATUS:", resp.status);

      const res = await resp.json();

      console.log("RESPONSE:", res);

      if (!resp.ok) {
        console.log("API ERROR:", res.error);
        return;
      }

      setReply(res.reply);
    } catch (e) {
      console.log(e);
    }

    setLoading(false);
  };

  //Appending new cht to prev chats
  useEffect(
    ()=>{
      if(prompt && reply){
        setPrevChats(prevChats=>(
          [...prevChats,{
            role : "user",
            content:prompt
          },{
            role: "assistant",
            content:reply
          }]
        ))
      }

      setPrompt("");
    },[reply]
  );
  return (
    <div className="chatWindow">
      <div className="navbar">
        <span>GippiGPT</span>
        <div className="userIconDiv">
          <span className="userIcon">
            <i className="fa-solid fa-user"></i>
          </span>
        </div>
      </div>
      <Chat />
      <BounceLoader color="#fff" loading={loading} />
      <div className="chatInput">
        <div className="inputBox">
          <input
            type="text"
            placeholder="Ask Anything"
            value={prompt}
            onChange={(e) => {
              setPrompt(e.target.value);
            }}
            onKeyDown={(e) => (e.key === "Enter" ? getReply() : "")}
          />
          <div id="submit" onClick={getReply}>
            <i className="fa-solid fa-paper-plane"></i>
          </div>
        </div>
        <p className="info">
          GippiGPT can make mistakes. Check important info.
        </p>
      </div>
    </div>
  );
}

export default ChatWindow;
