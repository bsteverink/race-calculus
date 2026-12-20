function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function makeProblem() {
  const tables = Math.random() < 0.5;
  if (tables) {
    const a = rand(1, 10);
    const b = rand(1, 10);
    return {
      prompt: `${a} × ${b}`,
      answer: a * b,
      kind: "tafel",
    };
  }

  const plus = Math.random() < 0.5;
  const a = rand(1, 20);
  const b = rand(1, 20);
  if (plus) {
    return {
      prompt: `${a} + ${b}`,
      answer: a + b,
      kind: "plus",
    };
  }

  const high = Math.max(a, b);
  const low = Math.min(a, b);
  return {
    prompt: `${high} − ${low}`,
    answer: high - low,
    kind: "min",
  };
}
