import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProfilePage from "./components/pages/Profile";
import MainPage from "./components/pages/Main";
import SearchPage from "./components/pages/Search";
import PlayerPage from "./components/pages/Player";
import Layout from "./Layout";
import "@style/App.sass"
import Library from "./components/pages/Library";

import '../i18n'
import PlaylistPage from "./components/pages/Playlist";

const router = createBrowserRouter([
    {
      element: <Layout />,
      children: [
        { path: "/", element: <MainPage /> },
        { path: "/profile", element: <ProfilePage /> },
        { path: "/search", element: <SearchPage /> },
        { path: "/play/:song-id", element: <PlayerPage /> },
        { path: "/discover", element: <></> },
        { path: "/library", element: <Library /> },
        { path: "/playlist/:playlist-id", element: <PlaylistPage /> }
      ]
    },
])

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <>
    <RouterProvider router={router} />
  </>,
);
