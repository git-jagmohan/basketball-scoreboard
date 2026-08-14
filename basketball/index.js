let team1=0
let team2=0

function addTeam1(points){
    team1+=points;
    document.getElementById("t1score").textContent=team1;  
}
function addTeam2(points){
    team2+=points;
    document.getElementById("t2score").textContent=team2; }
    function reset(){
        team1=0
        team2=0
        document.getElementById("t1score").textContent=team1;
        document.getElementById("t2score").textContent=team2;
        
    }