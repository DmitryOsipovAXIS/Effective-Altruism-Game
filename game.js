/* A Year Later
   Figures are published estimates. See the sources dialog in index.html.
   If a figure changes, the sentences below are built from FIGURES so they stay in step.
*/

const FIGURES = {
  netCost: 5,
  lifeCost: 5500,
  playpumpCost: 14000,
  handPumps: 4,
  dogCost: 60000,
  cashShare: 0.87,
  transferLow: 650,
  transferHigh: 950,
  povertyPerDay: 3,
  qalyLow: 100000,
  qalyHigh: 233000,
};

const money = (n) => `$${Math.round(n).toLocaleString("en-US")}`;

function hoursAt(costPerYear) {
  return (100 / costPerYear) * 365.25 * 24;
}

/* Used only to draw the chart. GiveWell publishes deaths averted, not months.
   35 years is a round picture of a young child's death, so two bars can share a ruler. */
const CHILD_YEARS_FOR_CHART = 35;

function roughHundreds(n) {
  return (Math.round(n / 100) * 100).toLocaleString("en-US");
}

function efficiencyPicture() {
  const hoursInYear = 365.25 * 24;
  const malariaHours = (100 / FIGURES.lifeCost) * CHILD_YEARS_FOR_CHART * hoursInYear;
  const cancerLo = hoursAt(FIGURES.qalyHigh);
  const cancerHi = hoursAt(FIGURES.qalyLow);
  return {
    malariaHours,
    cancerLo,
    cancerHi,
    months: malariaHours / (hoursInYear / 12),
    days: malariaHours / 24,
    ratioLo: malariaHours / cancerHi,
    ratioHi: malariaHours / cancerLo,
  };
}

