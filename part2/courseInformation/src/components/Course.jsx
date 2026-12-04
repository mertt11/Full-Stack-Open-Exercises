const Course = ({ courses }) => {
  return (
    <div>
      <h1>Web development curriculum</h1>
      {courses.map((course) => {
        return (
          <div key={course.id}>
            <h2>{course.name}</h2>
            {course.parts.map((part) => (
              <p key={part.id}>
                {part.name} {part.exercises}
              </p>
            ))}
            <b>
              total exercises{" "}
              {course.parts
                .map((course) => course.exercises)
                .reduce((acc, item) => acc + item, 0)}
            </b>
          </div>
        );
      })}
    </div>
  );
};

export default Course;
