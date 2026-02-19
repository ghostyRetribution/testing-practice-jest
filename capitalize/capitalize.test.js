import { test, expect} from '@jest/globals';
import capitalize from './capitalize';

test('capitalize the first letter of a string', () => {
	expect(capitalize('hello')).toBe('Hello');
});
test('capitalize the first letter of a string', () => {
	expect(capitalize('meow')).toBe('Meow');
});
test('capitalize the first letter of a string', () => {
	expect(capitalize('hugs')).toBe('Hugs');
});