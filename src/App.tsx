import "./App.css";
import { Banner } from "./components/Banner";
import { Footer } from "./components/Footer";
import { Navigation } from "./components/Navigation";
import { TopSales } from "./components/TopSales";
import { Catalog } from "./components/Catalog";

function App() {
  return (
    <>
      <main className="container">
        <div className="row">
          <div className="col">
            <Navigation />
            <Banner />
            <TopSales />
            <Catalog />
            <Footer />
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