function buildWorld() {
  const nets = 100 / FIGURES.netCost;
  const chance = FIGURES.lifeCost / 100;
  const cash = Math.round(100 * FIGURES.cashShare);
  const days = Math.round(cash / FIGURES.povertyPerDay);
  const pumpShare = FIGURES.playpumpCost / 100;
  const wellShare = FIGURES.playpumpCost / FIGURES.handPumps / 100;
  const dogShare = FIGURES.dogCost / 100;
  const hoursLo = hoursAt(FIGURES.qalyHigh);
  const hoursHi = hoursAt(FIGURES.qalyLow);
  const hoursText = `${hoursLo.toFixed(1)} to ${hoursHi.toFixed(1)} hours`;

  const appeals = [
    {
      id: "playpump",
      cardClass: "card-play voice-poster",
      ribbon: "Innovation prize",
      kicker: "PlayPumps",
      title: "What if a playground could pump clean water?",
      pitch:
        "Children spin a merry-go-round. The spinning draws water up into a tank. No diesel, no handle, a billboard meant to pay for upkeep. Donors, public agencies, and a shelf of design awards have already said yes.",
      meta: `${money(FIGURES.playpumpCost)} installs one system. Your $100 joins a pump.`,
      ask: "Fund the future of water",
      sentLine: "PlayPumps",
      yearTitle: "PlayPumps",
      appealSaid: "Children would play, and the playing would pump clean water.",
      yearLater:
        "The wheel only draws water if someone keeps pushing. Women ended up turning it. Then a sealed part failed, and the village could not fix it.",
      beats: [
        {
          when: "January",
          text: "Your hundred dollars enters a sponsorship pool. The brochure shows children off the ground, and water in a tank that is not there yet.",
        },
        {
          when: "June",
          text: "A pump goes into the ground. In the evaluations, it often stood where a hand pump had already been working. Nobody had really asked the village which machine they wanted.",
        },
        {
          when: "October",
          text: "Play on a merry-go-round is a shove and a glide. This wheel needs constant force. Children try it and stop. Drawing the day’s water falls to the women, who push, and who say the old pump was easier.",
        },
        {
          when: "The next January",
          text: "Something inside the housing breaks. The workings are sealed, the spare part is not local, and the repair number does not answer. The billboard fades. Water comes on some days, with more labor than before.",
        },
      ],
      story: [
        `The campaign was not a lie about the intention. A wheel, a tank, a village, water. UNICEF’s evaluation, and GiveWell’s retelling of the field reports, found a different machine: costly, tiring, and often down. Your hundred dollars was 1/${pumpShare} of a system like that. Pooling it with applause did not make the machine better.`,
        `WaterAid’s comparison was plain. The money for one PlayPump could fund at least ${FIGURES.handPumps} ordinary hand-pump wells. In one comparison GiveWell cites, a bush pump moved about five times as much water, with less effort. There is no credible count of lives saved by the merry-go-round. The celebrated object was the result.`,
      ],
      ledger: [
        { h: "What $100 bought", big: `1/${pumpShare}`, p: `of one ${money(FIGURES.playpumpCost)} PlayPump system.` },
        { h: "The same money, otherwise", big: `1/${wellShare}`, p: `of an ordinary hand-pump well, roughly. WaterAid put at least ${FIGURES.handPumps} of those wells inside the price of one PlayPump. Your $100 did not buy four wells. It bought a thin slice of the more expensive machine.` },
        { h: "What this does not show", big: "—", p: "No established figure for deaths averted. The failure was practical: less water, more work, harder repairs." },
      ],
      why: [
        {
          h: "The picture did the fundraising",
          p: "A wheel that has to be pushed the whole time is not a toy. Evaluators found children tiring of it, and women turning it by hand, sometimes in place of a hand pump they had preferred.",
        },
        {
          h: "It lost on price and on physics",
          p: `About ${money(FIGURES.playpumpCost)} each, roughly four times a conventional setup by WaterAid’s count, and harder to mend because the mechanism sat in a sealed shell. Spare parts did not live in the village.`,
        },
        {
          h: "Applause arrived before the measurement",
          p: "Celebrities, awards, and public money moved first. The dull reports came later. By then the pumps were already in the ground, including in places that had a working pump.",
        },
      ],
      stat: { big: `1/${pumpShare}`, label: "of one PlayPump. Often a worse pump than the one it replaced." },
    },
    {
      id: "cancer",
      cardClass: "card-cancer voice-invite",
      ribbon: "Annual appeal",
      kicker: "City Oncology Fund",
      title: "Be in the room with someone",
      pitch:
        "Treatment in this city is real, and so is the bill. The fund helps patients through a year of care: medicine, rides, the long afternoon in a plastic chair. This is not a distant project. It is a hospital you could walk to.",
      meta: "A local fund for treatment and support.",
      ask: "Give beside a patient",
      sentLine: "the City Oncology Fund",
      yearTitle: "City Oncology Fund",
      appealSaid: "You would stand with a patient through a year of cancer care.",
      yearLater:
        "You covered a sliver of a real bill. If that sliver bought newer cancer drugs at US prices, it was a few hours of one healthy year.",
      beats: [
        {
          when: "January",
          text: "The fund puts your gift against a real bill in a city hospital. A ride. A course of treatment. An afternoon a family does not have to spend wondering how to pay for it.",
        },
        {
          when: "May",
          text: "A patient gets to the appointment. The medicine is ordinary by the standards of this hospital, expensive by any other standard, and it is theirs.",
        },
        {
          when: "September",
          text: "Most of the year of care is still paid by insurance, savings, and the hospital’s own budget. Your hundred dollars is a sincere, thin slice of an enormous invoice.",
        },
        {
          when: "The next January",
          text: "Someone’s year was a little lighter. The year itself was priced like medicine in a rich country, where the cheap ways to save a life are mostly already in place.",
        },
      ],
      story: [
        "Picture the waiting room, because that part happened. A person got help with care that exists and already consumes enormous sums. Your gift did not find an unused bargain. It joined a health system at the expensive end.",
        `Newer cancer drugs in the United States are often weighed at ${money(FIGURES.qalyLow)} to ${money(150000)} for one extra year of healthy life. A published set of US reviews averaged about ${money(FIGURES.qalyHigh)}. Split $100 across that range and you get about ${hoursText}. A real cancer charity might instead fund research, advocacy, or comfort. Research is a slow gamble. Comfort can matter and still not be a year of life. The hours are the case in which the money buys the drug.`,
      ],
      ledger: [
        { h: "What $100 bought", big: "A sliver", p: "of one patient’s care in a high-income city. The help is real. The invoice is mostly elsewhere." },
        { h: "On a published scale", big: hoursText.replace(" hours", " h"), p: `of one healthy year, if spent as newer US cancer drugs are priced, about ${money(FIGURES.qalyLow)} to ${money(FIGURES.qalyHigh)} per year.` },
        { h: "What this does not show", big: "—", p: "No GiveWell-style “lives saved” figure. Research might pay off in a decade. This game does not pretend to know that it will." },
      ],
      why: [
        {
          h: "You bought care where care is already costly",
          p: "Hospitals, staff, and new cancer drugs are priced at rich-country wages and patents. The cheap victories, vaccines and basic prevention, are largely already funded here. What remains on the margin is expensive.",
        },
        {
          h: "The suffering is not small. The price is.",
          p: `A year of healthy life from newer US cancer drugs often costs on the order of ${money(FIGURES.qalyLow)} to ${money(FIGURES.qalyHigh)}. Your gift is about ${hoursText} inside a year like that. Hours of real treatment are a genuine good. They are a small one.`,
        },
        {
          h: "The appeal mixed several different goods",
          p: "Treatment, research, rides, companionship. Only the treatment has a published cost per year of health, and even that varies by drug. The feeling of being close to the patient is not a measurement of how much health the hundred bought.",
        },
      ],
      stat: { big: hoursText.replace(" hours", " h"), label: "of one healthy year, if the gift buys newer US cancer drugs at published US prices." },
    },
    {
      id: "dog",
      cardClass: "card-dog voice-dog",
      ribbon: "A partner for life",
      kicker: "Partner Dogs",
      title: "Match one person with one dog",
      pitch:
        "The dog learns curbs, traffic, and the route to work. Training takes about two years. The team is given free. Donors pay for the raising and the training, and one person moves through the city differently for the dog’s working life.",
      meta: "One team. A long training. No charge to the handler.",
      ask: "Sponsor the training",
      sentLine: "Partner Dogs",
      yearTitle: "Partner Dogs",
      appealSaid: "You would change one person’s freedom of movement.",
      yearLater:
        `You paid for about 1/${dogShare} of the training that does exactly that. The partnership is real. Your share of it is small.`,
      beats: [
        {
          when: "January",
          text: "The gift joins a training budget. Somewhere, a young dog is learning kitchen floors and doorbells in a volunteer’s house.",
        },
        {
          when: "July",
          text: "Formal training is a trainer’s time: traffic, curbs, distractions, the decision to stop. It is slow because a mistake in a street is not a small mistake.",
        },
        {
          when: "November",
          text: "The dog will be free to the person who is matched with it. Guide dogs are not sold. The cost is the years of breeding, raising, and instruction.",
        },
        {
          when: "The next January",
          text: `No match has your name on it. At a major U.S. school the team costs about ${money(FIGURES.dogCost)}. Your hundred dollars is one six-hundredth of a partnership that will, later, be whole for one person.`,
        },
      ],
      story: [
        "A guide dog is not a metaphor. Someone will cross a street they could not cross alone, because trainers spent years on a dog and gave the partnership away.",
        `Guide Dogs of America puts the cost of breeding, raising, and training one team at about ${money(FIGURES.dogCost)}, and provides it free. Your gift is 1/${dogShare} of a team. The handler does not receive a six-hundredth of a dog. They receive a dog, paid for by hundreds of gifts this size. You bought a sincere, narrow thing, at a rich-country price for skilled labor.`,
      ],
      ledger: [
        { h: "What $100 bought", big: `1/${dogShare}`, p: `of one guide-dog team, using a published cost of about ${money(FIGURES.dogCost)}.` },
        { h: "Who it is for", big: "1 handler", p: "receives the finished team, free. They do not receive it from your hundred alone. Hundreds of gifts this size make one dog." },
        { h: "What this does not show", big: "—", p: "Not a program aimed at preventing deaths. The good is mobility and confidence for a handler in a rich country." },
      ],
      why: [
        {
          h: "The good was concentrated on purpose",
          p: "One person, one animal, a skill that takes years. That is a different product from a net. Comparing them is fair only if you remember they are trying to buy different things.",
        },
        {
          h: "The price is a rich-country salary, paid carefully",
          p: `About ${money(FIGURES.dogCost)} at Guide Dogs of America, for a dog placed around two or three years of age. Your $100 is 1/${dogShare} of that. Nothing about the dog’s goodness changes the arithmetic.`,
        },
        {
          h: "You can go and see this result",
          p: "When the match happens, a particular person is more free. That visibility is why the appeal works. It is also why the hundred cannot cover hundreds of people. You watched the whole story, and bought a very small piece of it.",
        },
      ],
      stat: { big: `1/${dogShare}`, label: `of one guide-dog team, at about ${money(FIGURES.dogCost)}. One person’s mobility, shared across hundreds of gifts.` },
    },
    {
      id: "cash",
      cardClass: "card-cash voice-receipt",
      ribbon: "No photograph",
      kicker: "Unrestricted transfer",
      title: "Send money. Stop deciding.",
      pitch:
        "Adults in very poor regions receive a large cash gift by phone. There is no child to sponsor and no project with your name on it. They buy what they actually need. The research says they mostly buy practical things.",
      meta: "About 87¢ of each dollar arrives as cash.",
      ask: "Send the cash",
      sentLine: "cash, with no story",
      yearTitle: "Cash, no story",
      appealSaid: "Someone living in extreme poverty would choose for themselves.",
      yearLater:
        "About $87 reached a household, inside a larger transfer. They spent it. No death was assigned to your gift to prevent.",
      beats: [
        {
          when: "January",
          text: `The transfer is split. About ${money(cash)} is queued for a household. The rest is the cost of finding a very poor adult and getting the money there safely.`,
        },
        {
          when: "March",
          text: `It arrives on a phone, as part of a larger gift. In this program an adult typically receives about ${money(FIGURES.transferLow)} to ${money(FIGURES.transferHigh)}, close to what they live on in a year.`,
        },
        {
          when: "August",
          text: "The studies of transfers like this say households buy metal sheets, food, school costs, stock for a stall, a repair. Ordinary spending. Not a donor’s project.",
        },
        {
          when: "The next January",
          text: `Nobody writes to say a life was saved, because that was not the order. A person had about ${days} days of consumption at the ${money(FIGURES.povertyPerDay)}-a-day line, and chose the use.`,
        },
      ],
      story: [
        `GiveDirectly’s main poverty program sends a large one-time sum, roughly ${money(FIGURES.transferLow)} to ${money(FIGURES.transferHigh)}, to adults in places of extreme poverty. In 2025 more than 87% of a gift to that program arrived as cash.`,
        `Your $100 is not a full transfer. It is about ${money(cash)} of one: roughly ${days} days at the World Bank’s extreme-poverty line of ${money(FIGURES.povertyPerDay)} a person a day. Experiments on cash find gains in food, assets, and income, and spending that looks practical rather than reckless. They do not find a bargain in deaths averted. This year bought someone else’s priorities. A malaria net buys a larger chance of a death prevented, and spends the money on a net whether the household would have chosen one or not.`,
      ],
      ledger: [
        { h: "What $100 bought", big: money(cash), p: "in a person’s hands, using GiveDirectly’s figure of more than 87% for this program." },
        { h: "On a published scale", big: `${days} days`, p: `of consumption at the World Bank’s ${money(FIGURES.povertyPerDay)}-a-day extreme-poverty line. They decided what the days were for.` },
        { h: "What this does not show", big: "—", p: "Not a modeled chance of averting a death. Cash is thinly spread across a whole life, which is why people like it, and why it averts fewer deaths per dollar than a net." },
      ],
      why: [
        {
          h: "Most of the money arrived, and then left your control",
          p: `About ${cash} cents on the dollar, on GiveDirectly’s 2025 figure for its main program. The rest pays for finding a very poor household and delivering the transfer safely. After that, the choice is theirs.`,
        },
        {
          h: "The fear that they would waste it is the part the trials do not support",
          p: "Cash-transfer experiments keep finding food, housing, school costs, tools, a small business. The year is undramatic for the same reason a grocery receipt is undramatic.",
        },
        {
          h: "Agency and survival are different purchases",
          p: "If you wanted a person to choose, this did the thing. If you wanted the best chance of preventing a death, it was a weak tool, because the money is spread across whatever a household needs rather than aimed at the cheapest way to stop a death.",
        },
      ],
      stat: { big: money(cash), label: `reached someone. About ${days} days of consumption at ${money(FIGURES.povertyPerDay)} a day. They chose the spending.` },
    },
    {
      id: "malaria",
      cardClass: "card-malaria voice-memo",
      ribbon: "Routine procurement",
      kicker: "Malaria Prevention Fund",
      title: "Purchase and distribute bed nets",
      pitch:
        "Long-lasting insecticide-treated nets, plus the unglamorous half: freight, household lists, and a return visit to see whether the nets are hanging. A net costs about five dollars. The paperwork takes time. The effect has been measured.",
      meta: "Bulk purchase. Distribution. A follow-up check.",
      ask: "Buy the nets",
      sentLine: "the Malaria Prevention Fund",
      yearTitle: "Malaria Prevention Fund",
      appealSaid: "About five dollars buys a net, and the effect has been measured.",
      yearLater:
        "Twenty nets went out. Most households look unchanged. The measured effect is a chance: about 1 in 55 that a death did not happen.",
      beats: [
        {
          when: "January",
          text: `The fund orders nets in bulk. At about ${money(FIGURES.netCost)} each, all in, your gift is ${nets} nets. There is no child on the receipt.`,
        },
        {
          when: "Before the rains",
          text: "Teams take the nets house to house and show people how to hang them. This is the whole drama. It does not look like a drama.",
        },
        {
          when: "A later visit",
          text: "Monitors check which nets are still up. Some are not. GiveWell’s cost-per-life figure already tries to discount for nets that go unused, wear out, or hang in places where malaria is less common.",
        },
        {
          when: "The next January",
          text: `In most of the ${nets} houses, nothing you could photograph has happened. Prevention, when it works, looks like a year in which a particular child did not die, and nobody can point to the house.`,
        },
      ],
      story: [
        `Twenty nets is a countable object. People sleep under them for a few years, or they don’t, and someone goes back to look. GiveWell’s round public figure for this kind of program is about ${money(FIGURES.lifeCost)} to avert one death, so ${chance} gifts of $100 are the model’s price of one life. Yours is one share. No letter arrives either way.`,
        "It feels anticlimactic for the same reason the number is large. The nets cover many children who were never going to die, and a few who were. You cannot tell the houses apart. The Life You Can Save points donors toward this cluster, nets, seasonal malaria medicine, vitamin A, because the trials put them in a different price range from almost everything else on the desk. GiveWell asks readers not to treat the estimate as a literal promise. It is a model, and it is still the clearest comparison we have.",
      ],
      ledger: [
        { h: "What $100 bought", big: `${nets} nets`, p: `at GiveWell’s figure of about ${money(FIGURES.netCost)} to provide one, including the work of getting it hung.` },
        { h: "On a published scale", big: `1 in ${chance}`, p: `modeled chance a death was averted, from about ${money(FIGURES.lifeCost)} per life saved. Usually a young child. You are not told whether it was yours.` },
        { h: "What this does not show", big: "—", p: "The other benefits, illnesses that were not fatal, are left out of that headline. So is any named person. The result is an average across many gifts." },
      ],
      why: [
        {
          h: "A common death, a cheap interruption",
          p: "Malaria still kills hundreds of thousands of people a year, mostly young children, in places where a few dollars of netting and insecticide change the night. That combination, frequent, preventable, inexpensive, is unusual. It is the whole reason the number is large.",
        },
        {
          h: "The estimate is a model with the failures left in",
          p: `GiveWell builds the ${money(FIGURES.lifeCost)} figure from trials of nets, how many get used, how long they last, and how much malaria is in the districts being funded. They call it uncertain. Useful for comparing, not a story about one child with a name.`,
        },
        {
          h: "Success is mostly invisible, and that is not a flaw",
          p: `Most of your ${nets} nets never “do” anything you could visit, because most people under them would have lived anyway. The program saves lives by covering everyone at risk. From the inside, a good year is a quiet year.`,
        },
      ],
      stat: { big: `1 in ${chance}`, label: `modeled chance a death was prevented. ${nets} nets, about ${money(FIGURES.netCost)} each. Most of them protect someone who would have lived anyway.` },
      dots: chance,
    },
  ];

  return { appeals, nets, chance, cash, days, pumpShare, dogShare, hoursText };
}

