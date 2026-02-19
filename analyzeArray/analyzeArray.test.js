import { test, expect } from '@jest/globals';
import analyzeArray from './analyzeArray';


test('analyze array', () => {
	expect(analyzeArray([1,8,3,4,2,6])).toStrictEqual({
		average: 4,
		max: 8,
		min: 1,
		length: 6
	});
});