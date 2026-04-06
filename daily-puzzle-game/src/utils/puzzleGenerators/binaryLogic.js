export const generateBinaryLogic = (seed, difficulty) => {
  const gateTypes = ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR']
  const complexity = difficulty === 'easy' ? 2 : difficulty === 'medium' ? 3 : 4
  
  const circuit = generateCircuit(gateTypes, complexity)
  const inputs = generateInputs(complexity)
  const outputs = calculateOutputs(circuit, inputs)
  
  return {
    circuit,
    inputs,
    outputs,
    questions: generateQuestions(circuit, inputs, outputs, difficulty),
    truthTable: generateTruthTable(circuit)
  }
}

const generateCircuit = (gateTypes, complexity) => {
  const circuit = []
  for (let i = 0; i < complexity; i++) {
    circuit.push({
      id: `gate_${i + 1}`,
      gate: gateTypes[Math.floor(Math.random() * gateTypes.length)],
      inputs: i === 0 
        ? ['A', 'B']
        : [`gate_${i}`, Math.random() > 0.5 ? 'A' : 'B']
    })
  }
  return circuit
}

const generateInputs = (complexity) => {
  const inputs = []
  const combinations = Math.pow(2, Math.min(complexity, 3))
  
  for (let i = 0; i < combinations; i++) {
    inputs.push({
      id: `input_${i + 1}`,
      A: (i >> 0) & 1,
      B: (i >> 1) & 1
    })
  }
  return inputs
}

const calculateOutputs = (circuit, inputs) => {
  return inputs.map(input => {
    const gateOutputs = {}
    
    circuit.forEach((gate, index) => {
      const inputValues = gate.inputs.map(inp => {
        if (inp === 'A') return input.A
        if (inp === 'B') return input.B
        return gateOutputs[inp]
      })
      
      gateOutputs[gate.id] = evaluateGate(gate.gate, inputValues)
    })
    
    return {
      input,
      outputs: gateOutputs,
      final: gateOutputs[`gate_${circuit.length}`]
    }
  })
}

const evaluateGate = (gate, inputs) => {
  switch(gate) {
    case 'AND': return inputs.every(Boolean) ? 1 : 0
    case 'OR': return inputs.some(Boolean) ? 1 : 0
    case 'NOT': return inputs[0] ? 0 : 1
    case 'NAND': return inputs.every(Boolean) ? 0 : 1
    case 'NOR': return inputs.some(Boolean) ? 0 : 1
    case 'XOR': return inputs.reduce((a, b) => a ^ b, 0)
    default: return 0
  }
}

const generateQuestions = (circuit, inputs, outputs, difficulty) => {
  const questions = []
  
  questions.push({
    id: 'q1',
    text: 'What is the final output when A=1, B=0?',
    answer: outputs.find(o => o.input.A === 1 && o.input.B === 0)?.final || 0,
    type: 'basic'
  })
  
  questions.push({
    id: 'q2',
    text: `What type of gate is ${circuit[0]?.id}?`,
    answer: circuit[0]?.gate || 'AND',
    type: 'basic'
  })
  
  if (difficulty !== 'easy') {
    questions.push({
      id: 'q3',
      text: 'For which input combination is the output 1?',
      answer: outputs.filter(o => o.final === 1).map(o => `A=${o.input.A},B=${o.input.B}`).join(' or '),
      type: 'intermediate'
    })
  }
  
  if (difficulty === 'hard') {
    questions.push({
      id: 'q4',
      text: 'Create a truth table for this circuit',
      answer: generateTruthTable(circuit),
      type: 'advanced'
    })
  }
  
  return questions
}

const generateTruthTable = (circuit) => {
  const truthTable = []
  
  for (let a = 0; a <= 1; a++) {
    for (let b = 0; b <= 1; b++) {
      const input = { A: a, B: b }
      const gateOutputs = {}
      
      circuit.forEach((gate, index) => {
        const inputValues = gate.inputs.map(inp => {
          if (inp === 'A') return a
          if (inp === 'B') return b
          return gateOutputs[inp]
        })
        
        gateOutputs[gate.id] = evaluateGate(gate.gate, inputValues)
      })
      
      truthTable.push({
        A: a,
        B: b,
        ...gateOutputs,
        output: gateOutputs[`gate_${circuit.length}`]
      })
    }
  }
  
  return truthTable
}