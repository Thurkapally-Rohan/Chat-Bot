import {useEffect,useRef,useState} from 'react';
import {Sparkles,Plus,MessageSquare,Image as ImageIcon,Film,FolderOpen,Settings,PanelLeftClose,PanelLeftOpen,Paperclip,Mic,ArrowUp,Sun,Moon,Copy,Volume2,X,FileText,FileSpreadsheet,Code2,AudioLines,Video,Globe2,ChevronDown,Menu,WandSparkles,AlertCircle} from 'lucide-react';
import {sendChat,checkHealth} from './services/api';

const prompts=[
 ['✦','Explain a complex topic','Make it simple with examples','Explain a complex topic in simple terms with examples.'],
 ['⌘','Write or debug code','Build, review and troubleshoot','Help me write and debug a Python program.'],
 ['▤','Understand a document','Summarize files and extract insights','I want to understand a document. What can you help me extract?'],
 ['◉','Create something visual','Explore image and video creation','Help me plan a creative image or video.']
];
const allowed=new Set('pdf doc docx txt rtf odt md png jpg jpeg webp gif bmp tif tiff svg xls xlsx csv ods json xml ppt pptx odp py js jsx ts html css java c cpp sql php zip mp3 wav m4a aac ogg mp4 mov avi mkv webm'.split(' '));
const ext=f=>(f.name.split('.').pop()||'').toLowerCase();
const fileIcon=f=>['png','jpg','jpeg','webp','gif','bmp','tif','tiff','svg'].includes(ext(f))?ImageIcon:['mp3','wav','m4a','aac','ogg'].includes(ext(f))?AudioLines:['mp4','mov','avi','mkv','webm'].includes(ext(f))?Video:['xls','xlsx','csv','ods'].includes(ext(f))?FileSpreadsheet:['py','js','jsx','ts','html','css','java','c','cpp','sql','php'].includes(ext(f))?Code2:FileText;

