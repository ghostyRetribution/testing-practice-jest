import { test, expect } from '@jest/globals';
import reverseString from './reverseString';

test('reverseString', () => {
	expect(reverseString('hello')).toBe('olleh');
});

test('reverseString', () => {
	expect(reverseString('Hello')).toBe('olleH');
});

test('reverseString', () => {
	expect(reverseString('meow')).toBe('woem');
});

test('reverseString', () => {
	expect(reverseString('javascript')).toBe('tpircsavaj');
});