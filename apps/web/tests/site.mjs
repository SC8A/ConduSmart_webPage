import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { runInNewContext } from 'node:vm'

const dir = process.argv[2] || 'dist'
const mock = process.argv.includes('--mock')
const read = path => readFileSync(path,'utf8')
const home = read(join(dir,'index.html'))
const routes = [...read(join(dir==='vista-local'?'dist':dir,'sitemap.xml')).matchAll(/<loc>https:\/\/condusmart.com\/(.*?)<\/loc>/g)]
assert.equal(routes.length,4)
for (const [,route] of routes) {
  const path = join(dir,route,'index.html')
  const html = read(path)
  assert.equal(html.match(/<h1\b/g)?.length,1)
  assert.ok(html.includes('rel="canonical" href="https://condusmart.com/'+route+'"'))
  for (const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(url)) continue
    if (dir==='vista-local') assert.ok(!url.startsWith('/'),url)
    const [file,id] = url.split('#')
    const dest = !file ? path : join(file.startsWith('/') ? dir : dirname(path),file,file.endsWith('/')?'index.html':'')
    assert.ok(existsSync(dest),dest)
    if (id) assert.ok(read(dest).includes('id="'+id+'"'),url)
  }
  assert.ok(html.includes('wa.me/'+(mock?'573001234567':'573160252140')+'?'))
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph']
  assert.ok(graph[0]['@type'].includes('LocalBusiness'))
  assert.equal(graph.length,route?3:1)
  if(route){
    assert.equal(graph[1].provider['@id'],graph[0]['@id'])
    assert.equal(graph[2].itemListElement[1].item,graph[1].url)
  }
  if(mock){
    assert.ok(html.includes('test@example.org') && html.includes('Dirección de prueba'))
    assert.ok(!html.includes('111.111') && !html.includes('222.222'))
  }
  if(route){
    const category=route.slice(-3,-1).toUpperCase()
    const links=[...html.matchAll(/href="https:\/\/wa.me\/\d+\?text=([^"]+)"/g)]
    assert.equal(links.length,3)
    for (const [,msg] of links) assert.ok(decodeURIComponent(msg).includes(category))
    assert.equal(html.includes('333.333'),mock && category==='B1')
    if(mock && category==='B1') assert.ok(html.includes('Práctica de prueba'))
    assert.equal(html.includes('123.456'),mock && category==='A2')
  }
}
assert.equal(home.includes('id="oferta"'),mock)
assert.equal(home.includes('id="promocion"'),mock)
if(mock){
  assert.ok(home.includes('Imagen de prueba') && home.includes('123.456'))
  assert.ok(home.includes('Trámite de prueba') && home.includes('Carro de prueba'))
  assert.ok(home.includes(encodeURIComponent('campaña activa')))
  assert.ok(!home.includes(encodeURIComponent('aviso vencido')))
  const script = [...home.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].find(m=>m[1].includes('const ad='))[1]
  const store = new Map()
  let now = Date.parse('2024-12-31T23:59:59Z')
  function visit(){
    const ad={hidden:true,dataset:{start:'2025-01-01',end:'2025-02-01',key:'test'},querySelector:()=>({})}
    runInNewContext(script,{
      document:{querySelector:selector=>selector==='#promocion'?ad:null,addEventListener(){}},
      Date:{parse:Date.parse,now:()=>now},
      localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},
      setTimeout:fn=>fn(),setInterval:()=>0
    })
    return !ad.hidden
  }
  assert.equal(visit(),false)
  now+=1000
  assert.equal(visit(),true)
  assert.equal(visit(),false)
  now+=86400000
  assert.equal(visit(),true)
  now=Date.parse('2025-02-01')
  assert.equal(visit(),false)
}
console.log('OK',dir, mock?'Sanity simulado y vigencia del aviso':'contenido local',routes.length,'rutas')
