import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css"
import { appRoutes } from "./router";

const App = () => {
  const routes = createBrowserRouter([...appRoutes]);

  return (
    <main className="leading-normal">
      <RouterProvider router={routes} />
    </main>
  )
};

export default App;