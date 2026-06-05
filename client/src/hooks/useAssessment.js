import { useState } from 'react'
export default function useAssessment(){
  const [assessmentId,setAssessmentId] = useState(localStorage.getItem('sb_assessment_id'))
  function saveId(id){ setAssessmentId(id); localStorage.setItem('sb_assessment_id', id) }
  return { assessmentId, saveId }
}
