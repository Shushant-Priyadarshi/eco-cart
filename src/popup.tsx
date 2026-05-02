import { useEffect, useState } from "react"
import Dashboard from "./components/Dashboard"
import Login from "./components/Login"
import Signup from "./components/Signup"
import { supabase } from "./lib/supabase"
import "./style.css"
import dotenv from "dotenv"
dotenv.config()

function IndexPopup() {
  const [view, setView] = useState("loading")
  

  useEffect(() => {
    const checkSession = async () => {
      const {
        data: { session }
      } = await supabase.auth.getSession()

      if (session) {
        setView("dashboard")
      } else {
        setView("login")
      }
    }

    checkSession()
  }, [])

  const renderView = () => {
    switch (view) {
      case "loading":
        return <p>Loading...</p>
      case "login":
        return <Login setView={setView} />
      case "signup":
        return <Signup setView={setView} />
      case "dashboard":
        return <Dashboard setView={setView} />
      default:
        return <Login setView={setView} />
    }
  }

  return <div className="w-[300px] p-4">{renderView()}</div>
}

export default IndexPopup
