import StudentCard from "./StudentCard";

function StudentList({ students }) {
  return (
    <section className="student-list">
      {students.map((student) => (
        <StudentCard
          key={student.roll}
          student={student}
        />
      ))}
    </section>
  );
}

export default StudentList;