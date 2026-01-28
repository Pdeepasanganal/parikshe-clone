import { useEffect, useState } from "react";
import { getCourses } from "../services/api";
import CourseCard from "../components/CourseCard";

function SSLC() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getCourses()
      .then((response) => {
        setCourses(response.data.slice(0, 6));
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load courses");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="page"><h3>Loading courses...</h3></div>;
  }

  if (error) {
    return <div className="page"><h3>{error}</h3></div>;
  }

  return (
    <div className="page">
      <h2>SSLC Courses</h2>
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          title={course.title}
          body={course.body}
        />
      ))}
    </div>
  );
}

export default SSLC;
