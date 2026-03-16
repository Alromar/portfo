(way=0), move, (car=0), (leg=document.documentElement
    .scrollWidth);
function start(){
    car++;
    if(car>1){
        clearInterval(move);
    }

   move=setInterval(run,80);

   function run(){
    if(way==1050){
       clearInterval(move);
       way=0;
       car=0;
    }else{
        way += 15;
        let start = document.getElementById("car");
        start.style.marginLeft = way + "px";
    }
  }
}

function stop(){
    clearInterval(move);
    }