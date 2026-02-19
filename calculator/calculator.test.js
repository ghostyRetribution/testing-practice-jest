import { test, expect } from '@jest/globals';
import calculator from './calculator';

test('addition', () => {
	expect(calculator.addition(1, 2)).toBe(3);
});

test('substraction', () => {
	expect(calculator.substraction(10, 5)).toBe(5);
});

test('substraction', () => {
	expect(calculator.substraction(10, 30)).toBe(20);
});


test('multiplication', () => {
	expect(calculator.multiplication(3, 2)).toBe(6);
});

test('dividation', () => {
	expect(calculator.dividation(100, 10)).toBe(10);
});

test('dividation', () => {
	expect(calculator.dividation(20, 60)).toBe(3);
});