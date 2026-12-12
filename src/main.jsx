import { BrowserRouter } from "react-router-dom";
import ReactDOM from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./index.css";
import "./styles/global.css";
import "./styles/disable.css";
import App from "./App";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import { FavoriteProvider } from "./context/FavoriteContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <FavoriteProvider>
      <ScrollToTop />
      <App />
    </FavoriteProvider>
  </BrowserRouter>
);