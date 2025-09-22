// Write your code here

import {AiFillClockCircle} from 'react-icons/ai'
import './index.css'

const CourseTimelineCard = props => {
  const {timelineItem} = props
  const {courseTitle, description, duration, tagsList} = timelineItem

  return (
    <div className="course-card">
      <div className="container">
        <h1>{courseTitle}</h1>
        <p className="time">
          <AiFillClockCircle className="timer" /> {duration}
        </p>
      </div>
      <p>{description}</p>
      <div className="tags-container">
        {tagsList.map(tag => (
          <p key={tag.id} className="tag">
            {tag.name}
          </p>
        ))}
      </div>
    </div>
  )
}

export default CourseTimelineCard
