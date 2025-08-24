const Lines = document.querySelectorAll('.Board div'),
      Img = document.querySelectorAll('.Board img'),
      Move = document.querySelector('.Move'),
      WinGame = document.querySelector('.WinGame'),
      MovesInWin = document.querySelector('.Moves'),
      TimerSpan = document.querySelector('.Timer-Num'),
      FinalTime = document.querySelector('.FinalTime'),
      Stars = document.querySelector('.Stars');
let moves = 0;
let moveinrow = 0;
var Tmp;
var InTimeOut = false;
let WinStatue = 0;
let Time = [0, 0];
var Arr = [0, 0, 0, 0, 0, 0, 0, 0];
function Random(Max, Min){
    return(Math.floor(Math.random() * (Max - Min + 1) + Min))
}

function Timer(){
    var Timering = setInterval(() => {
        Time[1]++;
        if(Time[1] == 60){
            Time[0]++;
            Time[1] = 0;
            TimerSpan.innerHTML = `${Time[0]}m:${Time[1]}s`
        }
        else{
            TimerSpan.innerHTML = `${Time[0]}m:${Time[1]}s`;
        }
    }, 1000);
    
    Timering;
}

function SetPosition(){
    for(let i = 0; i < 16; i++){
        var NumberRandom = Random(8, 1);
        Arr[NumberRandom-1]++;
        if(Arr[NumberRandom-1] == 1 || Arr[NumberRandom-1] == 2){
            Img[i].src = 'Images/Flash Cards/' + NumberRandom + '.png';
        }
        else{
            i--;
        }

        
    }
}

function ShowImage(num){
    if(InTimeOut == false){
        if(moves == 0){
            Timer()
        }
        if(Img[num].style.display == '' || Img[num].style.display == 'none'){
            moves++;
            moveinrow++;
            Move.innerHTML = moves;
            Img[num].style.display = 'block';
            Lines[num].style.padding = '0px';
            if(moveinrow == 1){
                Tmp = num;
            }
            if(moveinrow == 2){
                moveinrow = 0;
                if(Img[Tmp].src == Img[num].src){
                    Lines[Tmp].style.background = '#39d';
                    Lines[num].style.background = '#39d';
                    Win()
                }
                else{
                    InTimeOut = true;
                    setTimeout(() => {
                        InTimeOut = false;
                        Img[Tmp].style.display = 'none';
                        Lines[Tmp].style.padding = '60px';
                        Img[num].style.display = 'none';
                        Lines[num].style.padding = '60px';
                    }, 500);
                }
            }
        }
    }
}

function Restart(){
    for(let i = 0; i < 8; i++){
        Arr[i] = 0;
    }
    SetPosition();
    for(let i = 0; i < 16; i++){
        Img[i].style.display = 'none';
        Lines[i].style.padding = '60px';
        Lines[i].style.background = '#fc4';
    }
    WinGame.style.display = 'none';
    moves = 0;
    Move.innerHTML = moves;
    moveinrow = 0;
    Time[0] = 0;
    Time[1] = 0;
}

function Win(){
    for(let i = 0; i < 16; i++){
        if(Img[i].style.display == 'block'){
            WinStatue++;
        }
    }
    if(WinStatue == 16){
        WinGame.style.display = 'block';
        FinalTime.innerHTML = `${Time[0]}m:${Time[1]}s`;
        MovesInWin.innerHTML = ' ' + moves;
        if(((Time[0]*60 + Time[1]) + moves) / 2 < 20){
            Stars.innerHTML = '3 out of 3'
        }
        else if(((Time[0]*60 + Time[1]) + moves) / 2 < 50){
            Stars.innerHTML = '2 out of 3'
        }
        else{
            Stars.innerHTML = '1 out of 3'
        }
    }
    else{
        WinStatue = 0;
    }
}
(function(){
    setTimeout(() => {
        document.querySelector('section').style.top = '0px';
        alert('Loading');
    }, 2000);
})()