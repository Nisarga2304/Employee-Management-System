import { createContext, useState } from "react";

export const ThemeContext=createContext();

function ThemeProvider({children}){

    const [darkMode,setDarkMode]=useState(

        localStorage.getItem("theme")==="dark"

    );

    const toggleTheme=()=>{

        const value=!darkMode;

        setDarkMode(value);

        localStorage.setItem(

            "theme",

            value?"dark":"light"

        );

    };

    return(

        <ThemeContext.Provider

            value={{

                darkMode,

                toggleTheme,

            }}

        >

            {children}

        </ThemeContext.Provider>

    );

}

export default ThemeProvider;