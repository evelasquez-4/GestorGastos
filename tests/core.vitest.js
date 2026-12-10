import {test,expect} from 'vitest';import {cents} from '../js/domain/finance.js';test('centavos',()=>expect(cents('0.10')+cents('0.20')).toBe(30));