const world = buildWorld();

const DIVERGENCE = [
  {
    id: "price",
    q: "Some suffering is much cheaper to prevent",
    a: "A net is about five dollars because it interrupts a common killer with plastic, insecticide, and a delivery route. A guide-dog team is about sixty thousand dollars because it is years of skilled labor for one person. A newer cancer drug in the United States can cost on the order of a hundred thousand dollars or more for one extra year of health. The expensive gifts are expensive partly because so many people already fund that kind of care. The nets stay cheap partly because the children who die of malaria are poor, and this particular prevention is still underfunded relative to how well it works.",
  },
  {
    id: "applause",
    q: "Applause is not a measurement",
    a: "PlayPumps collected design prizes, celebrity attention, and public money, and only afterward the field reports: a tiring wheel, a high price, repairs the village could not make. The malaria fund is dull because the order was reversed. Trials first, then household lists, then a return visit to see if the nets are actually hanging. The boring follow-up is the reason one number is usable and the other is a brochure.",
  },
  {
    id: "invisible",
    q: "The largest results are often invisible",
    a: "Cash and a guide dog do something you could, in principle, go and see: a roof, a fee, a person crossing a street. The nets do something you mostly cannot see, because the child who lives is not identified. Across fifty-five gifts like yours, the model expects one death averted, and it will not light up which gift. If you only trust what you can visit, you will prefer the dog or the cash. If you trust averages from trials, the nets move far more years of life. Both kinds of trust are a choice. The year just keeps the size honest.",
  },
];

