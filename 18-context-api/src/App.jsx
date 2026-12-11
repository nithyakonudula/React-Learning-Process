// import React, { useState } from "react";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";

// const App = () => {
//   const [theme, setTheme] = useState("light");

//   return (
//     <div className={theme}>
//       <div className="h-screen w-full">
//         <Navbar theme={theme} setTheme={setTheme} />
//         <h4>This is {theme}</h4>
//         <Footer />
//       </div>
//     </div>
//   );
// };

// export default App;

import { useContext } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { ThemeDataContext } from "./Context/ThemeContext";
import Button from "./components/Button";

const App = () => {
  const data = useContext(ThemeDataContext);

  return (
    <div className='w-full h-screen'>
      <div className={data[0]}>
        <Navbar />
        <h1 className="bg-amber-800 text-4xl flex justify-center items-center text-white my-3">
          {data[0]}
        </h1>
        <Button />
        <Footer />
      </div>
    </div>
  );
};

export default App;
