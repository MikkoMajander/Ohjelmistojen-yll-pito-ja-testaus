const assert = require('chai').assert;
const sub = require('../mylib').sub;

// const app = require('../mylib');

describe('Sub Test', function(){
    before(function() {
        result = sub(5, 2);
    });

    it('sub should subtract the two numbers correctly', function(){
        assert.equal(result, 3);
    });

    after(function() {
        result = sub(5, 1);
    });
});
