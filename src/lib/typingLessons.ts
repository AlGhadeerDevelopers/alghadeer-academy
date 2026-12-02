export interface TypingLesson {
  title: string;
  text: string;
}

export const TYPING_LESSONS: TypingLesson[] = [
  { title: "01. Home Row Mastery (ASDF JKL;)", text: "asdf jkl; asdf jkl; fall lad sad ask dad flask salad fall ask dad lad sad flask salad all fall ask dad;" },
  { title: "02. Home Row Business Words", text: "a glad lad had a small glass flask; a lass shall ask dad a fair dash; all lads had a grand hall pass;" },
  { title: "03. Top Row Precision (QWERTY UIOP)", text: "power quiet write tower quote equip report write quiet power route troop pure wire quote write tower report" },
  { title: "04. Bottom Row Control (ZXCV BNM)", text: "cabin zebra move calm voice exam bronze mixer vibe zone climb next velvet maximum balance common zebra" },
  { title: "05. Capitals & Professional Sentences", text: "Al Ghadeer Digital Services delivers reliable software, cloud platforms, and digital transformation across Pakistan and global markets." },
  { title: "06. Numbers, Dates & Financial Figures", text: "Invoice #2026-084 dated 01 December 2026 totals PKR 145,500 with SECP CUIN 0368510 and FBR NTN K718254 verified online." },
  { title: "07. Corporate Email Drafting", text: "Dear Client, thank you for partnering with Al Ghadeer Digital Services. Your project milestone is complete and ready for live review today." },
  { title: "08. Software Engineering & AI Terms", text: "TypeScript, Next.js App Router, PostgreSQL Row Level Security, and automated CI/CD pipelines ensure scalable production performance." },
  { title: "09. Legal & Compliance Documentation", text: "Pursuant to the Companies Act, the Single Member Company maintains accurate statutory registers, audited financial records, and verified digital certificates." },
  { title: "10. High-Speed Rhythm Sprint", text: "The quick brown fox jumps over the lazy dog while steady rhythm and focused accuracy unlock effortless typing speed every single day." },
  { title: "11. Client Proposal & Executive Brief", text: "Our engineering team designs responsive web platforms, interactive dashboards, and secure cloud databases tailored to your business goals." },
  { title: "12. OFFICIAL EXAM — Business Typing Certification", text: "Al Ghadeer Digital Services conducts official quarterly typing examinations to certify speed, accuracy, and professional keyboard proficiency. Consistent finger placement on the home row allows candidates to achieve more than thirty five net words per minute with eighty five percent or higher accuracy across real corporate documents, client emails, and technical reports." }
];

export interface KeyDef {
  k: string;
  l: string;
  f: string;
  w?: string;
}

export const KB_ROWS: KeyDef[][] = [
  [{k:"`",l:"`",f:"lp"},{k:"1",l:"1",f:"lp"},{k:"2",l:"2",f:"lr"},{k:"3",l:"3",f:"lm"},{k:"4",l:"4",f:"li"},{k:"5",l:"5",f:"li"},{k:"6",l:"6",f:"ri"},{k:"7",l:"7",f:"ri"},{k:"8",l:"8",f:"rm"},{k:"9",l:"9",f:"rr"},{k:"0",l:"0",f:"rp"},{k:"-",l:"-",f:"rp"},{k:"=",l:"=",f:"rp"},{k:"Backspace",l:"⌫",f:"rp",w:"w-20"}],
  [{k:"Tab",l:"Tab",f:"lp",w:"w-16"},{k:"q",l:"Q",f:"lp"},{k:"w",l:"W",f:"lr"},{k:"e",l:"E",f:"lm"},{k:"r",l:"R",f:"li"},{k:"t",l:"T",f:"li"},{k:"y",l:"Y",f:"ri"},{k:"u",l:"U",f:"ri"},{k:"i",l:"I",f:"rm"},{k:"o",l:"O",f:"rr"},{k:"p",l:"P",f:"rp"},{k:"[",l:"[",f:"rp"},{k:"]",l:"]",f:"rp"},{k:"\\",l:"\\",f:"rp",w:"w-16"}],
  [{k:"Caps",l:"Caps",f:"lp",w:"w-20"},{k:"a",l:"A",f:"lp"},{k:"s",l:"S",f:"lr"},{k:"d",l:"D",f:"lm"},{k:"f",l:"F",f:"li"},{k:"g",l:"G",f:"li"},{k:"h",l:"H",f:"ri"},{k:"j",l:"J",f:"ri"},{k:"k",l:"K",f:"rm"},{k:"l",l:"L",f:"rr"},{k:";",l:";",f:"rp"},{k:"'",l:"'",f:"rp"},{k:"Enter",l:"Enter",f:"rp",w:"w-20"}],
  [{k:"Shift",l:"Shift",f:"lp",w:"w-24"},{k:"z",l:"Z",f:"lp"},{k:"x",l:"X",f:"lr"},{k:"c",l:"C",f:"lm"},{k:"v",l:"V",f:"li"},{k:"b",l:"B",f:"li"},{k:"n",l:"N",f:"ri"},{k:"m",l:"M",f:"ri"},{k:",",l:",",f:"rm"},{k:".",l:".",f:"rr"},{k:"/",l:"/",f:"rp"},{k:"ShiftR",l:"Shift",f:"rp",w:"w-24"}],
  [{k:" ",l:"SPACEBAR (Thumb)",f:"th",w:"w-64"}]
];

export const FINGER_NAMES: Record<string, string> = {
  lp: "Left Pinky", lr: "Left Ring Finger", lm: "Left Middle Finger", li: "Left Index Finger",
  ri: "Right Index Finger", rm: "Right Middle Finger", rr: "Right Ring Finger", rp: "Right Pinky", th: "Either Thumb"
};

export const FINGER_COLORS: Record<string, string> = {
  lp: "#f43f5e", lr: "#f59e0b", lm: "#10b981", li: "#3b82f6",
  ri: "#8b5cf6", rm: "#06b6d4", rr: "#ec4899", rp: "#f97316", th: "#c59b27"
};
