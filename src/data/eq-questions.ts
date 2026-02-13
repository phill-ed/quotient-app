import { EQQuestion } from '@/types'

// Emotional Quotient (EQ) Assessment Questions
// Based on Daniel Goleman's Five Components of Emotional Intelligence
// Scoring: 1-5 Likert scale per response, averaged and converted to 0-100

export const eqQuestions: EQQuestion[] = [
  // Self-Awareness (5 questions)
  {
    id: 'eq-self-1',
    dimension: 'self_awareness',
    scenario: 'You receive critical feedback on a project you worked hard on. How do you typically react?',
    responses: [
      { option: 1, text: 'I immediately become defensive and dismiss the feedback.', score: 1 },
      { option: 2, text: 'I feel hurt but try to justify my work without considering the feedback.', score: 2 },
      { option: 3, text: 'I listen carefully but feel somewhat upset about it.', score: 3 },
      { option: 4, text: 'I carefully consider the feedback and try to understand their perspective.', score: 4 },
      { option: 5, text: 'I genuinely appreciate constructive feedback and use it to improve.', score: 5 }
    ],
    timeLimit: 45
  },
  {
    id: 'eq-self-2',
    dimension: 'self_awareness',
    scenario: 'How well do you recognize your own emotional states throughout the day?',
    responses: [
      { option: 1, text: 'I rarely notice my emotions until they overwhelm me.', score: 1 },
      { option: 2, text: 'I only realize my emotions after someone points them out.', score: 2 },
      { option: 3, text: 'I can identify my emotions but not always understand why.', score: 3 },
      { option: 4, text: 'I can usually identify my emotions and their triggers.', score: 4 },
      { option: 5, text: 'I have excellent awareness of my emotions and understand their causes deeply.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'eq-self-3',
    dimension: 'self_awareness',
    scenario: 'When you make a mistake at work/school, you typically:',
    responses: [
      { option: 1, text: 'Hide it and hope no one notices.', score: 1 },
      { option: 2, text: 'Blame external factors or others.', score: 2 },
      { option: 3, text: 'Acknowledge it but feel embarrassed for days.', score: 3 },
      { option: 4, text: 'Own up to it and start working on a solution.', score: 4 },
      { option: 5, text: 'See it as a learning opportunity and share lessons with others.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'eq-self-4',
    dimension: 'self_awareness',
    scenario: 'How would you rate your ability to understand your strengths and weaknesses?',
    responses: [
      { option: 1, text: 'I struggle to identify either.', score: 1 },
      { option: 2, text: 'I know some strengths but avoid thinking about weaknesses.', score: 2 },
      { option: 3, text: 'I have a general idea of both but not detailed.', score: 3 },
      { option: 4, text: 'I have a clear understanding of my strengths and am working on weaknesses.', score: 4 },
      { option: 5, text: 'I have deep self-knowledge and continuously leverage strengths while addressing weaknesses.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'eq-self-5',
    dimension: 'self_awareness',
    scenario: 'When someone asks "How are you feeling?", how accurately can you describe your emotional state?',
    responses: [
      { option: 1, text: 'I usually give a generic "fine" or "okay" response.', score: 1 },
      { option: 2, text: 'I can name basic emotions like happy or sad.', score: 2 },
      { option: 3, text: 'I can describe general emotional states.', score: 3 },
      { option: 4, text: 'I can articulate nuanced emotional states accurately.', score: 4 },
      { option: 5, text: 'I can provide detailed emotional analysis including causes and manifestations.', score: 5 }
    ],
    timeLimit: 30
  },

  // Self-Regulation (5 questions)
  {
    id: 'eq-reg-1',
    dimension: 'self_regulation',
    scenario: 'You receive frustrating news that ruins your plans. Your first reaction is:',
    responses: [
      { option: 1, text: 'I explode in anger and complain to everyone.', score: 1 },
      { option: 2, text: 'I complain to close friends/family but try to move on.', score: 2 },
      { option: 3, text: 'I feel frustrated but try not to show it.', score: 3 },
      { option: 4, text: 'I take deep breaths and calmly assess alternatives.', score: 4 },
      { option: 5, text: 'I quickly adapt and focus on finding solutions.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'eq-reg-2',
    dimension: 'self_regulation',
    scenario: 'When faced with a tempting but unhealthy choice, you typically:',
    responses: [
      { option: 1, text: 'Give in immediately without hesitation.', score: 1 },
      { option: 2, text: 'Struggle with temptation but usually give in.', score: 2 },
      { option: 3, text: 'Try to resist but often fail after a while.', score: 3 },
      { option: 4, text: 'Can delay gratification when needed.', score: 4 },
      { option: 5, text: 'Consistently make choices aligned with long-term goals.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'eq-reg-3',
    dimension: 'self_regulation',
    scenario: 'How do you handle unexpected changes to your plans?',
    responses: [
      { option: 1, text: 'I become very anxious and cannot function well.', score: 1 },
      { option: 2, text: 'I complain a lot but eventually adapt.', score: 2 },
      { option: 3, text: 'I feel unsettled but try to go with the flow.', score: 3 },
      { option: 4, text: 'I adjust my plans with some initial resistance.', score: 4 },
      { option: 5, text: 'I embrace change as an opportunity and adapt quickly.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'eq-reg-4',
    dimension: 'self_regulation',
    scenario: 'When someone pushes your buttons intentionally, you:',
    responses: [
      { option: 1, text: 'Lose your temper immediately.', score: 1 },
      { option: 2, text: 'Get visibly annoyed and may snap at them.', score: 2 },
      { option: 3, text: 'Feel angry but manage to stay composed.', score: 3 },
      { option: 4, text: 'Stay calm and address the behavior constructively.', score: 4 },
      { option: 5, text: 'Respond with empathy and turn the situation into a learning moment.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'eq-reg-5',
    dimension: 'self_regulation',
    scenario: 'How well do you manage stressful deadlines?',
    responses: [
      { option: 1, text: 'I panic and often miss deadlines or do poor work.', score: 1 },
      { option: 2, text: 'I work frantically but may produce suboptimal results.', score: 2 },
      { option: 3, text: 'I manage reasonably well under pressure.', score: 3 },
      { option: 4, text: 'I stay organized and prioritize effectively.', score: 4 },
      { option: 5, text: 'I thrive under pressure and deliver excellent work on time.', score: 5 }
    ],
    timeLimit: 30
  },

  // Motivation (5 questions)
  {
    id: 'eq-mot-1',
    dimension: 'motivation',
    scenario: 'When faced with a difficult challenge, you typically:',
    responses: [
      { option: 1, text: 'Avoid it if possible.', score: 1 },
      { option: 2, text: 'Start it but give up when it gets hard.', score: 2 },
      { option: 3, text: 'Work on it sporadically when motivated.', score: 3 },
      { option: 4, text: 'Persist until I find a way to solve it.', score: 4 },
      { option: 5, text: 'View challenges as opportunities to grow and learn.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'eq-mot-2',
    dimension: 'motivation',
    scenario: 'What drives you to achieve your goals?',
    responses: [
      { option: 1, text: 'External rewards like money or recognition.', score: 1 },
      { option: 2, text: 'A mix of external rewards and avoiding negative outcomes.', score: 2 },
      { option: 3, text: 'Personal satisfaction from completing tasks.', score: 3 },
      { option: 4, text: 'Making a positive impact and personal growth.', score: 4 },
      { option: 5, text: 'Pursuing purpose and meaning in everything I do.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'eq-mot-3',
    dimension: 'motivation',
    scenario: 'How do you respond to repeated failures?',
    responses: [
      { option: 1, text: 'I give up and avoid similar situations.', score: 1 },
      { option: 2, text: 'I feel discouraged but try again after some time.', score: 2 },
      { option: 3, text: 'I try again while hoping for better luck.', score: 3 },
      { option: 4, text: 'I analyze what went wrong and try a different approach.', score: 4 },
      { option: 5, text: 'I learn from each failure and become more determined to succeed.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'eq-mot-4',
    dimension: 'motivation',
    scenario: 'When you set a goal, how likely are you to achieve it?',
    responses: [
      { option: 1, text: 'I rarely set goals and when I do, I rarely achieve them.', score: 1 },
      { option: 2, text: 'I achieve about 25% of my goals.', score: 2 },
      { option: 3, text: 'I achieve about 50% of my goals.', score: 3 },
      { option: 4, text: 'I achieve about 75% of my goals.', score: 4 },
      { option: 5, text: 'I achieve nearly all my goals through systematic planning and persistence.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'eq-mot-5',
    dimension: 'motivation',
    scenario: 'How do you maintain enthusiasm for long-term projects?',
    responses: [
      { option: 1, text: 'I lose interest quickly in long-term projects.', score: 1 },
      { option: 2, text: 'I need external pressure to keep working.', score: 2 },
      { option: 3, text: 'I can maintain interest with regular progress check-ins.', score: 3 },
      { option: 4, text: 'I break projects into milestones and celebrate small wins.', score: 4 },
      { option: 5, text: 'I stay intrinsically motivated by the purpose and vision of the project.', score: 5 }
    ],
    timeLimit: 30
  },

  // Empathy (5 questions)
  {
    id: 'eq-emp-1',
    dimension: 'empathy',
    scenario: 'A friend shares bad news. Your typical response is:',
    responses: [
      { option: 1, text: 'Quickly change the subject to something more positive.', score: 1 },
      { option: 2, text: 'Offer sympathy but feel uncomfortable.', score: 2 },
      { option: 3, text: 'Listen attentively and offer comfort.', score: 3 },
      { option: 4, text: 'Truly understand their feelings and offer meaningful support.', score: 4 },
      { option: 5, text: 'Deeply connect with their emotions and help them process and heal.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'eq-emp-2',
    dimension: 'empathy',
    scenario: 'How well can you read other people\'s emotions?',
    responses: [
      { option: 1, text: 'I often misread people\'s emotions completely.', score: 1 },
      { option: 2, text: 'I can tell when someone is clearly happy or upset.', score: 2 },
      { option: 3, text: 'I can usually identify basic emotions.', score: 3 },
      { option: 4, text: 'I can read subtle emotional cues well.', score: 4 },
      { option: 5, text: 'I have exceptional insight into others\' emotional states.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'eq-emp-3',
    dimension: 'empathy',
    scenario: 'When disagreeing with someone, you typically:',
    responses: [
      { option: 1, text: 'Insist on your position without considering theirs.', score: 1 },
      { option: 2, text: 'Defend your view but listen to theirs.', score: 2 },
      { option: 3, text: 'Try to find common ground while expressing your view.', score: 3 },
      { option: 4, text: 'Actively seek to understand their perspective first.', score: 4 },
      { option: 5, text: 'Engage in thoughtful dialogue that values both viewpoints.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'eq-emp-4',
    dimension: 'empathy',
    scenario: 'How do you respond to people from different backgrounds or cultures?',
    responses: [
      { option: 1, text: 'I feel uncomfortable and avoid interaction.', score: 1 },
      { option: 2, text: 'I interact but prefer familiar people.', score: 2 },
      { option: 3, text: 'I treat everyone respectfully but may not seek deeper connection.', score: 3 },
      { option: 4, text: 'I actively learn about and appreciate different perspectives.', score: 4 },
      { option: 5, text: 'I embrace diversity and build meaningful connections across cultures.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'eq-emp-5',
    dimension: 'empathy',
    scenario: 'Can you tell when someone is being insincere?',
    responses: [
      { option: 1, text: 'I usually believe what people say.', score: 1 },
      { option: 2, text: 'I can sometimes detect obvious insincerity.', score: 2 },
      { option: 3, text: 'I can usually tell when something feels off.', score: 3 },
      { option: 4, text: 'I can often detect subtle signs of insincerity.', score: 4 },
      { option: 5, text: 'I have excellent intuition about people\'s authenticity.', score: 5 }
    ],
    timeLimit: 30
  },

  // Social Skills (5 questions)
  {
    id: 'eq-soc-1',
    dimension: 'social_skills',
    scenario: 'At a social gathering where you know few people, you typically:',
    responses: [
      { option: 1, text: 'Stay by myself or leave early.', score: 1 },
      { option: 2, text: 'Stick to one or two familiar people.', score: 2 },
      { option: 3, text: 'Try to meet a few new people.', score: 3 },
      { option: 4, text: 'comfortably circulate and meet many new people.', score: 4 },
      { option: 5, text: 'Naturally connect with diverse groups and make everyone feel welcome.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'eq-soc-2',
    dimension: 'social_skills',
    scenario: 'How do you handle conflicts in relationships?',
    responses: [
      { option: 1, text: 'Avoid conflict or let it escalate.', score: 1 },
      { option: 2, text: 'Address it but may say things I regret.', score: 2 },
      { option: 3, text: 'Try to resolve it, though discussions may be tense.', score: 3 },
      { option: 4, text: 'Address issues calmly and seek compromise.', score: 4 },
      { option: 5, text: 'Transform conflicts into opportunities for deeper understanding.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'eq-soc-3',
    dimension: 'social_skills',
    scenario: 'How comfortable are you with public speaking?',
    responses: [
      { option: 1, text: 'Terrified - I avoid it at all costs.', score: 1 },
      { option: 2, text: 'Very nervous but can do it if necessary.', score: 2 },
      { option: 3, text: 'Somewhat nervous but manage okay.', score: 3 },
      { option: 4, text: 'Generally comfortable with practice.', score: 4 },
      { option: 5, text: 'Confident and engaging speaker.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'eq-soc-4',
    dimension: 'social_skills',
    scenario: 'How would you describe your ability to influence others?',
    responses: [
      { option: 1, text: 'I struggle to get my point across.', score: 1 },
      { option: 2, text: 'I can sometimes persuade people.', score: 2 },
      { option: 3, text: 'I can generally get people to consider my view.', score: 3 },
      { option: 4, text: 'I can effectively inspire and motivate others.', score: 4 },
      { option: 5, text: 'I have exceptional leadership and influence abilities.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'eq-soc-5',
    dimension: 'social_skills',
    scenario: 'When working in a team, you typically:',
    responses: [
      { option: 1, text: 'Prefer to work alone.', score: 1 },
      { option: 2, text: 'Contribute minimally to team discussions.', score: 2 },
      { option: 3, text: 'Participate when asked for input.', score: 3 },
      { option: 4, text: 'Actively contribute and help keep the team focused.', score: 4 },
      { option: 5, text: 'Foster collaboration, leverage team strengths, and lead by example.', score: 5 }
    ],
    timeLimit: 30
  }
]

// Helper function to calculate EQ score
export function calculateEQScore(answers: { questionId: string; selectedOption: number }[]): {
  totalScore: number
  percentage: number
  selfAwareness: number
  selfRegulation: number
  motivation: number
  empathy: number
  socialSkills: number
} {
  const questionMap = new Map(eqQuestions.map(q => [q.id, q]))
  
  const dimensionScores: Record<string, { total: number; count: number }> = {
    self_awareness: { total: 0, count: 0 },
    self_regulation: { total: 0, count: 0 },
    motivation: { total: 0, count: 0 },
    empathy: { total: 0, count: 0 },
    social_skills: { total: 0, count: 0 }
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

  const maxPossible = eqQuestions.length * 5
  const percentage = Math.round((totalScore / maxPossible) * 100)

  return {
    totalScore,
    percentage,
    selfAwareness: Math.round((dimensionScores.self_awareness.total / (dimensionScores.self_awareness.count * 5)) * 100) || 0,
    selfRegulation: Math.round((dimensionScores.self_regulation.total / (dimensionScores.self_regulation.count * 5)) * 100) || 0,
    motivation: Math.round((dimensionScores.motivation.total / (dimensionScores.motivation.count * 5)) * 100) || 0,
    empathy: Math.round((dimensionScores.empathy.total / (dimensionScores.empathy.count * 5)) * 100) || 0,
    socialSkills: Math.round((dimensionScores.social_skills.total / (dimensionScores.social_skills.count * 5)) * 100) || 0
  }
}
