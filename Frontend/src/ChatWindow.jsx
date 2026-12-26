import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import { MyContext } from "./MyContext.jsx";
import { useContext, useState, useEffect } from "react";
import { BounceLoader } from "react-spinners";
import Signup from "./Signup.jsx";
import Login from "./Login.jsx";
function ChatWindow() {
  const {
    prompt,
    setPrompt,
    reply,
    setReply,
    currthreadId,
    prevChats,
    setPrevChats,
    setNewChat,
    showAuth,
    setShowAuth,
    authType,
    setAuthType,
    user,
    isLoggedIn,
    setUser,
    setIsLoggedIn,
  } = useContext(MyContext);

  const [loading, setLoading] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const getReply = async () => {
    setNewChat(false);
    setLoading(true);
    console.log("message", prompt, "threadId", currthreadId);
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        message: prompt,
        threadId: currthreadId,
      }),
    };

    try {
      const resp = await fetch(
        "https://gippigpt-1.onrender.com/api/chat",
        options,
      );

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
  useEffect(() => {
    if (prompt && reply) {
      setPrevChats((prevChats) => [
        ...prevChats,
        {
          role: "user",
          content: prompt,
        },
        {
          role: "assistant",
          content: reply,
        },
      ]);
    }

    setPrompt("");
  }, [reply]);
  return (
    <div className="chatWindow">
      <div className="navbar">
        <span>GippiGPT</span>

        <div className="userIconDiv">
          <span className="userIcon" onClick={() => setShowMenu(!showMenu)}>
            <i className="fa-solid fa-user"></i>
          </span>

          {showMenu && (
            <div className="userMenu">
              {!isLoggedIn ? (
                <>
                  <button
                    onClick={() => {
                      setAuthType("signup");
                      setShowAuth(true);
                      setShowMenu(false);
                    }}
                  >
                    Sign Up
                  </button>

                  <button
                    onClick={() => {
                      setAuthType("login");
                      setShowAuth(true);
                      setShowMenu(false);
                    }}
                  >
                    Login
                  </button>
                </>
              ) : (
                <>
                  <p>{user?.username}</p>

                  <button
                    onClick={async () => {
                      try {
                        const response = await fetch(
                          "https://gippigpt-1.onrender.com/logout",
                          {
                            method: "POST",
                            credentials: "include",
                          },
                        );

                        const data = await response.json();
                        console.log(data);

                        if (!response.ok) {
                          throw new Error(data.message || "Logout failed");
                        }

                        setUser(null);
                        setIsLoggedIn(false);
                        setShowMenu(false);
                        setAuthType("login");
                        setShowAuth(true);
                        setPrevChats([]);
                      } catch (err) {
                        console.log("Logout error:", err);
                        alert(err.message);
                      }
                    }}
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {showAuth && (
        <div className="authBox">
          {authType === "signup" ? <Signup /> : <Login />}
        </div>
      )}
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
