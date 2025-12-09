import React from 'react'
import Card from './components/Card'

const App = () => {
  const jobs = [
  {
    brandLogo: "https://1000logos.net/wp-content/uploads/2017/02/Apple-Logosu.png",
    companyName: "Apple",
    datePosted: "5 days ago",
    post: "Senior UI/UX Designer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png",
    companyName: "Amazon",
    datePosted: "10 days ago",
    post: "Frontend Engineer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$95/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJg75LWB1zIJt1VTZO7O68yKciaDSkk3KMdw&s",
    companyName: "Google",
    datePosted: "2 weeks ago",
    post: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$150/hr",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAel73XxRrOwTx8yGLTOvVpoqkLUELbaRSLg&s",
    companyName: "Meta",
    datePosted: "3 days ago",
    post: "Product Designer",
    tag1: "Contract",
    tag2: "Mid Level",
    pay: "$110/hr",
    location: "London, UK"
  },
  {
    brandLogo: "https://images.icon-icons.com/2699/PNG/512/netflix_logo_icon_170919.png",
    companyName: "Netflix",
    datePosted: "10 weeks ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$140/hr",
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/2048px-Microsoft_logo.svg.png",
    companyName: "Microsoft",
    datePosted: "1 week ago",
    post: "Cloud Solutions Architect",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$160/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeqHVlZCysQgFgn7wr2q1n9at618AvEjhpaw&s",
    companyName: "Tesla",
    datePosted: "4 days ago",
    post: "Autopilot Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$130/hr",
    location: "Austin, USA"
  },
  {
    brandLogo: "https://1000logos.net/wp-content/uploads/2017/05/Color-NVIDIA-Logo.jpg",
    companyName: "NVIDIA",
    datePosted: "6 days ago",
    post: "AI Research Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$170/hr",
    location: "Santa Clara, USA"
  },
  {
    brandLogo: "data:image/png;base64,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",
    companyName: "Oracle",
    datePosted: "2 days ago",
    post: "Database Administrator",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$85/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKJuruSjiPrhOniUQBL4TxbeMFJiT99nzf-Q&s",
    companyName: "Salesforce",
    datePosted: "3 weeks ago",
    post: "DevOps Engineer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$105/hr",
    location: "Dublin, Ireland"
  }
];

  return (
    <div className='parent'>
      {
        jobs.map(function(elem,idx){
          return <Card key={idx} job={elem}/>
        })
      }
            

    </div>
  )
}

export default App