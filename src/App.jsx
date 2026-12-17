import AxiosExample from "./components/AxiosExample"
import AxiosPost from "./components/AxiosPost"
import SessionDemo from "./components/SessionDemo"
import SessionLoginLogout from "./components/SessionLoginLogout"
import TodoLocalStorage from "./components/TodoLocalStorage"


function App() {
  

  return (
    <>
    <h1>Welcome to js</h1>
    {/* <AxiosExample /> */}
    {/* <AxiosPost /> */}

    <TodoLocalStorage />
    <SessionDemo />

    <SessionLoginLogout />
     
    </>
  )
}

export default App
