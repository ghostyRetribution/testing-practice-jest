function analyzeArray(array) {
	function calculateMax() {
		let max = [0];
		for(let i = 0; i < array.length; i++) {
			max = max > array[i] ? max : array[i];
		}
		return max;
  	}
  
	function calculateMin() {
		let min = array[0];
		for(let i = 0; i < array.length; i++) {
			min = min < array[i] ? min : array[i];
		}
		return min;
	}
  
	return {
		average: array.reduce((prev, next) => prev + next) / array.length,	
		max: calculateMax(),
		min: calculateMin(),
		length: array.length
	};
}

export default analyzeArray;