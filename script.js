const mode=document.getElementById("mode");
const root=document.documentElement;
mode.addEventListener("click",()=>{
    root.classList.toggle("dark");

})
const qrDatat=document.getElementById("qr-datat");

const dataOutput=document.getElementById("datat");
const dataBtn=document.getElementById("sub-datat");
dataBtn.addEventListener('click',()=>{
    const dataInput=qrDatat.value.trim();
    if (dataInput===""){
        dataOutput.innerHTML="<p>write something first, you can't make something out of NOTHING</p>"
    } else if (validator.isNumeric(dataInput, {no_symbols:true})){
        dataOutput.innerHTML="<p>Numeric Type!</p>"
    } else if (validator.matches(dataInput, /^[0-9A-Z $%*+\-./:]+$/)){
        dataOutput.innerHTML="<p>AlphaNumeric Type!</p>"
    } else if (validator.isAscii(dataInput)){
        dataOutput.innerHTML="<p>Binary/byte Type!</p>"

    } else {
        dataOutput.innerHTML="<p>hold up there, <i>this</i> is not getting encoded (or is it?)</p>"
    }
    
});

const modSize=document.getElementById("module-size");

const modOutput=document.getElementById("mod");
const modBtn=document.getElementById("sub-mod");
modBtn.addEventListener('click',()=>{
    const modInput=Number(modSize.value.trim());
    if(modInput>40){
        modOutput.innerHTML="<p>It has to be a number <i>below</i> 40</p>"
    } else{
        const v=(4 * modInput)+17;
        modOutput.innerHTML=`<p>Module size: ${v}</p>`
    }
})
var typeNumber = 0;
var errorCorrectionLevel = 'L';
var qr = qrcode(typeNumber, errorCorrectionLevel);
qr.addData('Never gonna give you uppp, never gonna let you downnn, never gonna run arounddd');
qr.make();
document.getElementById('placeHolder').innerHTML = qr.createSvgTag({scalable:true});

const enTxt=document.getElementById("en-txt");
const version=document.getElementById("version");
const ecl=document.getElementById("ecl");
const dt=document.getElementById("dt");
const create=document.getElementById("create");
const placeholder=document.getElementById("placeHolder");

create.addEventListener("click",()=>{
    enText=enTxt.value.trim();
    vers=Number(version.value.trim());
    ercl=ecl.value;
    dataT=dt.value;
    const qr=qrcode(vers, ercl);
    qr.addData(enText, dataT);
    qr.make();
    
    placeholder.innerHTML=qr.createSvgTag({scalable:true});



});

const grid=document.getElementById("grid")
const pattern=[[1,1,1,1,,0,1,1,1,1,0,0],[1,0,0,1,1,1,1,0,1,1,0],[1,0,0,1,0,1,1,1,0,0,1],
              [1,1,1,1,0,1,1,1,0,0,1],[1,1,1,0,1,1,1,1,1,1,1],[1,0,1,1,1,0,1,0,0,0,0],
              [0,1,1,1,1,0,0,1,1,1,0],[0,0,0,1,1,1,1,1,0,1,1],[1,1,1,1,0,1,1,0,1,1,1],
[1,0,1,1,0,0,1,0,1,0,1],[1,1,1,0,1,1,1,0,1,1,1]]