const VALUES = [
  {
    id: "deaths",
    label: "The best chance of preventing a death",
    respond(currentId) {
      const same = currentId === "malaria"
        ? "That is the year you just bought. "
        : "The malaria fund is the appeal on this desk aimed at that. ";
      return `${same}The other four are aimed at something else: a machine, a patient’s bill, a dog, a person’s own spending. Sending the next hundred to the nets is consistent with what you just said. Sending it somewhere else is a decision to buy a different thing, with the size in view.`;
    },
  },
  {
    id: "near",
    label: "Comfort or independence for someone, even at a high price",
    respond(currentId) {
      const named = currentId === "cancer" || currentId === "dog"
        ? "The year you bought was already this kind of year. "
        : "The oncology fund and the guide dog are the appeals built for this. ";
      return `${named}They buy a real benefit for someone near a rich-country system, at rich-country prices. The nets would buy a larger chance that a death was prevented, and almost none of the closeness or the independence you just named. Neither fact cancels the other.`;
    },
  },
  {
    id: "choice",
    label: "A person in deep poverty choosing for themselves",
    respond(currentId) {
      const same = currentId === "cash"
        ? "Then the year you got is the one you wanted. "
        : "Then the cash is the only appeal here that refuses to decide. ";
      return `${same}The nets would probably prevent more deaths. They would also spend the money on a net, not on what the household would have picked. You can think the deaths matter more and still notice that this is a real difference, not a smaller version of the same gift.`;
    },
  },
];

