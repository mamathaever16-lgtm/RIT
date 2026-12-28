describe('All Suite',()=>{
 
    it('Test Case 1',()=>{
        console.log('Amazon login....');
    })
    it('Test Case 2',()=>{
        console.log('Page logout');
    })
    before('open chrome and goto url',()=>{
        console.log('open chrome and navigate Amazon url');
    })
    after('close chrome',()=>{
        console.log('close chrome');
    })
    beforeEach('Before test',()=>{
        console.log('Take screenshot before each test case Execution');
    })  
    afterEach('After test',()=>{
        console.log('Take screenshot after each test case Execution');    
    })

})