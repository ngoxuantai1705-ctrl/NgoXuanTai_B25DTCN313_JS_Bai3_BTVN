//vòng lặp for

for (let index = 0; index <=10; index++) {
    //phan than: de xu li logic
   console.log("Hello");
    
}
//cu phap viet tawt cua vong lap for

let i=1;
for(;i<=10;){
    console.log("Vi tri thu ",i);
    i++;
    
}

//vong lap while
let num = 1;
while (num<=10) {
    console.log("num=", num);
    num++;
    
}
//yeu cau nguoi dung nhap mat khau cho den khi dung thi dung chuong trinh
let passWord = "";

while (passWord= "12345") {
    passWord = prompt("Nhap mat khau vao")
    
    
}
console.log("dang nhap thanh cong");

//yeu cau ng dung nhap vao 1 so cho den khi so do la so nguyen duong
let number="";
while (number <=0) {
    number=prompt("Nhap so ")
}
console.log("So vua nhap la ",number);

//vong lap do-while
let firstNumber=11;
do {
    console.log(firstNumber);
    firstNumber++;
    
} while (firstNumber<=10);

//yeu cau nhap mk, its nhat 1 lan,toi da 3 lan
let pass ="";
let count=0;
//logic thuc hien
//1. lay mk tu nguoi dung
//2. kiem tra
//3. ddungs thi in ra
//4. sai thi tawng count
//5.neu count =3 thi in ra tb nhap toi da

do {
    pass = prompt("nhap mk");
    if(pass!=="120207"){
        count++;
        if(count=3){
            console.log("Nhap qua so lan");
            break;
        }
    }else{
        console.log("dang nhap  thanh con");
        
    }
    
} while (pass != "120207" && count <=3);

//vong lap long nhau
//vd: in ra bang cua chuong
//xac dinh bang cuu chuong
for(leti =1; i<=10; i++){
    console.log("bang cuu chuong :",i);

    for(let j=1;j<=10;j++){
        console.log(i+ "x" + j + "=" ,i*j);
    }
}

