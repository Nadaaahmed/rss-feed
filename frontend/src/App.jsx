import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Pages/Home/Home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import RssForm from './components/rss/RssForm/RssForm'
import ThemeToggle from './components/Common/ThemeToggle/ThemeToggle'
function App() {
  const [theme, setTheme] = useState("light");
  useEffect(() => {
    document.body.dataset.theme = theme;
  }, [theme]);
  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  let router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    }

  ])
  return (
    <>
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

      <RouterProvider router={router} />
    </>

  )
}

export default App