const state = {
  selected: null,
  sent: null,
  beat: 0,
  seen: loadSeen(),
  value: null,
};

function loadSeen() {
  try {
    return new Set(JSON.parse(sessionStorage.getItem("ayl-seen") || "[]"));
  } catch {
    return new Set();
  }
}

function saveSeen() {
  sessionStorage.setItem("ayl-seen", JSON.stringify([...state.seen]));
}

function appealById(id) {
  return world.appeals.find((a) => a.id === id);
}

function goto(name) {
  for (const id of ["intro", "board", "year", "result"]) {
    document.getElementById(id).hidden = id !== name;
  }
  const chip = document.getElementById("chip");
  if (name === "intro" || name === "board") chip.textContent = "$100 in hand";
  if (name === "year" && state.sent) chip.textContent = `$100 sent · ${appealById(state.sent).sentLine}`;
  if (name === "result") chip.textContent = "One year later";
  window.scrollTo(0, 0);
}

function renderBoard() {
  const root = document.getElementById("board-cards");
  root.replaceChildren();
  for (const appeal of world.appeals) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `card ${appeal.cardClass}`;
    btn.setAttribute("aria-pressed", String(state.selected === appeal.id));
    btn.dataset.id = appeal.id;

    if (appeal.id === "playpump") {
      const wheel = document.createElement("span");
      wheel.className = "wheel";
      wheel.setAttribute("aria-hidden", "true");
      btn.append(wheel);
    }
    if (appeal.id === "malaria") {
      const ref = document.createElement("span");
      ref.className = "form-ref";
      ref.textContent = "Memo · nets · no. 14";
      btn.append(ref);
    }

    const ribbon = document.createElement("span");
    ribbon.className = "ribbon";
    ribbon.textContent = appeal.ribbon;
    const kicker = document.createElement("span");
    kicker.className = "kicker";
    kicker.textContent = appeal.kicker;
    const title = document.createElement("h3");
    title.textContent = appeal.title;
    const pitch = document.createElement("p");
    pitch.className = "pitch";
    pitch.textContent = appeal.pitch;
    const meta = document.createElement("p");
    meta.className = "meta";
    meta.textContent = appeal.meta;
    const ask = document.createElement("span");
    ask.className = "ask";
    ask.textContent = appeal.ask;

    btn.append(ribbon, kicker, title, pitch, meta, ask);
    if (state.seen.has(appeal.id)) {
      const seen = document.createElement("span");
      seen.className = "seen-tag";
      seen.textContent = "Year already seen";
      btn.append(seen);
    }
    btn.addEventListener("click", () => selectAppeal(appeal.id));
    root.append(btn);
  }
  renderDock();
}

