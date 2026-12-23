import type { ChoiceStep, LifeEvent } from "./life-events";

const step = (prompt:string, choices:string[], best:number): ChoiceStep => ({prompt, choices, best});
const event=(id:string, title:string, source:string, minigame:string, art:string, skill:string,
  lesson:string, steps:ChoiceStep[], duration=30, energy=4): LifeEvent =>
  ({id,title,source,minigame,art,skill,lesson,steps,duration,energy,reward:0,fans:0});

/** Authored, short, untimed approaches to the existing supplemental catalogue.
 * Each challenge includes a no-cost exit, a safe route and an explicit time price. */
export const EXPANDED_SCENES: readonly LifeEvent[] = [
  event("offer-talk","Offer negotiation","CR-02","MG-05","work","negotiation","Ask for written terms before deciding.",[
    step("The proposed hours conflict with your schedule.",["Accept without reading","Explain the conflict","Demand double pay"],1),
    step("The employer gives a revised offer.",["Ask for written terms","Promise a date immediately","Ignore the changes"],0)]),
  event("job-interview","An interview","CR-01","MG-05","work","confidence","Specific examples are stronger than vague claims.",[
    step("Tell us about a difficult task.",["Invent a story","Describe what you did","Change the subject"],1),
    step("You need clarification on a question.",["Guess","Ask politely","Leave"],1)]),
  event("deadline","Client deadline check-in","CR-08","MG-08","work","planning","Agree a realistic scope before rushing.",[
    step("Two tasks compete for the same deadline.",["Start both","Confirm priorities","Hide the delay"],1),
    step("An urgent dependency is missing.",["Flag it and agree next steps","Promise everything","Ignore it"],0)]),
  event("networking","Community networking","CR-07","MG-05","people","communication","Good contacts begin with curiosity.",[
    step("A stranger asks what brings you here.",["Share briefly and ask about them","Pitch for ten minutes","Leave abruptly"],0),
    step("They offer contact details.",["Ask whether a follow-up is welcome","Add to a mailing list","Demand an introduction"],0)]),
  event("refund-review","Resolve a refund request","CR-12","MG-13","work","empathy","Listen, check the policy, and explain the next step.",[
    step("A customer is frustrated about a refund.",["Blame the policy","Acknowledge the concern","Immediately promise payment"],1),
    step("The policy is unclear.",["Check the written terms","Guess","Delete the complaint"],0)]),
  event("kitchen","Kitchen practice","HM-02","MG-04","room","cooking","A recipe is easier with an ordered checklist.",[
    step("Remember the order: prepare, mix, finish. What comes first?",["Finish","Prepare","Mix"],1),
    step("Now choose the final stage.",["Mix","Prepare","Finish"],2)]),
  event("home-power","Power cut at home","HM-04","MG-12","room","planning","Avoid unsafe electrical repairs.",[
    step("The lights stop working unexpectedly.",["Check whether neighbours are affected","Open electrical equipment","Ignore unsafe signs"],0),
    step("Power does not return.",["Call qualified help if needed","Attempt unknown wiring","Leave cooking unattended"],0)]),
  event("budget","Grocery budget stretch","HM-12","MG-16","room","budgeting","Cover essentials before optional spending.",[
    step("Your in-game budget is $20. Essentials cost $14.",["Reserve $14 first","Spend $20 on extras","Spend $24"],0),
    step("What remains for optional purchases?",["$34","$4","$6"],2)]),
  event("moving","Moving day plan","HM-10","MG-19","room","planning","Make room for travel and recovery.",[
    step("You must collect keys before moving boxes.",["Keys first","Boxes first","Skip the keys"],0),
    step("The last hour is unallocated.",["Plan a rest buffer","Book two conflicting tasks","Ignore the timeline"],0)]),
  event("text-warning","Suspicious message","HM-13","MG-11","room","digital-literacy","Verify independently before sharing sensitive details.",[
    step("An unexpected message demands a code.",["Forward the code","Open the unknown link","Check the official service"],2),
    step("The service confirms there is no request.",["Report the suspicious message","Respond with a password","Send money"],0)]),
  event("savings-goal","Savings goal milestone","MN-11","MG-12","room","budgeting","Small goals make progress visible.",[
    step("You reach a savings milestone in your fictional plan.",["Review your next goal","Spend everything","Borrow against it"],0),
    step("Your friend suggests a costly celebration.",["Choose a celebration you can afford","Spend the emergency fund","Avoid all enjoyment forever"],0)]),
  event("investment-tip","Investment tip check","MN-12","MG-21","room","budgeting","Research risk; never rely on promises.",[
    step("A fictional fund promises guaranteed high returns.",["Invest all cash","Check independent risk information","Borrow extra"],1),
    step("There is no reliable evidence.",["Pause before investing","Trust the promise","Recruit friends"],0)]),
  event("rent-talk","Discuss rent","MN-01","MG-05","people","negotiation","Communicate early and ask for clear terms.",[
    step("The fictional rent is due soon.",["Ignore it","Discuss a payment plan","Make an impossible promise"],1),
    step("The landlord suggests a change.",["Confirm it in writing","Guess the terms","Promise more than available"],0)]),
  event("review-plan","Review unexpected expense","MN-02","MG-16","room","budgeting","Separate needs from wants.",[
    step("A fictional expense arrives before your next shift.",["Check necessity and cash","Ignore every bill","Spend savings on extras"],0),
    step("Your plan is short by $5.",["Prioritise essential needs and seek options","Take an unsafe offer","Hide the amount"],0)]),
  event("walking","Morning activity","HL-13","MG-22","gym","fitness","A comfortable pace supports consistency.",[
    step("Choose an effort level you can maintain.",["All-out sprint","Comfortable pace","Ignore fatigue"],1),
    step("You begin to feel tired.",["Slow down or stop","Push through distress","Increase the pace"],0)]),
  event("quiet-day","Take a mental-health day","HL-07","MG-26","room","wellness","Making space for rest is valid.",[
    step("Choose a quiet moment.",["Continue"],0),step("Choose a gentle next step.",["Finish"],0)],20,0),
  event("help-friend","Support a friend","FR-02","MG-13","people","empathy","Respect boundaries and listen first.",[
    step("A friend says they had a difficult day.",["Ask what support would help","Interrupt with your story","Demand details"],0),
    step("They need space.",["Respect it","Pressure them","Mock their concerns"],0)]),
  event("neighbourhood","Neighbourhood clean-up","FR-08","MG-08","people","teamwork","Work together and choose safe tasks.",[
    step("You arrive for a volunteer shift.",["Ask the organiser for a safe task","Handle unknown hazardous waste","Start without instructions"],0),
    step("A bag is too heavy.",["Ask for help","Risk injury","Leave it blocking the path"],0)]),
  event("co-write","Collaborative writing","PF-09","MG-20","studio","songwriting","Combine ideas without dismissing collaborators.",[
    step("Your collaborator offers a new chorus.",["Try both ideas together","Reject it unseen","Claim it as yours"],0),
    step("Agree how to credit the song.",["Document shared contributions","Avoid discussion","Credit yourself only"],0)]),
  event("soundcheck","Soundcheck practice","PF-14","MG-25","studio","music-production","Make time to verify a setup.",[
    step("The fictional sound level is outside the marked range.",["Increase everything","Adjust toward the marked range","Ignore it"],1),
    step("The signal is clear.",["Confirm with the technician","Maximise every control","Skip the check"],0)]),
  event("audition","Audition practice","PF-16","MG-02","rap","performance","A rehearsal supports consistent performance.",[
    step("The cue says Kick.",["Snare","Kick","Silence"],1),
    step("The cue says Snare.",["Snare","Kick","Hi-hat"],0)]),
  event("supplier","Supplier price negotiation","BZ-02","MG-15","work","business","Understand costs and choose a sustainable offer.",[
    step("A supplier raises the fictional price.",["Check alternatives and margin","Agree instantly","Threaten them"],0),
    step("The new price makes the sale unprofitable.",["Negotiate or decline","Buy more stock","Ignore the cost"],0)]),
  event("inventory","Inventory reconciliation","BZ-13","MG-11","work","business","Count stock before adjusting records.",[
    step("Recorded stock says 12; the shelf holds 10.",["Record 12 without checking","Count again","Hide the mismatch"],1),
    step("The recount still differs.",["Investigate and document the difference","Invent the missing units","Blame a customer"],0)]),
  event("travel-plan","Plan a new route","CM-06","MG-19","race","planning","A well-marked route and time buffer are safer.",[
    step("Three routes are available; which fits the time budget?",["Blocked shortcut","Marked route with buffer","Unknown route at night"],1),
    step("The route changes.",["Check signs and ask for help","Rush into the unknown","Ignore the notice"],0)]),
  event("creator-break","Creator recovery","ON-08","MG-26","studio","wellness","Rest does not erase creative progress.",[
    step("Pause notifications for a moment.",["Continue"],0),step("Choose one low-pressure activity.",["Finish reset"],0)],20,0)
];
