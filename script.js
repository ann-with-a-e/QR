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