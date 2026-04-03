import './App.css'
import Sidebar from "./components/Sidebar/Sidebar";
import ChatArea from "./components/ChatArea/ChatArea";

function App() {

  return (
    <div style={{ display: "flex", height: "100vh"}}>
      <Sidebar />
      <ChatArea />
    </div>
  );
}

export default App
