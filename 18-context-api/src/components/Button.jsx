import React, { useContext } from "react";
import { ThemeDataContext } from "../Context/ThemeContext";

const Button = () => {


    const [theme, setTheme] = useContext(ThemeDataContext)

  return (
    <div>
      <button className="bg-amber-800 text-2xl text-white rounded py-2 px-5 m-2 cursor-pointer active:scale-95"
                onClick={()=>{
                    console.log(theme)
                    setTheme('dark')
                }}
      >
        Change Theme
      </button>
    </div>
  );
};

export default Button;
