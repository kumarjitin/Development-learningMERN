// write your JS code here
function calculator(x,y,operator){
    return operator(x,y);
}
function add(x,y){
    return x+y;
}
function sub(x,y){
    return x-y;
}
function mul(x,y){
    return x*y;
}
function div(x,y){
    if(y===0){
        return "Can't divide by zero";
    }
    return x/y;
}
calculator(10,5, add);
calculator(10,5, sub);
calculator(10.5, mul);
calculator(10,5,div);
calculator(10,0, div);