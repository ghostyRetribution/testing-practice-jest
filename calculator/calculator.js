const calculator =  {
	addition(a, b) {
		return a + b;
	},

	substraction(a, b) {
		if (b > a) [a, b] = [b, a];
		return a - b;
	},

	multiplication(a, b) {
		return a * b;
	}, 

	dividation(a, b) {
		if (b > a) [a, b] = [b, a];
		return a / b;
	}
};

export default calculator;
