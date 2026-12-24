const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const html = fs.readFileSync('index.html','utf8')
const source = html.split('<script>')[1].split('</script>')[0]
function start(){
  const el = () => ({value:'',append(){},replaceChildren(){},click(){}})
  const elements = Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],el()]))
  const context = vm.createContext({
    document:{getElementById:id=>elements[id],createElement:el},
    setTimeout(){},clearTimeout(){},Blob,URL
  })
  const run = code => vm.runInContext(code,context)
  run(source)
  return {run, elements}
}
test('só alerta após três leituras, inclusive no limite',()=>{
  const {run}=start()
  assert.equal(run('alerts([[],[],[95,95]]).length'),0)
  assert.equal(run('alerts([[],[],[95,95,95]]).length'),1)
  assert.equal(run('alerts([[90,89,91],[],[]]).length'),0)
})
test('disco cheio, recuperação e histórico limitado',()=>{
  const {elements:e,run}=start()
  e.scenario.onclick()
  run('tick()')
  assert.doesNotMatch(e.note.textContent,/Atenção/)
  run('tick()')
  assert.match(e.note.textContent,/Disco em 96%/)
  e.scenario.onclick()
  assert.doesNotMatch(e.note.textContent,/Atenção/)
  assert.equal(run('hist.every(h=>h.length===60)'),true)
})
test('a pausa mantém a leitura e a busca filtra por PID e serviço',()=>{
  const {elements:e,run}=start()
  e.pause.onclick()
  const count=run('step')
  run('tick()')
  assert.equal(run('step'),count)
  e.query.value='3188';e.query.oninput()
  assert.equal(run('shown.length'),1)
  e.serv.onclick();e.query.value='stopped';e.query.oninput()
  assert.equal(run('shown[0][0]'),'Impressão')
})
