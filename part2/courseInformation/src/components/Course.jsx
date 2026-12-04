import Header from "./Header";

const Course = ({ course }) => {
  const exercises = course.parts.map((course) => course.exercises);
  const sum = exercises.reduce((acc, item) => acc + item, 0);
  return (
    <div>
      <Header name={course.name} />

      {course.parts.map((course) => (
        <p key={course.id}>
          {course.name} {course.exercises}
        </p>
      ))}

      <b>total of {sum} exercises</b>
    </div>
  );
};

export default Course;
