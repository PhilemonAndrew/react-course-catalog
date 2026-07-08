import "./App.css";
import CourseCard from "./CourseCard";

function App() {
  return (
    <div className="container">

      <h1>Course Catalog</h1>

      <CourseCard
        title="React JS"
        duration="3 Months"
        fee="$250"
        isAvailable={true}
      />

      <CourseCard
        title="Node JS"
        duration="4 Months"
        fee="$300"
        isAvailable={true}
      />

      <CourseCard
        title="Python Programming"
        duration="5 Months"
        fee="$350"
        isAvailable={false}
      />

      <CourseCard
        title="Cyber Security"
        duration="6 Months"
        fee="$450"
        isAvailable={true}
      />

    </div>
  );
}

export default App;