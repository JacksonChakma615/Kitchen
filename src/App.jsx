import React, { Suspense } from "react";
import Navbar from "./components/Navbar";
import Hading from "./components/Hading";
import Oderconteiner from "./components/Oderconteiner";

const loadoder = () => fetch("/orders.json").then((res) => res.json());

const App = () => {
  const oderpromise = loadoder();

  return (
    <div>
      <header className="w-11/12 mx-auto py-4">
        <Navbar />
      </header>

      <section>
        <Hading>Kicen room</Hading>
      </section>

      <section>
        <Suspense fallback={"loding.."}>
          <Oderconteiner promise={oderpromise} />
        </Suspense>
      </section>
    </div>
  );
};

export default App;
