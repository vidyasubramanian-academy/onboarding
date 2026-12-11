/* VSA Teacher Evaluation — pathway checklists, shared by the submission form and the evaluator dashboard.
   To change a checklist, edit it here once; both pages pick it up.
   Each lesson: id (stable key, never rename once live), name, req/reqText, kind ("folder" | "video" | "doc"),
   contents (what the folder or videos should contain), optional linkHelp, ytOnly, noNotes, tagLabel, sub. */

const VIDEO_HELP="A YouTube playlist or video (Public or Unlisted), or a Google Drive folder with the videos and notation.";
const TALAS="Dhruva, Matya, Rupaka, Jhampa, Triputa, Ata and Eka tala";
function carnaticGroups(m){ // m = true for melodic instruments: early lessons are videos showing both hands
  const vid=(l,n)=>m?Object.assign(l,{kind:"video",linkHelp:VIDEO_HELP}):l;
  const v=m?"videos":"audio files", one=m?"video":"audio file", hands=m?", showing both left- and right-hand fingering":"";
  return [
    {id:"g1",name:"Basics",lessons:[
      vid({id:"sarali",name:"Sarali varisai",req:"All 14",speeds:"3 speeds",kind:"folder",contents:[`14 ${v}, Sarali varisai 1 to 14, each in all 3 speeds one after another${hands}`,"The notation for all 14"]}),
      vid({id:"janta",name:"Janta varisai",req:"5",speeds:"3 speeds",kind:"folder",contents:[`5 ${v}, Janta varisai 1 to 5, each in all 3 speeds one after another${hands}`,"The notation for all 5"]}),
      vid({id:"upper",name:"Upper sthayi varisai",req:"All",speeds:"3 speeds",kind:"folder",contents:[`One ${one} for each upper sthayi varisai, each in all 3 speeds one after another${hands}`,"The notation for each"]}),
      vid({id:"dhattu",name:"Dhattu varisai",req:"All",speeds:"3 speeds",kind:"folder",contents:[`One ${one} for each dhattu varisai, each in all 3 speeds one after another${hands}`,"The notation for each"]}),
      {id:"alankaram",name:"Alankarams",req:"All 7",speeds:"3 speeds",kind:"video",linkHelp:m?VIDEO_HELP:"A YouTube link (a playlist, or one video with all 7) or a Google Drive folder link with the videos and notation.",contents:[`7 videos, one for each alankaram (${TALAS}), each in all 3 speeds${hands}`,"The notation for all 7"]}
    ]},
    {id:"g2",name:"Geethams, Swarajathi and Jatiswaram",lessons:[
      vid({id:"pillari",name:"Pillari geethams",req:"4",kind:"folder",contents:[`4 ${v}, one per geetham${hands}. Each: raga intro, arohanam and avarohanam, swaram and sahithyam`,"The notation for each geetham"]}),
      vid({id:"geetham",name:"Other geethams",req:"2",kind:"folder",contents:[`2 ${v}, one per geetham, in different ragas${hands}. Each: raga intro, arohanam and avarohanam, swaram and sahithyam`,"The notation for each geetham"]}),
      {id:"swarajathi",name:"Swarajathi",req:"1",kind:"folder",contents:["1 audio file: raga intro, arohanam and avarohanam, swaram and sahithyam","The notation"]},
      {id:"jatiswaram",name:"Jatiswaram",req:"1",kind:"folder",contents:["1 audio file: raga intro with arohanam and avarohanam","The notation"]}
    ]},
    {id:"g3",name:"Songs",lessons:[
      {id:"nottu",name:"Nottuswaras or simple kritis",sub:"e.g. Divya nama, Utsava sampradaya",req:"4",kind:"folder",contents:["4 audio files, one per song. Each: raga intro, arohanam and avarohanam, swaram and sahithyam","The notation for each song"]},
      {id:"bhajan",name:"Small bhajans",req:"4",kind:"folder",contents:["4 audio files, one per bhajan. Each: raga intro with arohanam and avarohanam","The notation for each bhajan"]}
    ]},
    {id:"g4",name:"Varnams and Kritis",lessons:[
      {id:"varnam",name:"Adi tala varnams",req:"3",speeds:"2 speeds",kind:"folder",contents:["3 audio files, one per varnam (e.g. Mohanam + Kalyani, or Sankarabharanam + Abhogi). Each: raga intro, arohanam and avarohanam, swaram (2 speeds) and sahithyam (2 speeds)","The notation for each varnam"]},
      {id:"kriti",name:"Kritis",req:"4",kind:"folder",contents:["4 audio files: 1 Thyagaraja kriti, 1 Dikshitar or Shyama Shastri kriti, 1 kriti by another composer and 1 Tamil kriti. Each: raga intro, arohanam and avarohanam, kriti","The notation for each kriti"]}
    ]}
  ];
}

