function CourseCard({ title, body }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      padding: "15px",
      marginBottom: "15px",
      borderRadius: "6px"
    }}>
      <h4>{title}</h4>
      <p>{body}</p>
    </div>
  );
}

export default CourseCard;
