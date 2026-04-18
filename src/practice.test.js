import { capitalize } from "./practice";
import { reverseString } from "./practice";
import { calculator } from "./practice";
import { analyzeArray } from "./practice";

test('return capital', () => {
    expect(capitalize('nairobi')).toBe('Nairobi')
})

test('reverse word', () => {
    expect(reverseString('hello')).toBe('olleh')
})

test('multiply numbers', () => {
    expect(calculator.multiply(6, 4)).toBe(24)
})

test('analyzed array', () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({ average: 4, min: 1, max: 8, length: 6 })
})