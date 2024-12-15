import { createRequire } from 'module';
const require = createRequire(import.meta.url);
import calc from '../stack.js'

var assert = require('assert')

describe('basic postfix expression',()=>{
    var ans = calc.stackOperation("100 200 + 2 / 5 * 7 +")
    assert.equal(ans,797)
})