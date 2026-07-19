import { useContext } from "react";

import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";

import CssBaseline from "@mui/material/CssBaseline";

import AppRoutes from "./routes/AppRoutes";

import { ThemeContext } from "./context/ThemeContext";

import {

    lightTheme,

    darkTheme,

} from "./theme/theme";

function App(){

    const{

        darkMode,

    }=useContext(ThemeContext);

    return(

        <MuiThemeProvider

            theme={

                darkMode

                ?darkTheme

                :lightTheme

            }

        >

            <CssBaseline/>

            <AppRoutes/>

        </MuiThemeProvider>

    );

}

export default App;