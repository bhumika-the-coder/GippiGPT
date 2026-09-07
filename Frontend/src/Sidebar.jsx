import "./Sidebar.css";
function Sidebar() {
    return ( 
        <section className="sidebar">
            <button>
                <img className="logo" src="src/assets/logo.png" alt="logo"/>
                <span>
                <i className="fa-regular fa-pen-to-square"></i>
                </span>
            </button>

            <ul className="history">
                <li>history1</li>
                <li>history 2</li>
                <li>history 3</li>
            </ul>

            <div className="sign">
                <p>By BHUMIKA &hearts;</p>
            </div>
        </section>
     );
}

export default Sidebar;