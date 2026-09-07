import "./ChatWindow.css";
import Chat from "./Chat.jsx"
function ChatWindow() {
    return ( 
        <div className="chatWindow">
           <div className="nav-bar">
                <span>GippiGPT</span>
                <div className="userIconDiv">
                    <span><i className="fa-solid fa-user"></i></span>
                </div>
           </div>
           <Chat/>
           <div className="chatInput">
                <div className="userInput">
                    <input type="text" placeholder="Ask Anything"/>
                    <div id="submit">
                        <i className="fa-solid fa-paper-plane"></i>
                    </div>
                </div>
                <p>GippiGPT can make mistakes. Check important info.</p>
           </div>
        </div>
     );
}

export default ChatWindow;