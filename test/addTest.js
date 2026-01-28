const assert = require('chai').assert;
const add = require('../mylib').add;

// const app = require('../mylib');

describe('Add Test', function(){
    it('add should have a result higher than 5', function(){
        assert.isAbove(add(5, 1), 5);
    });
});