function  createCounter (init){
    let current = init;
    return{
        increment : function(){
            current += 1;
            return current;
        },
        decrement : function(){
            current -= 1;
            return current;
        },
        reset : function(){
            current = init;
            return current;
        }
    };
}
//Example 1:
const counter = createCounter(5);
console.log(counter.increment());
console.log(counter.reset());
console.log(counter.decrement());

//Example 2:
const counter2 = createCounter(0);
console.log(counter2.increment()); 
console.log(counter2.increment()); 
console.log(counter2.decrement()); 
console.log(counter2.reset());     
console.log(counter2.reset());     