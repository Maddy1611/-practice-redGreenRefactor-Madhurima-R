
// Importing the countvowels function from the countvowels.js file
const countvowels = require("./countvowels");

/*RED PHASE - THE TEST FAILED BECAUSE FUNCTION WAS NOT DEFINED
describe("countvowels",() =>{
    test("failing test case: count vowels in hello", () =>{
        expect(countvowels("hello")).toBe(2);
    })
})*/

// GREEN AND REFACTOR PHASE:

describe("countvowels",() => {

    test("Positive test case: count vowels in hello", () =>{
        expect(countvowels("hello")).toBe(2);
    })

    test("Negative test case: return 0 if no vowels", () =>{
        expect(countvowels("fry")).toBe(0);
    });

    test("Negative test case: returns 0 for an empty string", () =>{
    expect(countvowels("")).toBe(0);
    })

    test("Edge case: handles upper and lower cases together", () =>{
    expect(countvowels("HeLLO")).toBe(2);
    });

});
