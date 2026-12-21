import { useState } from "react";

const Appfrom = () => {
  const today = new Date();
  const todayDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  const [input, setInput] = useState({
    rollno: "121",
    name: "raj",
    city: "indore",
    fees: "34500",
    date: todayDate
  });

  const handleInput = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setInput(values => ({ ...values, [name]: value }));
  };

  return (
    <>
      <h1>Application Form</h1>
      Enter rollno : <input type="text" name="rollno" value={input.rollno} onChange={handleInput}/>
      <br />
      Enter name : <input type="text" name="name" value={input.name} onChange={handleInput}/>
      <br />
      Enter city : <input type="text" name="city" value={input.city} onChange={handleInput}/>
      <br />
      Enter fees : <input type="text" name="fees" value={input.fees} onChange={handleInput}/>
      <br />
      Date : <input type="date" name="date" value={input.date} onChange={handleInput}/>
      <br />
      <button onClick={() => console.log(input)}>Save</button>
    </>
  );
};

export default Appfrom;