export default function App(){
 const [dark,setDark]=useState(true),[collapsed,setCollapsed]=useState(false),[active,setActive]=useState('Chat');
 const [message,setMessage]=useState(''),[attachments,setAttachments]=useState([]),[messages,setMessages]=useState([]);
 const [busy,setBusy]=useState(false),[language,setLanguage]=useState('auto'),[mode,setMode]=useState('balanced');
 const [apiOnline,setApiOnline]=useState(false),[notice,setNotice]=useState(''),[mobileMenu,setMobileMenu]=useState(false);
 const fileRef=useRef(null),inputRef=useRef(null),bottomRef=useRef(null);
 useEffect(()=>{checkHealth().then(setApiOnline)},[]);
 useEffect(()=>{bottomRef.current?.scrollIntoView({behavior:'smooth'})},[messages,busy]);
 const addFiles=list=>{
  const next=Array.from(list),good=next.filter(f=>allowed.has(ext(f))&&f.size<=25*1024*1024);
  if(next.length>good.length)setNotice(`${next.length-good.length} file(s) skipped: unsupported format or larger than 25 MB.`);
  setAttachments(old=>[...old,...good].slice(0,10));
 };
 const submit=async text=>{
  const value=(text??message).trim(); if((!value&&!attachments.length)||busy)return;
  const selected=[...attachments];
  setMessages(old=>[...old,{role:'user',content:value||'Please analyze the attached file(s).',files:selected.map(f=>f.name)}]);
  setMessage('');setAttachments([]);setBusy(true);setNotice('');
  try{const result=await sendChat(value||'Please analyze the attached file(s).',language,mode,selected);setMessages(old=>[...old,{role:'assistant',content:result.answer||'No answer returned.'}]);}
  catch(e){setMessages(old=>[...old,{role:'assistant',content:`I could not reach the backend. ${e.message} Start the Django server and try again.`}]);}
  finally{setBusy(false);inputRef.current?.focus();}
 };
 const voice=()=>{
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){setNotice('Voice input is not supported in this browser. Try recent Chrome.');return;}
  const r=new SR();r.lang=language==='auto'?'en-IN':language;
  r.onresult=e=>setMessage(v=>`${v}${v?' ':''}${e.results[0][0].transcript}`);
  r.onerror=()=>setNotice('Voice recognition failed. Check microphone permission.');r.start();
 };
 const speak=t=>{if(!window.speechSynthesis){setNotice('Speech playback is not supported.');return;}window.speechSynthesis.cancel();window.speechSynthesis.speak(new SpeechSynthesisUtterance(t));};
 const copy=t=>navigator.clipboard?.writeText(t).then(()=>setNotice('Copied to clipboard.'));
 const newChat=()=>{setMessages([]);setAttachments([]);setMessage('');setActive('Chat');setMobileMenu(false);};
 const nav=[['Chat',MessageSquare],['Image Studio',ImageIcon],['Video Studio',Film],['My Creations',FolderOpen]];
 const studio=active==='Image Studio'||active==='Video Studio';
 return <div className={`app ${dark?'dark':'light'}`} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();addFiles(e.dataTransfer.files);}}>
  <aside className={`sidebar ${collapsed?'collapsed':''} ${mobileMenu?'mobile-open':''}`}>
   <div className="brand"><div className="brand-mark"><Sparkles size={19}/></div>{!collapsed&&<div><b>NEXORA</b><span>AI</span></div>}<button className="icon-btn side-toggle" onClick={()=>setCollapsed(!collapsed)}>{collapsed?<PanelLeftOpen/>:<PanelLeftClose/>}</button></div>
   <button className="new-chat" onClick={newChat}><Plus size={18}/>{!collapsed&&'New chat'}</button>
   <div className="nav-label">{!collapsed&&'WORKSPACE'}</div>
   <nav>{nav.map(([name,Icon])=><button key={name} className={`nav-item ${active===name?'selected':''}`} onClick={()=>{setActive(name);setMobileMenu(false)}}><Icon size={18}/>{!collapsed&&name}</button>)}</nav>
   {!collapsed&&<><div className="nav-label history-label">RECENT</div><div className="empty-history"><MessageSquare size={16}/>Your conversations will appear here.</div></>}
   <div className="sidebar-bottom"><button className="nav-item" onClick={()=>setNotice('Settings and account management are planned next.')}><Settings size={18}/>{!collapsed&&'Settings'}</button>
   {!collapsed&&<div className="profile"><div className="avatar">G</div><div><b>Guest workspace</b><small>Local session</small></div><i/></div>}</div>
  </aside>
  <main className="main">
   <header className="topbar"><div className="top-left"><button className="icon-btn mobile-menu-btn" onClick={()=>setMobileMenu(!mobileMenu)}><Menu/></button><span className="breadcrumb">Workspace <b>/</b> {active}</span></div>
    <div className="top-actions"><span className={`status ${apiOnline?'online':''}`}><i/>{apiOnline?'Backend connected':'Local preview'}</span><button className="icon-btn" onClick={()=>setDark(!dark)}>{dark?<Sun size={18}/>:<Moon size={18}/>}</button><button className="upgrade" onClick={()=>setNotice('Configure a provider in backend/.env to enable live AI.') }><Sparkles size={15}/> AI setup</button></div>
   </header>
   {studio?<section className="studio"><div className="studio-icon">{active==='Image Studio'?<ImageIcon/>:<Film/>}</div><div className="eyebrow">NEXORA CREATIVE</div><h1>{active==='Image Studio'?'Imagine anything.':'Bring ideas to motion.'}</h1><p>{active==='Image Studio'?'Create and refine visuals from a description.':'Turn a text prompt or image concept into a video.'}</p>
    <div className="studio-card"><label>{active==='Image Studio'?'Describe the image you want to create':'Describe the video you want to create'}</label><textarea value={message} onChange={e=>setMessage(e.target.value)} placeholder="Describe your creative idea..."/><div className="studio-footer"><span>Generation provider connection required</span><button className="send-btn" onClick={()=>setNotice('Connect a compatible image/video generation provider to activate generation.')}><WandSparkles size={16}/> Generate</button></div></div>
    <div className="provider-note"><AlertCircle size={16}/> Media generation requires a compatible provider API and may incur usage charges.</div></section>
   :active==='My Creations'?<section className="studio"><div className="studio-icon"><FolderOpen/></div><h1>Your creative space.</h1><p>Generated media will be collected here when providers are connected.</p><div className="empty-creation"><Sparkles/><b>No creations yet</b><span>Your generated media will appear here.</span></div></section>
   :<section className={`chat-area ${messages.length?'has-messages':''}`}>
    {messages.length===0?<div className="welcome"><div className="hero-orb"><Sparkles size={28}/></div><div className="eyebrow">YOUR MULTIMODAL AI COMPANION</div><h1>One platform.<br/><em>Infinite possibilities.</em></h1><p>Think, create, learn and solve — all in one intelligent workspace.</p>
     <div className="prompt-grid">{prompts.map(([symbol,title,desc,prompt])=><button className="prompt-card" key={title} onClick={()=>{setMessage(prompt);inputRef.current?.focus()}}><span className="prompt-symbol">{symbol}</span><b>{title}</b><small>{desc}</small></button>)}</div></div>
    :<div className="messages">{messages.map((m,i)=><div className={`message-row ${m.role}`} key={i}><div className={`message-avatar ${m.role}`}>{m.role==='assistant'?<Sparkles size={16}/>: 'G'}</div><div className="message-body"><div className="message-author">{m.role==='assistant'?'Nexora AI':'You'}</div><div className="message-content">{m.content}</div>{m.files?.length>0&&<div className="attached-list">{m.files.map(f=><span key={f}><FileText size={13}/>{f}</span>)}</div>}{m.role==='assistant'&&<div className="message-tools"><button onClick={()=>copy(m.content)}><Copy size={14}/> Copy</button><button onClick={()=>speak(m.content)}><Volume2 size={14}/> Read aloud</button></div>}</div></div>)}{busy&&<div className="message-row assistant"><div className="message-avatar assistant"><Sparkles size={16}/></div><div className="typing"><i/><i/><i/><span>Nexora is thinking</span></div></div>}<div ref={bottomRef}/></div>}
    <div className="composer-wrap">{attachments.length>0&&<div className="attachment-tray">{attachments.map((f,i)=>{const Icon=fileIcon(f);return <div className="file-chip" key={`${f.name}-${i}`}><Icon size={15}/><span>{f.name}</span><button onClick={()=>setAttachments(a=>a.filter((_,n)=>n!==i))}><X size={13}/></button></div>})}</div>}
     {notice&&<div className="notice"><AlertCircle size={14}/>{notice}<button onClick={()=>setNotice('')}><X size={13}/></button></div>}
     <div className="composer"><textarea ref={inputRef} rows="1" value={message} onChange={e=>setMessage(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();submit()}}} placeholder="Ask anything, or drop files here..."/>
      <div className="composer-controls"><div className="control-left"><button className="tool-btn" onClick={()=>fileRef.current?.click()}><Paperclip size={18}/><span>Attach</span></button><input ref={fileRef} type="file" multiple hidden onChange={e=>{addFiles(e.target.files);e.target.value=''}}/><button className="tool-btn" onClick={voice}><Mic size={17}/><span>Voice</span></button>
       <div className="language-select"><Globe2 size={14}/><select value={language} onChange={e=>setLanguage(e.target.value)}><option value="auto">Auto language</option><option value="en-US">English</option><option value="te-IN">తెలుగు</option><option value="hi-IN">हिन्दी</option><option value="ta-IN">தமிழ்</option><option value="kn-IN">ಕನ್ನಡ</option><option value="ml-IN">മലയാളം</option><option value="ur-PK">اردو</option><option value="fr-FR">Français</option><option value="es-ES">Español</option><option value="de-DE">Deutsch</option><option value="ja-JP">日本語</option><option value="zh-CN">中文</option></select><ChevronDown size={12}/></div></div>
       <div className="control-right"><select className="mode-select" value={mode} onChange={e=>setMode(e.target.value)}><option value="fast">Fast</option><option value="balanced">Balanced</option><option value="detailed">Detailed</option></select><button className="send-btn" disabled={busy||(!message.trim()&&!attachments.length)} onClick={()=>submit()}>{busy?'…':<ArrowUp size={19}/>}</button></div></div>
     </div><div className="disclaimer">Nexora AI can make mistakes. Verify important information. <span>•</span> Max 25 MB per file</div>
    </div>
   </section>}
  </main>
 </div>;
}
