import "./App.css";

import { Banner } from "./components/Banner";
import { Footer } from "./components/Footer";
import { Navigation } from "./components/Navigation";
import { Outlet } from "react-router";



function App() {
 
  
 
  return (
    <>
      <main className="container">
        <div className="row">
          <div className="col">
            <Navigation />
            <Banner />
            <Outlet
              
              
            />
            <Footer />
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
