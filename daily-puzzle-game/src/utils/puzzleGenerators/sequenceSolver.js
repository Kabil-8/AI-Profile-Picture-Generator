export const generateSequence = (seed, difficulty) => {
  const sequenceTypes = [
    'arithmetic',
    'geometric',
    'fibonacci',
    'square',
    'prime'
  ]
  
  const type = sequenceTypes[Math.floor(Math.random() * sequenceTypes.length)]
  const length = difficulty === 'easy' ? 4 : difficulty === 'medium' ? 5 : 6
  
  const { sequence, rule, next } = generateSequenceByType(type, length, difficulty)
  
  return {
    type,
    sequence,
    rule,
    next,
    options: generateNextOptions(next, difficulty),
    hint: `This is a ${type} sequence`,
    explanation: getSequenceExplanation(type, rule)
  }
}

const generateSequenceByType = (type, length, difficulty) => {
  let sequence = []
  let rule = ''
  let next = 0
  let start = difficulty === 'easy' ? 1 : difficulty === 'medium' ? 2 : 3
  
  switch(type) {
    case 'arithmetic':
      const diff = Math.floor(Math.random() * 3) + 2 // 2, 3, or 4
      sequence = Array(length).fill().map((_, i) => (i + start) * diff)
      rule = `Add ${diff} each time`
      next = sequence[length - 1] + diff
      break
      
    case 'geometric':
      const ratio = Math.floor(Math.random() * 2) + 2 // 2 or 3
      sequence = Array(length).fill().map((_, i) => Math.pow(ratio, i + 1))
      rule = `Multiply by ${ratio} each time`
      next = sequence[length - 1] * ratio
      break
      
    case 'fibonacci':
      sequence = [1, 1]
      for (let i = 2; i < length; i++) {
        sequence[i] = sequence[i-1] + sequence[i-2]
      }
      rule = 'Each term is the sum of previous two'
      next = sequence[length-1] + sequence[length-2]
      break
      
    case 'square':
      sequence = Array(length).fill().map((_, i) => Math.pow(i + 2, 2))
      rule = 'Square numbers: n²'
      next = Math.pow(length + 2, 2)
      break
      
    case 'prime':
      sequence = generatePrimes(length, 2)
      rule = 'Prime numbers'
      next = getNextPrime(sequence[length - 1])
      break
  }
  
  return { sequence, rule, next }
}

const generatePrimes = (count, start) => {
  const primes = []
  let num = start
  while (primes.length < count) {
    if (isPrime(num)) primes.push(num)
    num++
  }
  return primes
}

const isPrime = (num) => {
  if (num < 2) return false
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false
  }
  return true
}

const getNextPrime = (num) => {
  let next = num + 1
  while (!isPrime(next)) next++
  return next
}

const generateNextOptions = (correct, difficulty) => {
  const options = [correct]
  const range = difficulty === 'easy' ? 5 : difficulty === 'medium' ? 10 : 20
  
  while (options.length < 4) {
    const offset = Math.floor(Math.random() * range) + 1
    const wrong = Math.random() > 0.5 ? correct + offset : correct - offset
    if (!options.includes(wrong) && wrong > 0) {
      options.push(wrong)
    }
  }
  
  return shuffleArray(options)
}

const shuffleArray = (array) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[array[i], array[j]] = [array[j], array[i]]
  }
  return array
}

const getSequenceExplanation = (type, rule) => {
  const explanations = {
    arithmetic: 'In an arithmetic sequence, each term is obtained by adding a constant difference.',
    geometric: 'In a geometric sequence, each term is obtained by multiplying by a constant ratio.',
    fibonacci: 'Each term is the sum of the two preceding terms.',
    square: 'Square numbers are obtained by squaring consecutive integers.',
    prime: 'Prime numbers are numbers greater than 1 with no divisors other than 1 and themselves.'
  }
  
  return explanations[type] || `The rule is: ${rule}`
}