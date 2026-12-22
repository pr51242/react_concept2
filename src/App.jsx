
import { CartProvider } from "./context/CartContext";
import Products from "./components/Products";
import Cart from "./components/Cart";
import UseMemoExample from "./components/UseMemoExample";

// Other practice components
// import AxiosExample from "./components/AxiosExample";
// import AxiosPost from "./components/AxiosPost";
// import Dashboard from "./components/Dashboard";
// import SessionDemo from "./components/SessionDemo";
// import SessionLoginLogout from "./components/SessionLoginLogout";
// import TodoLocalStorage from "./components/TodoLocalStorage";
// import { UserContext } from "./UserContext";

function App() {

  return (
    <>
   

      <CartProvider>

      

        <Products />

        <hr />

        <Cart />

      </CartProvider>

      <UseMemoExample />
    </>
  );
}

export default App;
