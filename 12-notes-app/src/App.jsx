//import React,
import { useState } from "react";

const App = () => {

  const [heading, setHeading] = useState("");
  const [details, setDetails] = useState("");

  const [tasks, setTasks] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    console.log("Heading : ", heading);
    console.log("Details : ", details);

   
    console.log("Submitted form");


    const copyTask = [...tasks];

    copyTask.push({ heading, details });

    setTasks(copyTask)

    setHeading("");
    setDetails("");
  };

  const deleteNote = (idx) => {
    const copyTask = [...tasks];

    copyTask.splice(idx, 1)

    setTasks(copyTask)
  }

  return (
    <div className="lg:flex bg-black text-white">
      <div className="w-full lg:w-1/3 h-screen p-10 flex flex-col gap-10">
        <h2 className="text-white text-3xl font-bold">Add Notes</h2>
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className=" flex flex-col gap-10"
        >
          <input
            className="p-3 text-xl border rounded-xl text-white"
            type="text"
            placeholder="Enter Heading"
            value={heading}
            onChange={(e) => {
              setHeading(e.target.value);
            }}
          />

          <textarea
            className="p-3 text-xl border rounded-xl h-80 text-white"
            type="text"
            placeholder="Enter notes details"
            value={details}
            onChange={(e) => {
              setDetails(e.target.value);
            }}
          />

          <button className="p-3 cursor-pointer active:scale-95 text-2xl lg:w-60 w-fit border rounded-xl text-white">
            Submit
          </button>
        </form>
      </div>

      <div className="flex flex-col gap-5 p-10 lg:border-l border-amber-50">
        <h2 className="font-bold text-3xl">Recent Notes</h2>
        <div className="flex flex-wrap gap-7">
          {tasks.map(function (elem, idx) {

            return <div key={idx} className=" flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
              <div>
                <h3 className='leading-tight text-lg font-bold'>{elem.heading}</h3>
                <p className='mt-2 leading-tight text-xs font-semibold text-gray-600 overflow-hidden'>{elem.details}</p>
              </div>

              <button onClick={() => {
                deleteNote(idx)
              }} className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white'>Delete</button>
            </div>
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
