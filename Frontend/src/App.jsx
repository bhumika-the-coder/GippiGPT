import "./App.css";
import Sidebar from "./Sidebar";
import ChatWindow from "./ChatWindow";
import { MyContext } from "./MyContext";
import { useState } from "react";
import { v1 as uuidv1 } from "uuid";
import Signup from "./Signup";
import Login from "./Login";
function App() {
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState("");
  const [currthreadId, setcurrthreadId] = useState(uuidv1());
  const [prevChats, setPrevChats] = useState([]); //stores previous chats
  const [newChat, setNewChat] = useState(true);
  const [allThreads, setAllThreads] = useState([]);

  const [showAuth, setShowAuth] = useState(false);
  const [authType, setAuthType] = useState("");

  const providerValues = {
    prompt,
    setPrompt,
    reply,
    setReply,
    currthreadId,
    setcurrthreadId,
    newChat,
    setNewChat,
    prevChats,
    setPrevChats,
    allThreads,
    setAllThreads,
    showAuth,
    setShowAuth,
    authType,
    setAuthType,
  };


  if (showAuth) {
    return (
        <MyContext.Provider value={providerValues}>
            {authType === "signup" ? <Signup /> : <Login />}
        </MyContext.Provider>
    );
}
  return (
    <div className="app">
      <MyContext.Provider value={providerValues}>
        <Sidebar></Sidebar>
        <ChatWindow></ChatWindow>
      </MyContext.Provider>
    </div>
  );
}

export default App;
