import React from 'react'

const Card = (props) => {
    let job = props.job;
  return (
    <div className="job-card">
    <div className="job-card-header">
      <div className="company-logo">
        <img src={job.brandLogo} alt="" />
      </div>

      <button className="save-btn">
        <span>Save</span>
        <i>🔖</i>
      </button>
    </div>

    <div className="company-row">
      <span className="company">{job.companyName}</span>
      <span className="time">{job.datePosted}</span>
    </div>

    <h2 className="job-title">{job.post}</h2>

    <div className="tags">
      <span className="tag">{job.tag1}</span>
      <span className="tag">{job.tag2}</span>
    </div>

    <div className="divider"></div>

    <div className="job-card-footer">
      <div>
        <div className="rate">{job.pay}</div>
        <div className="location">{job.location}</div>
      </div>

      <button className="apply-btn">Apply Now</button>
    </div>
  </div>
  )
}

export default Card