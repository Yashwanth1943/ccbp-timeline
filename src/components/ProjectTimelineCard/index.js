// Write your code here

import {AiFillCalendar} from 'react-icons/ai'
import './index.css'

const ProjectTimelineCard = props => {
  const {timelineItem} = props
  const {projectTitle, description, imageUrl, duration, projectUrl} =
    timelineItem

  return (
    <div className="project-card">
      <img src={imageUrl} alt="project" className="project-image" />
      <div className="container">
        <h1>{projectTitle}</h1>
        <p className="time">
          <AiFillCalendar className="timer" /> {duration}
        </p>
      </div>
      <p>{description}</p>
      <a href={projectUrl} target="_blank" rel="noopener noreferrer">
        Visit
      </a>
    </div>
  )
}

export default ProjectTimelineCard
