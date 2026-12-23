import {describe,it,expect} from "vitest";
import {createInitialState} from "../src/engine/state";
import {getLife} from "../src/engine/lifeState";
import {getMusicProgress,musicAction,REPERTOIRE} from "../src/engine/musicCareer";
import {writeSong,publishSong,businessAction} from "../src/engine/lifeActions";
import {endDay} from "../src/engine/dayTransition";
import {loadGame,serializeGame} from "../src/engine/save";
import {acceptDeal,buyOutDeal,chooseSpecialization,extendedMusicProgress,finishLegacyProject,handleMusicCrisis,pivotCareer,runCareerAction} from "../src/engine/advancedMusicCareer";
import {activeDeal,musicRoyaltyPercent,quoteDeal} from "../src/engine/musicDeals";

function tomorrow(game:ReturnType<typeof createInitialState>){
  return endDay(game,{transitionId:"day-"+game.clock.day,sleepMinutes:Math.min(480,game.clock.remainingMinutes),sleepQuality:1});
}
function localAct(){
  let g=createInitialState({displayName:"Alpha",avatarBase:"female",seed:11});
  for(const song of REPERTOIRE)g=musicAction(g,{kind:"rehearse",song});
  while(getMusicProgress(g).tier===0)g=musicAction(g,{kind:"busk"});
  g=tomorrow(g);
  g=writeSong(g,"First original");
  g=musicAction(g,{kind:"demo",songId:"song-1"});
  g=musicAction(g,{kind:"persona",persona:"Afro-fusion"});
  while(getMusicProgress(g).tier<2){
    if(g.clock.remainingMinutes<630||g.health.energy<30)g=tomorrow(g);
    g=musicAction(g,{kind:"gig"});
  }
  g=tomorrow(g);
  g=publishSong(g,"song-1");
  return g;
}
describe("Extended musician career",()=>{
  it("reaches Icon, chooses a deal and legacy through actual activities, with saved progression",()=>{
    let g=localAct();
    g=chooseSpecialization(g,"Performer");
    expect(()=>acceptDeal(g,"major","advance")).toThrow("1,000 fans");
    while(getLife(g).fans<1000){
      if(g.clock.remainingMinutes<600||g.health.energy<22)g=tomorrow(g);
      g=musicAction(g,{kind:"gig"});
    }
    g=tomorrow(g);
    const quote=quoteDeal(g,"major","royalties");
    expect(quote.royaltyPercent).toBeGreaterThan(35);
    const before=g.moneyCents;
    g=acceptDeal(g,"major","royalties");
    expect(g.moneyCents-before).toBe(quote.advanceCents);
    expect(extendedMusicProgress(g).tier).toBe(3);
    expect(activeDeal(g)).toBe(true);
    for(let i=2;i<=3;i++){
      g=tomorrow(g);
      g=writeSong(g,"Track "+i);
      g=publishSong(g,"song-"+i);
    }
    g=tomorrow(g); g=runCareerAction(g,"tour");
    while(getLife(g).fans<2500){g=tomorrow(g);g=runCareerAction(g,"tour");}
    g=tomorrow(g);
    g=runCareerAction(g,"chart");
    g=handleMusicCrisis(g,"clarify");
    expect(extendedMusicProgress(g).tier).toBe(4);
    g=tomorrow(g);
    g=runCareerAction(g,"festival");
    while(getLife(g).fans<5000){g=tomorrow(g);g=runCareerAction(g,"tour");}
    g=tomorrow(g);
    g=runCareerAction(g,"award");
    g=runCareerAction(g,"mentor");
    while(extendedMusicProgress(g).financialAssets<500000){g=tomorrow(g);g=runCareerAction(g,"tour");}
    expect(extendedMusicProgress(g).tier).toBe(5);
    g=tomorrow(g);
    g=finishLegacyProject(g,"Charity concert");
    expect(loadGame(serializeGame(g)).flags["music:legacy"]).toBe("Charity concert");
    expect(g.clock.remainingMinutes+g.clock.minuteOfDay).toBe(1440);
  });
  it("handles active royalties, affordable buyout, cooldown and return without erasing songs",()=>{
    let g=localAct();
    g={...g,life:{...getLife(g),fans:1000}};
    g=chooseSpecialization(g,"Producer");
    g=acceptDeal(g,"indie","balance");
    expect(musicRoyaltyPercent(g)).toBe(65);
    const gross=getLife(g).songs[0].audience;
    const cash=g.moneyCents;
    g=tomorrow(g);
    expect(g.moneyCents-cash).toBe(Math.floor(gross*65/100));
    g=buyOutDeal(g);
    expect(musicRoyaltyPercent(g)).toBe(100);
    const before=getLife(g).songs;
    g=pivotCareer(g,"business");
    expect(extendedMusicProgress(g).career).toBe("business");
    expect(()=>pivotCareer(g,"music")).toThrow("seven");
    g=businessAction(g,"stock");g=businessAction(g,"sell");
    for(let i=0;i<7;i++)g=tomorrow(g);
    g=pivotCareer(g,"music");
    expect(extendedMusicProgress(g).tier).toBeGreaterThanOrEqual(3);
    expect(getLife(g).songs).toEqual(before);
  });
});