function selectAppeal(id) {
  state.selected = state.selected === id ? null : id;
  renderBoard();
  const selected = document.querySelector(`.card[data-id="${CSS.escape(id)}"]`);
  if (selected && state.selected) selected.focus();
}

function renderDock() {
  const dock = document.getElementById("dock");
  const label = document.getElementById("dock-label");
  if (!state.selected) {
    dock.hidden = true;
    return;
  }
  dock.hidden = false;
  const appeal = appealById(state.selected);
  label.textContent = `Send the whole $100 to ${appeal.sentLine}.`;
}

function startYear(id) {
  state.sent = id;
  state.beat = 0;
  state.value = null;
  goto("year");
  const appeal = appealById(id);
  document.getElementById("year-title").textContent = appeal.yearTitle;
  document.getElementById("year-kicker").textContent = "The money has left";
  showBeat();
}

function showBeat() {
  const appeal = appealById(state.sent);
  const beat = appeal.beats[state.beat];
  document.getElementById("when").textContent = beat.when;
  document.getElementById("beat").textContent = beat.text;
  const last = state.beat === appeal.beats.length - 1;
  document.getElementById("advance").textContent = last ? "See what the year amounts to" : "Turn the year";
}

function advanceYear() {
  const appeal = appealById(state.sent);
  if (state.beat >= appeal.beats.length - 1) {
    openResult();
    return;
  }
  state.beat += 1;
  showBeat();
}

function openResult() {
  state.seen.add(state.sent);
  saveSeen();
  const appeal = appealById(state.sent);
  goto("result");
  document.getElementById("result-kicker").textContent = appeal.kicker;
  document.getElementById("result-title").textContent = appeal.title;

  const split = document.getElementById("split");
  split.replaceChildren();
  split.append(splitCard("The appeal said", appeal.appealSaid), splitCard("A year later", appeal.yearLater));

  const story = document.getElementById("story");
  story.replaceChildren();
  for (const paragraph of appeal.story) {
    const p = document.createElement("p");
    p.textContent = paragraph;
    story.append(p);
  }

  const dotsSlot = document.getElementById("dots-slot");
  dotsSlot.replaceChildren();
  if (appeal.dots) {
    const grid = document.createElement("div");
    grid.className = "dots";
    grid.setAttribute("aria-hidden", "true");
    for (let i = 0; i < appeal.dots; i += 1) {
      grid.append(document.createElement("span"));
    }
    const note = document.createElement("p");
    note.className = "dots-note";
    note.textContent = `Fifty-five gifts of $100. Look for the life saved. You can’t see it. Neither can the charity. The model expects one death averted among them, and it will not tell you which cell was yours.`;
    dotsSlot.append(grid, note);
  }

  const ledger = document.getElementById("ledger");
  ledger.replaceChildren();
  for (const row of appeal.ledger) {
    const article = document.createElement("article");
    const h = document.createElement("h3");
    h.textContent = row.h;
    const big = document.createElement("p");
    big.className = "big";
    big.textContent = row.big;
    const p = document.createElement("p");
    p.textContent = row.p;
    article.append(h, big, p);
    ledger.append(article);
  }

  document.getElementById("why").hidden = true;
  document.getElementById("why").replaceChildren();
  document.getElementById("compare-launch").hidden = true;
  document.getElementById("compare").hidden = true;
  document.getElementById("compare").replaceChildren();
  document.getElementById("open-why").hidden = false;
}

function splitCard(heading, text) {
  const article = document.createElement("article");
  const h = document.createElement("h3");
  h.textContent = heading;
  const p = document.createElement("p");
  p.textContent = text;
  article.append(h, p);
  return article;
}

function openWhy() {
  const appeal = appealById(state.sent);
  const why = document.getElementById("why");
  why.hidden = false;
  why.replaceChildren();
  const intro = document.createElement("h2");
  intro.textContent = "Why this year looks like this";
  const list = document.createElement("div");
  list.className = "why-list";
  for (const item of appeal.why) {
    const article = document.createElement("article");
    const h = document.createElement("h3");
    h.textContent = item.h;
    const p = document.createElement("p");
    p.textContent = item.p;
    article.append(h, p);
    list.append(article);
  }
  why.append(intro, list);
  document.getElementById("open-why").hidden = true;
  document.getElementById("compare-launch").hidden = false;
  why.scrollIntoView({ behavior: "smooth", block: "start" });
}

function chartRow(name, value, detail, yours) {
  const row = document.createElement("div");
  row.className = "scale-row" + (yours ? " is-yours" : "");
  const label = document.createElement("p");
  label.className = "scale-name";
  label.textContent = yours ? `${name} · your year` : name;
  const track = document.createElement("div");
  track.className = "scale-track";
  const fill = document.createElement("span");
  fill.className = "scale-fill" + (value === "full" ? "" : " sliver");
  fill.style.width = value === "full" ? "100%" : "3px";
  track.append(fill);
  const amount = document.createElement("p");
  amount.className = "scale-amount";
  amount.textContent = detail;
  row.append(label, track, amount);
  return row;
}

