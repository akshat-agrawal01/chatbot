import { useState } from "react";
import { Route, Routes, BrowserRouter } from "react-router-dom";

import Contact from "./pages/Contact";
import NotFound from "./Pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AuthLayout from "./layouts/AuthLayout";
import City from "./pages/City";
import ChatLayout from "./layouts/ChatLayout";



/**
 * The main application component.
 * @returns {JSX.Element}
 * @constructor
 */
function App() {
  /**
   * The state of the application.
   * @type {{isLoggedIn: boolean}}
   */
  const [state, setState] = useState({
    isLoggedIn: false
  })

  /**
   * The routes of the application.
   * @returns {JSX.Element}
   */
  return (
    <BrowserRouter>
      <Routes>
        {/* The login and register pages */}
        <Route element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>
        {/* The contact page with a nested route */}
        <Route path="/" element={<ChatLayout />}>
          <Route path="/c/:chatId" element={<ChatLayout />} />
        </Route>
        {/* The 404 page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

