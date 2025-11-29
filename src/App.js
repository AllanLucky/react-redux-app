
import { Provider } from "react-redux";
import store from "./components/redux/Store";
import ProductsContainer from "./components/ProductsContainer";
// import CustomerChoice from "./components/CustomerChoice";
// import HookContainer from "./components/HookContainer";
// import BurgerBox from "./components/BurgerBox";
// import PizzaBox from "./components/PizzaBox";
function App() {
  return (
    <Provider store={store}>
      {/* <PizzaBox />
      <HookContainer />
      <BurgerBox />
      <CustomerChoice /> */}
      <ProductsContainer />
    </Provider>
  );
}

export default App;

