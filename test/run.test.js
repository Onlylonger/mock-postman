import { Runner } from "../src/runner/Runner";
import { expect, test } from "vitest";
import BasicJson from "../fixtures/basic.json";

test(`demo`, () => {
  const runner = new Runner();
  runner.run(BasicJson, {}, (err, run) => {
    // console.log("run");
    run.start({
      assertion() {},
      start() {},
      beforeIteration() {},
    });
  });
  //   console.log(BasicJson);
  expect(true).toBe(true);
  //   expect(formatUrlByParameterGroupV2(item.url)).toBe(item.url);
});
