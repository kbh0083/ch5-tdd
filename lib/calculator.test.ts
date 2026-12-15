import { add } from "./calculator";

test("add는 두 수를 더한다", () => {
  expect(add(1, 2)).toBe(3);
});
