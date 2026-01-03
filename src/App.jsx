import React from 'react'
import Card  from './Components/card'


const App = () => {
 
const jobOpenings = [
  {
    brandLogo: "https://img.freepik.com/free-psd/google-icon-isolated-3d-render-illustration_47987-9777.jpg?semt=ais_hybrid&w=740&q=80",
    companyName: "Google",
    postName: "Frontend Developer",
    datePosted: "2 days ago",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Meerut"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png",
    companyName: "Amazon",
    postName: "Backend Developer",
    datePosted: "5 days ago",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$55/hr",
    location: "Gurugram"
  },
  {
    brandLogo: "https://www.slashgear.com/img/gallery/the-real-reason-the-apple-logo-has-a-bite-out-of-it/intro-1656873003.jpg",
    companyName: "Apple",
    postName: "iOS Developer",
    datePosted: "1 week ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$75/hr",
    location: "Noida"
  },
  {
    brandLogo: "https://img.freepik.com/premium-vector/meta-company-logo_265339-667.jpg?semt=ais_hybrid&w=740&q=80",
    companyName: "Meta",
    postName: "React Developer",
    datePosted: "3 days ago",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$50/hr",
    location: "Ghaziabad"
  },
  {
    brandLogo: "https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
    companyName: "Netflix",
    postName: "Full Stack Developer",
    datePosted: "4 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Faridabad, Delhi"
  },
  {
    brandLogo: "https://static.dezeen.com/uploads/2025/05/sq-google-g-logo-update_dezeen_2364_col_0.jpg",
    companyName: "Google Cloud",
    postName: "Cloud Engineer",
    datePosted: "1 day ago",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$65/hr",
    location: "Greater Noida"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/1024px-Amazon_Web_Services_Logo.svg.png",
    companyName: "AWS",
    postName: "DevOps Engineer",
    datePosted: "6 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: "South Delhi"
  },
  {
    brandLogo: "https://www.slashgear.com/img/gallery/the-real-reason-the-apple-logo-has-a-bite-out-of-it/intro-1656873003.jpg",
    companyName: "Apple AI",
    postName: "Machine Learning",
    datePosted: "2 weeks ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$85/hr",
    location: "Dwarka, Delhi"
  },
  {
    brandLogo: "https://img.freepik.com/free-vector/instagram-logo_1199-122.jpg?semt=ais_hybrid&w=740&q=80",
    companyName: "Instagram (Meta)",
    postName: "UI/UX Engineer",
    datePosted: "5 days ago",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$40/hr",
    location: "East Delhi"
  },
  {
    brandLogo: "https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
    companyName: "Netflix Studios",
    postName: "Data Engineer",
    datePosted: "3 weeks ago",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$60/hr",
    location: "Delhi NCR"
  }
];



  return (
    <div className='parent'>
     {jobOpenings.map(function(elem , idx){
      return <div key={idx}>
        <Card 
      company={elem.companyName} 
      post={elem.postName}
      brandLogo={elem.brandLogo}
      datePosted={elem.datePosted}
      tag1 = {elem.tag1}
      tag2 = {elem.tag2}
      pay = {elem.pay}
      location = {elem.location}
      />
      </div>
     })}
    </div>
  )
}

export default App
