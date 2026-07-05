// import AppTheme from "./component/shared-theme/AppTheme";
import MainRoutes from "./routes/MainRoutes";
import { BrowserRouter } from "react-router-dom";
// import { useTheme } from "@mui/material/styles";



function App(props) {
  // const theme = useTheme();
  return (
    // <div className="flex flex-col h-screen bg-[#192e39] bg-gradient-to-r from-green-400 to-blue-500 hover:from-pink-500 hover:to-yellow-500">
   <div className="flex flex-col min-h-screen bg-background-light
    dark:bg-background-dark
    text-text-light
    dark:text-text-dark"> 
    <BrowserRouter>
        <MainRoutes />
      </BrowserRouter>
    </div>
  );
}

export default App;
