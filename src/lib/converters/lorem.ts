const LOREM = "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum".split(" ");

const HIPSTER = "vinyl tousled twee austin marfa polaroid lomo art party brunch banh mi cred pour-over chambray bicycle rights selvage fixie wayfarers etsy mlkshk humblebrag freegan tofu mustache cardigan kale yr small batch keytar leggings 90's beard chia gluten-free roof party photo booth letterpress narwhal trust fund cliche tumblr microdosing tilde activated charcoal".split(" ");

const PIRATE = "ahoy avast matey scallywag landlubber hearties grog doubloon plunder yo-ho-ho buccaneer galleon cutlass cannon parley jolly roger booty treasure savvy aye cap'n shanty squiffy poop deck mizzenmast keelhaul sea legs scurvy quartermaster anchor compass kraken maroon swab brig fathom rum tankard".split(" ");

const TECH = "synergy leverage paradigm scalable agile blockchain serverless microservice container orchestration kubernetes pipeline observability telemetry refactor abstraction polymorphism idempotent eventually consistent sharding latency throughput throughput optimistic locking cache invalidation race condition memoization tail-call closure thunk monad functor algebraic effect zero-cost reactive declarative composable".split(" ");

export type LoremFlavor = "lorem" | "hipster" | "pirate" | "tech";

const BANKS: Record<LoremFlavor, string[]> = { lorem: LOREM, hipster: HIPSTER, pirate: PIRATE, tech: TECH };

function pick(words: string[]): string { return words[Math.floor(Math.random() * words.length)]; }

function sentence(words: string[], min = 6, max = 16): string {
  const n = min + Math.floor(Math.random() * (max - min));
  const out: string[] = [];
  for (let i = 0; i < n; i++) out.push(pick(words));
  out[0] = out[0].charAt(0).toUpperCase() + out[0].slice(1);
  // sprinkle in a comma
  if (n > 8) out.splice(Math.floor(n / 2), 0, out.splice(Math.floor(n / 2), 1)[0] + ",");
  return out.join(" ") + ".";
}

function paragraph(words: string[], sentences = 4): string {
  const out: string[] = [];
  for (let i = 0; i < sentences; i++) out.push(sentence(words));
  return out.join(" ");
}

export function generate(flavor: LoremFlavor, unit: "paragraphs" | "sentences" | "words", count: number, startWithLorem = true): string {
  const words = BANKS[flavor];
  if (unit === "words") {
    const out: string[] = [];
    for (let i = 0; i < count; i++) out.push(pick(words));
    if (flavor === "lorem" && startWithLorem && count >= 2) { out[0] = "Lorem"; out[1] = "ipsum"; }
    return out.join(" ");
  }
  if (unit === "sentences") {
    const out: string[] = [];
    for (let i = 0; i < count; i++) out.push(sentence(words));
    if (flavor === "lorem" && startWithLorem) out[0] = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.";
    return out.join(" ");
  }
  const out: string[] = [];
  for (let i = 0; i < count; i++) out.push(paragraph(words, 3 + Math.floor(Math.random() * 4)));
  if (flavor === "lorem" && startWithLorem) {
    out[0] = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. " + out[0];
  }
  return out.join("\n\n");
}