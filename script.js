function loop(){
 const gp=navigator.getGamepads()[0];
 if(!gp)return requestAnimationFrame(loop);
 const btn=(id,i)=>{document.getElementById(id).classList.toggle("active",gp.buttons[i].pressed);};
 btn("a",0);btn("b",1);btn("x",2);btn("y",3);
 document.getElementById("lt").style.opacity=gp.buttons[6].value;
 document.getElementById("rt").style.opacity=gp.buttons[7].value;
 const move=(id,x,y)=>{document.getElementById(id).style.transform=`translate(${x*20}px,${y*20}px)`;};
 move("ls",gp.axes[0],gp.axes[1]);
 move("rs",gp.axes[2],gp.axes[3]);
 requestAnimationFrame(loop);
}
loop();
