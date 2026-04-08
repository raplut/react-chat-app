import './App.css'
import Sidebar from "./components/Sidebar/Sidebar";
import ChatArea from "./components/ChatArea/ChatArea";
import Auth from "./components/Auth/Auth";

function App() {

  return (
      <Auth />
    //removed the other components to focus on designing the sign up
    // removed the div, cause that was affecting the layout
    /*<div style={{ display: "flex", height: "100vh"}}>
      <Sidebar />
      <ChatArea />
    </div>*/
  );
}

export default App
