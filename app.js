const guides=[
['新手入门','准备客户端','使用 Minecraft Java 版。麻将项目适配 1.21.11，原版客户端可用对话框操作。','加入服务器','在「多人游戏」中选择「添加服务器」，填入服主提供的游戏地址。网页地址仅用于阅读指南。','第一次游玩','喜欢建造可以输入 /btcfactory guide 查阅采集器词典。想打麻将就找一张牌桌，右键空椅子入座。'],
['立直麻将','选择座位','三麻会留一个空位，四麻坐满四方。模组界面最右侧单独隔开的牌是刚摸到的牌。','回到牌局','误关界面时输入 /mj。离席或掉线后会自动托管，回来后右键原来的椅子接手。','提前结束','输入 /mj end 发起或同意投票，再次输入可以撤回。所有在座真人同意后，本半庄不结算。'],
['工厂生产','查阅词典','右键采集器词典，或输入 /btcfactory guide 查看结构与需求。','风弹厂','手持风弹厂图纸，潜行并右键预览结构。把钻头放入蓝仓，从绿仓收取风弹。白色钻头的生产速度较慢。','进阶工厂','钻石厂的核心零件需要兑换。下界合金厂还需要在黄仓放入催化材料。'],
['物品图鉴','地下城铜币','通关地下城后获得的报酬，可以在地下城兑换物资。','麻将纪念币','铜面上刻着一索，可以交易，每组最多叠放 64 枚。','下界合金厂图纸','史诗品质的采集器图纸，每组最多叠放 4 张。建厂前记得准备催化材料。']
]
const dialog=document.querySelector('dialog')
document.querySelectorAll('[data-id]').forEach(button=>button.onclick=()=>{
 const [name,...body]=guides[button.dataset.id]
 document.querySelector('#title').textContent=name
 document.querySelector('#info').innerHTML=body.map((x,i)=>i%2?'<p>'+x+'</p>':'<h3>'+x+'</h3>').join('')
 dialog.showModal()
 dialog.scrollTop=0
})
document.querySelector('#close').onclick=()=>dialog.close()
document.querySelector('#go').onclick=()=>{dialog.close();location.hash='commands'}
dialog.onclick=e=>{if(e.target===dialog){
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
}}
for(const [cmd,desc] of [['/mj','恢复麻将界面'],['/mj leave','离开当前座位'],['/mj end','同意或撤回提前结束投票'],['/btcfactory guide','打开采集器词典']]){
 const row=document.createElement('div')
 row.innerHTML='<code>'+cmd+'</code><span>'+desc+'</span><button>复制</button>'
 document.querySelector('#list').append(row)
 const b=row.querySelector('button')
 b.setAttribute('aria-label','复制 '+cmd)
 b.onclick=async()=>{
 try{await navigator.clipboard.writeText(cmd);b.textContent='已复制';setTimeout(()=>b.textContent='复制',1800)}
 catch{prompt('请手动复制指令',cmd)}
 }
}
