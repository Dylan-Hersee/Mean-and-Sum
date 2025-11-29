var number=[]
function Count(){
    for(i=0;i<5;i++){
        input=prompt("Enter Number")
        number.push(Number(input))
    }
   let sum = number.reduce((a, b) => a + b, 0);
    let mean = sum / number.length;
    console.log("Sum:", sum);
    console.log("Mean:", mean);

    document.getElementById("sum").innerHTML = "Sum: " + sum;
    document.getElementById("mean").innerHTML = "Mean: " + mean;
}
