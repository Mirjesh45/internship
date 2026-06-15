function add(a,b){
    console.log(a+b);
}
function sub(a,b){
    console.log(a-b);
}
function mul(a,b){
    console.log(a*b);

}
function div(a,b){
    if(b!=0){
        console.log(a/b);
    }else{
        console.log("the divider is zero");
    }
}
add(20,20);
sub(30,10);
mul(2,40);
div(20,0);