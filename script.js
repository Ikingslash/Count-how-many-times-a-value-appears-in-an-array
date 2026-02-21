function countDuplicates() {
  let numbers = [1, 3, 4, 9, 3, 1];
  let counts = {}; // object to store counts

  for (let number of numbers) {
    if (counts[number]) {
      counts[number]++; // increment if already exists
    } else {
      counts[number] = 1; // first time seen
    }
  }

  console.log(counts);
}

countDuplicates();
