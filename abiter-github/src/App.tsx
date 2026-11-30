import { useState, type DragEvent, type MouseEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Home, Sparkles, Map, Compass, BookOpen, Settings, Star, Plus, WandSparkles,
  Moon, Sun, Heart, ArrowRight, RotateCcw, Check, X, Trash2, Volume2, VolumeX,
  Eye, LockKeyhole, Smile, ChevronRight, PartyPopper
} from 'lucide-react'
import { Alien, Placement, useAbiter } from './store'

type Tab = 'home' | 'create' | 'map' | 'explore' | 'dex'
const nav: { id: Tab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: '홈', icon: Home }, { id: 'create', label: '외계인 만들기', icon: Sparkles },
  { id: 'map', label: '나만의 지도', icon: Map }, { id: 'explore', label: '탐험하기', icon: Compass },
  { id: 'dex', label: '내 도감', icon: BookOpen }
]
const colors = ['#9DE9D7','#A9B9FF','#F6C7D8','#FFE08A','#C7A6F7','#A8D9FF','#F6B58D','#D2E7A2']
const themes = [
  { id: 'moon', name: '달 기지', emoji: '🌙', cls: 'moon-map' },
  { id: 'forest', name: '우주 숲', emoji: '🌳', cls: 'forest-map' },
  { id: 'village', name: '별의 마을', emoji: '🏡', cls: 'village-map' },
  { id: 'deep', name: '깊은 우주', emoji: '🌌', cls: 'deep-map' }
]
const personalities = ['호기심 많은', '용감한', '상상력이 풍부한']
const eyeOptions = ['● ●', '◕ ◕', '♥ ♥']
const antennaOptions = ['〰', '✦', '⌁']

