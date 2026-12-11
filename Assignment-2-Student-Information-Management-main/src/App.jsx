import { useState } from "react";
import Header from "./components/Header";
import StudentList from "./components/StudentList";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    {
      name: "Arin Chakraborty",
      roll: "BCA2026001",
      department: "Computer Applications",
      semester: "4th",
      cgpa: 7.55,
      photo: "https://i.pravatar.cc/150?img=12"
    },
    {
      name: "Rahul Sharma",
      roll: "BCA2026002",
      department: "Computer Applications",
      semester: "4th",
      cgpa: 9.1,
      photo: "https://i.pravatar.cc/150?img=11"
    },
    {
      name: "Ananya Das",
      roll: "BCA2026003",
      department: "Computer Applications",
      semester: "4th",
      cgpa: 8.4,
      photo: "https://i.pravatar.cc/150?img=5"
    },
    {
      name: "Arjun Roy",
      roll: "BCA2026004",
      department: "Computer Applications",
      semester: "4th",
      cgpa: 9.4,
      photo: "https://i.pravatar.cc/150?img=13"
    }
  ]);

  const sortByCGPA = () => {
    const sortedStudents = [...students].sort(
      (a, b) => b.cgpa - a.cgpa
    );

    setStudents(sortedStudents);
  };

  return (
    <>
      <Header />

      <main>
        <div className="top-section">
          <h2>Student Information</h2>

          <button onClick={sortByCGPA}>
            Sort by CGPA
          </button>
        </div>

        <StudentList students={students} />
      </main>

      <Footer />
    </>
  );
}

export default App;