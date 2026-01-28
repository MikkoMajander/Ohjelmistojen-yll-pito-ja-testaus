const assert = require('chai').assert;
const div = require('../mylib').div;

// const app = require('../mylib');

describe('Div Test', function(){
    it('div should throw an error if second input is 0', function(){
        assert.throws(() => div(6, 0), "Can't divide by zero");
    });
});