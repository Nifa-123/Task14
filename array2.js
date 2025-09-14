// Input: [2, 4, 6]
// Output:
// Even number: 2
// Even number: 4
// Even number: 6

let input = [2, 4, 6];
let output = [];
input.forEach((eachelement) => {
  if (eachelement % 2 == 0) {
    console.log(`Even number = ${eachelement}`);
  }
});
