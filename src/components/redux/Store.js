import { createStore, applyMiddleware } from "redux";
import { composeWithDevTools } from "redux-devtools-extension";
import { thunk } from "redux-thunk";
import logger from "redux-logger";
import RootReducer from "./RootReducer";

// INSTALL REDUX-DEVTOOL-EXTENSION npm install --save redux-devtools-extension --legacy-peer-deps
// --legacy-peer-deps tells npm to ignore peer dependency conflicts, which is exactly
const store = createStore(RootReducer, composeWithDevTools(applyMiddleware(logger, thunk)));

export default store;
