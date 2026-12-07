import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Menu, X } from 'lucide-react'
import './styles.css'

type Lang = 'ko' | 'en'
type Project = { category: 'work' | 'side'; slug: string; id: string; ko: string; en: string; caption: string; year: string; stack: string[]; overview: string; contributions: string[]; lessons: string }
const projects: Project[] = [
  {category:'work',slug:'airport-railroad',id:'02',ko:'공항철도 통합정보시스템',en:'Airport Railroad Information System',caption:'SYSTEM IMPROVEMENT',year:'2025 — PRESENT',stack:['Java','Spring','Nexacro','Oracle','MyBatis','SVN','Jenkins','Linux'],overview:'운영 중인 업무 시스템을 분석해 다면평가 프로세스 변경 및 방화벽 정책 신청 이력 조회 기능을 구현했습니다.',contributions:['기존 업무 흐름과 Controller / Service, SQL, DB 관계 분석','연간 직원 다면평가 프로세스 변경에 따른 기능 수정','방화벽 정책 신청 이력 조회 화면 및 서버 로직 구현','Oracle SQL JOIN·서브쿼리 작성과 데이터 구조 검토 및 수정','변경 기능 테스트 및 운영 환경 확인'],lessons:'기존 시스템과 데이터 흐름을 먼저 이해한 뒤 요구사항을 구현하는 역량을 쌓았습니다. 내부 업무 데이터와 화면은 공개하지 않습니다.'},
  {category:'work',slug:'nhis-reporting',id:'01',ko:'국민건강보험공단',en:'Reporting API & Form Enhancement',caption:'API & FORM ENHANCEMENT',year:'2024',stack:['Java','Spring','JSP','jQuery','SQL'],overview:'기존 신고 처리 흐름을 파악하고 신고 API와 입력 화면의 변경사항을 반영한 기능 개선 프로젝트입니다.',contributions:['기존 신고 API 및 관련 화면의 데이터 처리 흐름 분석','요구사항에 따른 Java / Spring API 기능 수정','JSP 및 jQuery 기반 신고서 입력 화면 변경','API와 화면 간 연동 동작 테스트'],lessons:'운영 중인 서비스에서 서버 기능과 사용자 화면을 함께 수정하고 검증했습니다. 내부 업무 상세 정보는 공개하지 않습니다.'},
  {category:'side',slug:'dodada',id:'01',ko:'두다다(Dodada): 만다라트 계획 실천',en:'Dodada — Mandalart Goal Planner',caption:'SIDE PROJECT · ANDROID APP',year:'PLAY STORE RELEASE',stack:['Flutter','Dart','Android','Google Play'],overview:'만다라트 방식으로 목표와 실천 계획을 기록하는 Flutter 기반 Android 앱으로, Google Play 스토어에 배포했습니다.',contributions:['Flutter를 이용한 Android 앱 개발','만다라트 계획 및 목표 실천을 위한 앱 구성','Google Play 스토어 배포'],lessons:'개인 앱을 직접 개발하고 실제 사용자에게 배포한 경험입니다.'},
  {category:'side',slug:'morak',id:'02',ko:'morak: 일기 및 방명록',en:'morak — Diary & Guestbook',caption:'SIDE PROJECT · WEB APP',year:'PERSONAL PROJECT',stack:['React','Spring Boot','MySQL'],overview:'일기와 방명록을 주제로 React, Spring Boot, MySQL을 사용한 웹 프로젝트입니다.',contributions:['React 기반 프론트엔드 구성','Spring Boot 기반 백엔드 구성','MySQL을 활용한 데이터 저장 구조 구성'],lessons:'프론트엔드, 백엔드, 데이터베이스를 함께 사용하는 웹 프로젝트 경험입니다.'}
]
const text = {
  ko:{home:'HOME',about:'ABOUT ME',works:'WORK',contact:'CONTACT',intro:'복잡한 시스템을, 더 단순하고 견고하게.',intro2:'Java와 Spring을 기반으로 기존 시스템을 분석하고 필요한 기능을 구현하는 백엔드 개발자입니다.',skills:'기술 스택',projects:'프로젝트',profile:'개발자 소개',career:'직장 및 실무 이력',education:'학력',training:'개발 교육',toolkit:'보유 기술',see:'프로젝트 자세히 보기',back:'목록으로 돌아가기',contrib:'주요 담당 업무',outcome:'배운 점',year:'수행 기간',contactDesc:'GitHub에서 프로젝트와 작업 기록을 확인할 수 있어요.',privacy:'실무 프로젝트는 보안상 내부 화면과 상세 데이터를 제외하고 담당 업무 중심으로 소개합니다.'},
  en:{home:'HOME',about:'ABOUT ME',works:'WORK',contact:'CONTACT',intro:'Making complex systems simpler and more reliable.',intro2:'A backend developer working with Java and Spring to understand existing systems and turn requirements into working features.',skills:'Technical expertise',projects:'Selected work',profile:'Developer profile',career:'Work experience',education:'Education',training:'Training',toolkit:'Technical skills',see:'View project',back:'Back to work',contrib:'Contributions',outcome:'Outcome & learnings',year:'Period',contactDesc:'Explore my projects and development history on GitHub.',privacy:'Internal screens and sensitive business information are excluded from work project descriptions.'}
}
const workProjects = projects.filter(p => p.category === 'work').sort((a,b) => a.id.localeCompare(b.id))
const sideProjects = projects.filter(p => p.category === 'side')
const groups = [
  {no:'01',title:'Backend',values:'Java · Spring · Spring Boot'},
  {no:'02',title:'Database',values:'Oracle · SQL · MyBatis'},
  {no:'03',title:'Frontend',values:'React · TypeScript · JSP · Nexacro'},
  {no:'04',title:'Infrastructure',values:'AWS · GitHub Actions · Jenkins · Linux · Git · SVN'}
]
function App(){
  const [lang,setLang]=useState<Lang>('ko')
  const [path,setPath]=useState(window.location.pathname)
  const [open,setOpen]=useState(false)
  const t=text[lang]
  const go=(url:string)=>{window.history.pushState({},'',url);setPath(url.split('#')[0]);setOpen(false);window.scrollTo({top:0,behavior:'instant'})}
  useEffect(()=>{const onPop=()=>{setPath(window.location.pathname);window.scrollTo(0,0)};window.addEventListener('popstate',onPop);return()=>window.removeEventListener('popstate',onPop)},[])
  useEffect(()=>{
    const observer=new IntersectionObserver((entries)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target)}}),{threshold:.08})
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))
    return()=>observer.disconnect()
  },[path,lang])
  const menu=(where:string)=>{if(where==='about'){go('/about');return}if(path!=='/'){go('/');requestAnimationFrame(()=>document.getElementById(where)?.scrollIntoView({behavior:'smooth'}));return}document.getElementById(where)?.scrollIntoView({behavior:'smooth'});setOpen(false)}
  const nav=(item:string,to:string)=><button className="nav-link" key={item} onClick={()=>menu(to)}>{item}</button>
  const project=projects.find(p=>path==='/projects/'+p.slug)
  return <div className="site">
    <header className="site-header shell">
      <button className="wordmark" onClick={()=>go('/')}>J. <span>— PORTFOLIO</span></button>
      <nav className={open?'site-nav is-open':'site-nav'} aria-label="Main navigation">{nav(t.home,'top')}{nav(t.about,'about')}{nav(t.works,'projects')}{nav(t.contact,'contact')}</nav>
      <div className="header-actions"><button className="lang" onClick={()=>setLang(lang==='ko'?'en':'ko')}>{lang==='ko'?'EN':'KO'}</button><button className="mobile-toggle" aria-label="Toggle menu" onClick={()=>setOpen(!open)}>{open?<X size={21}/>:<Menu size={21}/>}</button></div>
    </header>
    {path==='/about'? <main className="shell inner about-page" id="top">
      <div className="issue reveal"><span>VOL. 01 / DEVELOPER PROFILE</span><span>SEOUL · KR</span></div>
      <h1 className="huge-title reveal">About <em>Me.</em></h1>
      <div className="about-hero reveal"><span className="section-index">THE PERSON BEHIND THE CODE</span><div><h2>Backend Developer<br/><em>Java & Spring.</em></h2><p>{lang==='ko'?'기존 시스템을 분석하고 요구사항을 실제 기능으로 구현합니다.':'I analyze existing systems and translate requirements into functioning features.'}</p></div></div>
      <section className="editorial-section reveal"><div className="section-index">01 / WORK EXPERIENCE</div><div className="section-content"><h2 className="section-serif">Career.</h2><div className="timeline-entry"><span>2025.04 — PRESENT</span><div><h3>[회사명 입력]</h3><p>{lang==='ko'?'공항철도 통합정보시스템 유지보수 및 기능 개선':'Airport Railroad — system maintenance and enhancement'}</p></div></div><div className="timeline-entry"><span>2024.07 — 2024.12</span><div><h3>[회사명 입력]</h3><p>{lang==='ko'?'국민건강보험공단 신고 API 및 화면 기능 개선':'NHIS — reporting API and form enhancement'}</p></div></div></div></section>
      <section className="editorial-section reveal"><div className="section-index">02 / EDUCATION</div><div className="section-content"><h2 className="section-serif">Education.</h2><div className="timeline-entry"><span>[재학 기간 입력]</span><div><h3>[학교명 입력]</h3><p>[전공 및 학위 입력]</p></div></div></div></section>
      <section className="editorial-section reveal"><div className="section-index">03 / TRAINING</div><div className="section-content"><h2 className="section-serif">Learning.</h2><div className="timeline-entry"><span>2023</span><div><h3>Java · Spring 기반 개발 교육</h3><p>[교육기관 및 수료 기간 입력]</p></div></div><div className="timeline-entry"><span>[기간 입력]</span><div><h3>KCC 개발 연수</h3><p>Spring · Security · Batch</p></div></div></div></section>
      <section className="editorial-section reveal"><div className="section-index">04 / TECHNICAL SKILLS</div><div className="section-content"><h2 className="section-serif">My toolkit.</h2>{groups.map(g=><div className="mini-row" key={g.no}><b>{g.title}</b><span>{g.values}</span></div>)}</div></section>
      <button className="back-button" onClick={()=>go('/')}><ArrowLeft size={18}/>{t.back}</button>
    </main>:project?<main className="shell inner detail-page" id="top">
      <button className="back-button reveal" onClick={()=>menu('projects')}><ArrowLeft size={18}/>{t.back}</button>
      <div className="issue reveal"><span>{project.category === 'work' ? 'PROFESSIONAL PROJECT' : 'SIDE PROJECT'} / {project.id}</span><span>{project.caption}</span></div>
      <h1 className="detail-heading reveal">{lang==='ko'?project.ko:project.en}<em className="detail-name">{lang==='ko'?project.en:project.ko}</em></h1>
      <div className="detail-intro reveal"><span>{project.year}</span><p>{project.overview}</p></div>
      <div className="tech-tags">{project.stack.map(s=><span key={s}>{s}</span>)}</div>
      <section className="editorial-section reveal"><div className="section-index">01 / {t.contrib}</div><div className="section-content"><h2 className="section-serif">Process.</h2>{project.contributions.map((c,i)=><div className="contribution" key={c}><span>{String(i+1).padStart(2,'0')}</span><p>{c}</p></div>)}</div></section>
      <section className="editorial-section reveal"><div className="section-index">02 / {t.outcome}</div><div className="section-content"><h2 className="section-serif">Learnings.</h2><p className="body-large">{project.lessons}</p></div></section>
      <div className="next-project"><button onClick={()=>go('/projects/'+projects[(projects.indexOf(project)+1)%projects.length].slug)}>NEXT PROJECT <ArrowRight size={21}/></button></div>
    </main>:<main id="top" className="shell">
      <section className="mag-hero">
        <div className="issue reveal"><span>VOL. 01 — 2026</span><span>SEOUL · KR</span></div>
        <div className="hero-type reveal"><h1>Backend<br/><em>Developer.</em></h1><span className="hero-asterisk">✳</span></div>
        <div className="editorial-section hero-intro reveal"><div className="section-index">01 / INTRODUCTION</div><div className="section-content"><h2>{t.intro}</h2><p>{t.intro2}</p><button className="underlink" onClick={()=>go('/about')}>{lang==='ko'?'개발자 소개 보기':'Meet the developer'} <ArrowUpRight size={16}/></button></div></div>
      </section>
      <section className="skills-section reveal" aria-labelledby="skills-title"><div className="section-kicker">02 / TECHNICAL EXPERTISE</div><h2 id="skills-title" className="section-serif">Tools of <em>my trade.</em></h2><div className="skills-grid">{groups.map(g=><div className="skill-cell" key={g.no}><span>{g.no} / {g.title.toUpperCase()}</span><h3>{g.title}</h3><p>{g.values}</p></div>)}</div></section>
      <section className="works-section reveal" id="projects"><div className="section-kicker">03 / SELECTED WORKS</div><div className="works-head"><h2 className="section-serif">Selected<br/><em>Works.</em></h2><span>2024 — PRESENT</span></div>{([{title:'01 / PROFESSIONAL EXPERIENCE',heading:lang==='ko'?'실무 프로젝트':'Professional Projects',items:workProjects},{title:'02 / SIDE PROJECTS',heading:lang==='ko'?'사이드 프로젝트':'Side Projects',items:sideProjects}]).map(section=><div className="project-group" key={section.title}><div className="project-group-header"><span>{section.title}</span><h3>{section.heading}</h3></div><div className="works-list">{section.items.map(p=><button className="work-row" onClick={()=>go('/projects/'+p.slug)} key={p.slug}><div className="work-number">{p.id}</div><div className="work-description"><span>{p.year}</span><h3>{lang==='ko'?p.ko:p.en}</h3><p>{lang==='ko'?p.en:p.ko}</p><small>{p.stack.slice(0,4).join(' / ')}</small></div><ArrowUpRight className="work-arrow" size={22}/></button>)}</div></div>)}<p className="footnote">{t.privacy}</p></section>
      <section className="architecture reveal"><div className="section-kicker">04 / HOW I BUILD</div><h2 className="section-serif">From request <em>to result.</em></h2><div className="flow-diagram"><div className="flow-box"><span>01</span><strong>Client</strong><small>React · JSP · Nexacro</small></div><div className="flow-path"><i/><i/><i/></div><div className="flow-box"><span>02</span><strong>API / Service</strong><small>Java · Spring</small></div><div className="flow-path"><i/><i/><i/></div><div className="flow-box"><span>03</span><strong>Database</strong><small>Oracle · MyBatis</small></div></div><p>{lang==='ko'?'요구사항 분석 → 설계 → 구현 → 테스트 과정을 중요하게 생각합니다.':'I value the full process: analysis → design → implementation → testing.'}</p></section>
      <section className="contact-block reveal" id="contact"><span>05 / GET IN TOUCH</span><h2>Let's build<br/><em>something good.</em></h2><p>{t.contactDesc}</p><a href="https://github.com/2birdsilver" target="_blank" rel="noreferrer">GITHUB <Github size={18}/></a></section>
    </main>}
    <footer className="footer shell"><span>J. — PORTFOLIO</span><span>© 2026 · DESIGNED & BUILT WITH CARE</span><a href="https://github.com/2birdsilver" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20}/></a></footer>
  </div>
}
export default App
