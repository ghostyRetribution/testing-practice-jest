function caesarCipher(string, shiftValue) {
	const alphabet = [...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'];
	const splitString = [...string];
	
	const letterIndex = splitString.map(string => alphabet.findIndex(letter => letter === string));
	return letterIndex.map(letter => alphabet[letter + shiftValue]).join('');
}

console.log(caesarCipher('heLLo, World!', 3));