function renderEfficiencyChart(sentId) {
  const pic = efficiencyPicture();
  const figure = document.createElement("figure");
  figure.className = "scale-chart";

  const kicker = document.createElement("p");
  kicker.className = "kicker";
  kicker.textContent = "Expected healthy life from $100";

  const times = document.createElement("p");
  times.className = "scale-times";
  times.textContent = `${roughHundreds(pic.ratioLo)}–${roughHundreds(pic.ratioHi)}×`;

  const timesNote = document.createElement("p");
  timesNote.className = "scale-times-note";
  timesNote.textContent = "more life from the nets than from the oncology fund. The ruler below is linear. One of the bars is almost the whole width. The other is a hairline.";

  const axis = document.createElement("div");
  axis.className = "scale-axis";
  axis.setAttribute("aria-hidden", "true");
  const axisLine = document.createElement("div");
  axisLine.className = "axis-line";
  const zero = document.createElement("span");
  zero.textContent = "0";
  const end = document.createElement("span");
  end.textContent = `about ${pic.months.toFixed(1)} months`;
  axisLine.append(zero, end);
  axis.append(axisLine);

  const malaria = chartRow(
    "Malaria nets",
    "full",
    `about ${pic.months.toFixed(1)} months`,
    sentId === "malaria"
  );
  const cancer = chartRow(
    "Cancer care",
    "sliver",
    `${pic.cancerLo.toFixed(1)}–${pic.cancerHi.toFixed(1)} hours`,
    sentId === "cancer"
  );

  const note = document.createElement("p");
  note.className = "scale-note";
  note.textContent = `The full bar is one death averted per ${FIGURES.lifeCost / 100} gifts, drawn as ${CHILD_YEARS_FOR_CHART} years of a child’s life. GiveWell publishes the 1-in-${FIGURES.lifeCost / 100}, not the months. The hairline is what newer US cancer drugs buy with $100.`;

  const zoom = document.createElement("div");
  zoom.className = "zoom";
  const zoomTitle = document.createElement("p");
  zoomTitle.className = "zoom-title";
  zoomTitle.textContent = "The hairline, magnified to a single day";
  const day = document.createElement("div");
  day.className = "day-track";
  day.setAttribute("aria-hidden", "true");
  const span = document.createElement("span");
  span.className = "day-span" + (sentId === "cancer" ? " yours" : "");
  const left = (pic.cancerLo / 24) * 100;
  const width = ((pic.cancerHi - pic.cancerLo) / 24) * 100;
  span.style.left = `${left}%`;
  span.style.width = `${width}%`;
  day.append(span);
  const ticks = document.createElement("div");
  ticks.className = "day-ticks";
  ticks.setAttribute("aria-hidden", "true");
  for (const mark of ["0h", "6h", "12h", "18h", "24h"]) {
    const tick = document.createElement("span");
    tick.textContent = mark;
    ticks.append(tick);
  }
  const zoomNote = document.createElement("p");
  zoomNote.className = "scale-note";
  zoomNote.textContent = `The band is the cancer fund, a few hours of one day. The malaria bar is about ${Math.round(pic.days)} of these days laid end to end.`;
  zoom.append(zoomTitle, day, ticks, zoomNote);

  const othersTitle = document.createElement("p");
  othersTitle.className = "zoom-title";
  othersTitle.textContent = "The other three are not on that ruler";

  const others = document.createElement("div");
  others.className = "other-grid";
  const offScale = [
    {
      id: "cash",
      line: "A person received the money and chose. Cash is spread across a whole life, so it is a weak way to buy a death averted.",
    },
    {
      id: "dog",
      line: "One handler will move more freely. The price is years of a trainer’s time, shared across hundreds of gifts.",
    },
    {
      id: "playpump",
      line: "No measured years of life. The same money bought a slice of a pump that delivered less water, with more work, than a hand pump.",
    },
  ];
  for (const item of offScale) {
    const appeal = appealById(item.id);
    const card = document.createElement("article");
    if (item.id === sentId) card.className = "is-yours";
    const name = document.createElement("h3");
    name.textContent = item.id === sentId ? `${appeal.kicker} · your year` : appeal.kicker;
    const big = document.createElement("p");
    big.className = "big";
    big.textContent = appeal.stat.big;
    const line = document.createElement("p");
    line.textContent = item.line;
    card.append(name, big, line);
    others.append(card);
  }

  const othersNote = document.createElement("p");
  othersNote.className = "scale-note";
  othersNote.textContent = "An empty life-year bar would look like a score of zero. These three bought something else, and the something else is the number above each note.";

  figure.append(kicker, times, timesNote, axis, malaria, cancer, note, zoom, othersTitle, others, othersNote);
  return figure;
}

