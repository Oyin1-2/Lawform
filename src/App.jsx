import { createBrowserRouter, RouterProvider } from "react-router";
import Homepage from "./pages/Homepage";

import Contactuspage from "./pages/Contactuspage";
import Aboutpage from "./pages/Aboutpage";
import CaseStudypage from "./pages/CaseStudypage";
import PractieAreas from "./pages/PractieAreas";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Homepage />,
      
    },
   
    {
      path: "contactus",
      element: <Contactuspage />,
    },
    {
      path: "about",
      element: <Aboutpage />,
    },
    {
      path: "CaseStudy",
      element: <CaseStudypage />,
    },
       {
      path: "PracticeArea",
      element: <PractieAreas />,
    },
  ]);
  return <RouterProvider router={router} />;
}

export default App;
