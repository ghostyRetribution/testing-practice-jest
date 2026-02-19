function reverseString(string) {
	const splitString = [...string];
	let reverseString = '';
	for(let i = splitString.length - 1; i >= 0; i--) {
		reverseString += splitString[i];
	}
	return reverseString;
}

export default reverseString;