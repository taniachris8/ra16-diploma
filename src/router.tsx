import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import { NotFoundPage } from "./pages/NotFoundPage";
import { CatalogPage } from "./pages/CatalogPage";
import { AboutPage } from "./pages/AboutPage";
import { ItemPage } from "./pages/ItemPage";
import { CartPage } from "./pages/CartPage";
import { ContactsPage } from "./pages/ContactsPage";
import { HomePage } from "./pages/HomePage";

export const router = createBrowserRouter([
  {
    element: <App />,
    errorElement: <NotFoundPage />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/items",
        element: <CatalogPage />,
      },
      {
        path: "/about",
        element: <AboutPage />,
      },
      {
        path: "/items/:id",
        element: <ItemPage />,
      },
      {
        path: "/cart",
        element: <CartPage />,
      },
      {
        path: "/contacts",
        element: <ContactsPage />,
      },
    ],
  },
]);
