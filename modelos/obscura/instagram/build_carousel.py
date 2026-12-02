import html, sys
from playwright.sync_api import sync_playwright
S='/tmp/claude-0/-home-claude/44dcbbde-3b0c-5d43-b1c6-8287ad3ec9f4/scratchpad/carousel/'
T=8
SL=[
 dict(img='01',label='Conceito · Obscura Skin Lab',title=[('Um site que se vê ',0),('como um filme.',1)],body='Desliza para veres como foi feito, capítulo a capítulo.',cover=True),
 dict(img='04',label='01. O problema',title=[('Sites de estética ',0),('todos iguais.',1)],body='Fundo bege, fotos de banco de imagens e o botão de marcação perdido no fundo da página.'),
 dict(img='02',label='02. A ideia',title=[('Contar o negócio ',0),('como um filme.',1)],body='Sete capítulos em ecrã inteiro que avançam ao ritmo do scroll, para a frente e para trás.'),
 dict(img='05',label='03. O movimento',title=[('Imagens que ',0),('se queimam',1),(' umas nas outras.',0)],body='Transições com borda incandescente, faíscas, zoom lento e profundidade que segue o rato.'),
 dict(img='03',label='04. Números reais',title=[('Dados técnicos, ',0),('como num instrumento.',1)],data=[('633 nm','Luz LED vermelha'),('pH 2,8–3,5','Peeling'),('15 min','Consulta'),('SPF 30','Proteção mínima')]),
 dict(img='08',label='05. Tratamentos',title=[('Um tratamento ',0),('de cada vez.',1)],body='Reel em ecrã inteiro: nome gigante, preço, duração e lista clicável.',roman='VII'),
 dict(img='09',label='06. Marcação',title=[('Marcar em ',0),('menos de um minuto.',1)],body='Formulário com validação e confirmação na própria página. Pensado primeiro para o telemóvel.'),
 dict(img='10',label='07. O teu negócio',title=[('Queres um site ',0),('assim?',1)],body='Envia-nos mensagem e mostramos-te como ficaria com a tua marca.',note='Obscura Skin Lab é uma marca fictícia, criada como demonstração. Imagens geradas com IA.'),
]
CSS='''
@font-face{font-family:IS;src:url(instrument-serif.woff)}
@font-face{font-family:IS;font-style:italic;src:url(instrument-serif-italic.woff)}
@font-face{font-family:SANS;src:url(instrument-sans-var.woff);font-weight:400 700}
@font-face{font-family:MONO;src:url(plex-mono.woff)}
:root{--void:#070605;--bone:#EFE6DA;--dim:#A0928A;--ember:#FF9A4D}
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1350px;background:var(--void);color:var(--bone);font-family:SANS;position:relative;overflow:hidden}
.glow{position:absolute;inset:0;background:radial-gradient(ellipse 70% 40% at 50% 58%,rgba(255,154,77,.16),transparent 70%),radial-gradient(ellipse 60% 30% at 15% 100%,rgba(150,60,30,.18),transparent 70%)}
.grain{position:absolute;inset:0;opacity:.09;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");z-index:9}
.c{position:absolute;width:38px;height:38px;border:2px solid rgba(239,230,218,.55)}
.tl{top:36px;left:36px;border-right:0;border-bottom:0}.tr{top:36px;right:36px;border-left:0;border-bottom:0}
.bl{bottom:36px;left:36px;border-right:0;border-top:0}.br{bottom:36px;right:36px;border-left:0;border-top:0}
.mono{font-family:MONO;text-transform:uppercase;letter-spacing:.12em;font-size:22px}
.top{position:absolute;top:82px;left:80px;right:80px;display:flex;justify-content:space-between}
.count{color:var(--ember);letter-spacing:.08em}
.head{position:absolute;left:80px;right:80px;top:160px;bottom:810px;display:flex;flex-direction:column;justify-content:flex-end;gap:26px}
.label{color:var(--ember);font-size:24px}
h1{font-family:IS;font-weight:400;font-size:100px;line-height:.92;letter-spacing:-.01em;max-width:920px}
h1 em{font-style:italic;color:var(--ember)}
.cover h1{font-size:118px}
.frame{position:absolute;left:0;right:0;top:568px;height:452px;overflow:hidden;background:#000}
.frame img{width:100%;height:100%;object-fit:cover;display:block;filter:saturate(.95) contrast(1.04)}
.frame::after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,transparent 55%,rgba(7,6,5,.55) 100%)}
.frame .rec{position:absolute;z-index:2;left:80px;top:22px;color:var(--bone);display:flex;align-items:center;gap:12px;font-size:18px;text-shadow:0 1px 3px #000}
.frame .rec i{width:11px;height:11px;border-radius:50%;background:var(--ember);box-shadow:0 0 10px var(--ember)}
.frame .ar{position:absolute;z-index:2;right:80px;bottom:20px;font-size:18px;color:var(--bone);opacity:.8;text-shadow:0 1px 3px #000}
.edge{position:absolute;left:0;right:0;height:1px;background:rgba(239,230,218,.25)}
.roman{position:absolute;z-index:3;right:70px;top:520px;font-family:IS;font-size:300px;line-height:.8;color:transparent;-webkit-text-stroke:2px rgba(255,154,77,.9)}
.foot{position:absolute;left:80px;right:80px;top:1062px}
.body{font-size:33px;line-height:1.38;max-width:860px;opacity:.88}
.note{margin-top:16px;color:var(--dim);font-size:17px;line-height:1.5;letter-spacing:.06em}
.data{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid rgba(239,230,218,.3);margin-top:-22px}
.data div{padding:9px 0 10px;border-bottom:1px solid rgba(239,230,218,.16)}
.data div:nth-child(even){padding-left:26px;border-left:1px solid rgba(239,230,218,.16)}
.data b{display:block;font-family:IS;font-weight:400;font-size:42px;line-height:1;color:var(--ember)}
.data span{display:block;margin-top:6px;color:var(--dim);font-size:17px}
.prog{position:absolute;left:80px;right:80px;top:1236px;height:2px;background:rgba(239,230,218,.25)}
.prog i{position:absolute;left:0;top:0;bottom:0;background:var(--ember);box-shadow:0 0 10px var(--ember)}
.bot{position:absolute;left:80px;right:80px;top:1256px;display:flex;justify-content:space-between;color:var(--dim);font-size:19px}
'''
def page(i,s):
    t=''.join(f'<em>{html.escape(x)}</em>' if it else html.escape(x) for x,it in s['title'])
    foot=''
    if s.get('data'):
        foot='<div class="data">'+''.join(f'<div><b>{html.escape(v)}</b><span class="mono">{html.escape(k)}</span></div>' for v,k in s['data'])+'</div>'
    if s.get('body'): foot+=f'<p class="body">{html.escape(s["body"])}</p>'
    if s.get('note'): foot+=f'<p class="note mono">{html.escape(s["note"])}</p>'
    roman=f'<div class="roman">{s["roman"]}</div>' if s.get('roman') else ''
    m=(i-1)*12; tc=f'{m//60:02d}:{m%60:02d}:00:00'
    return f'''<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head>
<body class="{'cover' if s.get('cover') else ''}"><div class="glow"></div>
<div class="c tl"></div><div class="c tr"></div><div class="c bl"></div><div class="c br"></div>
<div class="top mono"><span>Orbital Estúdio</span><span class="count">{i:02d} / {T:02d}</span></div>
<div class="head"><p class="label mono">// {html.escape(s['label'])}</p><h1>{t}</h1></div>
<div class="edge" style="top:567px"></div><div class="edge" style="top:1020px"></div>
<div class="frame"><img src="img/{s['img']}.jpg"><div class="rec mono"><i></i>Rec {tc}</div><div class="ar mono">2.39 : 1</div></div>
{roman}
<div class="foot">{foot}</div>
<div class="prog"><i style="width:{i/T*100:.2f}%"></i></div>
<div class="bot mono"><span>{tc}</span><span>{'Desliza' if i<T else 'Envia mensagem'}</span></div>
<div class="grain"></div></body></html>'''
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1080,'height':1350})
    for i,s in enumerate(SL,1):
        f=S+f'slide{i}.html'; open(f,'w').write(page(i,s))
        pg.goto('file://'+f); pg.wait_for_timeout(250)
        over=pg.evaluate("(()=>{const h=document.querySelector('.head').getBoundingClientRect(), t=document.querySelector('h1').getBoundingClientRect(), f=document.querySelector('.foot').getBoundingClientRect(); return {titleTop:Math.round(t.top), footBottom:Math.round(f.bottom)}})()")
        pg.screenshot(path=S+f'out/orbital-obscura-{i:02d}.png')
        print(i, over)
    b.close()
