let boxes=document.querySelectorAll(".box")//accessing all the boxes
let resetbttn=document.querySelector("#reset-bttn")//accessing the reset button
let turn=1 //if it is 1 then X will be printed in the box if it is 0 O will be printed in the box
let mssg=document.querySelector("#mssg-display")//accessing the display div
const winPatterns=[//it stores the win patterns that is what indexes needs to be matched
                   [0,1,2],
                   [0,3,6],
                   [0,4,8],
                   [1,4,7],
                   [2,5,8],
                   [2,4,6],
                   [3,4,5],
                   [6,7,8]]
const resetGame=()=>{//this function will be used to reset the game when the game is over
    turn=1;//setting to default values
    boxes.forEach((box)=>{
        box.innerText=""//setting all the boxes to their default
        box.disabled=false
    })
    mssg.innerText=""//setting the mssg to its default that is no message
}
resetbttn.addEventListener("click",resetGame)//when you click on the reset button the game gets reseted by calling the resetGame fn
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{//whenever a box is clicked the following things happen
        if(turn===1){
        box.innerText="X";    
        turn=0;
        }
        else{
             box.innerText="O";
             turn=1;
        }
    box.disabled=true;//disabling the box so that its content cannot be changed once X or O is selected

    let winner=checkWinner();//storing the output of checkWinner fn
        if(winner==="X" || winner==="O"){
        mssg.innerText=`${winner} waala player jeet gaya`
        disableAllBoxes();//once the winner is found we disable all the boxes
    }
    else if(isDraw()===true){
        mssg.innerText="Koi Nahi Jeeta!"
    }
    })
}) 
  const checkWinner=()=>{
    for(let pattern of winPatterns){
        let pos1val=boxes[pattern[0]].innerText//checking whether its a X or O at the box whose position is pattren[0]
        let pos2val=boxes[pattern[1]].innerText//checking whether its a X or O at the box whose position is pattren[1]
        let pos3val=boxes[pattern[2]].innerText//checking whether its a X or O at the box whose position is pattren[2]
        if(pos1val !="" && pos2val !="" && pos3val !=""){//agar tino empty hoga to tino same hoga matlab game aage hi nahi badh paayega
           if(pos1val===pos2val && pos1val===pos3val)
            return pos1val;
        
        }
    }
    return null;
  }
  const disableAllBoxes=()=>{
    boxes.forEach((box)=>{//disabling all the boxes using loop
       box.disabled=true
    })
  }
  const everyBoxisFilled=()=>{//this fn checks if all the boxes are filled or not
for (let box of boxes) {
  if (box.innerText === "") return false;
}
return true;
  }
  const isDraw=()=>{
    if(everyBoxisFilled()===true && !checkWinner())//if checkwinner returns null and all the boxes are filled it means game is a draw
        return true
    else return false
  }