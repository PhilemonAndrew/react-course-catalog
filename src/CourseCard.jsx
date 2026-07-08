function CourseCard(props) {

  if (!props.isAvailable) {
    return (
      <div className="card">
        <h2>Batch Filled</h2>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>{props.title}</h2>
      <p>Duration: {props.duration}</p>
      <p>Fee: {props.fee}</p>
    </div>
  );
}

export default CourseCard;