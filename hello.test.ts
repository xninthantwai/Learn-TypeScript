import { sayHello, edit, select } from "./index"

test("Hello TypeScript Test", () => {
    expect(sayHello("TypeScript")).toBe("Hello TypeScript")
})


test("Check selection function with age 20", () => {
    expect(select(20)).toBe("My Age is 20");
});
