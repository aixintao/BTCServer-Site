const board=document.querySelector('#threads')
const filters=[...document.querySelectorAll('.filters button')]
const search=document.querySelector('input')
const post=document.querySelector('#post')
const more=document.querySelector('#more')
const root='https://github.com/aixintao/BTCServer-Site/issues'
let category='全部',page=1,failed=false
const posts=[]
let cached=false
for(const b of filters)b.onclick=()=>{
 category=b.textContent
 for(const item of filters)item.setAttribute('aria-pressed',String(item===b))
 if(board)render()
 else for(const a of document.querySelectorAll('[data-topic]'))a.hidden=category!=='全部'&&a.dataset.topic!==category
}
function render(){
 board.replaceChildren()
 const prefix='【'+(category==='全部'?'玩家交流':category)+'】'
 post.href=root+'/new?title='+encodeURIComponent(prefix)
 const needle=search.value.trim().toLowerCase()
 for(const item of posts){
 const topic=filters.slice(1).find(b=>item.title.startsWith('【'+b.textContent+'】'))?.textContent||'玩家交流'
 const author=item.user?.login||'匿名'
 if(category!=='全部'&&category!==topic||!(item.title+' '+author).toLowerCase().includes(needle))continue
 const row=document.createElement('details')
 const summary=document.createElement('summary')
 summary.textContent=item.title
 const meta=document.createElement('small')
 meta.textContent=author+' · '+item.created_at.slice(0,10)+' · '+item.comments+' 条回复'
 summary.append(meta)
 const body=document.createElement('p')
 body.textContent=cached?'前往 GitHub 阅读正文和回复。':item.body||'（无正文）'
 const link=document.createElement('a')
 link.href=root+'/'+item.number
 link.textContent='查看回复或参与讨论 ↗'
 row.append(summary,body,link)
 board.append(row)
 }
 if(cached&&posts.length)board.prepend('当前显示最近主题的备份列表。')
 if(!board.children.length)board.textContent=cached&&!posts.length?'最近同步时还没有主题，欢迎发起第一场讨论。':failed?'暂时无法读取主题，请重试或前往 GitHub 查看。':posts.length||!more.hidden?'没有匹配的主题。':'还没有主题，欢迎发起第一场讨论。'
}
async function load(){
 more.disabled=true
 try{
 const response=await fetch('https://api.github.com/repos/aixintao/BTCServer-Site/issues?state=all&sort=updated&per_page=30&page='+page,{signal:AbortSignal.timeout(10000)})
 if(!response.ok)throw Error(response.status)
 const items=await response.json()
 if(cached){posts.length=0;cached=false}
 posts.push(...items.filter(x=>!x.pull_request&&!posts.some(y=>y.number===x.number)))
 page++
 more.hidden=items.length<30
 more.textContent='加载更多 ↓'
 failed=false
 }catch{
 failed=true
 if(page===1&&!cached){
 try{
 const backup=await fetch('topics.json')
 if(backup.ok){
 const list=await backup.json()
 posts.push(...list)
 cached=true
 }
 }catch{}
 }
 more.hidden=false
 more.textContent=cached?'刷新实时列表 ↻':'重新加载 ↻'
 }
 more.disabled=false
 render()
}
if(board){search.oninput=render;more.onclick=load;load()}
