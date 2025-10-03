import React, { createContext, useState, useEffect } from 'react'

export const MyContext = createContext()

function ThemeChange({children}) {
    const [theme, setTheme] = useState(() => {
      const savedTheme = localStorage.getItem('theme')
      return savedTheme ? JSON.parse(savedTheme) : false
    });

    // Save theme to localStorage whenever it changes
    useEffect(() => {
      localStorage.setItem('theme', JSON.stringify(theme))
    }, [theme]);

    const toggleTheme = () => {
      setTheme(prevTheme => !prevTheme)
    }

  return (
    <MyContext.Provider value={{theme, setTheme, toggleTheme}}>
        {children}
    </MyContext.Provider>
  )
}

export default ThemeChange