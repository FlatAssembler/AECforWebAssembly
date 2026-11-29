const fs=require('fs');
const bytes=fs.readFileSync("gray.wasm");
WebAssembly.instantiate(bytes).then((instance)=>{
	const convertDecimalToBinaryAndGray = instance.instance.exports.convertDecimalToBinaryAndGray;
	const memory = instance.instance.exports.memory;
	const dataProvider = [
	{input: 8,
	 expectedOutput: "8_(10)=1000_(2)=1100_(Gray)"},
		{input: 10,
			expectedOutput: "10_(10)=1010_(2)=1111_(Gray)"},
		{input: 15,
			expectedOutput: "15_(10)=1111_(2)=1000_(Gray)"}
	];
	for (obj of dataProvider) {
		let pointer = convertDecimalToBinaryAndGray(obj.input);
		let output = "";
		let arr = new Uint8Array(memory.buffer);
		while (arr[pointer])
			output += String.fromCharCode(arr[pointer++]);
		if (output!=obj.expectedOutput) {
			console.log("The test "+obj.input+" failed!");
			process.exit(1);
		}
	}
	console.log("All the tests passed!");
});
