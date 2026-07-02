import {createContext, useState} from 'react';
// createContext context doretmek ucin import edilar

// ThemeContext doredildi
export const ThemeContext = createContext();

// ThemeProvider componenti doredildi
export const ThemeProvider = ({children}) => {
    // theme state doredildi
    const [theme, setTheme] = useState('light');


    // toggleTheme function doredildi
    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    // ThemeContext.Provider return edilyar, value lar them ve toggleTheme 
    return (
        <ThemeContext.Provider value={{theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}
