import firstImg from './assets/software-engineering.webp'
import secondImg from './assets/datascience.jpg'
import thirdImg from './assets/generative.png'
import forthImg from './assets/digital-literacy.jpg'
import './Courses.css'

const courses = [
  {
    image: firstImg,
    title: "Software Engineering",
    highlight: "+ AI",
    description: ["Software Engineering is one of the most in-demand jobs across the globe today.",

      
    "Software Engineers are also known as programmers, developers or coders. They are the ones behind all the apps and software you use today either on your...."
    ],
    bgColor: "#d6e9f5",
  },
  {
    image: secondImg,
    title: "Data Science & Analysis",
    highlight: "+ AI",
    description: "The eruption of data is transforming individuals and businesses. Companies either big or small are now expecting their business decisions to be based on data-led insight. Data specialists have a tremendous impact on...",
    bgColor: "#f2eec7",
  },
  {
    image: thirdImg,
    title: "Generative",
    highlight: "AI",
    description: "Harness the power of Artificial Intelligence to create, innovate, and work smarter. Learn how to boost productivity, build applications with Vibe Coding, design stunning visuals and user interfaces, analyze data, and...",
    bgColor: "#dcd3c0",
  },
  {
    image: forthImg,
    title: "Digital Workplace Proficiency",
    highlight: "+ AI",
    description: "This course is designed to prepare you for success in a modern world full of computers—not only the traditional computers such as desktop and notebook PCs but also computers that you interact with in other places too, like your bank's ATM or your employer's computerized cash register. In this course, you will learn about the technologies that drive our computerized society...",
    bgColor: "#e2d9ee",
  },
];

function Courses() {
  const leftColumn = courses.filter((_, index) => index % 2 === 0);
  const rightColumn = courses.filter((_, index) => index % 2 === 1);

  return (
    <div className="courses-section">
      <div className="courses-header">
        <h2>Our Top Courses</h2>
        <p>Take a look at some of our popular courses</p>
        <a href="" className="view-all-link">View all Courses &gt;</a>
      </div>

      <div className="courses-columns">
        <div className="courses-column left-column">
          {leftColumn.map((course) => (
            <div
              className="course-card"
              key={course.title}
              style={{ backgroundColor: course.bgColor }}
            >
              <img src={course.image} alt={course.title} />
              <h3>
                {course.title} <span className="highlight">{course.highlight}</span>
              </h3>
              <p>{course.description}</p>
              <a href="" className="learn-more-link">Learn More &gt;</a>
            </div>
          ))}
        </div>

        <div className="courses-column right-column">
          {rightColumn.map((course) => (
            <div
              className="course-card"
              key={course.title}
              style={{ backgroundColor: course.bgColor }}
            >
              <img src={course.image} alt={course.title} />
              <h3>
                {course.title} <span className="highlight">{course.highlight}</span>
              </h3>
              <p>{course.description}</p>
              <a href="" className="learn-more-link">Learn More &gt;</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Courses;