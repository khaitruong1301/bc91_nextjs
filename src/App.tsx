import { createBrowserHistory } from "history";
import { Provider } from "react-redux";
import {
  Route,
  Routes,
  unstable_HistoryRouter as HistoryRouter,
} from "react-router-dom";
import HomeTemplate from "./templates/HomeTemplate";
import Details from "./pages/Details";
import Login from "./pages/Login";
import Home from "./pages/Home";
import { store } from "./redux/store";
export const history: any = createBrowserHistory();
function App() {
  return (
    <>
      <HistoryRouter history={history}>
        <Provider store={store}>
          <Routes>
            <Route path="" element={<HomeTemplate />}>
              <Route path="login" element={<Login />}></Route>
              <Route path="details" element={<Details />}></Route>
              <Route path="/home" element={<Home />}></Route>
            </Route>
          </Routes>
        </Provider>
      </HistoryRouter>
    </>
  );
}

export default App;
