let a = 4;
let pi = Math.PI;
let step = pi/8;
let x = -pi;
let y=0;
while(x < pi){
    y = a * Math.cos(x);
    x+=step;
}
console.log("x = " +x+ "y = " +y);
