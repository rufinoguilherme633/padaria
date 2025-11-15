
import { Outlet } from "react-router-dom";
import styles from "./App.module.css";
import Navibar from "./components/Navibar/Navibar";
function App() {
  return (
  
      <div className={styles.app_layout}>
        <Navibar />
     
      <div className={styles.main}>
        <Outlet/>
      </div>
      </div>
    
  );
}

export default App;
