import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./pages/Home/Home.jsx";
import About from "./pages/About.jsx";
import Comments from "./components/Comment.jsx";
import ManifestoSection from "./pages/Menifest.jsx";
import Projects from "./pages/Projects.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "home",
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "manifest",
        element: <ManifestoSection />,
      },
      {
        path: "contact",
        element: <Comments />,
      },
      {
        path: "projects",
        element: <Projects />,
      }
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
