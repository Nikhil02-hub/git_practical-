 let f=require('fs');
let path=__dirname +'a.txt';
fs.writeFile(path,"learing fs module writefile",(err)=>{
    if(err)
        console.log(err)
    else
        console.log("done succesfully..")
})