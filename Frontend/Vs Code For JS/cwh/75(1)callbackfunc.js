console.log("Harry is a hacker")//run 1
console.log("Rohan is a hecker")//run 2


setTimeout(() => {//delayed run 4 assynchronus feature
    console.log("I am inside settimeout")
}, 0);

setTimeout(() => {
    console.log("I am inside settimeout 2")
}, 0);

console.log("The End")//run 3

const fn = () => {
  console.log("Nothing")
}

const callback = (arg, fn) => {
    console.log(arg)
    fn()
}
 //anfn to create arrow function name(params) { } 
 // using react extension

const loadScript = (src, callback) => {
    let sc = document.createElement("script");
    sc.src = src;
    sc.onload = callback("Harry", fn);
    document.head.append(sc)
}

//func to hum variable ki tarah pass karr sakte haii, aur baad mein bhii call karr sakte haii

loadScript("https://cdnjs.cloudflare.com/ajax/libs/prism/9000.0.1/prism.min.js", callback )