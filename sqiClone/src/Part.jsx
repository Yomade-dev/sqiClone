import './Part.css'

const programs = [
  {
    title: "NATIONAL DIPLOMA COURSES",
    details: [
      { label: "Duration", value: "2 Years" },
      { label: "Certificate", value: "Both National Diploma and Professional Diploma." },
      { label: "Skills", value: "Academic Institution recognized skills and In-demand professional skills." },
      { label: "Entry Requirements", value: "100 min in JAMB, 5 Credits in O-Level and Your passion" },
      { label: "Required Hardware", value: "(usually Laptop)" },
      { label: "Direct Entry", value: "Yes (Any University)" },
      { label: "Transcript & Internship", value: "Yes" },
      { label: "Access to Alumni Network and Opportunities", value: "Yes." },
    ],
  },
  {
    title: "PROFESSIONAL DIPLOMA COURSES",
    details: [
      { label: "Duration", value: "12 Months Courses" },
      { label: "Certificate", value: "Professional Diploma" },
      { label: "Skills", value: "In-demand professional skills" },
      { label: "Entry Requirements", value: "Your passion" },
      { label: "Required Hardware", value: "(usually Laptop)" },
      { label: "Transcript & Internship", value: "Yes." },
      { label: "Access to Alumni Network and Opportunities", value: "Yes." },
      { label: "Access to Credit Unit for Universities", value: "" },
    ],
  },
  {
    title: "CERTIFICATE PROGRAM",
    details: [
      { label: "Duration", value: "2 weeks to 10 months" },
      { label: "Certificate", value: "Certificate Program" },
      { label: "Skills", value: "In-demand professional skills" },
      { label: "Entry Requirements", value: "Your passion" },
      { label: "Required Hardware", value: "(usually Laptop)" },
      { label: "Transcript & Internship", value: "No" },
      { label: "Access to Alumni Network and Opportunities", value: "Yes." },
    ],
  },
];

function Part() {
  return (
    <div className="container">
      <div className="programs-grid">
      {programs.map((program) => (
        <div className="program-column" key={program.title}>
          <h3>{program.title}</h3>
          {program.details.map((item) => (
            <p className="detail-row" key={item.label}>
              <strong>{item.label}:</strong> {item.value}
            </p>
          ))}
        </div>
      ))}
    </div>
    </div>
  );
}

export default Part;