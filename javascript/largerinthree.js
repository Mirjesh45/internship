let a=Number(prompt("Enter the Number: "));
let b=Number(prompt("Enter the Number: "));
let c=Number(prompt("Enter the Number: "));
if(a>c && a>b){
    console.log("the largest number is",a);
}else if(b>a && b>c){
    console.log("the largest number is",b);
}else if(c>a && c>b){
    console.log("the largest number is",c);
}else{
    console.log("the largest numbers are equal");
}