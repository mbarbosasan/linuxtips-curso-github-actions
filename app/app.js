const randomNumbers = Array.from({ length: 10 }).reduce((acc, item) => {
  console.log(Math.random().toFixed(2));
  return (acc += Math.random().toFixed(2) + acc);
}, 0);

// console.log(randomNumbers);