function talamGroups(inst){
  const both="Both hands visible: edit the video, or record the lesson twice (once showing the left hand, once the right)";
  const mix=`Sruti and metronome in every recording, balanced with the ${inst.toLowerCase()} so all three are audible without headphones`;
  return [{id:"g1",name:"Talam lessons",lessons:[
    {id:"adi",name:"Adi talam lessons",req:"At least 25",kind:"video",ytOnly:true,noNotes:true,contents:["At least 25 sessions of Adi talam, each uploaded to YouTube as its own video and gathered in one playlist",both,mix],linkHelp:"A YouTube playlist (Public or Unlisted)."},
    {id:"rupakam",name:"Rupakam talam lessons",req:"At least 25",kind:"video",ytOnly:true,noNotes:true,contents:["At least 25 sessions of Rupakam talam, each uploaded to YouTube as its own video and gathered in one playlist",both,mix],linkHelp:"A YouTube playlist (Public or Unlisted)."},
    {id:"notes",name:"Lesson notes",req:"1",kind:"doc",contents:["Your notes for the lessons, written in a Word document and converted to PDF","Notation in English, reflecting your own pataantaram"],linkHelp:"A Google Drive link to the PDF, or to a folder holding it."}
  ]}];
}
function tablaGroups(){
  return [{id:"g1",name:"Tabla lessons",lessons:[
    {id:"beginner",name:"Beginner lessons",req:"All",kind:"video",contents:["All your beginner lessons as video recordings","Sruti and metronome in every recording","The notation for each, in English"],linkHelp:VIDEO_HELP},
    {id:"intermediate",name:"Intermediate lessons",req:"All",kind:"folder",contents:["All your intermediate lessons as audio recordings","Sruti and metronome in every recording","The notation for each, in English"]}
  ]}];
}

function slokaGroups(){
  const txt=(n)=>`The text for ${n}, as a PDF in both English and Devanagari`;
  const L=(o)=>Object.assign({kind:"folder",tagLabel:"Audio + text"},o);
  return [
    {id:"g1",name:"Short Slokas",sub:"Modules 1A and 1B",lessons:[
      L({id:"deity",name:"Deity slokas",sub:"Module 1A",req:"6",contents:["6 audio files: slokas on Vinayaka, Saraswathi, Subrahmanya, Rama, Krishna and Siva",txt("each")]}),
      L({id:"timeslokas",name:"Time-specific slokas",sub:"Module 1A",req:"All",contents:["One audio file for each sloka usually recited before going out, while taking food, while studying, before going to bed and before exams",txt("each")]}),
      L({id:"ashtakam1a",name:"Ashtakams",sub:"Module 1A",req:"2",contents:["2 audio files: Totakaashtakam and Krishnaashtakam",txt("each")]}),
      L({id:"ashtakam1b",name:"Ashtakams and Panchakams",sub:"Module 1B",req:"3",contents:["3 audio files: Siva Panchakshara Stotram, Hanumath Ashtakam and Harivarasanam (Sastha Ashtakam)",txt("each")]})
    ]},
    {id:"g2",name:"Bhagavad Gita",sub:"Module 2",lessons:[
      L({id:"gita",name:"Bhagavad Gita chapters",sub:"Module 2",req:"2",reqText:"2 chapters",contents:["2 audio files: Chapter 5 and Chapter 12, each recorded in full",txt("each chapter")]})
    ]},
    {id:"g3",name:"Vishnu Sahasranamam and Special Slokas",sub:"Modules 3 and 5",lessons:[
      L({id:"vsn",name:"Vishnu Sahasranamam",sub:"Module 3",req:"Full",reqText:"Main part, in full",contents:["The main part recorded fully (the dhyana slokas are not needed)",txt("the stotram")]}),
      L({id:"kanaka",name:"Kanakadharastotram",sub:"Module 5",req:"1",reqText:"Full stotram",contents:["The full stotram",txt("the stotram")]}),
      L({id:"aaditya",name:"Aadityahrudayam",sub:"Module 5",req:"1",reqText:"Full stotram",contents:["The full stotram",txt("the stotram")]}),
      L({id:"madhura",name:"Madhuraashtakam",sub:"Module 5",req:"1",reqText:"1 ashtakam",contents:["The full Madhuraashtakam",txt("the ashtakam")]})
    ]}
  ];
}

