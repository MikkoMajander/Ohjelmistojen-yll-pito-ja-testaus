const assert = require('chai').assert;
const add = require('../mylib').add;
const sub = require('../mylib').sub;
const mul = require('../mylib').mul;
const div = require('../mylib').div;

// const app = require('../mylib');

describe('Mul Test', function(){
    it('mul should return type number', function(){
        assert.typeOf(mul(3, 3), 'number');
    });
});