function AlienArt({ alien, size = 94 }: { alien?: Alien; size?: number }) {
  const color = alien?.parts.color || '#9DE9D7'
  const eyes = alien?.parts.eyes || '● ●'
  const antenna = alien?.parts.antenna || '✦'
  return <svg width={size} height={size * 1.12} viewBox="0 0 120 134" role="img" aria-label={alien?.name || '외계인 친구'}>
    <path d="M60 34 Q34 5 28 18 Q25 29 49 42" fill="none" stroke={color} strokeWidth="7" strokeLinecap="round"/>
    <path d="M60 34 Q85 2 96 18 Q99 30 72 43" fill="none" stroke={color} strokeWidth="7" strokeLinecap="round"/>
    <circle cx="60" cy="73" r="47" fill={color} stroke="#253252" strokeWidth="4"/>
    {eyes === '♥ ♥' ? <>
      <text x="43" y="76" textAnchor="middle" fontSize="24" fill="#26324d">♥</text><text x="77" y="76" textAnchor="middle" fontSize="24" fill="#26324d">♥</text>
    </> : eyes === '◕ ◕' ? <>
      <circle cx="43" cy="69" r="11" fill="#26324d"/><circle cx="77" cy="69" r="11" fill="#26324d"/>
      <path d="M32 68 A11 11 0 0 1 54 68 M66 68 A11 11 0 0 1 88 68" fill="none" stroke={color} strokeWidth="4"/>
      <circle cx="46" cy="72" r="3" fill="white"/><circle cx="80" cy="72" r="3" fill="white"/>
    </> : <>
      <ellipse cx="43" cy="68" rx="9" ry="12" fill="#26324d"/><ellipse cx="77" cy="68" rx="9" ry="12" fill="#26324d"/>
      <circle cx="46" cy="64" r="3" fill="white"/><circle cx="80" cy="64" r="3" fill="white"/>
    </>}
    <path d="M49 89 Q60 100 72 89" fill="none" stroke="#26324d" strokeWidth="4" strokeLinecap="round"/>
    <circle cx="27" cy="83" r="7" fill="#F69EB5" opacity=".7"/><circle cx="93" cy="83" r="7" fill="#F69EB5" opacity=".7"/>
    <path d="M26 105 Q60 126 94 105" fill="none" stroke="#26324d" strokeWidth="5" strokeLinecap="round"/>
    <text x="60" y="18" textAnchor="middle" fontSize="19" fontWeight="bold" fill="#fff">{antenna}</text>
  </svg>
}
function Header({ title, subtitle, night = false }: { title: string; subtitle: string; night?: boolean }) {
  const { state } = useAbiter()
  return <header className="topbar">
    <div><div className="brand"><span className="brand-mark">✦</span> ABITER</div><h1>{title}</h1><p>{subtitle}</p></div>
    <div className="top-actions"><span className="shard-pill">✧ {state.inventory.starShards} 별 조각</span><span className="avatar-mini">{night ? '🌙' : '👾'}</span></div>
  </header>
}
function App() {
  const [tab, setTab] = useState<Tab>('home')
  const [tabHistory, setTabHistory] = useState<Tab[]>([])
  const [parentOpen, setParentOpen] = useState(false)
  const { state } = useAbiter()
  const goTo = (next: Tab) => {
    if (next === tab) return
    setTabHistory(history => [...history, tab])
    setTab(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const goBack = () => {
    const previous = tabHistory[tabHistory.length - 1] || 'home'
    setTabHistory(history => history.slice(0, -1))
    setTab(previous)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  return <div className="app-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <main className="main-content">
      {tab !== 'home' && <div className="page-toolbar"><button className="global-back" onClick={goBack} aria-label="이전 화면으로 돌아가기"><ArrowRight size={16} className="back-arrow"/> 뒤로가기</button><button className="home-shortcut" onClick={() => goTo('home')}>홈으로</button></div>}
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .2 }}>
          {tab === 'home' && <HomePage go={goTo}/>}
          {tab === 'create' && <CreatePage onSaved={() => goTo('dex')}/>}
          {tab === 'map' && <MapPage/>}
          {tab === 'explore' && <ExplorePage/>}
          {tab === 'dex' && <DexPage/>}
        </motion.div>
      </AnimatePresence>
      <button className="parent-entry" onClick={() => setParentOpen(true)}><LockKeyhole size={15}/> 보호자 설정</button>
    </main>
    <nav className="bottom-nav" aria-label="주요 메뉴">
      {nav.map(item => {
        const Icon = item.icon
        return <button key={item.id} className={tab === item.id ? 'nav-item active' : 'nav-item'} onClick={() => goTo(item.id)}>
          <Icon size={21} strokeWidth={tab === item.id ? 2.7 : 2}/><span>{item.label}</span>
        </button>
      })}
    </nav>
    {parentOpen && <ParentGate onClose={() => setParentOpen(false)}/>}
  </div>
}
function HomePage({ go }: { go: (tab: Tab) => void }) {
  const { state } = useAbiter()
  const featured = state.aliens[0]
  return <>
    <Header title="안녕, 우주 탐험가!" subtitle="오늘은 어떤 모험을 해볼까?"/>
    <section className="hero-card">
      <div className="hero-copy"><span className="eyebrow">YOUR LITTLE UNIVERSE</span><h2>나만의 우주 친구와<br/>새로운 하루를 시작해!</h2><p>상상하는 모든 것이 별이 되는 곳</p>
        <button className="primary-btn" onClick={() => go('create')}>우주 친구 만들기 <ArrowRight size={17}/></button></div>
      <div className="hero-alien"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><AlienArt alien={featured} size={148}/><span className="hero-star">✦</span></div>
    </section>
    <div className="section-heading"><div><span className="eyebrow">QUICK PLAY</span><h2>무엇을 해볼까?</h2></div><span className="soft-label">원하는 놀이를 골라봐</span></div>
    <div className="quick-grid">
      <button className="quick-card mint-card" onClick={() => go('create')}><span className="quick-icon">🎨</span><b>외계인 만들기</b><small>나만의 친구 꾸미기</small><ChevronRight/></button>
      <button className="quick-card lilac-card" onClick={() => go('map')}><span className="quick-icon">🪐</span><b>나만의 지도</b><small>우주 마을 꾸미기</small><ChevronRight/></button>
      <button className="quick-card peach-card" onClick={() => go('explore')}><span className="quick-icon">🌟</span><b>탐험하기</b><small>별 조각을 찾아봐</small><ChevronRight/></button>
      <button className="quick-card blue-card" onClick={() => go('dex')}><span className="quick-icon">📖</span><b>내 도감</b><small>친구와 보상 모아보기</small><ChevronRight/></button>
    </div>
    <section className="home-bottom">
      <div className="mini-panel"><div className="panel-icon">👾</div><div><b>나의 우주 친구</b><p>{featured ? `${featured.name} · ${featured.personality}` : '아직 친구가 없어. 첫 친구를 만들어볼까?'}</p></div><button className="circle-arrow" onClick={() => go(featured ? 'dex' : 'create')}><ArrowRight size={17}/></button></div>
      <div className="mini-panel stars-panel"><div className="panel-icon">✨</div><div><b>별 조각 모으기</b><p>지금까지 {state.inventory.starShards}개를 모았어!</p></div><button className="circle-arrow" onClick={() => go('explore')}><ArrowRight size={17}/></button></div>
    </section>
  </>
}
function CreatePage({ onSaved }: { onSaved: () => void }) {
  const { addAlien } = useAbiter()
  const [name, setName] = useState('')
  const [color, setColor] = useState(colors[0])
  const [eyes, setEyes] = useState(eyeOptions[0])
  const [antenna, setAntenna] = useState(antennaOptions[1])
  const [personality, setPersonality] = useState(personalities[0])
  const [error, setError] = useState('')
  const preview: Alien = { id: 'preview', name: name || '꼬마별', personality, parts: { body: 'round', eyes, antenna, color }, createdAt: new Date().toISOString() }
  function save() {
    if (!name.trim()) { setError('외계인 친구의 이름을 정해줘!'); return }
    const alien = { ...preview, id: crypto.randomUUID(), name: name.trim() }
    addAlien(alien); onSaved()
  }
  return <>
    <Header title="외계인 만들기" subtitle="세상에 하나뿐인 우주 친구를 만들어봐!"/>
    <div className="creator-layout">
      <section className="preview-card"><span className="eyebrow">LIVE PREVIEW</span><div className="preview-stage"><div className="preview-glow"/><AlienArt alien={preview} size={190}/><span className="sparkle s1">✦</span><span className="sparkle s2">✧</span></div><h2>{name || '꼬마별'}</h2><p>{personality} 친구</p></section>
      <section className="editor-card">
        <div className="form-section"><h3>01. 몸 색깔 고르기</h3><div className="color-row">{colors.map(c => <button aria-label={`색상 ${c}`} key={c} className={`color-dot ${color === c ? 'selected' : ''}`} style={{ background: c }} onClick={() => setColor(c)}/>)}</div></div>
        <div className="form-section"><h3>02. 눈 모양 고르기</h3><div className="choice-row">{eyeOptions.map((e,i) => <button key={e} aria-pressed={eyes === e} className={eyes === e ? 'choice selected' : 'choice'} onClick={() => setEyes(e)}>{['● ●','◕ ◕','♥ ♥'][i]}</button>)}</div></div>
        <div className="form-section"><h3>03. 안테나 고르기</h3><div className="choice-row">{antennaOptions.map(a => <button key={a} aria-pressed={antenna === a} className={antenna === a ? 'choice selected' : 'choice'} onClick={() => setAntenna(a)}>{a}</button>)}</div></div>
        <div className="form-section"><h3>04. 어떤 성격일까?</h3><div className="tag-row">{personalities.map(p => <button key={p} className={personality === p ? 'tag selected' : 'tag'} onClick={() => setPersonality(p)}>{p}</button>)}</div></div>
        <div className="form-section"><h3>05. 이름 지어주기</h3><input className="name-input" value={name} maxLength={8} onChange={e => {setName(e.target.value);setError('')}} placeholder="이름을 8자 이내로 입력해줘"/><small className="helper">{name.length}/8자 · 한글과 영문 모두 좋아!</small>{error && <p className="error-text">{error}</p>}</div>
        <button className="primary-btn full-btn" onClick={save}>우주로 출발! <Sparkles size={18}/></button>
      </section>
    </div>
  </>
}
function MapPage() {
  const { state, setTheme, setPlacement, removePlacement } = useAbiter()
  const [clean, setClean] = useState(false)
  const [bubble, setBubble] = useState('')
  const [dragId, setDragId] = useState<string | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const activeTheme = themes.find(t => t.id === state.mapTheme) || themes[0]
  const placements = state.placements.filter(p => p.mapTheme === state.mapTheme)
  function placeAt(e: MouseEvent<HTMLDivElement>) {
    if (!dragId || (e.target as HTMLElement).closest('button')) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = Math.max(5, Math.min(95, (e.clientX - rect.left) / rect.width * 100))
    const y = Math.max(8, Math.min(90, (e.clientY - rect.top) / rect.height * 100))
    setPlacement({ placementId: crypto.randomUUID(), alienId: dragId, mapTheme: state.mapTheme, xRatio: x, yRatio: y })
    setDragId(null)
  }
  function dropAt(e: DragEvent<HTMLDivElement>) {
    e.preventDefault()
    e.stopPropagation()
    const alienId = e.dataTransfer.getData('text/plain') || dragId
    if (!alienId) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = Math.max(5, Math.min(95, (e.clientX - rect.left) / rect.width * 100))
    const y = Math.max(8, Math.min(90, (e.clientY - rect.top) / rect.height * 100))
    setPlacement({ placementId: crypto.randomUUID(), alienId, mapTheme: state.mapTheme, xRatio: x, yRatio: y })
    setDragId(null)
  }
  return <>
    <Header title="나만의 지도" subtitle="우주 친구들을 원하는 곳에 놓아봐!"/>
    <div className="theme-row">{themes.map(t => <button key={t.id} className={state.mapTheme === t.id ? 'theme-chip selected' : 'theme-chip'} onClick={() => setTheme(t.id)}>{t.emoji} {t.name}</button>)}</div>
    <section className={`map-canvas ${activeTheme.cls} ${clean ? 'clean' : ''} ${dragId ? 'drag-ready' : ''}`} onClick={placeAt} onDragOver={e => {e.preventDefault(); e.dataTransfer.dropEffect = 'move'}} onDrop={dropAt}>
      <div className="map-stars">✦　·　✧　　　·　　 ✦　　　·　✧</div><div className="map-hill hill-one"/><div className="map-hill hill-two"/>
      <div className="map-label">{activeTheme.emoji} {activeTheme.name}</div>
      {placements.map(p => {
        const a = state.aliens.find(x => x.id === p.alienId)
        if (!a) return null
        return <button key={p.placementId} draggable={!clean} onDragStart={e => {e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', a.id); removePlacement(p.placementId); setDragId(a.id)}} className="placed-alien" style={{ left: `${p.xRatio}%`, top: `${p.yRatio}%` }} onPointerDown={e => e.stopPropagation()} onClick={() => {setSelected(p.placementId);setBubble(`${a.name}: 안녕! 오늘 우주는 어때?`)}}><AlienArt alien={a} size={66}/><span>{a.name}</span></button>
      })}
      {dragId && <div className="drop-hint">여기에 친구를 놓아줘!</div>}
      {!clean && <div className="map-tools"><button onClick={() => setClean(true)}><Eye size={16}/> Clean View</button></div>}
      {clean && <button className="exit-clean" onClick={() => setClean(false)}>편집으로 돌아가기</button>}
      {bubble && <div className="speech-bubble">{bubble}<button onClick={() => setBubble('')}><X size={14}/></button></div>}
    </section>
    {!clean && <section className="map-drawer"><div className="section-heading compact"><div><h2>내 외계인 친구</h2><p>친구를 지도 위로 끌어다 놓아줘. 모바일은 친구를 누른 뒤 지도를 터치해도 돼!</p></div></div>
      {state.aliens.length === 0 ? <div className="empty-inline">아직 만든 친구가 없어. 먼저 외계인을 만들어줘!</div> :
        <div className="alien-drawer">{state.aliens.map(a => <button key={a.id} draggable className={dragId === a.id ? 'drawer-alien selected' : 'drawer-alien'} onDragStart={e => {e.dataTransfer.effectAllowed = 'copy'; e.dataTransfer.setData('text/plain', a.id); setDragId(a.id)}} onClick={() => setDragId(a.id)}><AlienArt alien={a} size={58}/><span>{a.name}</span>{dragId === a.id && <Check size={14}/>}</button>)}</div>}
      {selected && <button className="text-danger" onClick={() => {removePlacement(selected);setSelected(null);setBubble('')}}><Trash2 size={15}/> 선택한 친구 지도에서 빼기</button>}
      {dragId && <p className="helper">선택 완료! 지도 위 원하는 위치를 터치해줘.</p>}
    </section>}
  </>
}
function ExplorePage() {
  const { state, completeMission } = useAbiter()
  const [mode, setMode] = useState<'menu'|'night'|'stars'|'pattern'>('menu')
  const [found, setFound] = useState<number[]>([])
  const [sequence, setSequence] = useState<number[]>([])
  const [patternStarted, setPatternStarted] = useState(false)
  const [patternDone, setPatternDone] = useState(false)
  const [message, setMessage] = useState('')
  const starDone = state.missions.find(m => m.id === 'm_star_01')?.isCompleted
  const patternDoneSaved = state.missions.find(m => m.id === 'm_pattern_01')?.isCompleted
  const pattern = [2, 0, 1]
  function tapStar(i: number) {
    if (found.includes(i) || starDone) return
    const next = [...found, i]; setFound(next)
    if (next.length === 5) { completeMission('m_star_01'); setMessage('대단해! 별 조각 10개를 모았어!') }
  }
  function tapPattern(i: number) {
    if (!patternStarted) return
    const next = [...sequence, i]; setSequence(next)
    if (pattern[next.length - 1] !== i) { setMessage('괜찮아! 다시 천천히 해볼까?'); setSequence([]); return }
    if (next.length === 3) { completeMission('m_pattern_01'); setPatternDone(true); setMessage('완벽해! 우주 모자를 발견했어!') }
  }
  if (mode === 'night') return <NightMode onExit={() => setMode('menu')}/>
  if (mode === 'stars') return <>
    <Header title="숨은 별 조각 찾기" subtitle="반짝이는 별 5개를 찾아보자!"/>
    <div className="game-card"><div className="game-progress"><span>찾은 별</span><b>{starDone ? 5 : found.length} / 5</b></div><div className="star-field">{Array.from({length:5},(_,i)=><button key={i} className={`hidden-star ${found.includes(i) || starDone ? 'found' : ''}`} style={{left:`${[13,72,39,84,25][i]}%`,top:`${[22,35,68,75,48][i]}%`}} onClick={()=>tapStar(i)}>{found.includes(i)||starDone?'✦':'✧'}</button>)}</div>{message && <p className="success-note">{message}</p>}<button className="secondary-btn" onClick={()=>setMode('menu')}><X size={16}/> 그만하기</button></div>
  </>
  if (mode === 'pattern') return <>
    <Header title="패턴 순서 기억하기" subtitle="빛나는 우주 기호의 순서를 기억해줘!"/>
    <div className="pattern-screen"><div className="pattern-exit-row"><button className="secondary-btn" onClick={()=>setMode('menu')}><X size={16}/> 그만하기</button></div><div className="game-card pattern-card"><div className="pattern-sequence">{[0,1,2].map((n)=><div className="pattern-dot" key={n}>{patternStarted ? ['☾','✦','◈'][pattern[n]] : '✧'}</div>)}</div><p>{patternStarted ? '기억한 순서대로 아래 기호를 눌러줘.' : '시작 버튼을 누르고 순서를 확인해봐!'}</p><div className="pattern-buttons">{['☾','✦','◈'].map((s,i)=><button key={s} onClick={()=>tapPattern(i)}>{s}</button>)}</div><button className="primary-btn" onClick={()=>{setPatternStarted(true);setSequence([]);setPatternDone(false);setMessage('')}}>패턴 시작하기</button>{message && <p className="success-note">{message}</p>}</div></div>
  </>
  return <>
    <Header title="탐험하기" subtitle="오늘은 어떤 모험을 떠나볼까?"/>
    <section className="explore-hero"><div><span className="eyebrow">A LITTLE ADVENTURE</span><h2>천천히, 너의 속도로<br/>우주를 탐험해봐.</h2><p>실패해도 괜찮아. 언제든 다시 해볼 수 있어!</p></div><span className="explore-moon">🌙</span></section>
    <div className="activity-list">
      <button className="activity-card night-activity" onClick={()=>setMode('night')}><span className="activity-emoji">🌙</span><span><b>밤 친구 모드</b><small>마음이 편안해지는 작은 시간</small></span><ArrowRight/></button>
      <button className="activity-card star-activity" onClick={()=>{setFound([]);setMessage('');setMode('stars')}}><span className="activity-emoji">⭐</span><span><b>숨은 별 조각 찾기</b><small>{starDone ? '완료한 미션이야!' : '별 5개를 찾아 별 조각 모으기'}</small></span>{starDone ? <Check/> : <ArrowRight/>}</button>
      <button className="activity-card pattern-activity" onClick={()=>{setSequence([]);setPatternStarted(false);setMessage('');setMode('pattern')}}><span className="activity-emoji">🔮</span><span><b>패턴 순서 기억하기</b><small>{patternDoneSaved ? '우주 모자를 해금했어!' : '반짝이는 기호의 순서를 기억해봐'}</small></span>{patternDoneSaved ? <Check/> : <ArrowRight/>}</button>
    </div>
  </>
}
function NightMode({ onExit }: { onExit: () => void }) {
  const [feeling, setFeeling] = useState('')
  const [activity, setActivity] = useState('호흡')
  const [breathing, setBreathing] = useState(false)
  const [stars, setStars] = useState<number[]>([])
  const [showIdea, setShowIdea] = useState(false)
  return <div className="night-screen"><button className="night-exit" onClick={onExit}><X size={17}/> 그만하기</button><div className="night-sky">✦　　　·　✧　　　　✦　　·</div><div className="night-content"><span className="eyebrow">NIGHT BUDDY</span><div className="night-friend"><AlienArt size={150}/></div><h1>괜찮아, 우주 친구가<br/>곁에 있어.</h1><p>언제든 천천히 둘러봐도 돼.</p>
    <div className="feeling-box"><b>지금 기분은 어때?</b><div className="feeling-row">{['😊','😐','😟','😴'].map(f=><button className={feeling===f?'selected':''} key={f} onClick={()=>setFeeling(f)}>{f}</button>)}</div>{feeling && <small>기분을 알려줘서 고마워. 어떤 마음이든 괜찮아.</small>}</div>
    <div className="night-activities"><button className={activity==='호흡'?'selected':''} onClick={()=>setActivity('호흡')}>별빛 호흡</button><button className={activity==='별'?'selected':''} onClick={()=>setActivity('별')}>별 밝히기</button><button className={activity==='상상'?'selected':''} onClick={()=>setActivity('상상')}>상상 카드</button></div>
    {activity==='호흡' && <div className="breath-area"><div className={breathing?'breath-orb breathing':'breath-orb'}>숨</div><p>4초 들이마시고 · 4초 멈추고 · 4초 내쉬어봐</p><button className="secondary-btn" onClick={()=>setBreathing(!breathing)}>{breathing?'잠깐 쉬기':'호흡 시작하기'}</button></div>}
    {activity==='별' && <div className="night-star-row">{[0,1,2].map(i=><button key={i} onClick={()=>setStars(s=>[...s,i])}>{stars.includes(i)?'🌟':'☆'}</button>)}<p>{stars.length===3?'별빛을 모두 모았어!':'별을 천천히 눌러 빛을 밝혀줘.'}</p></div>}
    {activity==='상상' && <div className="idea-card"><p>내 방에 있는 익숙한 물건 하나를 골라봐.</p><button className="secondary-btn" onClick={()=>setShowIdea(!showIdea)}>상상 카드 열기</button>{showIdea&&<b>베개가 우주선 조종석이라면 어디로 떠나고 싶어?</b>}</div>}
    </div></div>
}
function DexPage() {
  const { state } = useAbiter()
  const [active, setActive] = useState<Alien | null>(null)
  return <>
    <Header title="내 도감" subtitle="함께한 우주 친구들을 모아봐!"/>
    <div className="collection-summary"><div><span>MY COLLECTION</span><b>{state.aliens.length}<small> 친구</small></b></div><div><span>STAR SHARDS</span><b>✧ {state.inventory.starShards}</b></div><div><span>ITEMS</span><b>{state.inventory.unlockedItems.length}<small> 개</small></b></div></div>
    <div className="section-heading"><div><span className="eyebrow">ALIEN DEX</span><h2>나의 우주 친구</h2></div><span className="soft-label">{state.aliens.length}명 수집</span></div>
    {state.aliens.length === 0 ? <div className="empty-state"><div>👾</div><h3>아직 친구가 없어!</h3><p>외계인 만들기에서 첫 친구를 만들어보자.</p></div> :
      <div className="dex-grid">{state.aliens.map(a=><button className="dex-card" key={a.id} onClick={()=>setActive(a)}><div className="dex-art"><AlienArt alien={a} size={105}/></div><b>{a.name}</b><small>{a.personality}</small><span className="dex-date">{new Date(a.createdAt).toLocaleDateString('ko-KR')}</span></button>)}</div>}
    <section className="items-panel"><div className="section-heading compact"><div><h2>꾸미기 아이템</h2><p>탐험으로 새로운 아이템을 모아봐!</p></div></div><div className="item-row"><div className={state.inventory.unlockedItems.includes('우주 모자')?'item unlocked':'item'}>🧢<small>우주 모자</small></div><div className="item locked">👗<small>우주 의상</small><LockKeyhole size={13}/></div><div className="item locked">⭐<small>별 장식</small><LockKeyhole size={13}/></div></div></section>
    {active && <div className="modal-backdrop" onClick={()=>setActive(null)}><div className="alien-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setActive(null)}><X/></button><AlienArt alien={active} size={160}/><h2>{active.name}</h2><p>{active.personality} 친구</p><span>만난 날 · {new Date(active.createdAt).toLocaleDateString('ko-KR')}</span></div></div>}
  </>
}
function ParentGate({ onClose }: { onClose: () => void }) {
  const { state, updateSettings, reset } = useAbiter()
  const [answer, setAnswer] = useState('')
  const [unlocked, setUnlocked] = useState(false)
  const [problem] = useState(() => { const a=8,b=7; return {a,b,result:a*b} })
  const [confirmReset, setConfirmReset] = useState(false)
  if (!unlocked) return <div className="modal-backdrop"><div className="parent-modal"><button className="modal-close" onClick={onClose}><X/></button><div className="parent-lock">🔐</div><h2>보호자 확인</h2><p>보호자 설정으로 이동하려면 문제를 풀어주세요.</p><div className="math-question">{problem.a} × {problem.b} = ?</div><input className="name-input" type="number" value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="정답 입력"/><button className="primary-btn full-btn" onClick={()=>{if(Number(answer)===problem.result)setUnlocked(true);else setAnswer('')}}>확인하기</button></div></div>
  return <div className="modal-backdrop"><div className="parent-modal settings-modal"><button className="modal-close" onClick={onClose}><X/></button><div className="eyebrow">PARENT SETTINGS</div><h2>보호자 설정</h2><p>아이의 이용 환경을 관리할 수 있어요.</p>
    <div className="setting-row"><span><Volume2/> 사운드</span><button className="toggle" onClick={()=>updateSettings({sound:!state.settings.sound})}>{state.settings.sound?'켜짐':'꺼짐'}</button></div>
    <div className="setting-row"><span><Sun/> 화면 밝기</span><input type="range" min="40" max="100" value={state.settings.brightness} onChange={e=>updateSettings({brightness:Number(e.target.value)})}/><b>{state.settings.brightness}%</b></div>
    <div className="setting-row"><span><Heart/> 이용 시간 안내</span><small>충분히 쉬면서 이용해 주세요.</small></div>
    <div className="setting-row"><span><LockKeyhole/> 개인정보 보호</span><small>GPS·공개 채팅·광고·결제 미사용</small></div>
    <button className="danger-btn" onClick={()=>setConfirmReset(true)}><Trash2 size={16}/> 모든 데이터 초기화</button>
    {confirmReset && <div className="confirm-box"><p>저장된 캐릭터와 진행 정보가 모두 삭제됩니다. 계속할까요?</p><button onClick={()=>{reset();onClose()}}>초기화</button><button onClick={()=>setConfirmReset(false)}>취소</button></div>}
  </div></div>
}
export default App
