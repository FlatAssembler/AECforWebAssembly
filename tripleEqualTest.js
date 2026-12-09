const fs = require("fs");
const buffer = fs.readFileSync("tripleEqualTest.wasm");
WebAssembly.instantiate(buffer).then((results) => {
  const exports = results.instance.exports;
  if (exports.test1() == 1) {
    process.exitCode = 0;
    console.log("Triple Equal Test succeeded!");
  } else {
    process.exitCode = 1;
    console.log("Triple Equal Test failed!");
  }
});
