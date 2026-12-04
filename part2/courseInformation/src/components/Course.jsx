import Header from "./Header";

const Course = ({ course }) => {
  return (
    <div>
      <Header name={course.name} />

      {course.parts.map((course) => (
        <p key={course.id}>
          {course.name} {course.exercises}
        </p>
      ))}
    </div>
  );
};

export default Course;
