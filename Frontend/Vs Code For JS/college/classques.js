let arr = [12, 12, 354, 6, 2, 6, 2, 2];
let duplicates = [];

for (let i = 0; i < arr.length; i++) {
  for (let j = i + 1; j < arr.length; j++) {  // start from i+1 to avoid repeat
    if (arr[i] === arr[j]) {
      if (!duplicates.includes(arr[i])) {      // avoid printing the same duplicate multiple times
        duplicates.push(arr[i]);
      }
    }
  }
}

console.log("Duplicates:", duplicates);