function hindustaniGroups(){
  const L=(o)=>Object.assign({kind:"folder"},o);
  return [
    {id:"g1",name:"Basics",lessons:[
      L({id:"taan",name:"Taan practice",req:"3",reqText:"3 ragas",contents:["Taan practice in 3 ragas: Yaman, Durga and Khamaj, one audio file per raga","The notation for each"]}),
      L({id:"taal",name:"Taal",req:"5",reqText:"5 taals",contents:["One recording for each of 5 taals: Teentaal, Roopak, Jhaptaal, Dadra and Keherwa","The notation for each"]}),
      L({id:"thaat",name:"Thaat",req:"5",reqText:"5 thaats",contents:["One recording for each of 5 thaats: Bilawal, Kalyan, Khamaj, Bhairav and Kaafi","The notation for each"]})
    ]},
    {id:"g2",name:"Bhajans and Quizzes",lessons:[
      L({id:"hbhajan",name:"Bhajans",req:"5",contents:["5 audio files: simple bhajans for beginners","The notation for each"]}),
      L({id:"quiz",name:"Quizzes",req:"2",reqText:"2 quizzes",tagLabel:"PowerPoint or Google Slides",contents:["2 simple quizzes as PowerPoint (PPT) files or Google Slides, designed to engage beginners"]})
    ]}
  ];
}
const PATHWAYS=[
  {id:"carnatic",name:"Carnatic Vocal",ready:true,
   sample:{label:"Take a look at some sample recordings for your reference",url:"https://drive.google.com/drive/folders/178D4ZQZVlw8AODoWbXhexxldhVIz5JNX?usp=drive_link"},
   guide:"guides/VSA_Carnatic_Vocal_Lesson_Submission_Guide.pdf",
   short:["One Google Drive folder per lesson, with the recordings and notation together.","Share each folder as <b>“Anyone with the link — Viewer”</b>. Alankaram videos on YouTube must be <b>Public</b> or <b>Unlisted</b>."],
   groups:carnaticGroups(false)},
  {id:"melodic",name:"Melodic Instruments",ready:true,instruments:["Violin","Veena","Flute"],
   sample:{label:"Take a look at some sample violin recordings for your reference",url:"https://drive.google.com/drive/folders/1yU6suJMmzoYtKNOlN8W2R_xeSKzzE_KV?usp=sharing"},
   guide:"guides/VSA_Melodic_Instruments_Lesson_Submission_Guide.pdf",
   short:["Sarali varisai to the geethams are <b>videos</b> that show both hands; swarajathi onwards are <b>audio</b>.","One link per lesson, with the notation alongside. Drive folders: <b>“Anyone with the link — Viewer”</b>. YouTube: <b>Public</b> or <b>Unlisted</b>."],
   groups:carnaticGroups(true)},
  {id:"slokas",name:"Shlokas & Tamil Chants",ready:true,
   sample:{label:"Listen to some sample audios for your reference",url:"https://drive.google.com/drive/folders/1H1e0DAtxZIJXHiXqEODFazaMX-mwnYuU"},
   guide:"guides/VSA_Shlokas_Tamil_Chants_Lesson_Submission_Guide.pdf",guidePages:1,
   short:["One Google Drive folder per lesson, with the audio and its text PDF (English and Devanagari) together.","Share each folder as <b>“Anyone with the link — Viewer”</b>. Record with or without sruti, as you're comfortable."],
   groups:slokaGroups()},
  {id:"hindustani",name:"Hindustani Vocal",ready:true,sample:null,
   guide:"guides/VSA_Hindustani_Vocal_Lesson_Submission_Guide.pdf",guidePages:1,
   short:["One Google Drive folder per lesson, with the recordings and their notation together. The quizzes can be PowerPoint or Google Slides.","Use a metronome while recording. Share each folder as <b>“Anyone with the link — Viewer”</b>."],
   groups:hindustaniGroups()},
  {id:"languages",name:"Languages",ready:true,sample:null,askLanguage:true,
   guide:"guides/VSA_Languages_Lesson_Submission_Guide.pdf",guidePages:1,
   short:["10 samples of your teaching material as PDFs, including practice sheets and home assignments, in one Google Drive folder.","They can come from any of the five modules. Share the folder as <b>“Anyone with the link — Viewer”</b>."],
   groups:[{id:"g1",name:"Teaching material",lessons:[
     {id:"lgmaterial",name:"Teaching material samples",req:"10",reqText:"10 samples",kind:"folder",tagLabel:"PDF",
      contents:["10 samples of your teaching material, as PDFs","Include practice sheets and home assignments","They can come from any of the five modules: script and writing basics, reading practice, basic words and grammar, conversation, and advanced or custom"]}]}]},
  {id:"percussion",name:"Percussion Instruments",ready:true,instruments:["Mridangam","Kanjira","Tabla"],sample:null,
   guide:"guides/VSA_Percussion_Instruments_Lesson_Submission_Guide.pdf",guidePages:1,
   shortBy:{Mridangam:"talam",Kanjira:"talam",Tabla:"tabla"},
   shortSets:{talam:["At least 25 Adi talam and 25 Rupakam talam sessions, each its own YouTube video, in one playlist per talam, plus your lesson notes as a PDF.","Show both hands, with sruti and metronome in every recording. YouTube: <b>Public</b> or <b>Unlisted</b>."],
     tabla:["Beginner lessons as videos and intermediate lessons as audio, each with its notation in English.","Sruti and metronome in every recording. YouTube: <b>Public</b> or <b>Unlisted</b>. Drive: <b>“Anyone with the link — Viewer”</b>."]},
   variants:{Mridangam:talamGroups("Mridangam"),Kanjira:talamGroups("Kanjira"),Tabla:tablaGroups()}},
  {id:"bharatanatyam",name:"Bharatanatyam",ready:true,sample:null,
   guide:"guides/VSA_Bharatanatyam_Lesson_Submission_Guide.pdf",guidePages:1,
   short:["10 short videos, each demonstrating a basic adavu, shared as one YouTube playlist or one Google Drive folder.","YouTube: <b>Public</b> or <b>Unlisted</b>. Drive: <b>“Anyone with the link — Viewer”</b>."],
   groups:[{id:"g1",name:"Basic adavus",lessons:[
     {id:"adavus",name:"Basic adavus",req:"10",reqText:"10 videos",kind:"video",noNotes:true,
      contents:["10 videos, each demonstrating a basic adavu","Name each video after the adavu it shows"],
      linkHelp:"A YouTube playlist (Public or Unlisted), or a Google Drive folder with all 10 videos."}]}]},
  {id:"yoga",name:"Yoga",ready:true,sample:null,
   guide:"guides/VSA_Yoga_Lesson_Submission_Guide.pdf",guidePages:1,
   short:["10 short videos, each demonstrating a basic asana, shared as one YouTube playlist or one Google Drive folder.","YouTube: <b>Public</b> or <b>Unlisted</b>. Drive: <b>“Anyone with the link — Viewer”</b>."],
   groups:[{id:"g1",name:"Basic asanas",lessons:[
     {id:"asanas",name:"Basic asanas",req:"10",reqText:"10 videos",kind:"video",noNotes:true,
      contents:["10 videos, each demonstrating a basic asana","Name each video after the asana it shows"],
      linkHelp:"A YouTube playlist (Public or Unlisted), or a Google Drive folder with all 10 videos."}]}]},
  {id:"vedicmath",name:"Vedic Math",ready:true,sample:null,
   guide:"guides/VSA_Vedic_Math_Lesson_Submission_Guide.pdf",guidePages:1,
   short:["10 samples of your teaching material as PDFs, including practice sheets and home assignments, in one Google Drive folder.","Share the folder as <b>“Anyone with the link — Viewer”</b>."],
   groups:[{id:"g1",name:"Teaching material",lessons:[
     {id:"vmmaterial",name:"Teaching material samples",req:"10",reqText:"10 samples",kind:"folder",tagLabel:"PDF",
      contents:["10 samples of your teaching material, as PDFs","Include practice sheets and home assignments"]}]}]}
];
const pathway = id => PATHWAYS.find(p=>p.id===id);
const allGroups = p => p.variants ? Object.values(p.variants).flat() : (p.groups||[]);
PATHWAYS.forEach(p=>allGroups(p).forEach(g=>g.lessons.forEach(l=>l.group=g)));
const groupsOf = (pid,inst) => { const p=pathway(pid||"carnatic"); return p.variants ? (p.variants[inst]||[]) : (p.groups||[]); };
const lessonsOf = (pid,inst) => groupsOf(pid,inst).flatMap(g=>g.lessons);
const ALL_IDS = [...new Set(PATHWAYS.flatMap(p=>allGroups(p).flatMap(g=>g.lessons.map(l=>l.id))))];

const slugify = s => s.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^A-Za-z0-9]+/g,"_").replace(/^_|_$/g,"");
const isYT = u => /^(https?:\/\/)?(www\.|m\.)?(youtube\.com\/(watch\?v=|shorts\/|live\/|playlist\?list=)|youtu\.be\/)[\w-]{6,}/i.test((u||"").trim());
const isDriveFolder = u => /^(https?:\/\/)?drive\.google\.com\/drive\/(u\/\d+\/)?folders\/[\w-]{10,}/i.test((u||"").trim());
const isDriveAny = u => isDriveFolder(u) || /^(https?:\/\/)?drive\.google\.com\/(file\/d|open\?id=)/i.test((u||"").trim());
// does a lesson's entry count as complete?
function linkOK(l,e){ if(l.kind==="doc") return isDriveAny(e.link); if(l.kind==="video"){ if(l.ytOnly) return isYT(e.link)&&(l.noNotes||isDriveAny(e.notes)); return isYT(e.link) ? (l.noNotes||isDriveAny(e.notes)) : isDriveAny(e.link); } return isDriveFolder(e.link); }

