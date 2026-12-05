/** Quiet, procedural contact call; no external sound asset. */
export class DuckVoice{
 private context:AudioContext|null=null;private last=-Infinity;
 play(time:number){if(time-this.last<14||document.hidden)return;try{if(localStorage.getItem('silent-pollen-menu-sound')==='off')return;this.last=time;const ctx=this.context??=new AudioContext();if(ctx.state!=='running'){void ctx.resume().catch(()=>{});return;}this.last=time;const now=ctx.currentTime,osc=ctx.createOscillator(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();osc.type='sawtooth';osc.frequency.setValueAtTime(165,now);osc.frequency.exponentialRampToValueAtTime(102,now+.16);filter.type='bandpass';filter.frequency.value=820;filter.Q.value=1.6;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.014,now+.025);gain.gain.exponentialRampToValueAtTime(.0001,now+.17);osc.connect(filter).connect(gain).connect(ctx.destination);osc.start(now);osc.stop(now+.18);osc.onended=()=>{osc.disconnect();filter.disconnect();gain.disconnect();};}catch{/* Audio never blocks play. */}}
 destroy(){void this.context?.close();this.context=null;}
}