for (let rows=0; rows<11; rows++){
    for(let col=0; col<11; col++){
        let binary=pattern[rows][col];
        let cell=document.createElement("div");
        cell.dataset.rows=rows;
        cell.dataset.col=col;
        if(binary===1){
            cell.style.backgroundColor="var(--1)";
        } else {
            cell.style.backgroundColor="var(--0)";

        }
        grid.append(cell);
    }
}
function mask(maskType){
    const all=document.querySelectorAll("#grid div");
    all.forEach((cell)=>{
        const r=Number(cell.dataset.rows);
        const c=Number(cell.dataset.col);
        const og=pattern[r][c];
        let flip=false;
        let no=0;
        if (maskType===1){
            flip=(r+c) % 2 ===0;
            no=1;
        } else if (maskType===2){
            flip=r % 2 === 0;
            no=2;
        } else if (maskType===3){
            flip=(c) % 3 === 0;
            no=3;
        } else if (maskType===4){
            flip=(r+c) % 3 ===0;
            no=4;
        } else if(maskType===5){
            flip=(Math.floor(r / 2)+ Math.floor(c / 3))% 2 === 0;
            no=5;
        } else if(maskType===6){
            flip=((r * c) %2) + ((r * c) % 3)===0 ;
            no=6;
        }else if(maskType===7){
            flip=(((r * c) %2) + ((r * c) % 3)) % 2 === 0;
            no=7;
        } else if(maskType===8){
            flip=(((r + c) %2) + ((r * c) % 3)) % 2 ===0;
            no=8;
        };
        let final=og;
        if (flip===true){
            final=og^1;
        } else {
            final=og
        }
        if (final===1){
            cell.style.backgroundColor="var(--1)";
        } else {
            cell.style.backgroundColor="var(--0)";

        }
    })
};
function pen1(){
    let penalty1=0;
    const all1=document.querySelectorAll("#grid div");
    const newGrid=Array.from({length:11},()=>[]);
    let cellVal=0;
    all1.forEach((cell)=>{
        let r=Number(cell.dataset.rows);
        let c=Number(cell.dataset.col);
        if(cell.style.backgroundColor==="var(--1)"){
            
            cellVal=1;
            newGrid[r][c]=cellVal;
        } else{
            cellVal=0;
            newGrid[r][c]=cellVal;
        }
    });
    /*define function streak=check if prev color is same->add 1->if len >=5 add 3. apply for rows and columns */
    function streak(line){
        let total=0;
        let count=1;
        let prev=line[0];
        for (let newCell=1; newCell<11; newCell++){
            if (line[newCell]===prev){
                count+=1;
                if (count>5){
                    total+=1;
                } else if (count===5){
                    total+=3
                }
            } else{
                prev=line[newCell];
                count=1;
            };
        };
        return total;
    };
    
    for (let newRow=0; newRow<11; newRow++){
        penalty1+=streak(newGrid[newRow]);
    }
    for (let newCol=0; newCol<11; newCol++){
        let cc=newGrid.map(row=>row[newCol]);
        penalty1+=streak(cc);
    }
    return penalty1

};
function pen2(){
    let penalty2=0;
    const all1=document.querySelectorAll("#grid div");
    const newGrid=Array.from({length:11},()=>[]);
    let cellVal=0;
    all1.forEach((cell)=>{
        let r=Number(cell.dataset.rows);
        let c=Number(cell.dataset.col);
        if(cell.style.backgroundColor==="var(--1)"){
            
            cellVal=1;
            newGrid[r][c]=cellVal;
        } else{
            cellVal=0;
            newGrid[r][c]=cellVal;
        }
    });
    /*og coord (r,c). Then sq relative wld be  */
    function box(line){
        for (let newRow=0; newRow<10; newRow++){
            let row=line[newRow];
            let nextRow=line[newRow+1];
            for (let newCol=0; newCol<10; newCol++){
                let color=row[newCol];
                if (color===row[newCol+1]){
                    if (color===nextRow[newCol]){
                        if(color===nextRow[newCol+1]){
                            penalty2+=3
                        };
                    };
                };
            };
        };
        
    };
    console.table(newGrid);
    box(newGrid);
    return penalty2;
};
function pen3(){
    let penalty3=0;
    const all1=document.querySelectorAll("#grid div");
    const newGrid=Array.from({length:11},()=>[]);
    let cellVal=0;
    let dark=0;
    all1.forEach((cell)=>{
        let r=Number(cell.dataset.rows);
        let c=Number(cell.dataset.col);
        if(cell.style.backgroundColor==="var(--1)"){
            dark+=1;
            cellVal=1;
            newGrid[r][c]=cellVal;
        } else{
            cellVal=0;
            newGrid[r][c]=cellVal;
        }
    });
    const typeA="1,0,1,1,1,0,1,0,0,0,0";
    const typeB="0,0,0,0,1,0,1,1,1,0,1";
    function check(line){
        for (let x=0; x<=line.length - 11; x++){
            let trial=line.slice(x, x+11).join(",");
            if (trial === typeA || trial===typeB){
                penalty3+=40;
            }
        }
    }
    for (let newRow=0; newRow<11; newRow++){
        check(newGrid[newRow]);
    };
    for (let newCol=0; newCol<11; newCol++){
        let cc= newGrid.map(row=>row[newCol]);
        check(cc);
    };
    return penalty3;
}
function pen4(){
    let penalty4=0;
    const all1=document.querySelectorAll("#grid div");
    const newGrid=Array.from({length:11},()=>[]);
    let cellVal=0;
    let dark=0;
    all1.forEach((cell)=>{
        let r=Number(cell.dataset.rows);
        let c=Number(cell.dataset.col);
        if(cell.style.backgroundColor==="var(--1)"){
            dark+=1;
            cellVal=1;
            newGrid[r][c]=cellVal;
        } else{
            cellVal=0;
            newGrid[r][c]=cellVal;
        }
    });
    function four(){
        console.log(dark)
        let total=121;
        let percent=(dark / total) * 100;
        console.log(percent)
        let lmulti= (Math.floor(percent / 5)*5);
        let umulti=lmulti + 5;
        let umod=Math.abs(50 - umulti);
        let lmod=Math.abs(50 - lmulti);
        let lFinal=lmod / 5;
        let uFinal=umod / 5;
        if (lFinal<uFinal){
            let final=lFinal * 10;
            penalty4=final;
        } else {
            let final= uFinal * 10;
            penalty4=final;
        }

    }
    four();
    return penalty4;
};

