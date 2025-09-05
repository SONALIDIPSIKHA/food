import Header from "./components/Header";
import Meals from './components/Meals';
import Cart from './components/Cart';
import ConfirmationModal from './components/ConfirmationModal';
import { CartContextProvider } from "./store/CartContext";
import { UserProgressContextProvider } from "./store/userProgreesContext";
// import { AddItemContextProvider } from "./store/addItemContext";
import CheckOut from "./components/checkOut";
import AddItem from "./components/AddItem";
import { MenuContextProvider } from "./store/menuContext";
import Chat from './components/UI/chat'
import { ChatContextProvider } from "./store/ChatContext";


function App() {
  return (
    <UserProgressContextProvider>
      <CartContextProvider >
        <MenuContextProvider>
          <Header />
          <ChatContextProvider>
            <Chat></Chat>
          </ChatContextProvider>

          <Meals></Meals>
          <AddItem></AddItem>
        </MenuContextProvider>
        <Cart></Cart>
        <CheckOut></CheckOut>
        <ConfirmationModal></ConfirmationModal>

      </CartContextProvider>
    </UserProgressContextProvider >
  );
}

export default App;
