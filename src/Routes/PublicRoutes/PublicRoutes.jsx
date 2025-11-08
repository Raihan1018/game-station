import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../../MainLayout/MainLayout";
import ErrorPage from "../../pages/ErrorPage/ErrorPage";
import AllGames from "../../pages/AllGames/AllGames";
import About from "../../pages/About/About";
import Contact from "../../pages/Contact/Contact";
import Community from "../../pages/Community/Community";
import Event from "../../pages/Event/Event";
import Blogs from "../../pages/Blogs/Blogs";
import Home from "../../pages/Home/Home";
import GameDetails from "../../pages/GameDetails/GameDetails";
import SearchResults from "../../components/SearchResults/SearchResults";
import Register from "../../pages/Register/Register";
import Login from "../../components/Login/Login";
import PrivateRoute from "../PrivateRoutes/PrivateRoutes";
import UserProfile from "../../pages/UserProfile/UserProfile";
import ForgotPassword from "../../pages/ForgotPassword/ForgotPassword";
import BlogDetails from "../../pages/BlogDetails/BlogDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        loader: () => fetch("../gameData.json"),
        element: <Home />,
      },
      {
        path: "all-games",
        loader: () => fetch("../gameData.json"),
        element: <AllGames />,
      },
      {
        path: "all-games/details/:id",
        loader: () => fetch("../gameData.json"),
        element: <GameDetails />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "blogs",
        loader: () => fetch("../blogData.json"),
        element: <Blogs />,
      },
      {
        path: "blog-details/:id",
        loader: () => fetch("../blogData.json"),
        element: <BlogDetails />,
      },
      {
        path: "community",
        loader: () => fetch("../gameData.json"),
        element: <Community />,
      },
      {
        path: "events",
        loader: () => fetch("../gameData.json"),
        element: <Event />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "forgot-password",
        element: <ForgotPassword />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "profile",
        element: (
          <PrivateRoute>
            <UserProfile />
          </PrivateRoute>
        ),
      },
      {
        path: "search",
        loader: () => fetch("../gameData.json"),
        element: <SearchResults />,
      },
    ],
  },
]);
