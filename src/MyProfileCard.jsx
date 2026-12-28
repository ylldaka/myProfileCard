import "./app.css";

export default function MyProfileCard({ name, skills, job }) {
  return (
    <>
      <div className="card">
        <div className="img"></div>
        <h2>{name}</h2>
        <p>{job}</p>
        <div className="skills">
          {skills.map((skill, i) => (
            <div key={i}>{skill}</div>
          ))}
        </div>
        <button>Connect</button>
      </div>
    </>
  );
}
