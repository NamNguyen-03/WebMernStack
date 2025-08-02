import HomePage from "../pages/Home/HomePage/homepage";
import Products from "../pages/Home/ProductPage/products";
import NotFoundPages from "../pages/Home/NotFoundPages/NotFoundPage";
export const routes = [
  {
    path: "/",
    page: HomePage,
    isShowHeader: true,
  },
  {
    path: "/products",
    page: Products,
    isShowHeader: true,
  },
  {
    path: "*",
    page: NotFoundPages,
  },
];
