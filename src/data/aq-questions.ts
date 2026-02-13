import { AQQuestion } from '@/types'

// Adversity Quotient (AQ) Assessment Questions
// Based on Paul Stoltz's AQ model: CORE Dimensions
// C - Control, O - Ownership, R - Reach, E - Endurance
// Scoring: 1-5 Likert scale per response, averaged and converted to 0-100

export const aqQuestions: AQQuestion[] = [
  // Control (5 questions)
  {
    id: 'aq-ctrl-1',
    dimension: 'control',
    scenario: 'You face a major setback at work. You typically believe:',
    responses: [
      { option: 1, text: 'There\'s nothing I can do to change the situation.', score: 1 },
      { option: 2, text: 'I have some control but limited influence on the outcome.', score: 2 },
      { option: 3, text: 'I have moderate control and can influence the outcome somewhat.', score: 3 },
      { option: 4, text: 'I have significant control and can shape the direction.', score: 4 },
      { option: 5, text: 'I have complete control over my response and can turn this around.', score: 5 }
    ],
    timeLimit: 45
  },
  {
    id: 'aq-ctrl-2',
    dimension: 'control',
    scenario: 'When problems arise that are outside your control, you:',
    responses: [
      { option: 1, text: 'Feel helpless and anxious.', score: 1 },
      { option: 2, text: 'Worry about potential consequences.', score: 2 },
      { option: 3, text: 'Accept the situation and try to adapt.', score: 3 },
      { option: 4, text: 'Focus on what I can control and let go of the rest.', score: 4 },
      { option: 5, text: 'Quickly accept reality and redirect energy to productive areas.', score: 5 }
    ],
    timeLimit: 45
  },
  {
    id: 'aq-ctrl-3',
    dimension: 'control',
    scenario: 'How much influence do you believe you have over your future?',
    responses: [
      { option: 1, text: 'Very little - fate determines most things.', score: 1 },
      { option: 2, text: 'Some influence but luck plays a big role.', score: 2 },
      { option: 3, text: 'Moderate influence - I can affect outcomes.', score: 3 },
      { option: 4, text: 'Significant influence - I\'m largely in control.', score: 4 },
      { option: 5, text: 'Complete control - I shape my own destiny.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'aq-ctrl-4',
    dimension: 'control',
    scenario: 'When facing criticism, you believe it:',
    responses: [
      { option: 1, text: 'Damages you and is hard to recover from.', score: 1 },
      { option: 2, text: 'Affects you negatively for some time.', score: 2 },
      { option: 3, text: 'Has some impact but you bounce back.', score: 3 },
      { option: 4, text: 'Is a challenge you can learn from and overcome.', score: 4 },
      { option: 5, text: 'Is valuable feedback that strengthens you.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'aq-ctrl-5',
    dimension: 'control',
    scenario: 'How do you respond when things don\'t go as planned?',
    responses: [
      { option: 1, text: 'Feel overwhelmed and paralyzed.', score: 1 },
      { option: 2, text: 'Struggle to adjust and feel stressed.', score: 2 },
      { option: 3, text: 'Adapt after some difficulty.', score: 3 },
      { option: 4, text: 'Readily find alternative approaches.', score: 4 },
      { option: 5, text: 'Thrive in finding creative solutions.', score: 5 }
    ],
    timeLimit: 30
  },

  // Ownership (5 questions)
  {
    id: 'aq-own-1',
    dimension: 'ownership',
    scenario: 'When something goes wrong, your first thought is:',
    responses: [
      { option: 1, text: 'This is always happening to me.', score: 1 },
      { option: 2, text: 'Someone or something else caused this.', score: 2 },
      { option: 3, text: 'I might have contributed to this situation.', score: 3 },
      { option: 4, text: 'I have a role in this and need to address it.', score: 4 },
      { option: 5, text: 'I take full responsibility and focus on solutions.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'aq-own-2',
    dimension: 'ownership',
    scenario: 'When facing a problem, you typically:',
    responses: [
      { option: 1, text: 'Wait for others to solve it.', score: 1 },
      { option: 2, text: 'Hope it resolves itself.', score: 2 },
      { option: 3, text: 'Address it with some effort.', score: 3 },
      { option: 4, text: 'Take initiative and work towards a solution.', score: 4 },
      { option: 5, text: 'Own the problem completely and drive resolution.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'aq-own-3',
    dimension: 'ownership',
    scenario: 'How do you handle your part in conflicts?',
    responses: [
      { option: 1, text: 'Rarely acknowledge any fault.', score: 1 },
      { option: 2, text: 'Sometimes admit partial responsibility.', score: 2 },
      { option: 3, text: 'Acknowledge my role when appropriate.', score: 3 },
      { option: 4, text: 'Readily admit mistakes and seek to make amends.', score: 4 },
      { option: 5, text: 'Actively seek my contribution to any issue and improve.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'aq-own-4',
    dimension: 'ownership',
    scenario: 'When achieving goals, you credit your success to:',
    responses: [
      { option: 1, text: 'Luck or external help.', score: 1 },
      { option: 2, text: 'A combination of luck and effort.', score: 2 },
      { option: 3, text: 'Your effort but also circumstances.', score: 3 },
      { option: 4, text: 'Your hard work and dedication.', score: 4 },
      { option: 5, text: 'Your full commitment and taking complete ownership.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'aq-own-5',
    dimension: 'ownership',
    scenario: 'How do you respond to feedback about areas needing improvement?',
    responses: [
      { option: 1, text: 'Defensive - reject the feedback.', score: 1 },
      { option: 2, text: 'Skeptical - question the feedback source.', score: 2 },
      { option: 3, text: 'Open but not fully committed to changing.', score: 3 },
      { option: 4, text: 'Accepting and work on improvements.', score: 4 },
      { option: 5, text: 'Embrace and actively seek opportunities to grow.', score: 5 }
    ],
    timeLimit: 30
  },

  // Reach (5 questions)
  {
    id: 'aq-reach-1',
    dimension: 'reach',
    scenario: 'When you face a problem, how far does it affect other areas of your life?',
    responses: [
      { option: 1, text: 'It affects everything - one problem ruins everything.', score: 1 },
      { option: 2, text: 'It spreads to most areas of my life.', score: 2 },
      { option: 3, text: 'It impacts several related areas.', score: 3 },
      { option: 4, text: 'It affects the relevant areas but stays contained.', score: 4 },
      { option: 5, text: 'It stays contained to the specific issue without spillover.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'aq-reach-2',
    dimension: 'reach',
    scenario: 'If you have a bad day at work, how does it affect your home life?',
    responses: [
      { option: 1, text: 'Completely ruins my home life too.', score: 1 },
      { option: 2, text: 'Significantly affects my mood at home.', score: 2 },
      { option: 3, text: 'Somewhat affects interactions at home.', score: 3 },
      { option: 4, text: 'Has minimal impact once I leave work.', score: 4 },
      { option: 5, text: 'Doesn\'t affect my home life - I compartmentalize well.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'aq-reach-3',
    dimension: 'reach',
    scenario: 'How does one failure affect your confidence in other areas?',
    responses: [
      { option: 1, text: 'Destroys my confidence in everything I do.', score: 1 },
      { option: 2, text: 'Significantly impacts my confidence broadly.', score: 2 },
      { option: 3, text: 'Affects confidence in related areas.', score: 3 },
      { option: 4, text: 'Has limited impact on other areas.', score: 4 },
      { option: 5, text: 'Doesn\'t affect confidence elsewhere.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'aq-reach-4',
    dimension: 'reach',
    scenario: 'When a relationship problem occurs, it typically:',
    responses: [
      { option: 1, text: 'Affects all my relationships.', score: 1 },
      { option: 2, text: 'Spreads to most social interactions.', score: 2 },
      { option: 3, text: 'Impacts similar relationships.', score: 3 },
      { option: 4, text: 'Stays within the affected relationship.', score: 4 },
      { option: 5, text: 'Doesn\'t spill over - I separate issues.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'aq-reach-5',
    dimension: 'reach',
    scenario: 'How much do personal setbacks affect your professional performance?',
    responses: [
      { option: 1, text: 'Completely derails my professional work.', score: 1 },
      { option: 2, text: 'Significantly impacts my focus and output.', score: 2 },
      { option: 3, text: 'Somewhat affects my performance.', score: 3 },
      { option: 4, text: 'Has minimal impact with effort to separate.', score: 4 },
      { option: 5, text: 'Doesn\'t affect - I maintain professional standards.', score: 5 }
    ],
    timeLimit: 30
  },

  // Endurance (5 questions)
  {
    id: 'aq-end-1',
    dimension: 'endurance',
    scenario: 'When faced with ongoing difficulties, you typically:',
    responses: [
      { option: 1, text: 'Give up quickly.', score: 1 },
      { option: 2, text: 'Persists for a short time then quit.', score: 2 },
      { option: 3, text: 'Keep going until the situation improves.', score: 3 },
      { option: 4, text: 'Persist despite the challenges.', score: 4 },
      { option: 5, text: 'Thrive in overcoming long-term difficulties.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'aq-end-2',
    dimension: 'endurance',
    scenario: 'How long do negative events affect you?',
    responses: [
      { option: 1, text: 'They haunt me for a very long time.', score: 1 },
      { option: 2, text: 'They linger for weeks or months.', score: 2 },
      { option: 3, text: 'They take days to overcome.', score: 3 },
      { option: 4, text: 'They pass relatively quickly.', score: 4 },
      { option: 5, text: 'I bounce back almost immediately.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'aq-end-3',
    dimension: 'endurance',
    scenario: 'When trying to achieve difficult goals, you:',
    responses: [
      { option: 1, text: 'Abandon goals when obstacles appear.', score: 1 },
      { option: 2, text: 'Try again after failures but may quit.', score: 2 },
      { option: 3, text: 'Continue until I succeed or exhaust options.', score: 3 },
      { option: 4, text: 'Persist through multiple obstacles.', score: 4 },
      { option: 5, text: 'Never give up - find ways around every obstacle.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'aq-end-4',
    dimension: 'endurance',
    scenario: 'How do you view setbacks and failures?',
    responses: [
      { option: 1, text: 'As permanent defeats.', score: 1 },
      { option: 2, text: 'As major obstacles that may end my progress.', score: 2 },
      { option: 3, text: 'As temporary challenges.', score: 3 },
      { option: 4, text: 'As learning opportunities.', score: 4 },
      { option: 5, text: 'As stepping stones to greater success.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'aq-end-5',
    dimension: 'endurance',
    scenario: 'When things go wrong repeatedly, you:',
    responses: [
      { option: 1, text: 'Feel defeated and stop trying.', score: 1 },
      { option: 2, text: 'Feel demotivated and may give up.', score: 2 },
      { option: 3, text: 'Keep trying with reduced enthusiasm.', score: 3 },
      { option: 4, text: 'Maintain determination to overcome.', score: 4 },
      { option: 5, text: 'Become more determined and resourceful.', score: 5 }
    ],
    timeLimit: 30
  }
]

// Helper function to calculate AQ score
export function calculateAQScore(answers: { questionId: string; selectedOption: number }[]): {
  totalScore: number
  percentage: number
  control: number
  ownership: number
  reach: number
  endurance: number
} {
  const questionMap = new Map(aqQuestions.map(q => [q.id, q]))
  
  const dimensionScores: Record<string, { total: number; count: number }> = {
    control: { total: 0, count: 0 },
    ownership: { total: 0, count: 0 },
    reach: { total: 0, count: 0 },
    endurance: { total: 0, count: 0 }
  }

  let totalScore = 0

  answers.forEach(answer => {
    const question = questionMap.get(answer.questionId)
    if (question) {
      const response = question.responses.find(r => r.option === answer.selectedOption)
      if (response) {
        totalScore += response.score
        dimensionScores[question.dimension].total += response.score
        dimensionScores[question.dimension].count++
      }
    }
  })

  const maxPossible = aqQuestions.length * 5
  const percentage = Math.round((totalScore / maxPossible) * 100)

  return {
    totalScore,
    percentage,
    control: Math.round((dimensionScores.control.total / (dimensionScores.control.count * 5)) * 100) || 0,
    ownership: Math.round((dimensionScores.ownership.total / (dimensionScores.ownership.count * 5)) * 100) || 0,
    reach: Math.round((dimensionScores.reach.total / (dimensionScores.reach.count * 5)) * 100) || 0,
    endurance: Math.round((dimensionScores.endurance.total / (dimensionScores.endurance.count * 5)) * 100) || 0
  }
}