const rbtn=document.querySelectorAll(".rbtn");
const rinfo=document.querySelectorAll("#mask-info div")
const fp1=document.getElementById("fp1");
const fp2=document.getElementById("fp2");
const fp3=document.getElementById("fp3");
const fp4=document.getElementById("fp4");
const fp5=document.getElementById("fp5");
rbtn.forEach((btn)=>{
    btn.addEventListener("click", ()=>{
        
        rinfo.forEach((div)=>{div.classList.remove("active")});

        rbtn.forEach((btn)=>{btn.classList.remove("active")});
        let val=Number(btn.dataset.mask);
        mask(val);
        const r=document.getElementById("r" + val);
        btn.classList.add("active");
        if (r) {
            r.classList.add("active")
        }
        fp1.textContent=`Score: ${pen1()}`;
        fp2.textContent=`Score: ${pen2()}`;
        fp3.textContent=`Score: ${pen3()}`;
        fp4.textContent=`Score: ${pen4()}`;
        /*console.log(pen2());*/
        console.log(pen4());
        let final=Number(pen1())+Number(pen2())+Number(pen4());
        fp5.textContent=`Score: ${final}`;
        
        
    });
});
const guess=document.getElementById("guess-box");
const howmuch=document.getElementById("howmuch");
const mssg=document.getElementById("mssg");
howmuch.addEventListener("click",()=>{
    const guessVal=Number(guess.value.trim());
    if (guessVal===72){
        mssg.textContent="..I do NOT trust you. No cheating was implied!";
    } else if (guessVal<=0) {
        mssg.textContent=`You are completely right, I did type it ${guessVal} times!`;

    } else if (guessVal>=100 && guessVal<1000) {
        mssg.textContent="NOO that's too many";

    } else if (guessVal>=1000) {
        mssg.textContent="Now you're just mocking me";

    } else if(guessVal>=65 && guessVal<72 || guessVal>=73 && guessVal<80){
        mssg.textContent="Twinkle twinkle little star, you are close but still so far.";

    }else {
        mssg.textContent="you're not very good at guessing, are you? I could tell";
    }
})