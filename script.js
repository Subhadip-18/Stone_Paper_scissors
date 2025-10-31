(function(){
const choices = ['rock','paper','scissors'];
const playerScoreEl = document.getElementById('playerScore');
const computerScoreEl = document.getElementById('computerScore');
const detailText = document.getElementById('detailText');
const roundText = document.getElementById('roundText');
const historyEl = document.getElementById('history');
const roundNumEl = document.getElementById('roundNum');
const roundTotalEl = document.getElementById('roundTotal');
const bestOfBtn = document.getElementById('bestOfBtn');
const resetBtn = document.getElementById('resetBtn');


let playerScore = 0, computerScore = 0, round = 0, bestOf = 3;
let history = [];


function computerChoice(){return choices[Math.floor(Math.random()*choices.length)];}
function decide(p, c){if(p===c) return 'draw';if((p==='rock'&&c==='scissors')||(p==='scissors'&&c==='paper')||(p==='paper'&&c==='rock')) return 'player';return 'computer';}
function render(){playerScoreEl.textContent = playerScore;computerScoreEl.textContent = computerScore;roundNumEl.textContent = round;roundTotalEl.textContent = bestOf;historyEl.innerHTML = '';for(let i=0;i<history.length;i++){const r = history[i];const div = document.createElement('div');div.className='row';div.innerHTML = `<div>#${i+1} <strong>${r.winner==='draw'?'Draw':(r.winner==='player'?'You':'Computer')}</strong></div><div>${r.player} • ${r.computer}</div>`;historyEl.appendChild(div);}}
function endMatch(winner){if(winner==='player'){roundText.textContent = 'You won the match! 🎉';} else {roundText.textContent = 'Computer won the match. 🤖';}detailText.textContent = `Final score — You ${playerScore} : ${computerScore} Computer`;}
function checkMatchOver(){const needed = Math.ceil(bestOf/2);if(playerScore>=needed || computerScore>=needed){const winner = playerScore>computerScore ? 'player' : 'computer';endMatch(winner);return true;}if(round>=bestOf){const winner = playerScore>computerScore ? 'player' : (playerScore<computerScore? 'computer':'draw');if(winner==='draw'){roundText.textContent = "Match ended in a draw.";detailText.textContent = `Score — You ${playerScore} : ${computerScore} Computer`;} else {endMatch(winner);}return true;}return false;}
document.querySelectorAll('.choice').forEach(el=>{el.addEventListener('click', ()=>{if(checkMatchOver()) return;const p = el.dataset.choice;const c = computerChoice();const winner = decide(p,c);round++;if(winner==='player') playerScore++;else if(winner==='computer') computerScore++;history.unshift({player:p,computer:c,winner});if(winner==='draw'){roundText.textContent = "It's a draw.";detailText.textContent = `Both chose ${p}.`;} else if(winner==='player'){roundText.textContent = 'You won the round!';detailText.textContent = `${p} beats ${c}.`;} else {roundText.textContent = 'Computer won the round.';detailText.textContent = `${c} beats ${p}.`;}render();el.animate([{transform:'scale(1)'},{transform:'scale(0.94)'}],{duration:120,iterations:1,fill:'forwards'});if(checkMatchOver()){}});});
bestOfBtn.addEventListener('click', ()=>{const opts = [1,3,5,7];let idx = opts.indexOf(bestOf);idx = (idx+1)%opts.length;bestOf = opts[idx];bestOfBtn.textContent = `Best of ${bestOf}`;resetMatch();});
resetBtn.addEventListener('click', ()=>{ resetMatch(); });
function resetMatch(){playerScore = 0; computerScore = 0; round = 0; history = [];roundText.textContent = 'Match reset — go again!';detailText.textContent = 'Make a choice to begin.';render();}
render();
})();