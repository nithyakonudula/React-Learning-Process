import  { useEffect, useState } from "react";

const App = () => {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  const changeA = () => {
    console.log("A is changed");
    setA(a + 1);
  };
  const changeB = () => {
    console.log("B is changed");
    setB(b - 1);
  };

  useEffect(function (){
    console.log('Effect is changing')
  }, [a]) //yaha dependencies bejna hai


  return (
    <div className="page">
      <h1>
        A is : {a} <br /> B is : {b}
      </h1>
      <button onClick={changeA}>Change A</button>
      <button onClick={changeB}>Change B</button>
    </div>
  );
};

export default App;
