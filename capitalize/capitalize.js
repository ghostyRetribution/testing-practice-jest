function capitalize(string) {
	const splitLetters = string.split('');
	const capitalLetter = splitLetters[0].toUpperCase();
	const restOfTheWord = splitLetters.splice(1).join('');
	const capitalized = capitalLetter + restOfTheWord;
	return capitalized;
}

export default capitalize;