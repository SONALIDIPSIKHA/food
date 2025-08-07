import Header from "./components/Header";
import Meals from './components/Meals';
import Cart from './components/Cart';
import ConfirmationModal from './components/ConfirmationModal';
import { CartContextProvider } from "./store/CartContext";
import { UserProgressContextProvider } from "./store/userProgreesContext";
import { AddItemContextProvider } from "./store/addItemContext";
import CheckOut from "./components/checkOut";
import AddItem from "./components/AddItem";


function App() {
  return (
    <UserProgressContextProvider>
      <CartContextProvider >
        <AddItemContextProvider>
          <Header />
          <Cart></Cart>
          <CheckOut></CheckOut>
          <ConfirmationModal></ConfirmationModal>
          <Meals></Meals>
          <AddItem></AddItem>
        </AddItemContextProvider>
      </CartContextProvider>
    </UserProgressContextProvider >
  );
}

export default App;
