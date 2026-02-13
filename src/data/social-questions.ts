import { SocialQuestion } from '@/types'

// Social Quotient (SQ) Assessment Questions
// Based on models of Social Intelligence (Goleman, Salovey, Mayer)
// Dimensions: Social Awareness, Relationship Management, Communication, Empathy, Conflict Resolution
// Scoring: 1-5 Likert scale per response, averaged and converted to 0-100

export const socialQuestions: SocialQuestion[] = [
  // Social Awareness (5 questions)
  {
    id: 'sq-soc-1',
    dimension: 'social_awareness',
    scenario: 'In a group setting, you typically notice:',
    responses: [
      { option: 1, text: 'Only what directly involves me.', score: 1 },
      { option: 2, text: 'Obvious emotional states of others.', score: 2 },
      { option: 3, text: 'Most people\'s general moods and attitudes.', score: 3 },
      { option: 4, text: 'Subtle shifts in group dynamics and individual feelings.', score: 4 },
      { option: 5, text: 'Deeply perceive the unspoken dynamics and needs of everyone.', score: 5 }
    ],
    timeLimit: 45
  },
  {
    id: 'sq-soc-2',
    dimension: 'social_awareness',
    scenario: 'When meeting someone new, you quickly pick up on:',
    responses: [
      { option: 1, text: 'Very little about them initially.', score: 1 },
      { option: 2, text: 'Basic surface-level information.', score: 2 },
      { option: 3, text: 'Their general demeanor and intentions.', score: 3 },
      { option: 4, text: 'Their emotional state and unspoken feelings.', score: 4 },
      { option: 5, text: 'Their deeper personality, values, and hidden emotions.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-soc-3',
    dimension: 'social_awareness',
    scenario: 'How well do you read social cues in conversations?',
    responses: [
      { option: 1, text: 'I often miss social signals entirely.', score: 1 },
      { option: 2, text: 'I notice obvious cues but miss subtle ones.', score: 2 },
      { option: 3, text: 'I pick up on most verbal and nonverbal cues.', score: 3 },
      { option: 4, text: 'I\'m highly attuned to nuanced communication.', score: 4 },
      { option: 5, text: 'I perceive every subtle hint and unspoken message.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-soc-4',
    dimension: 'social_awareness',
    scenario: 'In conversations, you notice when:',
    responses: [
      { option: 1, text: 'Someone is clearly upset (obvious signs only).', score: 1 },
      { option: 2, text: 'People seem uncomfortable or bored.', score: 2 },
      { option: 3, text: 'There are underlying tensions or hidden agendas.', score: 3 },
      { option: 4, text: 'People\'s true feelings differ from their words.', score: 4 },
      { option: 5, text: 'Micro-expressions reveal deeper truths about others.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-soc-5',
    dimension: 'social_awareness',
    scenario: 'How accurately can you gauge the mood of a room?',
    responses: [
      { option: 1, text: 'I\'m usually clueless about group moods.', score: 1 },
      { option: 2, text: 'I can tell when people are clearly happy or upset.', score: 2 },
      { option: 3, text: 'I can read general group emotions.', score: 3 },
      { option: 4, text: 'I sense nuanced emotional undercurrents.', score: 4 },
      { option: 5, text: 'I deeply perceive the collective emotional state.', score: 5 }
    ],
    timeLimit: 30
  },

  // Communication (5 questions)
  {
    id: 'sq-com-1',
    dimension: 'communication',
    scenario: 'How would you describe your communication style?',
    responses: [
      { option: 1, text: 'Direct and often blunt, sometimes hurting feelings.', score: 1 },
      { option: 2, text: 'Generally straightforward but try to be kind.', score: 2 },
      { option: 3, text: 'Clear and considerate of others.', score: 3 },
      { option: 4, text: 'Adaptive - I tailor my message to the audience.', score: 4 },
      { option: 5, text: 'Exceptional - I connect deeply while being crystal clear.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-com-2',
    dimension: 'communication',
    scenario: 'When explaining complex ideas, you:',
    responses: [
      { option: 1, text: 'Often confuse people with jargon or disorganization.', score: 1 },
      { option: 2, text: 'Try my best but may lose people.', score: 2 },
      { option: 3, text: 'Can explain clearly with some effort.', score: 3 },
      { option: 4, text: 'Break down complex ideas effectively.', score: 4 },
      { option: 5, text: 'Make complex ideas accessible and engaging for anyone.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-com-3',
    dimension: 'communication',
    scenario: 'How do you handle difficult conversations?',
    responses: [
      { option: 1, text: 'Avoid them or handle them poorly.', score: 1 },
      { option: 2, text: 'Get through them but with tension.', score: 2 },
      { option: 3, text: 'Navigate them with care and openness.', score: 3 },
      { option: 4, text: 'Handle them professionally and constructively.', score: 4 },
      { option: 5, text: 'Transform them into opportunities for understanding.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-com-4',
    dimension: 'communication',
    scenario: 'How good are you at giving feedback?',
    responses: [
      { option: 1, text: 'I\'m harsh or avoid giving feedback.', score: 1 },
      { option: 2, text: 'I try but feedback is sometimes unhelpful.', score: 2 },
      { option: 3, text: 'I give balanced feedback.', score: 3 },
      { option: 4, text: 'I give constructive feedback that helps others grow.', score: 4 },
      { option: 5, text: 'I inspire others through transformative feedback.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-com-5',
    dimension: 'communication',
    scenario: 'How do you communicate under pressure?',
    responses: [
      { option: 1, text: 'I become unclear or shut down.', score: 1 },
      { option: 2, text: 'I struggle to express myself clearly.', score: 2 },
      { option: 3, text: 'I maintain clarity under most pressure.', score: 3 },
      { option: 4, text: 'I communicate effectively even in high-stress situations.', score: 4 },
      { option: 5, text: 'I\'m at my best - clear, calm, and compelling under pressure.', score: 5 }
    ],
    timeLimit: 30
  },

  // Empathy (5 questions)
  {
    id: 'sq-emp-1',
    dimension: 'empathy',
    scenario: 'When a friend shares their problems, you:',
    responses: [
      { option: 1, text: 'Feel uncomfortable and try to change the subject.', score: 1 },
      { option: 2, text: 'Listen but don\'t deeply engage.', score: 2 },
      { option: 3, text: 'Show genuine concern and try to help.', score: 3 },
      { option: 4, text: 'Deeply connect and provide meaningful support.', score: 4 },
      { option: 5, text: 'Create a safe space where they feel completely understood.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-emp-2',
    dimension: 'empathy',
    scenario: 'How easily can you see situations from others\' perspectives?',
    responses: [
      { option: 1, text: 'I struggle to see beyond my own view.', score: 1 },
      { option: 2, text: 'I can sometimes understand others\' viewpoints.', score: 2 },
      { option: 3, text: 'I can usually see multiple sides.', score: 3 },
      { option: 4, text: 'I deeply understand different perspectives.', score: 4 },
      { option: 5, text: 'I effortlessly inhabit others\' viewpoints.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-emp-3',
    dimension: 'empathy',
    scenario: 'When someone disagrees with you, you:',
    responses: [
      { option: 1, text: 'Become defensive and argumentative.', score: 1 },
      { option: 2, text: 'Defend your position firmly.', score: 2 },
      { option: 3, text: 'Consider their viewpoint respectfully.', score: 3 },
      { option: 4, text: 'Truly seek to understand their reasoning.', score: 4 },
      { option: 5, text: 'Engage in dialogue that enriches both perspectives.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-emp-4',
    dimension: 'empathy',
    scenario: 'How do you respond to emotional people?',
    responses: [
      { option: 1, text: 'I feel uncomfortable and may withdraw.', score: 1 },
      { option: 2, text: 'I try to calm them down quickly.', score: 2 },
      { option: 3, text: 'I acknowledge their feelings and listen.', score: 3 },
      { option: 4, text: 'I validate their emotions and help them process.', score: 4 },
      { option: 5, text: 'I compassionately connect and help them heal.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-emp-5',
    dimension: 'empathy',
    scenario: 'How well do you understand unspoken social dynamics?',
    responses: [
      { option: 1, text: 'I\'m often unaware of group dynamics.', score: 1 },
      { option: 2, text: 'I notice basic social interactions.', score: 2 },
      { option: 3, text: 'I understand most social nuances.', score: 3 },
      { option: 4, text: 'I deeply perceive complex social undercurrents.', score: 4 },
      { option: 5, text: 'I masterfully navigate intricate social landscapes.', score: 5 }
    ],
    timeLimit: 30
  },

  // Relationship Management (5 questions)
  {
    id: 'sq-rel-1',
    dimension: 'relationship',
    scenario: 'How would you describe your ability to build relationships?',
    responses: [
      { option: 1, text: 'I struggle to form new connections.', score: 1 },
      { option: 2, text: 'I can make connections but they stay superficial.', score: 2 },
      { option: 3, text: 'I build meaningful relationships over time.', score: 3 },
      { option: 4, text: 'I easily form deep and lasting bonds.', score: 4 },
      { option: 5, text: 'I effortlessly create profound, transformative connections.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-rel-2',
    dimension: 'relationship',
    scenario: 'How do you maintain long-term friendships?',
    responses: [
      { option: 1, text: 'I let friendships fade naturally.', score: 1 },
      { option: 2, text: 'I stay in touch sporadically.', score: 2 },
      { option: 3, text: 'I make effort to stay connected.', score: 3 },
      { option: 4, text: 'I actively nurture and invest in friendships.', score: 4 },
      { option: 5, text: 'I create deep bonds that withstand time and distance.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-rel-3',
    dimension: 'relationship',
    scenario: 'When a relationship has problems, you:',
    responses: [
      { option: 1, text: 'Avoid addressing issues or end the relationship.', score: 1 },
      { option: 2, text: 'Address issues with difficulty.', score: 2 },
      { option: 3, text: 'Work through problems with effort.', score: 3 },
      { option: 4, text: 'Proactively resolve conflicts and strengthen the bond.', score: 4 },
      { option: 5, text: 'Transform challenges into deeper intimacy and trust.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-rel-4',
    dimension: 'relationship',
    scenario: 'How good are you at networking?',
    responses: [
      { option: 1, text: 'I\'m very uncomfortable in networking situations.', score: 1 },
      { option: 2, text: 'I try but find it challenging.', score: 2 },
      { option: 3, text: 'I\'m reasonably effective at networking.', score: 3 },
      { option: 4, text: 'I excel at building professional connections.', score: 4 },
      { option: 5, text: 'I create genuine, lasting professional relationships.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-rel-5',
    dimension: 'relationship',
    scenario: 'How do you influence others\' decisions?',
    responses: [
      { option: 1, text: 'I struggle to persuade others.', score: 1 },
      { option: 2, text: 'I can sometimes convince people.', score: 2 },
      { option: 3, text: 'I can generally influence people\'s thinking.', score: 3 },
      { option: 4, text: 'I effectively inspire and guide others.', score: 4 },
      { option: 5, text: 'I empower others to make their own best decisions.', score: 5 }
    ],
    timeLimit: 30
  },

  // Conflict Resolution (5 questions)
  {
    id: 'sq-conf-1',
    dimension: 'conflict',
    scenario: 'When conflicts arise, you typically:',
    responses: [
      { option: 1, text: 'Avoid confrontation or escalate to arguments.', score: 1 },
      { option: 2, text: 'Engage but may say hurtful things.', score: 2 },
      { option: 3, text: 'Try to find middle ground.', score: 3 },
      { option: 4, text: 'Seek collaborative solutions.', score: 4 },
      { option: 5, text: 'Transform conflict into growth opportunities.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-conf-2',
    dimension: 'conflict',
    scenario: 'How do you handle criticism in relationships?',
    responses: [
      { option: 1, text: 'React defensively or with anger.', score: 1 },
      { option: 2, text: 'Accept it but may harbor resentment.', score: 2 },
      { option: 3, text: 'Consider it openly.', score: 3 },
      { option: 4, text: 'Appreciate constructive criticism.', score: 4 },
      { option: 5, text: 'Welcome criticism as a gift for growth.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-conf-3',
    dimension: 'conflict',
    scenario: 'When two others are in conflict, you:',
    responses: [
      { option: 1, text: 'Stay out of it completely.', score: 1 },
      { option: 2, text: 'Try to calm things down.', score: 2 },
      { option: 3, text: 'Help mediate when asked.', score: 3 },
      { option: 4, text: 'Actively help find common ground.', score: 4 },
      { option: 5, text: 'Masterfully facilitate understanding and resolution.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-conf-4',
    dimension: 'conflict',
    scenario: 'How do you respond when someone has wronged you?',
    responses: [
      { option: 1, text: 'Seek revenge or hold grudges forever.', score: 1 },
      { option: 2, text: 'Take time before considering forgiveness.', score: 2 },
      { option: 3, text: 'Eventually forgive but may remember the hurt.', score: 3 },
      { option: 4, text: 'Work towards forgiveness and reconciliation.', score: 4 },
      { option: 5, text: 'Let go and transform the hurt into understanding.', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-conf-5',
    dimension: 'conflict',
    scenario: 'How do you negotiate in challenging situations?',
    responses: [
      { option: 1, text: 'Give in or become aggressive.', score: 1 },
      { option: 2, text: 'Stand firm but may not reach good outcomes.', score: 2 },
      { option: 3, text: 'Aim for fair compromises.', score: 3 },
      { option: 4, text: 'Find win-win solutions.', score: 4 },
      { option: 5, text: 'Create exceptional outcomes that exceed expectations.', score: 5 }
    ],
    timeLimit: 30
  }
]

// Helper function to calculate Social SQ score
export function calculateSocialScore(answers: { questionId: string; selectedOption: number }[]): {
  totalScore: number
  percentage: number
  socialAwareness: number
  communication: number
  empathy: number
  relationship: number
  conflict: number
} {
  const questionMap = new Map(socialQuestions.map(q => [q.id, q]))
  
  const dimensionScores: Record<string, { total: number; count: number }> = {
    social_awareness: { total: 0, count: 0 },
    communication: { total: 0, count: 0 },
    empathy: { total: 0, count: 0 },
    relationship: { total: 0, count: 0 },
    conflict: { total: 0, count: 0 }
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

  const maxPossible = socialQuestions.length * 5
  const percentage = Math.round((totalScore / maxPossible) * 100)

  return {
    totalScore,
    percentage,
    socialAwareness: Math.round((dimensionScores.social_awareness.total / (dimensionScores.social_awareness.count * 5)) * 100) || 0,
    communication: Math.round((dimensionScores.communication.total / (dimensionScores.communication.count * 5)) * 100) || 0,
    empathy: Math.round((dimensionScores.empathy.total / (dimensionScores.empathy.count * 5)) * 100) || 0,
    relationship: Math.round((dimensionScores.relationship.total / (dimensionScores.relationship.count * 5)) * 100) || 0,
    conflict: Math.round((dimensionScores.conflict.total / (dimensionScores.conflict.count * 5)) * 100) || 0
  }
}
