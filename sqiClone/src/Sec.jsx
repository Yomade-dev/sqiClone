import image1 from './assets/college.jpg'
import image2 from './assets/prof.jpg'
import image3 from './assets/certificate.jpg'
import './Sec.css'

const programs = [
    {
        image: image1,
        title: "National Dipoloma (ND)",
        description: "The National Diploma (ND) offered at SQI College of ICT is a 2 year approved academic program of the National Board for Technical Education (NBTE) and approved by the Federal Ministry of Education"
    },
    {
        image: image2,
        title: "Professional Diploma Certificate",
        description: "The Professional Certificate Program is 1 year practical training with wide range of edge-cutting IT certification courses offered in SQI College of ICT to people who want to advance their career."
    },
   {
    image: image3,
    title: "Certificate Program",
    description: "The Certificate Program is a short-term training, 2 weeks to 6 months with a wide range of edge-cutting IT certification courses offered in SQI College of ICT to people who want to advance their careers."
   }, 
];

function Sec() {
    return (
       <div className="start">
        <h1>Start Here. Change the World.</h1>

        <div className="start-box">

            {programs.map((program) => (
                <div className="card">
                    <img src={program.image} alt="" />
                    <h2>{program.title}</h2>
                    <p>{program.description}</p>
                    <a href="#">Learn more</a>
                </div>
            ))}
        </div>
       </div> 
    );
}

export default Sec;