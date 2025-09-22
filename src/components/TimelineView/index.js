// Write your code here
import {Chrono} from 'react-chrono'
import CourseTimelineCard from '../CourseTimelineCard'
import ProjectTimelineCard from '../ProjectTimelineCard'

import './index.css'

const TimelineView = props => {
  const {timelineItemsList} = props

  return (
    <div className="chrono-container">
      <h1 className="headers">MY JOURNEY OF CCBP 4.0</h1>
      <Chrono
        mode="VERTICAL_ALTERNATING"
        items={timelineItemsList.map(item => ({title: item.title}))}
      >
        {timelineItemsList.map(eachItem =>
          eachItem.categoryId === 'COURSE' ? (
            <CourseTimelineCard key={eachItem.name} timelineItem={eachItem} />
          ) : (
            <ProjectTimelineCard key={eachItem.id} timelineItem={eachItem} />
          ),
        )}
      </Chrono>
    </div>
  )
}

export default TimelineView