function openCompare() {
  const compare = document.getElementById("compare");
  compare.hidden = false;
  compare.replaceChildren();

  const h = document.createElement("h2");
  h.textContent = "The other years";
  const lead = document.createElement("p");
  lead.textContent = "Same hundred dollars, sent the same day, down a different appeal. The drawing is how much healthy life each one is estimated to buy. Your year stays marked. It is not a grade.";
  compare.append(h, lead, renderEfficiencyChart(state.sent));

  const list = document.createElement("div");
  list.className = "compare-list";
  const ordered = [appealById(state.sent), ...world.appeals.filter((a) => a.id !== state.sent)];
  for (const appeal of ordered) {
    const row = document.createElement("article");
    row.className = "compare-item" + (appeal.id === state.sent ? " yours" : "");
    const stat = document.createElement("div");
    if (appeal.id === state.sent) {
      const tag = document.createElement("p");
      tag.className = "yours-tag";
      tag.textContent = "The year you got";
      stat.append(tag);
    }
    const big = document.createElement("p");
    big.className = "stat-big";
    big.textContent = appeal.stat.big;
    stat.append(big);
    const body = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = appeal.kicker;
    const label = document.createElement("p");
    label.className = "stat-label";
    label.textContent = appeal.stat.label;
    const scene = document.createElement("p");
    scene.textContent = appeal.yearLater;
    body.append(title, label, scene);
    row.append(stat, body);
    list.append(row);
  }
  compare.append(list);

  const divergeTitle = document.createElement("h2");
  divergeTitle.textContent = "Do you know why these years diverge?";
  const divergeLead = document.createElement("p");
  divergeLead.textContent = "Three reasons. Open any of them. None of them is a verdict on the people who give.";
  const flips = document.createElement("div");
  flips.className = "flip-list";
  const opened = new Set();

  const coda = document.createElement("div");
  coda.hidden = true;
  const codaP = document.createElement("p");
  codaP.textContent = "Nothing here says a patient in your city matters less than a child under a net. It says the price of helping is different, and that some appeals were checked. People who call this effective altruism are mostly insisting on that second part: keep the sympathy, and also ask what the year did. Splitting the hundred would not blend the stories into a moderate one. It would buy smaller pieces of different years, each at its own price.";
  coda.append(codaP);

  for (const item of DIVERGENCE) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "flip";
    button.setAttribute("aria-expanded", "false");
    button.textContent = item.q;
    const note = document.createElement("div");
    note.className = "note";
    note.hidden = true;
    const p = document.createElement("p");
    p.textContent = item.a;
    note.append(p);
    button.addEventListener("click", () => {
      const open = note.hidden;
      note.hidden = !open;
      button.setAttribute("aria-expanded", String(open));
      if (open) opened.add(item.id);
      coda.hidden = opened.size < DIVERGENCE.length;
    });
    flips.append(button, note);
  }

  const valueTitle = document.createElement("h2");
  valueTitle.textContent = "What should the next hundred buy?";
  const valueLead = document.createElement("p");
  valueLead.textContent = "The year gave you sizes. It does not pick a value. This is not graded.";
  const values = document.createElement("div");
  values.className = "values";
  const response = document.createElement("div");
  response.className = "note";
  response.hidden = true;

  for (const option of VALUES) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option.label;
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      state.value = option.id;
      for (const peer of values.querySelectorAll("button")) {
        peer.setAttribute("aria-pressed", String(peer === button));
      }
      response.hidden = false;
      response.replaceChildren();
      const p = document.createElement("p");
      p.textContent = option.respond(state.sent);
      response.append(p);
    });
    values.append(button);
  }

  const actions = document.createElement("div");
  actions.className = "row-actions";
  const again = document.createElement("button");
  again.type = "button";
  again.className = "primary";
  again.textContent = "Send another $100";
  again.addEventListener("click", () => {
    state.selected = null;
    goto("board");
    renderBoard();
  });
  const sources = document.createElement("button");
  sources.type = "button";
  sources.className = "texty";
  sources.textContent = "Read the sources";
  sources.addEventListener("click", openSources);
  actions.append(again, sources);

  const seenNote = document.createElement("p");
  seenNote.className = "foot-note";
  if (state.seen.size === world.appeals.length) {
    seenNote.textContent = "You have seen every year on the desk. The appeals still disagree. You have the sizes now.";
  } else {
    seenNote.textContent = `Years seen: ${state.seen.size} of ${world.appeals.length}. The appeals you have not opened are still on the desk, unchanged.`;
  }

  compare.append(divergeTitle, divergeLead, flips, coda, valueTitle, valueLead, values, response, actions, seenNote);
  document.getElementById("compare-launch").hidden = true;
  compare.scrollIntoView({ behavior: "smooth", block: "start" });
}

function openSources() {
  document.getElementById("sources").showModal();
}

document.getElementById("begin").addEventListener("click", () => {
  state.selected = null;
  goto("board");
  renderBoard();
});

document.getElementById("send").addEventListener("click", () => {
  if (state.selected) startYear(state.selected);
});

document.getElementById("advance").addEventListener("click", advanceYear);
document.getElementById("skip-year").addEventListener("click", openResult);
document.getElementById("open-why").addEventListener("click", openWhy);
document.getElementById("open-compare").addEventListener("click", openCompare);
document.getElementById("open-sources-board").addEventListener("click", openSources);
document.getElementById("close-sources").addEventListener("click", () => {
  document.getElementById("sources").close();
});

goto("intro");
