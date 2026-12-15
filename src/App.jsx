const App = () => {
  const student = [
    { rollno: 121, name: "raju", city: "Bhopal" },
    { rollno: 122, name: "sanju", city: "Indore" },
    { rollno: 123, name: "rohan", city: "Satna" },
    { rollno: 124, name: "Mohansh", city: "Jabalpur" },
    { rollno: 125, name: "Chatur", city: "Rewa" },
  ];

  const ans = student.map((index) => (
    <tr key={index.rollno}>
      <td>{index.rollno}</td>
      <td>{index.name}</td>
      <td>{index.city}</td>
    </tr>
  ));

  return (
    <>
      <h1>Welcome to My App</h1>
      <table align="center" bgcolor="pink" width="700" border="1">
        <thead>
          <tr bgcolor="orange">
            <th>Roll No.</th>
            <th>Name</th>
            <th>City</th>
          </tr>
        </thead>
        <tbody>{ans}</tbody>
      </table>
    </>
  );
};

export default App;