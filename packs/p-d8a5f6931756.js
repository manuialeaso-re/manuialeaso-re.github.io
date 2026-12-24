 
;try{ 






(function(root){
'use strict';
var VERSION=1,T={"count":[0,1,2,2,3,4,5,5,6,6,7,8,9],"must":[0,0,0,0,1,1,1,1,2,2,2,3,3],"strong":[3,5,7,9,10,11,12],"boost":1.15,"most":15,"skill":{"from":2,"most":3,"min":1,"max":3,"w":1},"lines":[{"k":"eliteLuck","n":"遇菁英","t":"遇到菁英怪的機率 +X%","min":2,"max":5,"w":1},{"k":"lordLuck","n":"遇首領","t":"遇到特殊首領與地區霸主的機率 +X%","min":2,"max":5,"w":1},{"k":"worldEvent","n":"世界事件","t":"世界事件冷卻時間 −X%","min":2,"max":5,"w":1},{"k":"treasure","n":"尋寶","t":"尋寶率 +X%","min":2,"max":5,"w":1},{"k":"material","n":"材料","t":"怪物掉落材料時，X% 機率多得 1 個","min":1,"max":3,"w":1,"x":10},{"k":"moveSpeed","n":"移動速度","t":"移動速度 +X%（自由模式無效）","min":1,"max":5,"w":1},{"k":"cut","n":"減傷","t":"受到的傷害 −X%","min":1,"max":3,"w":1},{"k":"finalCut","n":"最終減傷","t":"最終受到的傷害 −X%","min":1,"max":2,"w":1},{"k":"finalDamage","n":"最終傷害","t":"最終傷害 +X%","min":1,"max":2,"w":1},{"k":"revive","n":"復活","t":"傭兵、寵物、守衛復活時間 −X 秒（最少 1 秒）","min":3,"max":5,"w":1},{"k":"summonDamage","n":"召喚物傷害","t":"召喚物傷害 +X%","min":1,"max":3,"w":1},{"k":"petDamage","n":"寵物傷害","t":"寵物傷害 +X%","min":1,"max":3,"w":1},{"k":"goddessCut","n":"女神減傷","t":"一轉、二轉女神對你的傷害 −X%","min":1,"max":3,"w":1},{"k":"goddessDamage","n":"女神傷害","t":"你對一轉、二轉女神的傷害 +X%","min":1,"max":3,"w":1},{"k":"block","n":"格擋","t":"裝備盾牌時，X% 機率讓這次傷害減半","min":2,"max":5,"w":1},{"k":"arrow","n":"多重箭","t":"拿弓普通攻擊多射 X 箭（每次最多 3 箭，各耗 1 支箭）","min":1,"max":1,"w":1,"flat":true,"only":"ranged"},{"k":"recast","n":"再次施放","t":"施放法術時 X% 機率再放一次，不耗魔力","min":2,"max":5,"w":1},{"k":"castCd","n":"施法冷卻","t":"法術冷卻時間 −X%（和「冷卻」合計最多 60%）","min":1,"max":3,"w":1},{"k":"skillCd","n":"冷卻","t":"法術與技能冷卻時間 −X%（和「施法冷卻」合計最多 60%）","min":1,"max":3,"w":1},{"k":"crit","n":"爆擊率","t":"物理與法術爆擊率 +X%","min":1,"max":5,"w":1},{"k":"physCritDamage","n":"物理爆傷","t":"物理爆擊傷害 +X%","min":10,"max":30,"w":1},{"k":"magicCritDamage","n":"法術爆傷","t":"法術爆擊傷害 +X%","min":10,"max":30,"w":1},{"k":"mio","n":"密奧觸發","t":"密奧之卡的觸發機率 +X%","min":1,"max":3,"w":1},{"k":"spellPoint","n":"魔法點數","t":"額外魔法點數 +X","min":1,"max":5,"w":1},{"k":"schoolCd","n":"流派冷卻","t":"流派技能冷卻 −X 秒（最多 5 秒，大絕最多 15 秒，最短 1 秒）","min":1,"max":5,"w":1},{"k":"sunCast","n":"太陽神拉","t":"太陽神拉的法術觸發機率 +X%","min":1,"max":3,"w":1},{"k":"peakExp","n":"巔峰經驗","t":"打倒怪物得到的巔峰經驗 +X%","min":20,"max":50,"w":1},{"k":"exp","n":"經驗","t":"打倒怪物得到的經驗 +X%","min":10,"max":50,"w":1}],"tags":[{"k":"boss","min":2.5,"max":4,"step":0.1,"strong":true,"w":1,"kinds":[["tag:boss","對頭目傷害 +Y%"]]},{"k":"bossLow","min":2.5,"max":4,"step":0.1,"strong":true,"w":1,"kinds":[["tag:bossLow","對半血以下頭目傷害 +Y%"]]},{"k":"race","min":2.5,"max":4,"step":0.1,"strong":true,"w":1,"kinds":[["tag:race:地靈","對地靈系傷害 +Y%"],["tag:race:妖魔","對妖魔系傷害 +Y%"],["tag:race:黑騎士","對黑騎士系傷害 +Y%"],["tag:race:黑暗精靈","對黑暗精靈系傷害 +Y%"],["tag:race:動物","對動物系傷害 +Y%"],["tag:race:元素","對元素系傷害 +Y%"],["tag:race:不死","對不死系傷害 +Y%"],["tag:race:惡魔","對惡魔系傷害 +Y%"],["tag:race:黑暗妖精","對黑暗妖精系傷害 +Y%"],["tag:race:四色","對四色系傷害 +Y%"],["tag:race:魔法生物","對魔法生物系傷害 +Y%"],["tag:race:昆蟲","對昆蟲系傷害 +Y%"],["tag:race:強盜","對強盜系傷害 +Y%"],["tag:race:長老","對長老系傷害 +Y%"],["tag:race:思克巴","對思克巴系傷害 +Y%"],["tag:race:鬼火","對鬼火系傷害 +Y%"],["tag:race:魔狼","對魔狼系傷害 +Y%"],["tag:race:眼魔","對眼魔系傷害 +Y%"],["tag:race:殭屍","對殭屍系傷害 +Y%"],["tag:race:野獸","對野獸系傷害 +Y%"],["tag:race:狼人","對狼人系傷害 +Y%"],["tag:race:亞人","對亞人系傷害 +Y%"],["tag:race:巫妖","對巫妖系傷害 +Y%"],["tag:race:死神","對死神系傷害 +Y%"],["tag:race:歐姆","對歐姆系傷害 +Y%"],["tag:race:墳墓守護者","對墳墓守護者系傷害 +Y%"],["tag:race:拉斯塔巴德","對拉斯塔巴德系傷害 +Y%"],["tag:race:底比斯","對底比斯系傷害 +Y%"],["tag:race:提卡爾","對提卡爾系傷害 +Y%"],["tag:race:妖怪","對妖怪系傷害 +Y%"],["tag:race:卡司特","對卡司特系傷害 +Y%"],["tag:race:巨人","對巨人系傷害 +Y%"],["tag:race:異界生物","對異界生物系傷害 +Y%"],["tag:race:喀瑪","對喀瑪系傷害 +Y%"],["tag:race:飛龍","對飛龍系傷害 +Y%"],["tag:race:高崙","對高崙系傷害 +Y%"],["tag:race:奇美拉","對奇美拉系傷害 +Y%"],["tag:race:魔族","對魔族系傷害 +Y%"],["tag:race:蛇女","對蛇女系傷害 +Y%"],["tag:race:龍","對龍系傷害 +Y%"],["tag:race:人形","對人形系傷害 +Y%"]]},{"k":"size","min":2.5,"max":4,"step":0.1,"strong":true,"w":1,"kinds":[["tag:size:L","對大型傷害 +Y%"],["tag:size:S","對小型傷害 +Y%"]]},{"k":"ele","min":2.5,"max":4,"step":0.1,"strong":true,"w":1,"kinds":[["tag:ele:earth","地屬性傷害 +Y%"],["tag:ele:wind","風屬性傷害 +Y%"],["tag:ele:fire","火屬性傷害 +Y%"],["tag:ele:water","水屬性傷害 +Y%"]]},{"k":"melee","min":2.5,"max":4,"step":0.1,"strong":true,"w":1,"kinds":[["tag:melee","近戰傷害 +Y%"]],"only":"melee"},{"k":"ranged","min":2.5,"max":4,"step":0.1,"strong":true,"w":1,"kinds":[["tag:ranged","遠攻傷害 +Y%"]],"only":"ranged"},{"k":"magic","min":2.5,"max":4,"step":0.1,"strong":true,"w":1,"kinds":[["tag:magic","魔法傷害 +Y%"]]},{"k":"nextPhys","min":1.5,"max":3,"step":0.1,"strong":false,"w":1,"kinds":[["tag:nextPhys","下次物傷 ×1.5 機率 +X%"]]},{"k":"chase","min":1,"max":2.5,"step":0.1,"strong":false,"w":1,"kinds":[["tag:chase","物理追擊率 +X%"]]},{"k":"echo","min":1,"max":2.5,"step":0.1,"strong":false,"w":1,"kinds":[["tag:echo","法術共鳴率 +X%"]]},{"k":"vuln","min":2.5,"max":2.5,"step":0.1,"strong":false,"w":1,"kinds":[["tag:vuln:fire",{"2.5":"火易傷 +2.5%（5 秒）"}],["tag:vuln:water",{"2.5":"水易傷 +2.5%（5 秒）"}],["tag:vuln:mg",{"2.5":"魔法易傷 +2.5%（5 秒）"}],["tag:vuln:earth",{"2.5":"地易傷 +2.5%（5 秒）"}],["tag:vuln:wind",{"2.5":"風易傷 +2.5%（5 秒）"}],["tag:vuln:ph",{"2.5":"物理易傷 +2.5%（5 秒）"}]]},{"k":"dual","min":2.5,"max":2.5,"step":0.1,"strong":false,"w":1,"kinds":[["tag:dual:earth+wind",{"2.5":"地、風易傷 +2.5%（5 秒）"}],["tag:dual:wind+earth",{"2.5":"風、地易傷 +2.5%（5 秒）"}],["tag:dual:fire+water",{"2.5":"火、水易傷 +2.5%（5 秒）"}],["tag:dual:water+fire",{"2.5":"水、火易傷 +2.5%（5 秒）"}],["tag:dual:fire+earth",{"2.5":"火、地易傷 +2.5%（5 秒）"}],["tag:dual:earth+water",{"2.5":"地、水易傷 +2.5%（5 秒）"}],["tag:dual:wind+water",{"2.5":"風、水易傷 +2.5%（5 秒）"}],["tag:dual:wind+fire",{"2.5":"風、火易傷 +2.5%（5 秒）"}],["tag:dual:water+earth",{"2.5":"水、地易傷 +2.5%（5 秒）"}],["tag:dual:water+wind",{"2.5":"水、風易傷 +2.5%（5 秒）"}],["tag:dual:earth+fire",{"2.5":"地、火易傷 +2.5%（5 秒）"}]]},{"k":"limit","min":2.5,"max":2.5,"step":0.1,"strong":false,"w":1,"kinds":[["tag:limit",{"2.5":"易傷上限 +2.5%"}]]},{"k":"cast","min":0.5,"max":0.5,"step":0.1,"strong":false,"w":1,"kinds":[["tag:cast:盾擊",{"0.5":"攻擊施放「盾擊」0.5%"}],["tag:cast:地裂術",{"0.5":"攻擊施放「地裂術」0.5%"}],["tag:cast:迴旋斬",{"0.5":"攻擊施放「迴旋斬」0.5%"}],["tag:cast:火焰之舞",{"0.5":"攻擊施放「火焰之舞」0.5%"}],["tag:cast:極光雷電",{"0.5":"攻擊施放「極光雷電」0.5%"}],["tag:cast:燃燒的火球",{"0.5":"攻擊施放「燃燒的火球」0.5%"}],["tag:cast:光箭",{"0.5":"攻擊施放「光箭」0.5%"}],["tag:cast:地面震裂",{"0.5":"攻擊施放「地面震裂」0.5%"}],["tag:cast:震裂術",{"0.5":"攻擊施放「震裂術」0.5%"}],["tag:cast:冰雪暴",{"0.5":"攻擊施放「冰雪暴」0.5%"}],["tag:cast:巨水炮",{"0.5":"攻擊施放「巨水炮」0.5%"}],["tag:cast:火焰噴吐",{"0.5":"攻擊施放「火焰噴吐」0.5%"}],["tag:cast:龍捲風",{"0.5":"攻擊施放「龍捲風」0.5%"}],["tag:cast:毒氣風暴",{"0.5":"攻擊施放「毒氣風暴」0.5%"}],["tag:cast:火之矛",{"0.5":"攻擊施放「火之矛」0.5%"}],["tag:cast:火焰雨",{"0.5":"攻擊施放「火焰雨」0.5%"}],["tag:cast:火牢",{"0.5":"攻擊施放「火牢」0.5%"}],["tag:cast:冰裂術",{"0.5":"攻擊施放「冰裂術」0.5%"}],["tag:cast:闇黑波動",{"0.5":"攻擊施放「闇黑波動」0.5%"}],["tag:cast:鐮刀波動",{"0.5":"攻擊施放「鐮刀波動」0.5%"}],["tag:cast:爆炎的火球",{"0.5":"攻擊施放「爆炎的火球」0.5%"}],["tag:cast:水柱",{"0.5":"攻擊施放「水柱」0.5%"}],["tag:cast:巨石之擊",{"0.5":"攻擊施放「巨石之擊」0.5%"}],["tag:cast:封印禁地",{"0.5":"攻擊施放「封印禁地」0.5%"}],["tag:cast:劇毒",{"0.5":"攻擊施放「劇毒」0.5%"}],["tag:cast:木乃伊的詛咒",{"0.5":"攻擊施放「木乃伊的詛咒」0.5%"}],["tag:cast:吸血鬼之吻",{"0.5":"攻擊施放「吸血鬼之吻」0.5%"}],["tag:cast:邪靈之氣",{"0.5":"攻擊施放「邪靈之氣」0.5%"}],["tag:cast:衝擊之暈",{"0.5":"攻擊施放「衝擊之暈」0.5%"}],["tag:cast:巨石爆裂",{"0.5":"攻擊施放「巨石爆裂」0.5%"}],["tag:cast:集體衝暈",{"0.5":"攻擊施放「集體衝暈」0.5%"}],["tag:cast:單刀斬",{"0.5":"攻擊施放「單刀斬」0.5%"}],["tag:cast:迴旋鞭打",{"0.5":"攻擊施放「迴旋鞭打」0.5%"}],["tag:cast:衝擊波動",{"0.5":"攻擊施放「衝擊波動」0.5%"}],["tag:cast:千刃破軍",{"0.5":"攻擊施放「千刃破軍」0.5%"}],["tag:cast:光球",{"0.5":"攻擊施放「光球」0.5%"}],["tag:cast:火焰爆發",{"0.5":"攻擊施放「火焰爆發」0.5%"}],["tag:cast:黑暗流星雨",{"0.5":"攻擊施放「黑暗流星雨」0.5%"}],["tag:cast:光球．闇",{"0.5":"攻擊施放「光球．闇」0.5%"}],["tag:cast:流星雨",{"0.5":"攻擊施放「流星雨」0.5%"}],["tag:cast:放射斬",{"0.5":"攻擊施放「放射斬」0.5%"}],["tag:cast:火焰放射",{"0.5":"攻擊施放「火焰放射」0.5%"}],["tag:cast:震裂踏擊",{"0.5":"攻擊施放「震裂踏擊」0.5%"}],["tag:cast:雷霆風暴",{"0.5":"攻擊施放「雷霆風暴」0.5%"}],["tag:cast:妖狐之火",{"0.5":"攻擊施放「妖狐之火」0.5%"}],["tag:cast:牛鬼突進",{"0.5":"攻擊施放「牛鬼突進」0.5%"}],["tag:cast:槌擊",{"0.5":"攻擊施放「槌擊」0.5%"}],["tag:cast:沙塵暴",{"0.5":"攻擊施放「沙塵暴」0.5%"}],["tag:cast:劇毒噴吐",{"0.5":"攻擊施放「劇毒噴吐」0.5%"}],["tag:cast:寒冰噴吐",{"0.5":"攻擊施放「寒冰噴吐」0.5%"}],["tag:cast:烈焰噴吐",{"0.5":"攻擊施放「烈焰噴吐」0.5%"}],["tag:cast:颶風噴吐",{"0.5":"攻擊施放「颶風噴吐」0.5%"}],["tag:cast:石化噴吐",{"0.5":"攻擊施放「石化噴吐」0.5%"}],["tag:cast:地獄火",{"0.5":"攻擊施放「地獄火」0.5%"}],["tag:cast:火焰之陣",{"0.5":"攻擊施放「火焰之陣」0.5%"}],["tag:cast:烈毒",{"0.5":"攻擊施放「烈毒」0.5%"}],["tag:cast:冰錐",{"0.5":"攻擊施放「冰錐」0.5%"}],["tag:cast:裂炎術",{"0.5":"攻擊施放「裂炎術」0.5%"}],["tag:cast:極道落雷",{"0.5":"攻擊施放「極道落雷」0.5%"}],["tag:cast:暴走毒液",{"0.5":"攻擊施放「暴走毒液」0.5%"}],["tag:cast:劍氣斬",{"0.5":"攻擊施放「劍氣斬」0.5%"}]]},{"k":"counter","min":1.5,"max":1.5,"step":0.1,"strong":false,"w":1,"kinds":[["tag:counter:極道落雷",{"1.5":"受擊反擊「極道落雷」1.5%"}],["tag:counter:震裂術",{"1.5":"受擊反擊「震裂術」1.5%"}],["tag:counter:燃燒的火球",{"1.5":"受擊反擊「燃燒的火球」1.5%"}],["tag:counter:暴風之刃",{"1.5":"受擊反擊「暴風之刃」1.5%"}],["tag:counter:大地崩裂",{"1.5":"受擊反擊「大地崩裂」1.5%"}],["tag:counter:烈焰風暴",{"1.5":"受擊反擊「烈焰風暴」1.5%"}],["tag:counter:冰霜新星",{"1.5":"受擊反擊「冰霜新星」1.5%"}],["tag:counter:吸血鬼之吻",{"1.5":"受擊反擊「吸血鬼之吻」1.5%"}],["tag:counter:地獄犬噴吐",{"1.5":"受擊反擊「地獄犬噴吐」1.5%"}],["tag:counter:火風暴",{"1.5":"受擊反擊「火風暴」1.5%"}],["tag:counter:寒冰噴吐",{"1.5":"受擊反擊「寒冰噴吐」1.5%"}],["tag:counter:靈光箭",{"1.5":"受擊反擊「靈光箭」1.5%"}],["tag:counter:地裂術",{"1.5":"受擊反擊「地裂術」1.5%"}],["tag:counter:流星雨",{"1.5":"受擊反擊「流星雨」1.5%"}],["tag:counter:魅魔之吻",{"1.5":"受擊反擊「魅魔之吻」1.5%"}],["tag:counter:禁地封印",{"1.5":"受擊反擊「禁地封印」1.5%"}],["tag:counter:雷霆風暴",{"1.5":"受擊反擊「雷霆風暴」1.5%"}],["tag:counter:寒冰吐息",{"1.5":"受擊反擊「寒冰吐息」1.5%"}],["tag:counter:衝擊之暈",{"1.5":"受擊反擊「衝擊之暈」1.5%"}],["tag:counter:毒霧",{"1.5":"受擊反擊「毒霧」1.5%"}],["tag:counter:閃電風暴",{"1.5":"受擊反擊「閃電風暴」1.5%"}],["tag:counter:麻痺蜘蛛網",{"1.5":"受擊反擊「麻痺蜘蛛網」1.5%"}],["tag:counter:幻象光線",{"1.5":"受擊反擊「幻象光線」1.5%"}],["tag:counter:夜魔飛襲",{"1.5":"受擊反擊「夜魔飛襲」1.5%"}],["tag:counter:腐蝕之血",{"1.5":"受擊反擊「腐蝕之血」1.5%"}],["tag:counter:沉睡打擊",{"1.5":"受擊反擊「沉睡打擊」1.5%"}],["tag:counter:地面障礙",{"1.5":"受擊反擊「地面障礙」1.5%"}],["tag:counter:水氣爆裂",{"1.5":"受擊反擊「水氣爆裂」1.5%"}],["tag:counter:雙刀斬",{"1.5":"受擊反擊「雙刀斬」1.5%"}],["tag:counter:鐮刀波動",{"1.5":"受擊反擊「鐮刀波動」1.5%"}],["tag:counter:爆炎之擊",{"1.5":"受擊反擊「爆炎之擊」1.5%"}],["tag:counter:光球．闇",{"1.5":"受擊反擊「光球．闇」1.5%"}],["tag:counter:靈魂波動",{"1.5":"受擊反擊「靈魂波動」1.5%"}],["tag:counter:高級治癒術",{"1.5":"受擊反擊「高級治癒術」1.5%"}],["tag:counter:黑暗流星雨",{"1.5":"受擊反擊「黑暗流星雨」1.5%"}],["tag:counter:火球",{"1.5":"受擊反擊「火球」1.5%"}],["tag:counter:審判之雷",{"1.5":"受擊反擊「審判之雷」1.5%"}],["tag:counter:震裂重擊",{"1.5":"受擊反擊「震裂重擊」1.5%"}],["tag:counter:幽魂怨念",{"1.5":"受擊反擊「幽魂怨念」1.5%"}],["tag:counter:岩漿流星雨",{"1.5":"受擊反擊「岩漿流星雨」1.5%"}],["tag:counter:地面震裂",{"1.5":"受擊反擊「地面震裂」1.5%"}],["tag:counter:巨岩炮",{"1.5":"受擊反擊「巨岩炮」1.5%"}],["tag:counter:水龍漩渦",{"1.5":"受擊反擊「水龍漩渦」1.5%"}],["tag:counter:熔岩爆裂",{"1.5":"受擊反擊「熔岩爆裂」1.5%"}],["tag:counter:真空裂刃",{"1.5":"受擊反擊「真空裂刃」1.5%"}],["tag:counter:冰雪颶風",{"1.5":"受擊反擊「冰雪颶風」1.5%"}]]},{"k":"eleDr","min":2.5,"max":4,"step":0.1,"strong":true,"w":1,"kinds":[["tag:eleDr:earth","地屬性減傷 +Y%"],["tag:eleDr:fire","火屬性減傷 +Y%"],["tag:eleDr:wind","風屬性減傷 +Y%"],["tag:eleDr:water","水屬性減傷 +Y%"]]},{"k":"bossDr","min":1.5,"max":3,"step":0.1,"strong":true,"w":1,"kinds":[["tag:bossDr","頭目減傷 +Y%"]]},{"k":"physDr","min":1.5,"max":3,"step":0.1,"strong":true,"w":1,"kinds":[["tag:physDr","物理減傷 +Y%"]]},{"k":"magDr","min":1.5,"max":2.5,"step":0.1,"strong":true,"w":1,"kinds":[["tag:magDr","法術減傷 +Y%"]]},{"k":"lowDr","min":3.5,"max":5,"step":0.1,"strong":true,"w":1,"kinds":[["tag:lowDr","低於三成生命減傷 +Y%"]]},{"k":"resist","min":5,"max":10,"step":1,"strong":false,"w":1,"kinds":[["tag:resist","異常抗性 +X%"]]},{"k":"ero","min":5,"max":10,"step":1,"strong":false,"w":1,"kinds":[["tag:ero","侵蝕減緩 −X%"]]},{"k":"recoil","min":7.5,"max":15,"step":0.5,"strong":false,"w":1,"kinds":[["tag:recoil","反噬減傷 −X%"]]},{"k":"cheat","min":360,"max":540,"step":30,"strong":false,"w":1,"kinds":[["tag:cheat","致命時保留 1 HP（冷卻 X 秒）"]]},{"k":"regen","min":0.25,"max":1,"step":0.05,"strong":false,"w":1,"kinds":[["tag:regen","每 5 秒回復生命 +X%"]]},{"k":"mpTick","min":2,"max":5,"step":1,"strong":false,"w":1,"kinds":[["tag:mpTick",{"2":"每 5 秒回復 MP +2，再加最大 MP 的 0.25%","3":"每 5 秒回復 MP +3，再加最大 MP 的 0.5%","4":"每 5 秒回復 MP +4，再加最大 MP 的 0.75%","5":"每 5 秒回復 MP +5，再加最大 MP 的 1%"}]]},{"k":"leech","min":0.1,"max":0.3,"step":0.1,"strong":false,"w":1,"kinds":[["tag:leech","物理命中回復生命 +X%"]]},{"k":"hitMp","min":0.1,"max":0.3,"step":0.1,"strong":false,"w":1,"kinds":[["tag:hitMp","攻擊命中時回復最大 MP（每秒最多一次） +X%"]]},{"k":"swift","min":1.5,"max":3,"step":0.1,"strong":false,"w":1,"kinds":[["tag:swift",{"2":"命中時 2% 機率：攻速、施法速度、移動速度 +3.3%（5 秒，取最高）","3":"命中時 3% 機率：攻速、施法速度、移動速度 +5%（5 秒，取最高）","1.5":"命中時 1.5% 機率：攻速、施法速度、移動速度 +2.5%（5 秒，取最高）","1.6":"命中時 1.6% 機率：攻速、施法速度、移動速度 +2.7%（5 秒，取最高）","1.7":"命中時 1.7% 機率：攻速、施法速度、移動速度 +2.8%（5 秒，取最高）","1.8":"命中時 1.8% 機率：攻速、施法速度、移動速度 +3%（5 秒，取最高）","1.9":"命中時 1.9% 機率：攻速、施法速度、移動速度 +3.2%（5 秒，取最高）","2.1":"命中時 2.1% 機率：攻速、施法速度、移動速度 +3.5%（5 秒，取最高）","2.2":"命中時 2.2% 機率：攻速、施法速度、移動速度 +3.7%（5 秒，取最高）","2.3":"命中時 2.3% 機率：攻速、施法速度、移動速度 +3.8%（5 秒，取最高）","2.4":"命中時 2.4% 機率：攻速、施法速度、移動速度 +4%（5 秒，取最高）","2.5":"命中時 2.5% 機率：攻速、施法速度、移動速度 +4.2%（5 秒，取最高）","2.6":"命中時 2.6% 機率：攻速、施法速度、移動速度 +4.3%（5 秒，取最高）","2.7":"命中時 2.7% 機率：攻速、施法速度、移動速度 +4.5%（5 秒，取最高）","2.8":"命中時 2.8% 機率：攻速、施法速度、移動速度 +4.7%（5 秒，取最高）","2.9":"命中時 2.9% 機率：攻速、施法速度、移動速度 +4.8%（5 秒，取最高）"}]]},{"k":"killHeal","min":1,"max":2.5,"step":0.1,"strong":false,"w":1,"kinds":[["tag:killHeal","擊殺回復生命 +X%"]]},{"k":"killMp","min":3,"max":7,"step":1,"strong":false,"w":1,"kinds":[["tag:killMp","擊殺回復 MP +X"]]},{"k":"potion","min":5,"max":8,"step":1,"strong":false,"w":1,"kinds":[["tag:potion","藥水回復量 +X%"]]},{"k":"shield","min":5,"max":8,"step":1,"strong":false,"w":1,"kinds":[["tag:shield","溢補護盾 +X%"]]},{"k":"petHeal","min":1.5,"max":3,"step":0.1,"strong":false,"w":1,"kinds":[["tag:petHeal","寵物命中回復 1% 生命機率 +X%"]]},{"k":"bite","min":2,"max":2,"step":1,"strong":false,"w":1,"kinds":[["tag:bite",{"2":"寵物撕咬易傷上限 +2 層（同類取最高）"}]]}],"skills":{"mage":["sk_heal1","sk_lightarrow","sk_icearrow","sk_windblade","sk_cold_shiver","sk_firearrow","sk_hell_fang","sk_aurora","sk_heal_mid","sk_chill","sk_shield","sk_ench_wpn","sk_shield2","sk_holy_wpn","sk_haste_spell","sk_greater_haste","sk_poison_curse","sk_undead_bane","sk_dark_blind","sk_load_up","sk_fireball","sk_vampire","sk_rock_prison","sk_thunder","sk_heal2","sk_ice_spike","sk_earthquake","sk_blaze","sk_regen","sk_ice_lance","sk_tornado","sk_zombie","sk_summon","sk_dex_up","sk_meditation","sk_str_up","sk_bless_wpn","sk_berserk","sk_break","sk_slow","sk_mummy_curse","sk_mana_drain","sk_dark_shadow","sk_weaken","sk_disease","sk_full_heal","sk_blizzard","sk_quake","sk_thunder_storm","sk_fire_storm","sk_meteor","sk_disintegrate","sk_soul_up","sk_holy_barrier","sk_cls_potfrost","sk_cls_greatreveal","sk_cls_massslow","sk_cls_polymorph","sk_cls_createwpn","sk_sleep_mist","sk_seal","sk_fire_prison","sk_blizzard_storm","sk_heal_energy_storm"],"knight":["sk_heal1","sk_lightarrow","sk_icearrow","sk_windblade","sk_shock_stun","sk_counter_barrier","sk_shield","sk_solid_shield","sk_holy_wpn","sk_reduction_armor","sk_spike_armor"],"elf":["sk_heal1","sk_lightarrow","sk_icearrow","sk_windblade","sk_cold_shiver","sk_firearrow","sk_hell_fang","sk_aurora","sk_heal_mid","sk_chill","sk_elf_triple","sk_shield","sk_ench_wpn","sk_shield2","sk_elf_mr","sk_elf_purify","sk_elf_eleres","sk_elf_firewpn","sk_elf_earthguard","sk_holy_wpn","sk_haste_spell","sk_elf_singleres","sk_poison_curse","sk_undead_bane","sk_dark_blind","sk_elf_mind","sk_elf_soul","sk_elf_release","sk_elf_groundtrap","sk_elf_worldtree","sk_load_up","sk_elf_watervital","sk_fireball","sk_vampire","sk_rock_prison","sk_thunder","sk_heal2","sk_ice_spike","sk_earthquake","sk_blaze","sk_zombie","sk_elf_summon","sk_dex_up","sk_meditation","sk_str_up","sk_bless_wpn","sk_elf_dancefire","sk_elf_stormeye","sk_elf_earthbless","sk_elf_waterguard","sk_elf_windshot","sk_cls_eledown","sk_cls_firebreath","sk_break","sk_slow","sk_mummy_curse","sk_mana_drain","sk_dark_shadow","sk_weaken","sk_elf_magicerase","sk_elf_lifebless","sk_elf_muddywater","sk_elf_spiritstun","sk_elf_summon2","sk_elf_blazewpn","sk_elf_stormshot","sk_elf_steelguard","sk_elf_ironmorale","sk_elf_attrfire","sk_cls_windshackle","sk_elf_seal","sk_elf_mirror"],"dark":["sk_heal1","sk_lightarrow","sk_icearrow","sk_windblade","sk_cold_shiver","sk_firearrow","sk_hell_fang","sk_dark_burn","sk_dark_crit","sk_dark_armorbreak","sk_dark_poison","sk_dark_erup","sk_dark_double","sk_shield","sk_ench_wpn","sk_dark_str","sk_dark_mrup","sk_dark_dex","sk_dark_fang","sk_holy_wpn","sk_dark_walkhaste","sk_cls_darkblind","sk_dark_refine","sk_load_up","sk_dark_poisonres","sk_dark_dodge","sk_dark_shadowstun"],"royal":["sk_heal1","sk_lightarrow","sk_icearrow","sk_windblade","sk_cold_shiver","sk_firearrow","sk_hell_fang","sk_shield","sk_ench_wpn","sk_holy_wpn","sk_royal_precise","sk_royal_callally","sk_royal_burnweapon","sk_cls_cover","sk_royal_shield","sk_royal_bravewill","sk_royal_kingguard","sk_cls_inspire","sk_cls_impact"],"warrior":["sk_heal1","sk_lightarrow","sk_icearrow","sk_windblade","sk_warrior_throwaxe","sk_shield","sk_holy_wpn","sk_warrior_roar","sk_warrior_crush","sk_warrior_armorbody","sk_warrior_berserk","sk_warrior_titan_rock","sk_warrior_titan_magic","sk_warrior_titan_bullet","sk_warrior_outlaw","sk_warrior_endurance"],"illusion":["sk_illu_confuse","sk_illu_crush","sk_illu_fantasy","sk_illu_ogre","sk_illu_lich","sk_illu_golem","sk_illu_mirror","sk_illu_focus","sk_illu_endure","sk_cls_wpnbreak","sk_illu_mindbreak","sk_illu_skullbreak","sk_illu_cube_burn","sk_illu_cube_quake","sk_illu_cube_shock","sk_illu_pain","sk_illu_insight","sk_illu_avatar","sk_illu_panic","sk_illu_cube_harmony"],"dragon":["sk_dragon_lavaspit","sk_dragon_slaughter","sk_dragon_lavabolt","sk_dragon_deathlightning","sk_dragon_awaken_antares","sk_dragon_awaken_falion","sk_dragon_awaken_baraka","sk_dragon_deadlybody","sk_dragon_armor","sk_dragon_bloodlust","sk_cls_shockskin","sk_cls_icebreath","sk_dragon_guardbreak","sk_dragon_terror","sk_dragon_reaper","sk_dragon_flameslash"],"thunder":["sk_aw_thunder_mark","sk_aw_thunder_mastery","sk_aw_thunder_bolt","sk_aw_thunder_arrow","sk_aw_thunder_plasma","sk_aw_thunder_stun","sk_aw_thunder_static","sk_aw_thunder_strike","sk_aw_thunder_crit","sk_aw_thunder_armorhp","sk_aw_thunder_chain","sk_aw_thunder_potential","sk_aw_thunder_armor","sk_aw_thunder_flash","sk_aw_thunder_overload","sk_aw_thunder_guard","sk_aw_thunder_mark2","sk_aw_thunder_bolt2","sk_aw_thunder_chain2","sk_aw_thunder_plasma2","sk_aw_thunder_valkyrie","sk_aw_thunder_flash2","sk_aw_thunder_overload2","sk_aw_thunder_tempest","sk_aw_thunder_ragnarok"],"darkknight":["sk_aw_darkknight_sword","sk_aw_darkknight_impact","sk_aw_darkknight_fatal","sk_aw_darkknight_stun","sk_aw_darkknight_guard","sk_aw_darkknight_soul","sk_aw_darkknight_revenge","sk_aw_darkknight_dk","sk_aw_darkknight_body","sk_aw_darkknight_mirror","sk_aw_darkknight_barrier","sk_aw_darkknight_eye","sk_aw_darkknight_hand","sk_aw_darkknight_nether","sk_aw_darkknight_soul2","sk_aw_darkknight_mimic","sk_aw_darkknight_stun2","sk_aw_darkknight_illusion","sk_aw_darkknight_calypso","sk_aw_darkknight_myth_barrier","sk_aw_darkknight_dk2"],"paladin":["sk_aw_paladin_raid","sk_aw_paladin_ench1","sk_aw_paladin_chaos1","sk_aw_paladin_brave","sk_aw_paladin_master","sk_aw_paladin_storm","sk_aw_paladin_stun","sk_aw_paladin_judge","sk_aw_paladin_pray","sk_aw_paladin_defense","sk_aw_paladin_bless","sk_aw_paladin_recover","sk_aw_paladin_unity","sk_aw_paladin_protect","sk_aw_paladin_grace","sk_aw_paladin_cross","sk_aw_paladin_stun2","sk_aw_paladin_raid2","sk_aw_paladin_stun3","sk_aw_paladin_chaser","sk_aw_paladin_ench3","sk_aw_paladin_sanction","sk_aw_paladin_avatar","sk_aw_paladin_recover2"],"runeblade":["sk_aw_runeblade_master","sk_aw_runeblade_speed","sk_aw_runeblade_life","sk_aw_runeblade_weapon","sk_aw_runeblade_phalanx","sk_aw_runeblade_strike","sk_aw_runeblade_burst","sk_aw_runeblade_cycle","sk_aw_runeblade_stun","sk_aw_runeblade_armor","sk_aw_runeblade_sand","sk_aw_runeblade_sonic","sk_aw_runeblade_illusion","sk_aw_runeblade_super","sk_aw_runeblade_trinity","sk_aw_runeblade_weapon2","sk_aw_runeblade_fly","sk_aw_runeblade_flow","sk_aw_runeblade_burst2","sk_aw_runeblade_master2","sk_aw_runeblade_dance","sk_aw_runeblade_myth_strike","sk_aw_runeblade_phalanx2","sk_aw_runeblade_illusion2"],"berserker":["sk_aw_berserker_crush","sk_aw_berserker_roar","sk_aw_berserker_body","sk_aw_berserker_speed","sk_aw_berserker_warrior","sk_aw_berserker_blood","sk_aw_berserker_guard","sk_aw_berserker_pressure","sk_aw_berserker_arrow","sk_aw_berserker_slayer","sk_aw_berserker_potion","sk_aw_berserker_heavy","sk_aw_berserker_limit","sk_aw_berserker_bind","sk_aw_berserker_axes","sk_aw_berserker_body2","sk_aw_berserker_outlaw","sk_aw_berserker_crisis","sk_aw_berserker_gaia","sk_aw_berserker_heart","sk_aw_berserker_titanstun","sk_aw_berserker_golden"]},"names":{"sk_heal1":"初級治癒術","sk_lightarrow":"光箭","sk_icearrow":"冰箭","sk_windblade":"風刃","sk_cold_shiver":"寒冷戰慄","sk_firearrow":"火箭","sk_hell_fang":"地獄之牙","sk_aurora":"極光雷電","sk_heal_mid":"中級治癒術","sk_chill":"寒冰氣息","sk_shield":"保護罩","sk_ench_wpn":"擬似魔法武器","sk_shield2":"鎧甲護持","sk_holy_wpn":"神聖武器","sk_haste_spell":"加速術","sk_greater_haste":"強力加速術","sk_poison_curse":"毒咒","sk_undead_bane":"起死回生術","sk_dark_blind":"闇盲咒術","sk_load_up":"負重強化","sk_fireball":"燃燒的火球","sk_vampire":"吸血鬼之吻","sk_rock_prison":"岩牢","sk_thunder":"極道落雷","sk_heal2":"高級治癒術","sk_ice_spike":"冰錐","sk_earthquake":"地裂術","sk_blaze":"烈炎術","sk_regen":"體力回復術","sk_ice_lance":"冰矛圍籬","sk_tornado":"龍捲風","sk_zombie":"造屍術","sk_summon":"召喚術","sk_dex_up":"通暢氣脈術","sk_meditation":"冥想術","sk_str_up":"體魄強健術","sk_bless_wpn":"祝福魔法武器","sk_berserk":"狂暴術","sk_break":"壞物術","sk_slow":"緩速術","sk_mummy_curse":"木乃伊的詛咒","sk_mana_drain":"魔力奪取","sk_dark_shadow":"黑闇之影","sk_weaken":"弱化術","sk_disease":"疾病術","sk_full_heal":"全部治癒術","sk_blizzard":"冰雪暴","sk_quake":"震裂術","sk_thunder_storm":"雷霆風暴","sk_fire_storm":"火風暴","sk_meteor":"流星雨","sk_disintegrate":"究極光裂術","sk_soul_up":"靈魂昇華","sk_holy_barrier":"聖結界","sk_cls_potfrost":"藥水霜化術","sk_cls_greatreveal":"強力無所遁形術","sk_cls_massslow":"集體緩速術","sk_cls_polymorph":"變形術","sk_cls_createwpn":"創造魔法武器","sk_sleep_mist":"沉睡之霧","sk_seal":"魔法封印","sk_fire_prison":"火牢","sk_blizzard_storm":"冰雪颶風","sk_heal_energy_storm":"治癒能量風暴","sk_shock_stun":"衝擊之暈","sk_counter_barrier":"反擊屏障","sk_solid_shield":"堅固防護","sk_reduction_armor":"增幅防禦","sk_spike_armor":"尖刺盔甲","sk_elf_triple":"三重矢","sk_elf_mr":"魔法防禦","sk_elf_purify":"淨化精神","sk_elf_eleres":"屬性防禦","sk_elf_firewpn":"火焰武器","sk_elf_earthguard":"大地防護","sk_elf_singleres":"單屬性防禦","sk_elf_mind":"心靈轉換","sk_elf_soul":"魂體轉換","sk_elf_release":"釋放元素","sk_elf_groundtrap":"地面障礙","sk_elf_worldtree":"世界樹的呼喚","sk_elf_watervital":"水之元氣","sk_elf_summon":"召喚屬性精靈","sk_elf_dancefire":"舞躍之火","sk_elf_stormeye":"暴風之眼","sk_elf_earthbless":"大地的祝福","sk_elf_waterguard":"水之防護","sk_elf_windshot":"風之神射","sk_cls_eledown":"弱化屬性","sk_cls_firebreath":"烈炎氣息","sk_elf_magicerase":"魔法消除","sk_elf_lifebless":"生命的祝福","sk_elf_muddywater":"污濁之水","sk_elf_spiritstun":"精靈之暈","sk_elf_summon2":"召喚強力屬性精靈","sk_elf_blazewpn":"烈炎武器","sk_elf_stormshot":"暴風神射","sk_elf_steelguard":"鋼鐵防護","sk_elf_ironmorale":"鋼鐵士氣","sk_elf_attrfire":"屬性之火","sk_cls_windshackle":"風之枷鎖","sk_elf_seal":"封印禁地","sk_elf_mirror":"鏡反射","sk_dark_burn":"燃燒鬥志","sk_dark_crit":"會心一擊","sk_dark_armorbreak":"破壞盔甲","sk_dark_poison":"附加劇毒","sk_dark_erup":"迴避提升","sk_dark_double":"雙重破壞","sk_dark_str":"力量提升","sk_dark_mrup":"影之防護","sk_dark_dex":"敏捷提升","sk_dark_fang":"暗影之牙","sk_dark_walkhaste":"行走加速","sk_cls_darkblind":"暗黑盲咒","sk_dark_refine":"提煉魔石","sk_dark_poisonres":"毒性抵抗","sk_dark_dodge":"暗影閃避","sk_dark_shadowstun":"暗影衝擊","sk_royal_precise":"精準目標","sk_royal_callally":"呼喚盟友","sk_royal_burnweapon":"灼熱武器","sk_cls_cover":"援護盟友","sk_royal_shield":"閃亮之盾","sk_royal_bravewill":"勇猛意志","sk_royal_kingguard":"王者加護","sk_cls_inspire":"激勵士氣","sk_cls_impact":"衝擊士氣","sk_warrior_throwaxe":"戰斧投擲","sk_warrior_roar":"咆哮（戰士）","sk_warrior_crush":"粉碎（戰士）","sk_warrior_armorbody":"護甲身軀","sk_warrior_berserk":"狂暴","sk_warrior_titan_rock":"泰坦：岩石","sk_warrior_titan_magic":"泰坦：魔法","sk_warrior_titan_bullet":"泰坦：子彈","sk_warrior_outlaw":"亡命之徒（戰士）","sk_warrior_endurance":"體能強化（戰士）","sk_illu_confuse":"混亂","sk_illu_crush":"粉碎能量","sk_illu_fantasy":"幻想","sk_illu_ogre":"幻覺：歐吉","sk_illu_lich":"幻覺：巫妖","sk_illu_golem":"幻覺：鑽石高崙","sk_illu_mirror":"鏡像","sk_illu_focus":"專注","sk_illu_endure":"耐力","sk_cls_wpnbreak":"武器破壞者","sk_illu_mindbreak":"心靈破壞","sk_illu_skullbreak":"骷髏毀壞","sk_illu_cube_burn":"立方：燃燒","sk_illu_cube_quake":"立方：地裂","sk_illu_cube_shock":"立方：衝擊","sk_illu_pain":"疼痛的歡愉","sk_illu_insight":"洞察","sk_illu_avatar":"幻覺：化身","sk_illu_panic":"恐慌","sk_illu_cube_harmony":"立方：和諧","sk_dragon_lavaspit":"岩漿噴吐","sk_dragon_slaughter":"屠宰者","sk_dragon_lavabolt":"岩漿之箭","sk_dragon_deathlightning":"奪命之雷","sk_dragon_awaken_antares":"覺醒：安塔瑞斯","sk_dragon_awaken_falion":"覺醒：法利昂","sk_dragon_awaken_baraka":"覺醒：巴拉卡斯","sk_dragon_deadlybody":"致命身軀","sk_dragon_armor":"龍之護鎧","sk_dragon_bloodlust":"血之渴望","sk_cls_shockskin":"衝擊之膚","sk_cls_icebreath":"寒冰噴吐","sk_dragon_guardbreak":"護衛毀滅","sk_dragon_terror":"恐懼無助","sk_dragon_reaper":"驚悚死神","sk_dragon_flameslash":"燃燒擊砍","sk_aw_thunder_mark":"閃雷標記","sk_aw_thunder_mastery":"武器精通","sk_aw_thunder_bolt":"落雷","sk_aw_thunder_arrow":"雷電箭","sk_aw_thunder_plasma":"等離子體推進器","sk_aw_thunder_stun":"雷電昏迷","sk_aw_thunder_static":"靜態場","sk_aw_thunder_strike":"閃電攻擊","sk_aw_thunder_crit":"閃電爆擊","sk_aw_thunder_armorhp":"雷霆盔甲","sk_aw_thunder_chain":"鎖鏈閃光","sk_aw_thunder_potential":"電位","sk_aw_thunder_armor":"雷電鎧甲","sk_aw_thunder_flash":"雷電一閃","sk_aw_thunder_overload":"超載充能","sk_aw_thunder_guard":"雷霆防護","sk_aw_thunder_mark2":"雷霆標記（神秘）","sk_aw_thunder_bolt2":"落雷（神秘）","sk_aw_thunder_chain2":"鎖鏈閃光（神秘）","sk_aw_thunder_plasma2":"等離子電場","sk_aw_thunder_valkyrie":"女武神","sk_aw_thunder_flash2":"雷電一閃（神秘）","sk_aw_thunder_overload2":"超載充能（神秘）","sk_aw_thunder_tempest":"暴風雨","sk_aw_thunder_ragnarok":"諸神黃昏","sk_aw_darkknight_sword":"暗黑之劍","sk_aw_darkknight_impact":"暗黑衝擊","sk_aw_darkknight_fatal":"暗黑致命","sk_aw_darkknight_stun":"暗黑之暈","sk_aw_darkknight_guard":"黑暗守護","sk_aw_darkknight_soul":"暗黑之魂","sk_aw_darkknight_revenge":"暗黑復仇","sk_aw_darkknight_dk":"黑暗騎士","sk_aw_darkknight_body":"暗黑防護","sk_aw_darkknight_mirror":"黑暗之鏡","sk_aw_darkknight_barrier":"復仇屏障","sk_aw_darkknight_eye":"暗黑之眼","sk_aw_darkknight_hand":"黑手","sk_aw_darkknight_nether":"幽冥防護","sk_aw_darkknight_soul2":"暗黑之魂（復仇者）","sk_aw_darkknight_mimic":"變形怪王","sk_aw_darkknight_stun2":"暗黑之暈（復仇者）","sk_aw_darkknight_illusion":"幻覺","sk_aw_darkknight_calypso":"卡呂普索","sk_aw_darkknight_myth_barrier":"復仇屏障（黑魔王）","sk_aw_darkknight_dk2":"黑暗騎士（復仇者）","sk_aw_paladin_raid":"神聖狂襲","sk_aw_paladin_ench1":"附魔武器：狂襲 Lv1","sk_aw_paladin_chaos1":"附魔武器：混亂 Lv1","sk_aw_paladin_brave":"神聖勇猛","sk_aw_paladin_master":"神聖劍之精通","sk_aw_paladin_storm":"神聖風暴","sk_aw_paladin_stun":"神聖衝暈","sk_aw_paladin_judge":"審判","sk_aw_paladin_pray":"神聖祝禱","sk_aw_paladin_defense":"神聖防禦","sk_aw_paladin_bless":"神聖祝福","sk_aw_paladin_recover":"神聖回復","sk_aw_paladin_unity":"團結","sk_aw_paladin_protect":"神聖保護","sk_aw_paladin_grace":"神聖恩典","sk_aw_paladin_cross":"神聖十字架","sk_aw_paladin_stun2":"絕世衝暈","sk_aw_paladin_raid2":"神聖狂襲（預言）","sk_aw_paladin_stun3":"神聖衝暈（預言）","sk_aw_paladin_chaser":"神聖追趕者","sk_aw_paladin_ench3":"附魔武器：狂襲 Lv3","sk_aw_paladin_sanction":"神聖制裁","sk_aw_paladin_avatar":"化身","sk_aw_paladin_recover2":"神聖回復（預言）","sk_aw_runeblade_master":"符石精通","sk_aw_runeblade_speed":"以太推進","sk_aw_runeblade_life":"以太防禦","sk_aw_runeblade_weapon":"以太武器","sk_aw_runeblade_phalanx":"方陣","sk_aw_runeblade_strike":"符石打擊","sk_aw_runeblade_burst":"符石爆裂","sk_aw_runeblade_cycle":"生命期","sk_aw_runeblade_stun":"符石昏迷","sk_aw_runeblade_armor":"以太盔甲","sk_aw_runeblade_sand":"沙子風暴","sk_aw_runeblade_sonic":"聲波刀刃","sk_aw_runeblade_illusion":"幻覺反擊","sk_aw_runeblade_super":"超級聲波","sk_aw_runeblade_trinity":"三位一體","sk_aw_runeblade_weapon2":"以太武器（王牌）","sk_aw_runeblade_fly":"飛劍","sk_aw_runeblade_flow":"生命流","sk_aw_runeblade_burst2":"符石爆裂（王牌）","sk_aw_runeblade_master2":"符石精通（傳說）","sk_aw_runeblade_dance":"刀劍飛舞","sk_aw_runeblade_myth_strike":"符石打擊（神話）","sk_aw_runeblade_phalanx2":"方陣（王牌）","sk_aw_runeblade_illusion2":"幻覺反擊（傳說）","sk_aw_berserker_crush":"粉碎（狂戰士）","sk_aw_berserker_roar":"咆哮（狂戰士）","sk_aw_berserker_body":"體能強化（狂戰士）","sk_aw_berserker_speed":"速度提升","sk_aw_berserker_warrior":"戰士","sk_aw_berserker_blood":"力量之血","sk_aw_berserker_guard":"鎧甲守衛","sk_aw_berserker_pressure":"壓力","sk_aw_berserker_arrow":"箭矢防護","sk_aw_berserker_slayer":"屠戮者","sk_aw_berserker_potion":"雙重藥水","sk_aw_berserker_heavy":"泰坦：重擊","sk_aw_berserker_limit":"力量突破","sk_aw_berserker_bind":"拘束移動","sk_aw_berserker_axes":"印地安戰斧","sk_aw_berserker_body2":"體能強化（上升）","sk_aw_berserker_outlaw":"亡命之徒（狂戰士）","sk_aw_berserker_crisis":"泰坦：危急","sk_aw_berserker_gaia":"蓋亞","sk_aw_berserker_heart":"燃燒之心","sk_aw_berserker_titanstun":"泰坦之暈","sk_aw_berserker_golden":"黃金盔甲"},"weapon":{"melee":["afk_awq_wpn_berserker","afk_awq_wpn_darkknight","afk_awq_wpn_paladin","afk_awq_wpn_runeblade","afk_awq_wpn_thunder","afk_kuze_dagger","afk_lion_axe","afk_lion_dual","afk_lion_sword","afk_lion_wand","afk_qw40_dark","afk_qw40_dragon","afk_qw40_illusion","afk_qw40_knight","afk_qw40_mage","afk_qw40_royal","afk_qw40_warrior","afk_qw60_dark","afk_qw60_dragon","afk_qw60_illusion","afk_qw60_knight","afk_qw60_mage","afk_qw60_royal","afk_qw60_warrior","jq_weak_ttmi_10518","jq_weak_ttmi_10944","jq_weak_ttmi_11481","jq_weak_ttmi_11483","jq_weak_ttmi_11485","jq_weak_ttmi_11498","jq_weak_ttmi_11500","jq_weak_ttmi_11718","jq_weak_ttmi_12928","jq_weak_ttmi_13863","jq_weak_ttmi_13865","jq_weak_ttmi_14474","jq_weak_ttmi_14550","jq_weak_ttmi_14716","jq_weak_ttmi_14802","relic_amp_staff","relic_ancient_spider_claw","relic_ant_pincer","relic_apprentice_wand","relic_armor_spareblade","relic_aruba_haste","relic_ash_fist","relic_ashwarrior_flamesword","relic_axetaurus_brutalaxe","relic_beheading_scythe","relic_beholder_gaze","relic_bk_lance","relic_blacktiger_whip","relic_blood_ritual_dagger","relic_bloodknight_dual","relic_cerberus_pin","relic_cerberus_wand","relic_cockatrice_gaze","relic_cold_blueflame","relic_crab_claw","relic_croc_fang","relic_croc_soul","relic_crusher_hammer","relic_dark_metal_club","relic_darkelf_chainsword","relic_darkelf_grindblade","relic_darkscorpion_pincers","relic_darkthief_claw","relic_deadgeneral_greatsword","relic_doberman_fang","relic_dream_flamesoul","relic_dream_mushroom_soul","relic_earthshatter_sword","relic_elastic_rib","relic_elder_thunder","relic_elmo_spear","relic_elmore_greatsword","relic_eto_wand","relic_eto_whip","relic_evillizard_eye","relic_executor_axe","relic_executor_skewer","relic_fearless_charge","relic_fighter_axe","relic_fireking_blast","relic_flame_dk_sword","relic_forgotten_spear","relic_frostdeath_breath","relic_gale_fistblade","relic_ghoul_fang","relic_giant_throwstone","relic_giant_toothpick","relic_gladiator_scimitar","relic_goblin_blade","relic_golem_fist","relic_gremlin_club","relic_griffin_claw","relic_guard_pike","relic_guard_spear","relic_guardian_greatsword","relic_harvey_claw","relic_healer_wand","relic_hellfire_hammer","relic_hobgoblin_grinder","relic_husky_bone","relic_icefield_pick","relic_icestone_maul","relic_kaira_fang","relic_killerbee_sting","relic_lava_fists","relic_lava_nozzle","relic_lightbeam_wand","relic_lizard_tongue","relic_lizardman_cleaver","relic_mage_dagger","relic_mageblade_knife","relic_mandra_spirit","relic_maze_demon_glare","relic_medusa_stinger","relic_mini_darkelf","relic_minotaur_flail","relic_monkey_staff","relic_morph_blade","relic_mud_idol","relic_mutant_lamia_scale","relic_ocean_orb","relic_ogi_greataxe","relic_ohm_maul","relic_orc_butcher","relic_orc_cleaver","relic_orc_nail","relic_orc_pole","relic_pan_staff","relic_parrot_beak","relic_pirate_dual","relic_pirate_scimitar","relic_ratman_skewer","relic_reaper_scythe","relic_rockmage_secret","relic_scorch_greatsword","relic_scorpion_sting","relic_serpent_fang","relic_serrated_fangs","relic_shadow_stinger","relic_shark_teeth","relic_silent_venom","relic_ska_soul","relic_soulreaper_dual","relic_sparta_grudge","relic_sparto_shard","relic_spider_claw","relic_sr_kama_blade","relic_sr_kettle_maul","relic_sr_kyuubi_wand","relic_sr_nue_tail","relic_sr_ushioni_horn","relic_starfish_arm","relic_steelmonk_staff","relic_strong_femur","relic_succubus_wand","relic_summoner_whip","relic_teo_hammer","relic_thorn_needle","relic_true_dragonslayer","relic_unsealed_baphomet_wand","relic_venom_fang","relic_veteran_greatsword","relic_warlock_grimoire","relic_warrior_blackblade","relic_water_orb","relic_waterking_caress","relic_weathered_obelisk","relic_werewolf_mace","relic_windking_roar","relic_wing_chaos_blades","relic_wisp_remnant","relic_zombie_shin","ttmi_10277","ttmi_10278","ttmi_10279","ttmi_10280","ttmi_10282","ttmi_10283","ttmi_10284","ttmi_10483","ttmi_10488","ttmi_10489","ttmi_10490","ttmi_10492","ttmi_10496","ttmi_10518","ttmi_10638","ttmi_10640","ttmi_10641","ttmi_10767","ttmi_10768","ttmi_10770","ttmi_10771","ttmi_10944","ttmi_10947","ttmi_11481","ttmi_11483","ttmi_11484","ttmi_11485","ttmi_11497","ttmi_11498","ttmi_11499","ttmi_11500","ttmi_11718","ttmi_11719","ttmi_11720","ttmi_11721","ttmi_11722","ttmi_11820","ttmi_11825","ttmi_11898","ttmi_12911","ttmi_12922","ttmi_12923","ttmi_12925","ttmi_12926","ttmi_12927","ttmi_12928","ttmi_12941","ttmi_1315","ttmi_13186","ttmi_13187","ttmi_13188","ttmi_13191","ttmi_13192","ttmi_13426","ttmi_13427","ttmi_13429","ttmi_13430","ttmi_13431","ttmi_13432","ttmi_13630","ttmi_13709","ttmi_13711","ttmi_13713","ttmi_13727","ttmi_13859","ttmi_13863","ttmi_13865","ttmi_13867","ttmi_14080","ttmi_14081","ttmi_14083","ttmi_14084","ttmi_14474","ttmi_14477","ttmi_14547","ttmi_14549","ttmi_14550","ttmi_14551","ttmi_14552","ttmi_14553","ttmi_14560","ttmi_14569","ttmi_14571","ttmi_14713","ttmi_14716","ttmi_14802","ttmi_1481","ttmi_1487","ttmi_1526","ttmi_1553","ttmi_1562","ttmi_1616","ttmi_1619","ttmi_1623","ttmi_1626","ttmi_1676","ttmi_1689","ttmi_1763","ttmi_1769","ttmi_1814","ttmi_1884","ttmi_1888","ttmi_1900","ttmi_4279","ttmi_5045","ttmi_5046","ttmi_5084","ttmi_5085","ttmi_5086","ttmi_5087","ttmi_5088","ttmi_5089","ttmi_5090","ttmi_5091","ttmi_5096","ttmi_5109","ttmi_5410","ttmi_5413","ttmi_7149","ttmi_9050","ttmi_9077","ttmi_9081","ttmi_9082","ttmi_9083","ttmi_9085","ttmi_9086","ttmi_9087","ttmi_9521","ttmi_9522","ttmi_9523","ttmi_9525","ttmi_9526","ttmi_9675","ttmi_9677","ttmi_9678","ttmi_9679","ttmi_9680","ttmi_9704","ttmi_9705","ttmi_9707","ttmi_9708","ttmi_9826","ttmi_9827","ttmi_9830","ttmi_9942","ttmi_9943","ttmi_9945","ttmi_9946","wpn_1","wpn_10","wpn_11","wpn_12","wpn_13","wpn_14","wpn_15","wpn_16","wpn_17","wpn_18","wpn_19","wpn_2","wpn_20","wpn_21","wpn_23","wpn_24","wpn_25","wpn_26","wpn_27","wpn_28","wpn_2hsword","wpn_33","wpn_34","wpn_35","wpn_36","wpn_37","wpn_38","wpn_39","wpn_4","wpn_40","wpn_41","wpn_6","wpn_7","wpn_9","wpn_abyss_dualblade","wpn_aden_axe","wpn_aden_dual","wpn_aden_sword","wpn_aden_wand","wpn_alien","wpn_ancient_axe","wpn_ancient_darkelf_sword","wpn_ancient_spear","wpn_angel_wand","wpn_assassin_mark","wpn_baless","wpn_baphomet_wand","wpn_baranka_claw","wpn_baranka_steelclaw","wpn_battleaxe","wpn_beastking_claw","wpn_berserker","wpn_blackflame_sword","wpn_blood_2hsword","wpn_chain_annihilator","wpn_chain_bloodthirst","wpn_chain_destroyer","wpn_chain_frost","wpn_chain_resonance","wpn_chaos_thorn","wpn_claw_abyss","wpn_claw_bronze","wpn_claw_damascus","wpn_claw_dark","wpn_claw_destroy","wpn_claw_gloom","wpn_claw_shadow","wpn_claw_silver","wpn_claw_steel","wpn_crimson_spear","wpn_crystal_dagger","wpn_crystalwand","wpn_cursed_emperor_blade","wpn_dagger1","wpn_dagger2","wpn_dagger_rasta","wpn_damascus","wpn_dark_crystalball","wpn_dark_sword","wpn_darkmage_wand","wpn_death_finger","wpn_demon_axe","wpn_demon_axehead","wpn_demon_chain_hidden","wpn_demon_claw","wpn_demon_claw_hidden","wpn_demon_dual","wpn_demon_qigu_hidden","wpn_demon_scythe","wpn_demon_sword","wpn_demon_sword_hidden","wpn_demon_wand_hidden","wpn_demonking_2hsword","wpn_demonking_dual","wpn_demonking_spear","wpn_demonking_wand","wpn_dk_flameblade","wpn_dragon_2h","wpn_dragonslayer","wpn_dual_abyss","wpn_dual_bronze","wpn_dual_damascus","wpn_dual_dark","wpn_dual_destroy","wpn_dual_gloom","wpn_dual_rasta","wpn_dual_shadow","wpn_dual_silver","wpn_dual_spike","wpn_dual_steel","wpn_elfsword","wpn_emperor_blade","wpn_eva_scold","wpn_frost_spear","wpn_giant_axehead","wpn_giantaxe","wpn_giltas_sword","wpn_giltas_wand","wpn_glory_sword","wpn_golden_scepter","wpn_greatsword","wpn_halberd","wpn_hate_claw","wpn_holycrystal_wand","wpn_icequeen_wand","wpn_illu_wand","wpn_invader","wpn_iron_axehead","wpn_katana","wpn_kukulkan_spear","wpn_kurt_sword","wpn_laia_wand","wpn_longsword","wpn_mailbreaker","wpn_manadagger","wpn_manawand","wpn_mapler_punish","wpn_master_axe","wpn_mithril_dagger","wpn_oakwand","wpn_official_2h","wpn_official_blade","wpn_old_greatsword","wpn_old_sword","wpn_onmyoji_fan","wpn_ori_dagger","wpn_osis_hammer","wpn_pagrio_wrath","wpn_pirate_cutlass","wpn_pirate_dagger","wpn_pirate_shortblade","wpn_powerless_baless","wpn_powerless_baphomet","wpn_priest_wand","wpn_qigu_frost","wpn_qigu_meditate","wpn_qigu_obsidian","wpn_qigu_resonance","wpn_qigu_sapphire","wpn_rapier","wpn_red_crystalwand","wpn_redflame_sword","wpn_redknight","wpn_redshadow_dual","wpn_rond_dual","wpn_saga_dark","wpn_saga_dragon","wpn_saga_illusion","wpn_saga_knight","wpn_saga_mage","wpn_saga_royal","wpn_saga_warrior","wpn_scimitar","wpn_shortsword","wpn_silveraxe","wpn_silversword","wpn_siruge","wpn_small_katana","wpn_spear_rasta","wpn_steel_manawand_blue","wpn_steel_manawand_red","wpn_strwand","wpn_sword_rasta","wpn_taurus_axe","wpn_thebes_2hsword","wpn_thebes_dual","wpn_thebes_wand","wpn_thor_hammer","wpn_thunder_sword","wpn_uncursed_emperor_blade","wpn_vander_sword","wpn_vengeance","wpn_wand_rasta","wpn_warrior_trial_axe","wpn_windblade_dagger","wpn_witchwand"],"ranged":["afk_lion_bow","afk_qw40_elf","afk_qw60_elf","jq_weak_ttmi_10519","relic_avenger_crossbow","relic_bone_bow","relic_corpse_needle","relic_earthking_resist","relic_forgotten_sniperbow","relic_giantant_antenna","relic_jack_sling","relic_modded_crossbow","relic_orcarcher_bow","relic_sharpshooter_bow","relic_sr_tengu_fan","relic_watersprite_string","relic_whirlwind_xbow","relic_yuka_blowdart","ttmi_10281","ttmi_10491","ttmi_10498","ttmi_10519","ttmi_10579","ttmi_10581","ttmi_10639","ttmi_10769","ttmi_10946","ttmi_11122","ttmi_11514","ttmi_11644","ttmi_11723","ttmi_12924","ttmi_13189","ttmi_13428","ttmi_14082","ttmi_1414","ttmi_14314","ttmi_14315","ttmi_1454","ttmi_14548","ttmi_1636","ttmi_1640","ttmi_1643","ttmi_1647","ttmi_1649","ttmi_5412","ttmi_9051","ttmi_9088","ttmi_9524","ttmi_9676","ttmi_9706","ttmi_9825","ttmi_9944","wpn_29","wpn_3","wpn_31","wpn_32","wpn_8","wpn_aden_bow","wpn_ancient_elf_xbow","wpn_bow_rasta","wpn_crimson_xbow","wpn_demon_bow_hidden","wpn_demon_xbow","wpn_demonking_bow","wpn_elfbow","wpn_flaming_angel","wpn_kukulkan_gauntlet","wpn_old_xbow","wpn_redflame_bow","wpn_rotten_longbow","wpn_saga_elf","wpn_shaha_bow","wpn_shortbow","wpn_silent_crossbow","wpn_thebes_bow","wpn_xbow_abyss","wpn_xbow_dark","wpn_xbow_gloom","wpn_xbow_heavy_rasta","wpn_xbow_rasta"]}};
function own(o,k){return Object.prototype.hasOwnProperty.call(o,k)}
function round(n){return Math.round(n*1000)/1000}

function base(id){return String(id).split('~')[0]}

function stream(text){
 var a=1779033703,b=3144134277,c=1013904242,d=2773480762,i,k;
 for(i=0;i<text.length;i++){
  k=text.charCodeAt(i);
  a=b^Math.imul(a^k,597399067);b=c^Math.imul(b^k,2869860233);c=d^Math.imul(c^k,951274213);d=a^Math.imul(d^k,2716044179);
 }
 a=Math.imul(c^(a>>>18),597399067);b=Math.imul(d^(b>>>22),2869860233);c=Math.imul(a^(c>>>17),951274213);d=Math.imul(b^(d>>>19),2716044179);
 a^=b^c^d;b^=a;c^=a;d^=a;
 function next(){
  var t=(a+b|0)+d|0;d=d+1|0;a=b^b>>>9;b=c+(c<<3)|0;c=c<<21|c>>>11;c=c+t|0;
  return t>>>0;
 }
 for(i=0;i<12;i++)next();
 return function(n){return Math.floor(next()/4294967296*n)};
}
function check(v){
 if(!v||v.uid==null||v.uid===''||typeof v.id!=='string'||!v.id||typeof v.cls!=='string'||!(v.grade>=0&&v.grade<T.count.length&&v.grade%1===0))throw Error('詞綴輸入不完整');
 return v;
}
function seed(what,v){return stream([what,VERSION,String(v.uid),base(v.id),v.grade,v.cls].join('|'))}
var kinds={};
['melee','ranged'].forEach(function(k){T.weapon[k].forEach(function(id){kinds[id]=k})});
function kindOf(id){id=base(id);return own(kinds,id)?kinds[id]:null}
function amount(rng,min,max,step){step=step||1;return round(min+rng(Math.round((max-min)/step)+1)*step)}
function roll(v){
 check(v);
 var rng=seed('affix',v),need=T.count[v.grade],must=T.must[v.grade],kind=kindOf(v.id),skills=own(T.skills,v.cls)?T.skills[v.cls]:[],out=[],have={},got=0;
 function skill(){out.push(['skill:'+skills[rng(skills.length)],amount(rng,T.skill.min,T.skill.max)]);got++}
 while(out.length<need){
  var can=skills.length>0&&v.grade>=T.skill.from&&got<T.skill.most;
  if(got<must&&can){skill();continue}
  var pool=T.lines.filter(function(r){return !have[r.k]&&(!r.only||!kind||r.only===kind)}).concat(T.tags.filter(function(r){return (!r.only||!kind||r.only===kind)&&r.kinds.some(function(x){return !have[x[0]]})})),sum=can?T.skill.w:0,i;
  for(i=0;i<pool.length;i++)sum+=pool[i].w;
  if(!sum)break;
  var n=rng(sum);
  for(i=0;i<pool.length&&n>=pool[i].w;i++)n-=pool[i].w;
  if(i<pool.length){
   var hit=pool[i],key=hit.k;
   if(hit.kinds){var free=hit.kinds.filter(function(x){return !have[x[0]]});key=free[rng(free.length)][0]}
   have[key]=true;out.push([key,amount(rng,hit.min,hit.max,hit.step)]);
  }
  else skill();
 }
 return out;
}

function one(t){return t.replace(/\d+\.\d{2,}/g,function(n){return String(Math.round(n*10)/10)})}
function show(v){
 return roll(v).map(function(l){
  if(l[0].indexOf('skill:')===0)return {name:'技能增強',text:T.names[l[0].slice(6)]+' +'+l[1]+' 級',value:l[1]};
  var strong=T.strong.indexOf(v.grade)>=0,value;
  if(l[0].indexOf('tag:')===0){
   var g=T.tags.filter(function(x){return x.k===l[0].split(':')[1]})[0],t=g.kinds.filter(function(x){return x[0]===l[0]})[0][1];
   value=strong&&g.strong?round(l[1]*T.boost):l[1];
   return {name:'標籤',text:one(typeof t==='string'?t.replace('X',Math.round(value*100)/100).replace('Y',value):t[value]),value:value};
  }
  var r=T.lines.filter(function(x){return x.k===l[0]})[0];value=strong&&!r.flat?round(l[1]*T.boost):l[1];
  return {name:r.n,text:one(r.t.replace('X',Math.round(value*(r.x||1)*1000)/1000)),value:value};
 });
}
function quality(v){
 check(v);
 var rng=seed('quality',v),pool=['mr','con','wis','mpR','mhp','mmp','hpR','dex','int','str'],tags=[];
 if(v.grade>=5){
  var prime=['mage','illusion','runeblade'].indexOf(v.cls)>=0?'int':['elf','dark'].indexOf(v.cls)>=0?'dex':'str';
  tags.push(pool.splice(pool.indexOf(prime),1)[0]);
 }
 while(tags.length<3)tags.push(pool.splice(rng(pool.length),1)[0]);
 return {v:1,tier:v.grade,tags:tags,own:1+rng(5),guard:1+rng(5),attempt:0};
}
var api={version:VERSION,table:T,base:base,roll:roll,show:show,quality:quality};
if(typeof module==='object'&&module.exports)module.exports=api;
else(root.AffixFrozen=root.AffixFrozen||{})[VERSION]=api;
})(typeof globalThis!=='undefined'?globalThis:this);

}catch(e){try{console.error("[pack] merged/numeric-affixfrozen-1.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function(W){
 'use strict';
 if(typeof DB==='undefined'||typeof W.gainItem!=='function'||typeof W.itemSig!=='function'||typeof W.killMob!=='function')return;
 const LADDER=['白','綠','藍','紫','金','紅','暗紅','暗金','黑紅','黑金','凌彩','神話','唯一'];
 const COLOR=['#e2e8f0','#4ade80','#60a5fa','#c084fc','#fbbf24','#f87171','#dc2626','#d4a017','#b45309','#eab308','#67e8f9','#f0abfc','#fff'];
 const N=v=>Number(v)||0,P=()=>typeof player!=='undefined'&&player&&player.cls?player:null;
 
 const GEAR=[[60,25,10,4,.9,.1],[40,32,17,8,2.7,.3],[20,33,26,15,5,1],[0,30,33,24,11,2]];
 const RELIC=[[94.4,5,.5,.1,0],[89.3,8,2,.6,.1],[80,14,4.5,1.2,.3],[80,14,4.5,1.2,.3]];
 const def=it=>it&&DB.items[it.id],isRel=d=>!!(d&&d.relic),baseOf=id=>String(id).split('~')[0];
 function plain(d){return !!d&&['wpn','arm','acc'].includes(d.type)&&!d.isArrow&&!d.doll&&!d.remains&&d.slot!=='doll'&&!/^pet/.test(d.slot||'')&&!d.relic&&!d.noEnhance;}
 function kind(id){const d=DB.items[id];if(!d||d.wbRelic||d.gmOnly)return '';if(isRel(d))return ['wpn','arm','acc'].includes(d.type)&&!/^pet/.test(d.slot||'')?'relic':'';return plain(d)?'gear':'';}
 
 const fnv=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h;};
 const VER=1,text=(it,g)=>[g.g,g.m,g.t,g.u,g.i,g.c,g.v].join('|');
 const seal=(it,g)=>fnv('gd7:'+text(it,g)).toString(36)+'.'+fnv(text(it,g)+':7dg').toString(36);
 const seen=new WeakMap();
 function honest(it){const g=it&&it.gd;if(!g||typeof g!=='object')return false;const c=seen.get(g);if(c&&c[0]===it.reGrade&&c[1]===it.id)return c[2];
  const r=g.g===it.reGrade&&Number.isInteger(g.g)&&g.g>0&&g.g<13&&typeof g.u==='string'&&g.i===baseOf(it.id)&&g.s===seal(it,g);seen.set(g,[it.reGrade,it.id,r]);return r;}
 const red=it=>/^relic_boss_/.test(it.id)?6:5;
 function of(it){const d=def(it);if(!d)return 0;return isRel(d)?Math.max(red(it),honest(it)?it.reGrade:0):honest(it)?it.reGrade:0;}
 const graded=it=>!!(it&&(it.reGrade||it.gd)),sig=it=>graded(it)?'|G'+(it.gd&&it.gd.u||it.uid||''):'';
 
 function lines(it){if(!honest(it))return [];const r=it.gd,A=(W.AffixFrozen||{})[r.v];return A?A.show({uid:r.u,id:r.i,grade:r.g,cls:r.c}):[];}
 const glob=n=>{try{(0,eval)(n+' = window.'+n);}catch(e){}};
 
 let foe=null;
 if(typeof W.killMob==='function'){const o=W.killMob;W.killMob=function(i){const was=foe;try{foe=mapState.mobs[i]||null;}catch(e){foe=null;}try{return o.apply(this,arguments);}finally{foe=was;}};glob('killMob');}
 const rankOf=info=>{const m=foe;if(m&&(m._afkFinal||m._wb))return 3;if(info.boss||m&&m.boss)return 2;return m&&m._grace?1:0;};
 const roll=()=>{try{return typeof lootRng==='function'?lootRng('grade'):Math.random();}catch(e){return Math.random();}};
 const draw=list=>{let x=roll()*list.reduce((a,b)=>a+b,0);for(let i=0;i<list.length;i++)if((x-=list[i])<0)return i;return 0;};
 function rollGrade(id,kd,rk){
  if(kd==='relic')return Math.max(/^relic_boss_/.test(id)?6:5,5+draw(RELIC[rk]));
  const g=draw(GEAR[rk]);return g===5?DB.items[id].legend?roll()<.1?6:5:4:g;
 }
 function give(it,g,info){const r={g,m:String(info.n||'').slice(0,30),t:Date.now(),u:String(it.uid),i:baseOf(it.id),c:String(P().cls),v:VER,s:''};it.reGrade=g;r.s=seal(it,r);it.gd=r;}
 const say=(it,g)=>{if(g<4||typeof state!=='undefined'&&state.ff)return;try{logSys('<span style="color:'+COLOR[g]+';font-weight:700">獲得'+LADDER[g]+'色品階：'+W.getItemFullName(it)+'</span>');}catch(e){}};
 const oGain=W.gainItem;
 W.gainItem=function(id,cnt){
  const p=P(),info=typeof _lootMobInfo!=='undefined'?_lootMobInfo:null,kd=info&&p&&!p.classicMode?kind(id):'';
  if(!kd)return oGain.apply(this,arguments);
  const n=Math.max(1,Math.min(8,Math.floor(N(cnt==null?1:cnt)))),rk=rankOf(info),list=[];for(let i=0;i<n;i++){const g=rollGrade(id,kd,rk);if(g>0)list.push(g);}
  if(!list.length)return oGain.apply(this,arguments);
  const inv=p.inv,was=new Map();for(const x of inv)if(x&&baseOf(x.id)===baseOf(id))was.set(x,N(x.cnt));
  const r=oGain.apply(this,arguments);
  let row=null;for(let i=p.inv.length-1;i>=0;i--){const x=p.inv[i];if(x&&baseOf(x.id)===baseOf(id)&&N(x.cnt)>(was.get(x)||0)){row=x;break;}}
  if(!row||row.gw)return r;
  for(const g of list){
   if(N(row.cnt)<1)break;let it=row;const s=W.itemSig(row);
   if(N(row.cnt)>1){row.cnt--;it=JSON.parse(JSON.stringify(row));it.uid=uid();it.cnt=1;it.lock=false;if(g>2&&!(kd==='relic'&&g===red({id}))){it.junk=false;delete it._ruleJunk;delete it.junkSince;delete it._autoSellQty;}give(it,g,info);p.inv.push(it);try{_rememberCatchupGainItemStack(it);}catch(e){try{resetCatchupGainItemIndex();}catch(e2){}}}
   else{if(g>2&&!(kd==='relic'&&g===red({id}))){it.junk=false;delete it._ruleJunk;delete it.junkSince;delete it._autoSellQty;}give(it,g,info);try{if(_catchupGainItemIndex)_catchupGainItemIndex.bySig.delete(s);}catch(e){}say(it,g);break;}
   say(it,g);
  }
  return r;
 };
 Object.keys(oGain).forEach(k=>{W.gainItem[k]=oGain[k];});glob('gainItem');
 
 const known=new Map(),relicId=id=>{let k=known.get(id);if(k===undefined){k=kind(baseOf(id))==='relic';if(DB.items[baseOf(id)])known.set(id,k);}return k;};   
 const bare=it=>!!(it&&it.uid!=null&&!it.gd&&!it.reGrade&&relicId(it.id));
 function dress(it){const g=red(it),r={g,m:'own',t:0,u:String(it.uid),i:baseOf(it.id),c:'',v:VER,s:''};it.reGrade=g;r.s=seal(it,r);it.gd=r;}
 function dressAll(p){
  if(!p||p.classicMode)return 0;let n=0;const add=[];
  for(const it of p.inv||[])if(bare(it)){for(let k=Math.floor(N(it.cnt)||1);k>1;k--){const x=JSON.parse(JSON.stringify(it));x.uid=uid();x.cnt=1;dress(x);add.push(x);n++;}it.cnt=1;dress(it);n++;}
  if(add.length)p.inv.push(...add);
  for(const who of [p,...(p.allies||[])])for(const it of Object.values(who&&who.eq||{}))if(bare(it)&&!(N(it.cnt)>1)){dress(it);n++;}
  if(n)try{resetCatchupGainItemIndex();}catch(e){}
  return n;
 }
 setInterval(()=>{try{if(typeof state!=='undefined'&&state.running&&!state.ff&&!(W.__afkOfflineNow&&W.__afkOfflineNow())&&dressAll(P()))renderTabs(true);}catch(e){console.warn('[gear-grade]',e);}},1500);
 {const o=W.itemSig,f=function(it){return o.apply(this,arguments)+sig(it);};Object.keys(o).forEach(k=>{f[k]=o[k];});W.itemSig=f;glob('itemSig');}
 
 const keepFrom=p=>{const v=p&&p.autoSellRules&&p.autoSellRules.protectGrade;return v==null?3:N(v);};
 if(typeof W._autoSellDecision==='function'){const o=W._autoSellDecision;W._autoSellDecision=function(i){const r=o.apply(this,arguments),p=P(),k=keepFrom(p);if(r&&r.sell&&k&&i&&of(i)>=k&&!((p.autoSellRules||{}).overrides||{})[i.id])return {sell:false};return r;};glob('_autoSellDecision');}
 if(typeof W.openAutoSellRules==='function'){const o=W.openAutoSellRules;W.openAutoSellRules=function(){const r=o.apply(this,arguments);try{const m=document.getElementById('autosell-rule-modal'),b=m&&m.querySelector('#as-pb'),row=b&&b.closest('.as-row');
  if(row&&!m.querySelector('#as-grade')){const l=document.createElement('label');l.className='as-row';l.innerHTML='品階 <select id="as-grade">'+[[0,'不保留'],[1,'綠'],[2,'藍'],[3,'紫'],[4,'金']].map(x=>'<option value="'+x[0]+'"'+(x[0]===keepFrom(P())?' selected':'')+'>'+x[1]+(x[0]?'以上':'')+'</option>').join('')+'</select> 不自動賣';row.parentNode.insertBefore(l,row);l.firstElementChild.onchange=e=>{getAutoSellRules().protectGrade=N(e.target.value);};}}catch(e){}return r;};glob('openAutoSellRules');}
 
 const show=it=>honest(it);
 {const o=W.getItemFullName;W.getItemFullName=function(it){const r=o.apply(this,arguments);if(!show(it))return r;const g=of(it);return '<span class="gear-grade" style="color:'+COLOR[g]+'"><i>【</i>'+LADDER[g]+'<i>】</i></span>'+r;};Object.keys(o).forEach(k=>{W.getItemFullName[k]=o[k];});glob('getItemFullName');}
 function describe(it){
  if(!show(it))return '';const g=of(it);
  return '<span style="color:'+COLOR[g]+';font-weight:700">品階：'+LADDER[g]+'</span><br>'+lines(it).map(l=>'<span style="color:#fcd34d">・'+l.text.replace('（自由模式無效）','')+'</span><br>').join('')+'<span style="color:#94a3b8">詞綴能力將在誡命版生效</span><br>';
 }
 if(typeof W.buildItemDescHTML==='function'){const o=W.buildItemDescHTML,f=function(it){const r=o.apply(this,arguments);let h='';try{h=describe(it);}catch(e){}return h+r;};Object.keys(o).forEach(k=>{f[k]=o[k];});W.buildItemDescHTML=f;glob('buildItemDescHTML');}
 
 function tidy(){const p=P();if(!p||!p.junkPrefs)return;const live=new Set((p.inv||[]).filter(graded).map(x=>String(x.uid)));for(const k of Object.keys(p.junkPrefs)){const m=/\|G([^|]*)/.exec(k);if(m&&!live.has(m[1]))delete p.junkPrefs[k];}}
 if(typeof W.loadGame==='function'){const o=W.loadGame;W.loadGame=function(){const r=o.apply(this,arguments);try{dressAll(P());tidy();}catch(e){}return r;};glob('loadGame');}
 W.LineageGrade=Object.freeze({LADDER,COLOR,plain,of,sig,honest,lines,dressAll,label:it=>LADDER[of(it)]});
})(window);

}catch(e){try{console.error("[pack] merged/gear-grade.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function(W){
 'use strict';
 const K=W.__afkNpcKit;if(!K||typeof DB==='undefined'||typeof W.killMob!=='function')return;
 const SRC="orc|妖魔|orc_lid\ngoblin|哥布林|goblin_blade\nbaless|巴列斯|goat_demon_feet\norc_archer|妖魔弓箭手|orcarcher_bow\ngremlin|地靈|gremlin_club\nnm_001|污染的地精靈|gnomeearth_tshirt\nnm_002|蘑菇|mushroom_cap\nnm_003|狼|wolf_shawl\nnm_004|哈士奇|husky_bone\n侏儒|侏儒|dwarf_sheet\nnm_005|熊|bear_fishbone\nzombie|人形殭屍|zombie_shin\ndoberman|杜賓狗|doberman_fang\nwild_tiger|老虎|tiger_fur\nwild_cat|貓|cat_paw\nwild_panda|熊貓|panda_eyes\nwild_koreapup|高麗幼犬|pup_fang\nwild_raccoon|浣熊|raccoon_leaf\nwild_stbernard|聖伯納犬|stbernard_barrel\nwild_fox|狐狸|fox_scarf\nwild_rabbit|暴走兔|rabbit_foot\nwild_beagle|小獵犬|beagle_nose\nwild_collie|柯利|collie_fur\nwild_kangaroo|袋鼠|kangaroo_gloves\nwild_monkey|猴子|monkey_staff\nnm_006|安普長老|amp_staff\nnm_007|污染的安特|ent_bark\nfloating_eye|漂浮之眼|eye_crystal\nfighter|妖魔鬥士|gladiator_scimitar\nice_wolf|冰原狼人|icefield_pick\nnm_008|怪手|monsterhand_skin\nwolf|狼人|werewolf_mace\ngnome_warrior|侏儒戰士|dwarf_chainmail\nskeleton|骷髏|weathered_skull\norc_zombie|妖魔殭屍|orc_nail\ngandi_orc|甘地妖魔|orc_gloves\nnm_009|污染的潘|pan_staff\ncroc|鱷魚|croc_tshirt\nant|巨蟻|giantant_antenna\norc_mage|妖魔法師|orcmage_cloth\nskel_archer|骷髏弓箭手|elastic_rib\nroach|蟑螂人|roach_shell\nstone_golem|石頭高崙|golem_fist\nrova_orc|羅孚妖魔|orc_cleaver\nskel_axe|骷髏斧手|strong_femur forgotten_spear\nskel_spear|骷髏槍兵|forgotten_spear\nspider|夏洛伯|spider_claw\norc_scout|妖魔巡守|scout_scope\nhobgoblin|哈柏哥布林|hobgoblin_grinder\natuba_orc|阿吐巴妖魔|orc_butcher\nduda_orc|都達瑪拉妖魔|orc_pole\nbear|歐熊|bear_fur\nlizardman|蜥蜴人|lizard_shield\ntroglodyte|穴居人|caveman_webbing\nsparto|史巴托|sparta_grudge\nghoul|食屍鬼|ghoul_bracelet\nnm_010|鯊魚|shark_teeth\nb_knight|黑騎士|guard_towershield\nnm_011|黑騎士搜索隊|guard_spear\nmermaid|人魚|mermaid_tear\nneruga_orc|那魯加妖魔|orc_loincloth\nlycan|萊肯|crescent_earring\nungoliant|楊果里恩|ungoliant_plate\ncrabman|蟹人|crab_claw\ngiant|巨人|giant_clubfrag\ngiant_warrior|巨人戰士|giant_toothpick\ngiant_elder|巨人長老|giant_throwstone\ngiant_ancient|古代巨人|giant_throwstone\ngiant_ant|巨大兵蟻|soldierant_carapace\nratman|鼠人|ratman_skewer\nstarfish|海星|starfish_arm\nelder|長老|elder_thunder\ngaster|卡司特|green_imp_nail\nogre|食人妖精|ogre_mawashi\nlamia|蛇女|lamia_tailscale\ncerberus|地獄犬|cerberus_wand\nsildeis|希爾黛斯|watersprite_string\ndragon_turtle|龍龜|dragonturtle_shell\nscorpion|毒蠍|scorpion_sting\nharpy|哈維|harvey_claw\nskel_sniper|骷髏神射手|sharpshooter_bow\nskel_guard|骷髏警衛|guard_pike\ndark_elf|黑暗精靈|whirlwind_xbow\nogre_warrior|歐吉|ogi_greataxe\ntroll|多羅|doro_vitality\nelecton|伊萊克頓|deepfish_skin\nbandit|強盜|bandit_token\nnm_012|雪人|yeti_fist\nnm_013|紙人|paper_cloak\nskel_fighter|骷髏鬥士|fighter_axe\ncrustacean|奎斯坦修|hermitcrab_shell\nbomb_flower|爆彈花|bombflower_core\nogre_king|食人妖精王|ogreking_collar\nmonia|莫妮亞|monia_sandals\nnm_014|艾爾摩士兵|wornout_underwear\ngriffon|格利芬|griffin_claw\nnm_015|艾爾摩法師|wither_amulet\nnm_016|密密|stalker_chest\ngiant_croc|巨大鱷魚|croc_fang\nnm_017|冰石高崙|icestone_maul\ngaster_king|卡司特王|redimp_nail\nnm_018|活鎧甲|armor_spareblade\nbeholder|多眼怪|beholder_gaze\ndragon_fly|龍蠅|fly_curse\nnm_019|冰原老虎|whitetiger_coat\nnm_020|雪怪|yeti_foot\ndoppelganger|變形怪|shapeshifter_underwear\narian|亞力安|cockatrice_gaze\naruba|阿魯巴|aruba_haste\nfire_warrior|火焰戰士|ashwarrior_flamesword\nnm_021|艾爾摩將軍|deadgeneral_greatsword\nnm_022|鋼鐵高崙|steel_bulwark\nbandit_boss|強盜頭目|raider_belt\nevil_lizard|邪惡蜥蜴|evillizard_eye\nfire_archer|火焰弓箭手|flamearcher_bracer\nsuccubus|思克巴|charm_heart\nsalamander|火蜥蜴|lizard_tongue\nfire_egg|火炎蛋|flame_belt\nnm_023|夢幻之島閃電球|thunder_crown\nnm_024|夢幻之島鎧甲守衛|guardian_greatsword\ncyclops|獨眼巨人|jack_sling\nsuccubus_queen|思克巴女皇|succubus_temptation\nnm_025|影魔|shadow_stinger\nnm_026|鬼魂|wisp_thought\nnecromancer|巫師|warlock_grimoire\nlava_golem|熔岩高崙|lava_fists\nnm_027|紅鬼魂|magic_resist_shirt\nnm_028|夢幻之島火精靈王|fireking_blast\nnm_029|夢幻之島水精靈王|waterking_caress\nnm_030|夢幻之島風精靈王|windking_roar\nnm_031|夢幻之島地精靈王|earthking_resist\nnm_032|獨角獸|pure_maiden_love\nnm_037|夢魘|endless_nightmare\nnm_038|夢幻之島蘑菇|dream_mushroom_soul\nnm_039|夢幻之島鬼火|wisp_remnant\nnm_040|夢幻之島火蜥蜴|flame_avatar\nnm_041|夢幻之島殺人蜂|killerbee_sting\nnm_042|夢幻之島暴走兔|runaway_carrot\nnm_043|夢幻之島火炎蛋|dream_flamesoul\nnm_044|夢幻之島冰石高崙|frost_stone_shield\nnm_045|夢幻之島大鬼火|dullahan_ember\nnm_046|冰人|frostdeath_breath\nice_maid|冰之女王侍女|maid_gift\nbatus|巴土瑟|rockmage_secret\ncasper|卡士柏|flamemage_robe\nmarcus|馬庫爾|ocean_orb\nashitakio|阿西塔基奧|ash_fist\nnm_033|死神|reaper_scythe\nifrit|伊弗利特|djinn_promise\nfire_beast|烈炎獸|lava_nozzle\nwyvern|飛龍|griffin_claw\nblackelder|黑長者|elder_obsidian_orb\ndoppel_boss|變形怪首領|myriad_avatar\nbaphomet|巴風特|unsealed_baphomet_wand\nkurt|克特|kurt_shield\ndk|死亡騎士|flame_dk_sword\nphoenix|不死鳥|firefang_ember\nnm_035|牧羊犬|shepherd_boots\nnm_036|夢幻之島冰人|frost_avatar\nsema|西瑪|orin_ring\nthebes_mandra_w|底比斯 曼陀羅草(白)|mandra_spirit\nthebes_mandra|底比斯 曼陀羅草|death_leaf\nthebes_scarab|底比斯 聖甲蟲|scarab_shin\nthebes_scarab_b|底比斯 聖甲蟲(藍)|scarab_nest\nthebes_kebis_b|底比斯 凱比斯(黑)|darkscorpion_pincers\nthebes_kebis_r|底比斯 凱比斯(紅)|redscorpion_ring\nthebes_obelisk|底比斯 尖碑石奴|weathered_obelisk\nthebes_obelisk_b|底比斯 尖碑石奴(黑)|burden_gauntlet\nthebes_sphinx|底比斯 斯芬克斯|guardian_riddle\nthebes_sphinx_b|底比斯 斯芬克斯(黑)|sphinx_black_wing\nthebes_nehos|底比斯 尼荷斯|overlook_thunder\nthebes_nehos_b|底比斯 尼荷斯(藍)|sky_god_avatar\ntikal_azt|提卡爾艾庫阿茲特|azt_mirror\ntikal_azt_y|提卡爾艾庫阿茲特(黃)|azt_prism\ntikal_yuka_b|提卡爾艾庫尤卡(藍)|yuka_blowdart\ntikal_kaira_b|提卡爾艾庫卡伊拉(藍)|kaira_fang\ntikal_kaira_y|提卡爾艾庫卡伊拉(黃)|kaira_hood\ntikal_bara|提卡爾艾庫巴拉|bara_wing\ntikal_bara_r|提卡爾艾庫巴拉(紅)|bara_eye\ntikal_eto|提卡爾艾庫艾托|eto_whip\ntikal_eto_dry|提卡爾艾庫艾托(枯竭)|eto_wand\ntikal_mud|提卡爾薩德泥偶|mud_idol\ntikal_mud_k|提卡爾薩德泥偶(黑)|mud_jar\ntikal_ska_p|提卡爾薩德司卡(紫)|ska_soul\ntikal_ska_r|提卡爾薩德司卡(紅)|ska_armguard\ntikal_teo_b|提卡爾薩德提歐(藍)|teo_hammer\ntikal_teo_y|提卡爾薩德提歐(黃)|teo_footprint\ntikal_boss_m|提卡爾杰弗雷庫(雄)|serpent_fang\ntikal_boss_f|提卡爾杰弗雷庫(雌)|serpent_gaze\nsr_narikama|嗚釜|sr_kettle_lid\nsr_kamaitachi|鎌鼬|sr_kama_pot\nsr_rokurokubi|轆轤首|sr_neck_scarf\nsr_karakasa|唐傘小僧|sr_old_umbrella\nsr_narikama_rage|憤怒的嗚釜|sr_kettle_maul\nsr_kamaitachi_elder|鎌鼬長兄|sr_kama_blade\nsr_kappa|河童|sr_kappa_plate\nsr_akaoni|赤鬼|sr_akaoni_pants\nsr_aooni|青鬼|sr_aooni_shirt\nsr_nue|鵺|sr_nue_tail\nsr_tengu|天狗|sr_tengu_fan\nsr_asura|阿修羅像|sr_asura_arm\nsr_ushioni_child|牛鬼之子|sr_child_ring\nsr_sessyoseki|白面金毛九尾狐・殺生石|sr_kyuubi_wand\nsr_ushioni|牛鬼|sr_ushioni_horn\nsr_gashadokuro|巨大骷髏|sr_gasha_skull\nohm|歐姆|ohm_shackle\nohm_rage|狂暴的歐姆|ohm_hidepants\nohm_armor|歐姆裝甲兵|ohm_heavyarmor\nohm_armor_rage|狂暴的歐姆裝甲兵|ohm_maul\nde_remnant_bow|黑暗妖精殘兵(弓)|darkremnant_boots\nde_remnant_sword|黑暗妖精殘兵(劍)|darkelf_grindblade\nde_remnant_xbow|黑暗妖精殘兵(十字弓)|darkelf_shootglove\nde_remnant_mage|黑暗妖精殘兵(法師)|remnant_barrier\nde_remnant_2h|黑暗妖精殘兵(雙手劍)|veteran_greatsword\ndark_spirit_caller|黑暗精靈使|mini_darkelf\nde_gate_xbow|黑暗妖精警衛(十字弓)|modded_crossbow\nde_gate_apprentice|黑暗妖精魔法學徒|apprentice_wand\nde_gate_spear|黑暗妖精警衛(矛)|guard_roughgloves\nde_gate_patrol|黑暗妖精巡守|scout_scope\nde_gate_soldier|黑暗妖精士兵|soldier_medal\nde_gate_general|黑暗妖精將軍|general_swordguard\nde_train_blacktiger|黑虎|blacktiger_whip\nde_train_tamer|拉斯塔巴德馴獸師|tamer_feedbag\nde_train_hellhound|地獄束縛犬|hellhound_chain\nde_train_soulknight|魂騎士|soulreaper_dual\nde_train_summoner|喚獸師|summoner_whip\nde_train_gatekeeper|拉斯塔巴德守門人|gatekeeper_boots\nde_lab_earth|地元素守護者|earth_barrier\nde_lab_water|水元素守護者|water_barrier\nde_lab_wind|風元素守護者|wind_barrier\nde_lab_fire|火元素守護者|fire_barrier\nde_lab_mage|黑暗妖精法師|dark_manaball\nde_lab_blackmage|黑法師|blackmage_pants\nde_necro_avenger|黑暗復仇者|avenger_crossbow\nde_necro_warlock|血色術士|blood_ritual_dagger\nde_necro_omwarrior|歐姆戰士|heavy_belt\nde_necro_darklord|闇黑君王|mana_array_boots\nde_necro_bloodknight|血騎士|bloodknight_dual\nde_necro_omheavy|重裝歐姆戰士|crusher_hammer\nde_elder_guard|拉斯塔巴德近衛隊|lining_chainshirt\nde_elder_follower|長老隨從|follower_cloak\nsanct_hellslave|地獄奴隸|slave_shirt\nsanct_dantes|真‧死亡騎士 冥皇丹特斯|wpn_uncursed_emperor_blade\npride_lamia|變種蛇女|mutant_lamia_scale\npride_ungoliant|變種楊果里恩|thorn_needle\npride_medusa|梅杜莎|medusa_stinger\npride_chimera|奇美拉|cerberus_horn\npride_jenis|扭曲的潔尼斯女王|spider_claw\npride_wolf|魔狼|blackmane_coat\npride_mimic|邪惡密密|evilchest_relic\npride_beholder|邪惡多眼怪|lightbeam_wand\npride_deathsword|死亡之劍|swordsman_underwear\npride_phantom_boss|不幸的幻象眼魔|beholder_gaze\npride_fireegg|恐怖的火炎蛋|fireegg_orb\npride_nightmare|恐怖夢魘|wearying_dream\npride_hellhound|恐怖的地獄犬|cerberus_pin\npride_imp|小惡魔|green_imp_nail\npride_ifrit|恐怖的伊弗利特|genie_wishes\npride_vampire_boss|恐怖的吸血鬼|bat_wing\npride_skel_axe|殘暴的骷髏斧兵|executor_axe\npride_ghoul2|殘暴的食屍鬼|ghoul_fang\npride_skel_spear|殘暴的骷髏槍兵|executor_skewer\npride_sparto|殘暴的史巴托|sparto_shard\npride_skel_archer|殘暴的骷髏神射手|bone_bow\npride_skel_fighter|殘暴的骷髏鬥士|fighter_armor\npride_zombie_king|死亡的殭屍王|zombie_shin\npride_drake|幼龍|drake_pawprint\npride_flamesoul_r|火焰之靈魂(紅)|red_wraith\npride_flamesoul_b|火焰之靈魂(藍)|cold_blueflame\npride_irongolem|恐怖的鋼鐵高崙|iron_stone_shield\npride_flamemage|火焰之魔法師|mana_spring_boots\npride_bonedragon|骨龍|weathered_skull\npride_panther_boss|地獄的黑豹|blacktiger_whip\npride_curse_zombie|受詛咒的妖魔殭屍|corpse_needle\npride_curse_soldier|受詛咒的艾爾摩士兵|elmo_spear\npride_curse_mage|受詛咒的艾爾摩法師|mage_dagger\npride_curse_general|受詛咒的艾爾摩將軍|elmore_greatsword\npride_dark_lycan|暗黑萊肯|dark_metal_club\npride_ice_tiger|冷酷冰原老虎|icefang_armguard\npride_flame_beast|火焰烈炎獸|scorch_greatsword\npride_flame_atki|火焰阿西塔基奧|ashbeast_chain\npride_dark_blackknight|暗黑黑騎士|bk_lance\npride_dark_flamewarrior|暗黑火焰戰士|warrior_blackblade\npride_dark_succubus_queen|暗黑思克巴女皇|succubus_queen_kiss\npride_proud_jenis|傲慢的潔尼斯女王|spider_queen_footprints\nelf_earthfang|地之牙|earthfang_core\nelf_windfang|風之牙|windfang_breeze\nelf_waterfang|水之牙|waterfang_tear\nelf_firefang|火之牙|firefang_ember\nelf_waterlord|水靈之主|water_orb\nobli_croc|遺忘之島鱷魚|croc_soul\nobli_werewolf|遺忘之島狼人|moonhowl_helm\nobli_sharlob|遺忘之島夏洛伯|poison_vial\nobli_arian|遺忘之島亞力安|petrify_essence\nobli_darkelf|遺忘之島黑暗精靈|forgotten_sniperbow\nobli_bear|遺忘之島歐熊|arrowfur_cloak\nobli_lizardman|遺忘之島蜥蜴人|lizard_scale\nobli_kasta|遺忘之島卡司特|silent_venom\nobli_lamia|遺忘之島蛇女|venom_avatar\nobli_lycan|遺忘之島萊肯|lycan_swiftlegs\nobli_axetaurus|遺忘之島巨斧牛人|axetaurus_brutalaxe\nobli_troll|遺忘之島食人妖精|troll_belly\nobli_ungoliant|遺忘之島楊果里恩|ancient_spider_claw\nobli_griffon|遺忘之島格利芬|griffin_feather\nobli_hammertaurus|遺忘之島鏈鎚牛人|minotaur_flail\nobli_harpy|遺忘之島哈維|vigor_belt\nobli_shapeshifter|遺忘之島變形怪|morph_blade\nobli_bigcroc|遺忘之島巨大鱷魚|croc_leather\nobli_kastaking|遺忘之島卡司特王|kasta_hump\nobli_doro|遺忘之島多羅|troll_regen_ring\nobli_aruba|遺忘之島阿魯巴|broken_halfhelm\nobli_trollking|遺忘之島食人妖精王|fire_hide\nobli_evillizard|遺忘之島邪惡蜥蜴|lizardlord_crown\nobli_cyclops|遺忘之島獨眼巨人|cyclops_dollsuit\nobli_wyvern|遺忘之島飛龍|griffin_claw\nobli_bigtaurus|遺忘之島巨大牛人|maze_demon_glare\nabyss_ghoul|深淵食屍鬼|ghoul_visage\nabyss_archer|深淵弓箭手|marksman_corset\nelf_earthlord|地靈之主|earthshatter_sword\nelf_windlord|風靈之主|gale_fistblade\nelf_firelord|火靈之主|hellfire_hammer\nabyss_sith|西斯|beheading_scythe\nabyss_water|深淵水靈|water_orb\nabyss_earth|深淵地靈|earthfang_core\nabyss_wind|深淵風靈|windfang_breeze\nabyss_fire|深淵火靈|firefang_ember\nmambo_rabbit|曼波兔|treasured_carrot\nabyss_lord|深淵之主|water_orb\ndemon_bat|魔蝙蝠|bat_wing\nde_thief|黑暗妖精盜賊|darkthief_claw\ndark_spirit_mob|闇之精靈|darkspirit_shroud\narmadillo|犰狳|armadillo_helm fill_m05\ndemon_bear|魔熊|bear_vitality\nohm_militia|歐姆民兵|militia_armor\ndark_spirit_king|闇精靈王|darkelf_chainsword\nmetal_centipede|金屬蜈蚣|metalshell_shin\nbeast_tamer|馴獸師|tamer_dogclub\ntomb_guardian|墳墓守護者|guard_towershield\ntomb_guardian_mage|墳墓守護者法師|pet_devotion steelmonk_staff\ntomb_guardian_knight|墳墓守護者騎士|pet_devotion cross_tombshield\ntomb_guardian_giant|巨大墳墓守護者|giant_clubfrag\nflame_avatar|炎魔的分身|flame_avatar\ndarkdweller|黑暗棲林者|thorn_curse\nflame_skba|炎魔的思克巴|burning_love\nflame_skba_queen|炎魔的思克巴女皇|succubus_wand\nflame_imp|炎魔的小惡魔|summon_cloth\nflame_baphomet|炎魔的巴風特|flame_baphomet_armor\nfallen_priest1|墮落的司祭(一階)|priest_hood\nfallen_priest2|墮落的司祭(二階)|priest_gloves\nfallen_priest3|墮落的司祭(三階)|priest_collar\nflame_baless|炎魔的巴列斯|flame_belt\nfallen_priest4|墮落的司祭(四階)|priest_robe\nfallen_priest5|墮落的司祭(五階)|priest_sandals\nflame_demon|炎魔的惡魔|ashwarrior_flamesword\nfallen_boss|墮落|darkspirit_shroud\ndeath_priest_succubus|死亡的司祭(思克巴)|necro_book\ndeath_priest_baphomet|死亡的司祭(巴風特)|blackmage_pants\nchaos_priest_wing|混沌的司祭(飛翼)|wing_chaos_blades\nchaos_priest_beast|混沌的司祭(野獸)|wild_mane_coat\nflameshadow_guard_baphomet|火焰之影親衛隊(巴風特)|flamearcher_bracer\nchaos_boss|混沌|black_gale\ndeath_boss|死亡|weathered_skull\niv_paper|象牙塔紙人|mage_scrap_note\niv_stone_golem|象牙塔石頭高崙|golem_lifemark\niv_iron_golem|象牙塔鋼鐵高崙|mageblade_knife\niv_jelly|象牙塔果凍怪|corrosive_jelly_skin\niv_mimi|象牙塔密密|serrated_fangs\niv_karuta|卡魯塔|ghost_teardrop\nant_white|白螞蟻群|whiteant_shell\nant_enh|強化巨蟻|giantant_eye\nant_enh_white|強化白螞蟻群|ant_incubessence\nant_assault|巨大突擊螞蟻|fearless_charge\nant_giant_enh_white|巨大強化白螞蟻|healer_wand\nant_guard|巨大守護螞蟻|ant_pincer\npirate_wildpoison|狂野之毒|wild_mane_coat\npirate_lizardrage|狂暴蜥蜴人|veteran_lizard_gauntlet\npirate_wildfang|狂野毒牙|venom_fang\npirate_wilddemon|狂野之魔|black_gale\npirate_lizardhigh|高等蜥蜴人|high_lizard_armguard\npirate_bluetail|藍尾蜥蜴|bluetail_tail\npirate_parrot|奇異鸚鵡|parrot_beak\npirate_chest|藏寶箱|pirate_ring\npirate_skeleton|海賊骷髏|pirate_scimitar\npirate_lizardheavy|重裝蜥蜴人|lizardman_cleaver\npirate_skelsoldier|海賊骷髏士兵|seawater_shirt\npirate_skelblade|海賊骷髏刀手|pirate_bandana\npirate_skelchief|海賊骷髏首領|pirate_ring\npirate_drake|德雷克|pirate_dual\nriver_0|引潮人|water_orb\nriver_1|焚旗官|flame_belt\nriver_2|替誓者|shapeshifter_underwear\nriver_3|守橋者|guard_pike\nriver_4|逐螢鹿|wisp_remnant\nriver_5|逆潮水手|seawater_shirt\nriver_6|捧燭童|bombflower_core\nriver_7|引雷鷲|harvey_claw\nriver_8|不歸斥候|scout_scope\nriver_9|水磨蜥|croc_fang\nriver_10|採蓮鬼|dream_mushroom_soul\nriver_11|鎔金巨匠|ogi_greataxe\nriver_12|骨翼獵犬|doberman_fang\nriver_13|硝煙靈|firefang_ember\nriver_14|鳴鐘侍者|frostdeath_breath\nriver_15|金翼裁判|soldier_medal\nriver_16|孢子獄卒|mushroom_cap\nriver_17|刻漏沙蟲|giantant_antenna\nriver_18|刺棘聖衛|thorn_curse\nriver_19|潛潮修士|waterfang_tear\nriver_20|拾錨人|pirate_bandana\nriver_21|鎖舌獸|icestone_maul\nriver_22|齒輪學徒|apprentice_wand\nriver_23|祭牙使|venom_fang\nriver_24|吐絲使|spider_claw\nriver_25|送炭魔|ashwarrior_flamesword\nriver_26|照影巫|frost_avatar\nriver_27|縫骨醫|zombie_shin\nriver_28|收卷官|weathered_skull\nafk_ttmi_87|妖魔槍兵|gladiator_scimitar\nafk_ttmi_38|士兵的怨靈|wisp_thought\nafk_ttmi_39|怨靈(男)|wisp_thought\nafk_ttmi_40|怨靈(女)|magic_resist_shirt\nafk_ttmi_91|精英黑騎士|bk_lance\nafk_ttmi_135|深海殭屍|zombie_shin\nafk_ttmi_140|船舶之墓殭屍(男)|zombie_shin\nafk_ttmi_141|船舶之墓殭屍(女)|zombie_shin\nafk_ttmi_56|精銳 侏儒將軍|dwarf_chainmail\nafk_ttmi_55|精銳 侏儒咒術師|dwarf_sheet\nafk_ttmi_46|高崙守護者(石頭)|golem_fist\nafk_ttmi_49|高崙守護者(黃)|steel_bulwark\nafk_ttmi_166|不幸的思克巴|charm_heart\nafk_ttmi_164|不幸的多眼怪|lightbeam_wand\nafk_ttmi_193|不死的艾爾摩兵士|elmore_greatsword\nafk_ttmi_196|不死的艾爾摩將軍|elmore_greatsword\nafk_ttmi_221|傲慢的阿斯摩太|succubus_queen_kiss\nafk_ttmi_182|死亡的骷髏近衛兵|strong_femur forgotten_spear\nafk_ttmi_179|死亡的史巴托|sparto_shard\nafk_ttmi_171|恐怖的夢魘|wearying_dream\nafk_ttmi_170|恐怖的地獄犬(支配)|cerberus_pin\nafk_ttmi_206|黑暗的黑騎士|bk_lance\nafk_ttmi_47|高崙守護者(紅)|lava_fists\nafk_ttmi_48|高崙守護者(藍)|icestone_maul\nafk_ttmi_157|歪曲的梅杜莎|medusa_stinger\nafk_ttmi_156|歪曲的奇美拉|cerberus_horn\nafk_ttmi_194|不死的艾爾摩魔法師|elmore_greatsword\nafk_ttmi_216|傲慢的阿西塔基奧|ashbeast_chain\nafk_ttmi_217|傲慢的思克巴女皇|succubus_queen_kiss\nafk_ttmi_155|歪曲的楊果里恩|thorn_needle\nafk_ttmi_154|歪曲的亞力安|cockatrice_gaze\nafk_ttmi_198|殘忍的萊肯|dark_metal_club\nafk_ttmi_199|殘忍的冰原老虎|icefang_armguard\nafk_ttmi_7|毒殺人蜂|killerbee_sting\nafk_ttmi_69|死亡的司祭(小惡魔)|necro_book\nafk_ttmi_184|地獄的靈魂|red_wraith\nafk_ttmi_185|地獄的靈魂(大型)|cold_blueflame\nafk_ttmi_207|黑暗的思克巴女皇|succubus_queen_kiss\nafk_ttmi_205|黑暗的火焰戰士|warrior_blackblade\nafk_ttmi_100|漆黑的食人妖精王|ogreking_collar\nafk_ttmi_98|漆黑的地獄犬|cerberus_pin\nafk_ttmi_127|變異海星|starfish_arm\nafk_ttmi_129|變異觸鬚人|caveman_webbing\nafk_ttmi_175|恐怖的阿葛妮|genie_wishes\nafk_ttmi_173|恐怖的伊弗利特(支配)|genie_wishes\nafk_ttmi_210|不滅的骷髏弓箭手|bone_bow\nafk_ttmi_211|不滅的骷髏戰士|strong_femur forgotten_spear\nafk_ttmi_59|冷冽的 冰人|frostdeath_breath\nafk_ttmi_60|冷冽的 冰石高崙|icestone_maul\nafk_ttmi_103|土之守護者|earth_barrier\nafk_ttmi_200|殘忍的烈炎獸|scorch_greatsword\nafk_ttmi_202|殘忍的阿西塔基奧|ashbeast_chain\nafk_ttmi_107|小狄高|water_orb\nafk_ttmi_109|小安加斯|hellfire_hammer\nafk_ttmi_112|小巴薩斯|gale_fistblade\nafk_ttmi_128|變異蜥蜴|evillizard_eye\nafk_ttmi_189|地獄的幼龍|drake_pawprint\nafk_ttmi_214|不滅的骷髏騎士|bk_lance\nafk_ttmi_212|不滅的骷髏近衛兵|strong_femur forgotten_spear\nafk_ttmi_81|侏儒弓手|dwarf_sheet\nafk_ttmi_82|侏儒劍士|dwarf_chainmail\nafk_ttmi_83|侏儒槍兵|dwarf_chainmail\nafk_ttmi_84|遊走的幽靈(紅)|magic_resist_shirt\nafk_ttmi_85|遊走的幽靈(綠)|wisp_thought\nafk_ttmi_86|侏儒咒術師|dwarf_sheet\nafk_ttmi_88|長者|elder_thunder\nafk_ttmi_89|阿勒尼亞|spider_claw\nafk_ttmi_90|叛徒 長者|elder_thunder\nafk_ttmi_134|惡靈召喚物|wisp_thought\nafk_ttmi_136|深海穴居人|caveman_webbing\nafk_ttmi_137|隱藏的深海穴居人|caveman_webbing\nafk_ttmi_138|深海食屍鬼|ghoul_bracelet\nafk_ttmi_139|深海巨大鱷魚|croc_fang\nafk_ttmi_143|隱藏的半魚人|mermaid_tear\nafk_ttmi_144|地底蟹人|crab_claw\nafk_ttmi_145|地底巨王蟲|giantant_antenna\nafk_ttmi_146|地底蜥蜴人|lizard_shield\nafk_ttmi_147|地底蛇蠍|scorpion_sting\nafk_ttmi_148|地底魔蠍|scorpion_sting\nafk_ttmi_149|地底多眼怪|beholder_gaze\nafk_ttmi_150|地底巨王龜|dragonturtle_shell\nafk_ttmi_151|地底伊萊克頓|deepfish_skin\nafk_ttmi_152|騎士哈達|soulreaper_dual\nafk_ttmi_153|須曼|fill_b39\nafk_ttmi_41|哈蒙將軍的怨靈|fill_b01\nafk_ttmi_42|亡者的監督官|reaper_scythe\nafk_ttmi_43|黑騎士隊長|bk_lance\nafk_ttmi_92|邪惡的高崙|lava_fists\nafk_ttmi_93|翼魔|fill_m27\nafk_ttmi_94|邪惡的食人妖精|ogre_mawashi\nafk_ttmi_95|邪惡的食人妖精首領|ogreking_collar\nafk_ttmi_96|邪惡的黑騎士|bk_lance\nafk_ttmi_97|漆黑的食人妖精|ogre_mawashi\nafk_ttmi_99|安普法師|warlock_grimoire\nafk_ttmi_102|奇美拉爾德|cerberus_horn\nafk_ttmi_104|水之守護者|water_barrier\nafk_ttmi_105|火之守護者|fire_barrier\nafk_ttmi_106|風之守護者|wind_barrier\nafk_ttmi_108|狄高|fill_b12\nafk_ttmi_110|安加斯|fill_b13\nafk_ttmi_113|巴薩斯|fill_b14\nafk_ttmi_115|惡魔實驗體(黑暗安特)|ent_bark\nafk_ttmi_116|惡魔實驗體(熔岩高崙)|lava_fists\nafk_ttmi_117|惡魔實驗體(食腐獸)|fill_m16\nafk_ttmi_118|惡魔實驗體(魔狼)|blackmane_coat\nafk_ttmi_119|惡魔實驗體(史萊姆)|corrosive_jelly_skin\nafk_ttmi_120|惡魔實驗體(深淵之花)|bombflower_core\nafk_ttmi_121|惡魔實驗體(提卡爾 薩德泥偶)|mud_idol\nafk_ttmi_122|惡魔實驗體(深淵火靈)|fill_m17\nafk_ttmi_124|秘密實驗室警備隊(槍兵)|lining_chainshirt\nafk_ttmi_125|秘密實驗室警備隊(空兵)|wing_chaos_blades\nafk_ttmi_126|秘密實驗室騎兵|soulreaper_dual\nafk_ttmi_130|實驗變異怪(咆哮翼魔)|fill_m60\nafk_ttmi_131|實驗變異怪(水晶惡魔)|fill_m61\nafk_ttmi_132|實驗變異怪(蝦蟹異魔)|crab_claw\nafk_ttmi_133|可疑的魔族史勒夫|fill_b37\nafk_boss_mutant|變異實驗體|fill_b38\nafk_ttmi_44|怪手(高崙研究所)|monsterhand_skin\nafk_ttmi_45|牛人高崙|steel_bulwark\nafk_ttmi_50|泰坦高崙|iron_stone_shield\nafk_mb_kraken|大王烏賊|mermaid_tear boss_kraken\nafk_ttmi_23|強盜狙擊手|bandit_token\nafk_ttmi_24|強盜(刀)|bandit_token\nafk_ttmi_25|強盜(釘錘)|bandit_token\nafk_ttmi_26|強盜游擊隊長|bandit_token\nafk_ttmi_27|艾多倫|giant_clubfrag\nafk_ttmi_28|安普|amp_staff\nafk_ttmi_2|森林老虎|whitetiger_coat\nafk_ttmi_29|深淵之花|bombflower_core\nafk_ttmi_31|邪惡的夏洛伯|spider_claw\nafk_ttmi_1|蜥蜴|evillizard_eye\nafk_ttmi_32|優卡|yuka_blowdart\nafk_ttmi_34|邪惡的楊果里恩|thorn_needle\nafk_ttmi_35|卡伊拉|kaira_fang\nafk_ttmi_36|布萊德|bara_wing\nafk_ttmi_37|艾托|eto_whip\nafk_ttmi_18|地龍的莫妮亞|monia_sandals\nafk_ttmi_19|泥龍(地)|fill_b68\nafk_ttmi_20|地龍的精英兵|giant_toothpick\nafk_ttmi_21|荒龍(地)|fill_b70\nafk_ttmi_22|恐怖的安塔瑞斯|fill_b72\nafk_ttmi_51|精銳 侏儒弓手|dwarf_chainmail\nafk_ttmi_52|精銳 侏儒劍士|dwarf_chainmail\nafk_ttmi_53|精銳 侏儒槍兵|dwarf_chainmail\nafk_ttmi_54|精銳 侏儒斧頭兵|dwarf_chainmail\nafk_ttmi_57|冰之女王禁衛兵(弓)|frostdeath_breath\nafk_ttmi_58|冰之女王禁衛兵(矛)|frostdeath_breath\nafk_ttmi_61|冷冽的 毒蠍|scorpion_sting\nafk_ttmi_62|活鎧甲(劍)|armor_spareblade\nafk_ttmi_63|閃電球|fill_m23\nafk_ttmi_64|果凍怪|corrosive_jelly_skin\nafk_ttmi_65|活鎧甲(盾牌)|armor_spareblade\nafk_ttmi_67|混沌的司祭(空兵)|wing_chaos_blades\nafk_ttmi_72|火焰之影親衛兵(小惡魔)|fill_m50\nafk_ttmi_73|火焰之影親衛兵(巴列斯)|fill_m51\nafk_ttmi_78|火焰之影親衛兵(空兵)|wing_chaos_blades\nafk_ttmi_79|火焰之影親衛兵(騎兵)|fill_m56\nafk_ttmi_80|火焰之影|fill_b17\nafk_ttmi_12|瑪依奴|lizard_shield\nafk_ttmi_16|瑪依奴夏門|evillizard_eye\nafk_ttmi_3|蜥蜴人劍士|lizard_shield\nafk_ttmi_4|蜥蜴人戰士|lizard_shield\nafk_ttmi_5|蜥蜴人魔法師|evillizard_eye\nafk_ttmi_6|卡爾克|jack_sling\nafk_ttmi_8|佩利克|griffin_claw\nafk_ttmi_9|菲爾菲爾|harvey_claw\nafk_ttmi_11|藍哈維|harvey_claw\nafk_ttmi_13|荒龍(風)|fill_b69\nafk_ttmi_15|風龍的守護者|fill_b63\nafk_ttmi_17|恐怖的林德拜爾|fill_b76\nafk_nz_afk_nzm_p_cactus_82|瘋狂仙人掌|fill_m02\nafk_nz_afk_nzm_p_spore_82|孢子人|fill_m03\nafk_nz_afk_nzm_p_cactusdog_82|仙人掌狗|fill_m01\nafk_nz_afk_nzm_p_beetle_83|甲蟲|fill_m07\nafk_nz_afk_nzm_p_bug_83|毒蟲|fill_m09\nafk_nz_afk_nzm_p_wingspider_83|翼蜘蛛|fill_m10\nafk_nz_afk_nzm_p_hippogriff_83|鷹獅|fill_m08\nafk_nz_afk_nzm_p_desertlizard_83|沙漠蜥蜴|fill_m11\nafk_nz_afk_nzm_p_sandfin_84|沙鰭|fill_m19\nafk_nz_afk_nzm_p_sabertooth_84|劍齒虎|fill_m20\nafk_nz_afk_nzm_p_bluetongue_84|藍舌|fill_m18\nafk_nz_afk_nzm_p_rockwar_84|岩石戰士|fill_b04\nafk_nz_afk_nzm_p_sandman_84|沙人|fill_b02\nafk_nz_afk_nzm_p_rockbeast_84|岩石野獸|fill_b03\nafk_nz_afk_nzm_p_thief_war_85_fire|盜賊團戰士|fill_m12\nafk_nz_afk_nzm_p_thief_mage_85_fire|盜賊團魔法師|fill_m14\nafk_nz_afk_nzm_p_thief_bow_85_fire|盜賊團弓手|fill_m13\nafk_nz_afk_mb_bandit_85_fire|強盜的游擊頭子 巴洛|bandit_token boss_bandit\nafk_nz_afk_nzm_p_earthgolem_86_fire|佩特拉大地魔像|fill_b26\nafk_nz_afk_nzm_p_golem_86_fire|佩特拉魔像|fill_b27\nafk_nz_afk_nzm_p_guardian_86_fire|佩特拉守護者|fill_b28\nafk_ttmi_158|歪曲的蛇女|mutant_lamia_scale\nafk_ttmi_160|鐮刀死神的監視者|reaper_scythe\nafk_ttmi_161|歪曲的潔尼斯女王|fill_b44\nafk_ttmi_162|不幸的密密|evilchest_relic\nafk_ttmi_163|不幸的魔狼|blackmane_coat\nafk_ttmi_165|不幸的死亡之劍|swordsman_underwear\nafk_ttmi_167|不幸的史塔伯洛|fill_b43\nafk_ttmi_168|不幸的幻象眼魔(支配)|fill_b45\nafk_ttmi_169|恐怖的火炎蛋(支配)|flame_belt\nafk_ttmi_174|恐怖的阿卡林|djinn_promise\nafk_ttmi_176|恐怖的吸血鬼(支配)|fill_b46\nafk_ttmi_177|死亡的人形殭屍|zombie_shin\nafk_ttmi_180|死亡的骷髏斧手|strong_femur forgotten_spear\nafk_ttmi_181|死亡的骷髏神射手|bone_bow\nafk_ttmi_178|死亡的魯肯|sparto_shard\nafk_ttmi_183|死亡的殭屍王(支配)|fill_b58\nafk_ttmi_187|地獄的魔法師|mana_spring_boots\nafk_ttmi_188|地獄的鋼鐵高崙|iron_stone_shield\nafk_ttmi_191|地獄的黑豹(支配)|fill_b59\nafk_ttmi_192|不死的食屍鬼|ghoul_fang\nafk_ttmi_195|不死的凱伊瑟|elmore_greatsword\nafk_ttmi_197|不死的木乃伊王(支配)|fill_b60\nafk_ttmi_201|殘忍的康恩德|icefang_armguard\nafk_ttmi_203|殘忍的艾莉絲|fill_b61\nafk_ttmi_208|黑暗的潔西|succubus_queen_kiss\nafk_ttmi_209|黑暗的騎士范德|fill_b62\nafk_ttmi_213|不滅的拉庫卡|sparto_shard\nafk_ttmi_215|不滅的巫妖(支配)|fill_b64\nafk_ttmi_219|傲慢的奧馬爾|fill_b65\nafk_ttmi_220|傲慢的烏格奴斯|fill_b66\nafk_ttmi_222|潔尼斯女王|fill_m62\nafk_ttmi_223|幻象眼魔|fill_m63\nafk_ttmi_224|吸血鬼|fill_m64\nafk_ttmi_225|殭屍王|fill_m65\nafk_ttmi_226|黑豹|fill_m66\nafk_ttmi_227|木乃伊王(支配)|fill_m67\nafk_ttmi_228|艾莉絲(支配)|fill_m68\nafk_ttmi_229|騎士范德(支配)|fill_m69\nafk_ttmi_230|巫妖|fill_m70\nafk_ttmi_231|烏格奴斯|fill_m71\nafk_ttmi_232|邪惡的鐮刀死神(支配)|fill_b71";
 const MEND={chips:30,gold:3e5},SAME=10,MIX=15,CHIP=10,LATE=1;
 const PARTS=new Set(['wpn','armor','helm','cloak','tshirt','gloves','boots','shield','shin','belt','amulet','ring','ear']);
 const N=v=>Number(v)||0,P=()=>typeof player!=='undefined'&&player&&player.cls?player:null;
 const slotOf=base=>{const d=DB.items[base];return !d?'':d.type==='wpn'?'wpn':String(d.slot||'');};
 const plans=new Map(),chips=new Map(),broken=new Map();
 for(const r of SRC.split('\n')){
  const [key,name,list]=r.split('|'),bases=list.split(' ').map(x=>'relic_'+x).filter(x=>DB.items[x]&&PARTS.has(slotOf(x)));if(!bases.length)continue;
  const chip='numeric_splinter_'+key,plan={key,name,chip,bases};plans.set(name,plan);chips.set(chip,plan);
  const icon=getIconUrl(DB.items[bases[0]]);
  DB.items[chip]={n:name+'的破損遺物',type:'misc',p:0,gachaWeight:0,noSell:true,noJunk:true,c:'text-sky-300',...(icon?{img:icon}:{}),d:'同一種怪物的 10 片可以請燃柳村的碎片工匠拼成破碎遺物。'};
  for(const b of bases){const id='numeric_fracture_'+key+':'+b;broken.set(id,{base:b,name,plan});const d=DB.items[b];DB.items[id]={n:'破碎的'+d.n,type:'misc',p:0,gachaWeight:0,noSell:true,noJunk:true,c:'c-relic',img:getIconUrl(d),d:'來自'+name+'。可以請燃柳村的碎片工匠修復成真正的遺物。'};}
 }
 
 {const o=W.killMob;W.killMob=function(i){let m=null,p=P();try{m=mapState.mobs[i]||null;}catch(e){}const live=m&&!m._dead,r=o.apply(this,arguments);
  try{if(live&&m._dead&&p&&p===P()&&!p.classicMode&&!m.noGold){const pl=plans.get(m.n);if(pl&&Math.random()*1000<(N(p.rebirth)>0?LATE:CHIP))W.gainItem(pl.chip,1);}}catch(e){console.warn('[broken-relic]',e);}return r;};
  try{(0,eval)('killMob = window.killMob');}catch(e){}}
 
 const count=(p,id)=>(p.inv||[]).reduce((n,x)=>n+(x&&x.id===id&&!x.lock?N(x.cnt)||1:0),0);
 const total=p=>[...chips.keys()].reduce((n,id)=>n+count(p,id),0);
 function spend(p,id,n){for(let i=p.inv.length-1;i>=0&&n>0;i--){const x=p.inv[i];if(!x||x.id!==id||x.lock)continue;const c=N(x.cnt)||1,k=Math.min(n,c);n-=k;if(k===c)p.inv.splice(i,1);else x.cnt=c-k;}if(n)throw Error('材料不夠。');}
 function grind(p,n){if(total(p)<n)throw Error('破損遺物不夠（需要 '+n+' 片）。');for(const [id,k] of [...chips.keys()].map(id=>[id,count(p,id)]).filter(x=>x[1]).sort((a,b)=>a[1]-b[1])){const u=Math.min(n,k);spend(p,id,u);if(!(n-=u))return;}}
 function put(p,id,extra){const it={id,uid:typeof uid==='function'?uid():String(Date.now()+Math.random()),cnt:1,en:0,bless:false,anc:false,attr:false,seteff:false,lock:false,junk:false,...extra};const x=W.invAddOrStack?W.invAddOrStack(it):null;if(!x)p.inv.push(it);return it;}
 const ACT={
  join(p,v){const pl=chips.get(v.id);if(!pl||!pl.bases.includes(v.base))throw Error('請先選擇要拼成哪一件。');spend(p,pl.chip,SAME);const id='numeric_fracture_'+pl.key+':'+v.base;put(p,id);return '拼成了'+DB.items[id].n+'。';},
  mix(p){grind(p,MIX);const l=[...broken.keys()],id=l[Math.floor(Math.random()*l.length)];put(p,id);return '拼成了'+DB.items[id].n+'。';},
  mend(p,v){const f=broken.get(v.id);if(!f)throw Error('找不到這件破碎遺物。');if(N(p.gold)<MEND.gold)throw Error('金幣不夠（需要 '+MEND.gold.toLocaleString()+'）。');spend(p,v.id,1);grind(p,MEND.chips);p.gold-=MEND.gold;const it=put(p,f.base,{bnd:2,reRestored:true});try{if(W.__afkAcStamp)W.__afkAcStamp(it);if(typeof registerRelicObtained==='function')registerRelicObtained(f.base);}catch(e){}return '修復成'+DB.items[f.base].n+'。';}
 };
 function act(op,v){
  const p=P();if(!p||p.classicMode||p.dead||typeof state!=='undefined'&&state.ff)return {ok:false,msg:'現在不能使用。'};
  const inv=JSON.stringify(p.inv),gold=p.gold;let msg;
  const back=()=>{p.inv=JSON.parse(inv);p.gold=gold;};
  try{msg=ACT[op](p,v||{});if(W.saveGame()===false)throw Error('存檔失敗，什麼都沒有改變。');}catch(e){back();return {ok:false,msg:e.message};}
  try{calcStats();updateUI();renderTabs(true);}catch(e){}return {ok:true,msg};
 }
 
 const NPC='npc_afk_shardsmith',NAME='碎片工匠',esc=K.esc,ui={msg:'',ok:true};
 function html(){
  const p=P();if(!p)return '';if(p.classicMode)return '<div class="afk-ax">經典模式沒有破碎遺物。</div>';
  const all=total(p),h=['<div class="afk-ax"><div class="'+(ui.ok?'ax-msg':'ax-err')+'" role="status">'+esc(ui.msg)+'</div>'];
  h.push('<div class="ax-h">拼合（破損遺物 '+all+' 片）</div>');
  for(const [id,pl] of chips){const n=count(p,id);if(!n)continue;
   h.push(K.rowHtml({ico:K.itemIco(id,true),name:esc(DB.items[id].n),req:K.reqTxt(n,SAME,'片'),pick:'<select aria-label="拼成哪一件">'+pl.bases.map(b=>'<option value="'+b+'">'+esc(DB.items[b].n)+'</option>').join('')+'</select>',btns:[[JSON.stringify({op:'join',id}),'拼合',n>=SAME]]},'data-br'));}
  h.push(K.rowHtml({name:'隨機拼合',desc:'不分怪物，隨機拼成一件破碎遺物。',req:K.reqTxt(all,MIX,'片'),btns:[[JSON.stringify({op:'mix'}),'拼合',all>=MIX]]},'data-br'));
  const bag=(p.inv||[]).filter(x=>x&&broken.has(x.id));
  h.push('<div class="ax-h">背包裡的破碎遺物</div>');if(!bag.length)h.push('<div class="ax-note">目前沒有。</div>');
  for(const x of bag){const f=broken.get(x.id);
   h.push(K.rowHtml({ico:K.itemIco(f.base,true),name:esc(DB.items[x.id].n)+(N(x.cnt)>1?' ×'+x.cnt:''),req:K.reqTxt(all,MEND.chips,'片')+'　'+K.reqTxt(N(p.gold),MEND.gold,'金幣'),btns:[[JSON.stringify({op:'mend',id:x.id}),'修復成遺物',!x.lock&&all>=MEND.chips&&N(p.gold)>=MEND.gold]]},'data-br'));}
  return h.join('')+'</div>';
 }
 function draw(box){if(!box)return;K.css();K.repaint(box,html());
  if(box.__br)return;box.__br=true;box.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-br]');if(!b||b.disabled||!box.contains(b))return;const v=JSON.parse(b.getAttribute('data-br')),s=b.parentNode.querySelector('select');if(s)v.base=s.value;const r=act(v.op,v);ui.msg=r.msg;ui.ok=r.ok;K.repaint(box,html());});}
 const home=()=>{for(const [id,t] of Object.entries(DB.towns||{}))if((t.npcs||[]).some(x=>x&&/哈瑪大師/.test(x.n||'')))return id;return '';};
 const place=()=>{const t=home();if(t)K.addNpc(t,{id:NPC,n:NAME,title:'破碎遺物',type:'quest',classicHide:true,d:'把怪物身上掉落的遺物碎片拼回原樣的工匠。'});return !!t;};
 if(!place())W.addEventListener('load',place);
 K.hookNpc(NPC,NAME,'破碎遺物',box=>{ui.msg='';draw(box);});
 W.LineageBrokenRelic=Object.freeze({plans,chips,broken,act,total});
})(window);

}catch(e){try{console.error("[pack] merged/broken-relic.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
 
(function(W){
 'use strict';
 const LS=W.localStorage,get=Storage.prototype.getItem,put=Storage.prototype.setItem,KEY='fb5_role_trace_v1',CFG='lineage_dev_config_v1',MAX=400;
 const fnv=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h;},h2=s=>(fnv('t1:'+s).toString(36)+fnv(s+':1t').toString(36));
 const P=()=>typeof player!=='undefined'&&player&&player.cls?player:null,obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
 const role=p=>{try{return h2(String(W.LineageIntegrityCore.identity(p)));}catch(e){return h2(String(p.enSeed||p.soloId||''));}};
 const book=()=>{try{const o=JSON.parse(get.call(LS,KEY)||'{}');return obj(o)?o:{};}catch(e){return {};}},keep=o=>{try{put.call(LS,KEY,JSON.stringify(o));}catch(e){}};
 
 const LEVEL={tool:1,f12:2,honey:2,pwd:3,source:3,edit:3,erased:3};
 const list=p=>obj(p.afkAc)&&Array.isArray(p.afkAc.tr)?p.afkAc.tr:null,top=l=>l.reduce((m,x)=>Math.max(m,Number(x.n)||0),0);
 const digest=l=>h2(JSON.stringify(l.map(x=>[x.n,x.at,x.why,x.ref,x.d])));
 
 const A=['aux','sub','reg','map','tmp','idx','seq','buf','opt','cap','bag','log'],B=['Tick','Base','Mark','Seed','Rate','Step','Slot','Page','Flag','Unit','Span','Rev'];
 const memo=new Map();function places(id){if(memo.has(id))return memo.get(id);const out=[],used=new Set();for(let i=0;i<100;i++){let k,j=0;const area=i<40?0:i<64?1:i<88?2:3;do{const v=fnv(id+'|'+i+'|'+j++);k=A[v%12]+B[(v>>>5)%12]+((v>>>10)%90+10);}while(used.has(area+k));used.add(area+k);out.push([area,k]);}memo.set(id,out);return out;}
 const coder=(id,l)=>{const s='~'+l.length+'~'+top(l)+'~'+digest(l);return i=>fnv(id+'~'+i+s).toString(36);};
 function areas(p,b){const s=b[role(p)];return [p,obj(p.afkPlay)?p.afkPlay:null,obj(p.afkAc)?p.afkAc:null,s&&obj(s.x)?s.x:null];}
 function write(p,b){const id=role(p),l=list(p);p.trv=1;const s=b[id]=obj(b[id])?b[id]:{since:Date.now()};s.l=l;s.x={};if(!obj(p.afkPlay))return;const ar=areas(p,b),code=coder(id,l);places(id).forEach(([a,k],i)=>{if(ar[a])ar[a][k]=code(i);});plant(p,id);}
 
 const BAIT=['gmLevel','vipPoint','bonusDiamond','cheatFlag','adminGold','dropRateBonus','freeRelicTicket'],bait=(id,k)=>k==='gmLevel'||k==='cheatFlag'?0:k==='dropRateBonus'?1:fnv(id+k)%90;
 const CONFIG=JSON.stringify({gm:false,goldRate:1,dropRate:1,expRate:1,unlockAll:false});
 function plant(p,id){for(const k of BAIT)p[k]=bait(id,k);try{if(get.call(LS,CFG)!==CONFIG)put.call(LS,CFG,CONFIG);}catch(e){}}
 
 const each=p=>[...(p.inv||[]),...Object.values(p.eq||{})].filter(Boolean),high=p=>each(p).reduce((m,x)=>Math.max(m,Number(x.tr)||0),0),played=p=>!!p.trv||each(p).some(x=>x.gd||x.tr);
 let last={};
 function note(why,ref,detail,p=P()){
  if(!p)return 0;const dk=[why,ref,detail].join('|');if(last[dk]&&Date.now()-last[dk]<600000&&why!=='pwd')return 0;last[dk]=Date.now();
  if(!obj(p.afkAc))return 0;const b=book(),l=p.afkAc.tr=list(p)||[],n=Math.max(top(l),high(p),Number((b[role(p)]||{}).n)||0)+1;
  l.push({n,at:Date.now(),why,lv:LEVEL[why]||2,ref:String(ref==null?'':ref).slice(0,60),d:String(detail==null?'':detail).slice(0,60)});if(l.length>MAX)l.splice(20,l.length-MAX);
  write(p,b);b[role(p)].n=n;keep(b);return n;
 }
 const tag=(it,n)=>{if(it&&typeof it==='object'&&n)it.tr=n;};
 function begin(p){const b=book();p.afkAc.tr=[];write(p,b);b[role(p)].n=Number(b[role(p)].n)||0;keep(b);}
 
 function check(p=P()){
  if(!p||p.classicMode&&!p.afkAc)return;try{if(!obj(p.afkAc)||!obj(p.afkPlay))return;}catch(e){return;}
  const id=role(p),b=book(),mine=b[id],pl=places(id),l=list(p),ar=areas(p,b),have=pl.filter(([a,k])=>a<3&&ar[a]&&k in ar[a]).length,found=[];
  if(!l&&!have){const known=mine&&Array.isArray(mine.l),late=known&&(Number(p._clkSeen)||0)>(mine.since||0)+60000||played(p);p.afkAc.tr=known?mine.l.slice():[];write(p,b);b[id].n=Math.max(Number(b[id].n)||0,top(p.afkAc.tr));keep(b);if(late)note('erased','','整份履歷不見了',p);return scan(p);}
  const cur=l||[],code=coder(id,cur),bad=pl.filter(([a,k],i)=>a<3&&(!ar[a]||ar[a][k]!==code(i))).length;if(!l||bad)found.push(['erased','','對不上 '+bad+' 處']);
  if(l&&high(p)>Math.max(top(l),Number((mine||{}).n)||0))found.push(['erased','','道具上的編號比履歷大']);for(const k of BAIT)if(p[k]!==bait(id,k))found.push(['honey',k,String(p[k])]);
  try{const c=get.call(LS,CFG);if(c&&c!==CONFIG)found.push(['honey',CFG,'']);}catch(e){}
  const merged=new Map();for(const x of [...(mine&&Array.isArray(mine.l)?mine.l:[]),...cur])if(obj(x)&&x.n)merged.set(x.n+'|'+x.at,x);
  p.afkAc.tr=[...merged.values()].sort((x,y)=>x.n-y.n||x.at-y.at);write(p,b);b[id].n=Math.max(Number(b[id].n)||0,top(p.afkAc.tr));keep(b);
  for(const x of found)note(x[0],x[1],x[2],p);scan(p);
 }
 
 function scan(p){const AU=W.LineageItemAudit,GR=W.LineageGrade;for(const it of [...(p.inv||[]),...Object.values(p.eq||{})]){if(!it||it.tr)continue;const d=DB.items[it.id];let why='';
  try{if(d&&AU&&AU.item(it,d).sealed)why='沒有來源印記';else if(GR&&(it.reGrade||it.gd)&&!GR.honest(it))why='品階沒有掉落紀錄';}catch(e){}if(why)tag(it,note('source',it.uid==null?it.id:it.uid,why+' '+it.id,p));}}
 function audit(p){const l=list(p)||[],id=role(p),ar=areas(p,book()),code=coder(id,l);return {count:l.length,max:top(l),hash:digest(l),bad:places(id).filter(([a,k],i)=>a<3&&(!ar[a]||ar[a][k]!==code(i))).length,bait:BAIT.filter(k=>p[k]!==bait(id,k)),started:!!list(p),played:played(p),item:high(p),worst:l.reduce((m,x)=>Math.max(m,x.lv||0),0),list:l.slice(-200)};}
 {const o=W.itemSig,f=function(it){return o.apply(this,arguments)+(it&&it.tr?'|T'+it.tr:'');};Object.keys(o).forEach(k=>{f[k]=o[k];});W.itemSig=f;try{(0,eval)('itemSig = window.itemSig');}catch(e){}}
 {const o=W.loadGame;if(typeof o==='function'){W.loadGame=function(){const r=o.apply(this,arguments);try{check();}catch(e){console.warn('[trace]',e);}return r;};try{(0,eval)('loadGame = window.loadGame');}catch(e){}}}
 {const o=W.saveGame;if(typeof o==='function'){W.saveGame=function(){try{const p=P();if(p&&obj(p.afkAc)&&obj(p.afkPlay)&&!list(p)&&!(book()[role(p)]))begin(p);}catch(e){}return o.apply(this,arguments);};try{(0,eval)('saveGame = window.saveGame');}catch(e){}}}
 Object.defineProperty(W,'LineageTrace',{value:Object.freeze({note,tag,check,audit}),writable:false,configurable:false});
})(window);

}catch(e){try{console.error("[pack] merged/trace.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function (W) {
  'use strict';
  
  
  var NE = W.Error, RA = Reflect.apply, S_IDX = String.prototype.indexOf, S_SPLIT = String.prototype.split, S_CC = String.prototype.charCodeAt;
  var tamperPend = [];
  var tamperLast = {};
  var noteTamper = function (k, v) { var dk = String(k) + '|' + String(v == null ? '' : v).slice(0, 80); if (tamperLast[dk] && Date.now() - tamperLast[dk] < 600000) return; tamperLast[dk] = Date.now(); try { if (W.LineageTrace) W.LineageTrace.note(k === 'lsEdit' || k === 'unsignedSave' ? 'edit' : k === 'prepareStackTrace' ? 'tool' : 'f12', k, v); } catch (e) {} tamperPend.push([String(k), v == null ? '' : String(v).slice(0, 80), Date.now()]); if (tamperPend.length > 30) tamperPend.shift(); try { if (W.__afkAcFlushTamper) W.__afkAcFlushTamper(); } catch (e) {} };
  try { Object.defineProperty(NE, 'prepareStackTrace', { configurable: false, enumerable: false, get: function () { return undefined; }, set: function (v) { if (v) noteTamper('prepareStackTrace'); } }); } catch (e) {}
  try { var lim0 = NE.stackTraceLimit; Object.defineProperty(NE, 'stackTraceLimit', { value: typeof lim0 === 'number' ? lim0 : 10, writable: true, configurable: false, enumerable: true }); } catch (e) {}
  var fnv = function (s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); };
  var ACCT_SALT = 'lgacct:7d1:';
  var stSig = function (x) { return fnv(ACCT_SALT + 'st|' + x.t + '|' + x.n + '|' + x.f + '|' + (x.c || 0) + (x.a ? '|A' : '')); };   
  var stampOk = function (x) { return !!(x && x.k === stSig(x) && !x.f); };
  var ONCE = { afk_fate_unlock: 20, afk_runebox_3: 20 };
  var sealKind = function (id, d) { if (!d) return ''; if (String(id) === '99998' || String(id) === '99999' || d.gmOnly) return 'gm'; if (d.dimRelic || d.dimDragon != null) return 'dim'; if (d.relicEvo != null) return 'supreme'; if (d.relicAsc != null && d.type === 'acc') return 'ascacc'; return ''; };
  W.LineageItemAudit = Object.freeze({validStamp: stampOk, item: function (it, d) {
    var kind = sealKind(it.id, d);
    return { high: !!kind || !!(d && !it.acx && (ONCE[it.id] || d.relicAsc >= 1)), sealed: !!it.acm || (!!kind && (!!it.afkDup || !stampOk(it.acs))) };   
  }});
  if (typeof DB === 'undefined' || !DB.items) return;
  var SALT = 'lgac:5b1e9c:', PWH = '49462dbd53447d0f175d972fef88c1ff48831462d2245c343bbc2eb84b5aa5d0';
  var OB_KEY = 'lineage_ob_v1', OB_SALT = 'lgob:91c2:';
  var LAUNCH = Date.UTC(2026, 10, 10, 16, 36);   
  var QDAYS = 3, FACTOR = 3, GRACE_H = 5, HONEY_DAYS = 3, TICK = 100;
  var dg = function (s) { try { return W.LineageIdentityDigest(String(s)); } catch (e) { return ''; } };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var unlocked = false, adminLog = [], inTick = 0, importAllowUntil = 0, swapOk = false;
  
  
  
  var LOCAL = function () { try { return W.__afkDevLocal === true && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) && !W.__afkAcTest; } catch (e) { return false; } };
  var INIT_KEY = 'lineage_ac_init_v1';
  var initRec = function (id, set) { try { var m = JSON.parse(localStorage.getItem(INIT_KEY) || '{}'); if (set && !m[id]) { m[id] = Date.now(); localStorage.setItem(INIT_KEY, JSON.stringify(m)); } return m[id] || 0; } catch (e) { return 0; } };

  
  var GL = '̷̸̵̴░▒▓█▙▛▜▟◈◇⌇⌁⍜⍉⎔⏃⏚';
  var garble = function (n) { var s = ''; for (var i = 0; i < n; i++) s += GL.charAt(Math.floor(Math.random() * GL.length)); return s; };
  DB.items.afk_glitch = { n: garble(6), type: 'misc', p: 0, gachaWeight: 0, noSell: true, noTrade: true, c: 'text-slate-500', img: 'assets/icons/items/原石碎片.png', d: garble(18) };

  
  var policy = W.LineageOwnerPolicy || { roles: [] };
  var roles = {}; (policy.roles || []).forEach(function (r) { roles[r] = 1; });
  var ident = function (p) { try { return W.LineageIntegrityCore.identity(p); } catch (e) { return ''; } };
  var ownerCache = new WeakMap();
  var browserOwner = function () {
    var v = ''; try { v = localStorage.getItem(OB_KEY) || ''; } catch (e) { return false; }
    if (!v) return false;
    return (policy.roles || []).some(function (r) { return dg(OB_SALT + r) === v; });
  };
  var isOwner = function (p) {
    if (!p) return false;
    if (W.__afkAcTest && W.__afkAcTest.notOwner) return false;
    if (srvGm && srvGm.e > Date.now()) return true;   
    if (ownerCache.has(p)) return ownerCache.get(p);
    var r = dg(ident(p)), own = !!roles[r];
    
    try { if (localStorage.getItem(OB_KEY)) localStorage.removeItem(OB_KEY); } catch (e) {}
    ownerCache.set(p, own); return own;
  };

  
  
  
  
  var GM_PUB = { kty: 'EC', crv: 'P-256', x: 'pPBxVyyP4S6OSDQ-M5ReMr-_0OsDiGs4uHiOkfz2XnQ', y: 'TeSBM4FTIBQ0F41GeWg_uQSgZBH5me7XduVMbDcCcvU' };
  var GMP_KEY = 'fb5_gm_proof_v1', srvGm = null;
  var SUB = (W.crypto && W.crypto.subtle) || null;
  var S_VERIFY = SUB && SUB.verify, S_IMPORT = SUB && SUB.importKey, S_DIGEST = SUB && SUB.digest;
  var J_PARSE = JSON.parse, O_FETCH = W.fetch, TE = W.TextEncoder, TD = W.TextDecoder, A2B = W.atob;
  var gmIdent = function () { try { var o = J_PARSE(localStorage.getItem('afk_hb_id') || 'null'); return o && typeof o.uid === 'string' && typeof o.token === 'string' ? o : null; } catch (e) { return null; } };
  var b64u = function (t) { t = String(t).replace(/-/g, '+').replace(/_/g, '/'); while (t.length % 4) t += '='; var b = A2B(t), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
  var hex = function (buf) { var a = new Uint8Array(buf), s = ''; for (var i = 0; i < a.length; i++) s += (a[i] < 16 ? '0' : '') + a[i].toString(16); return s; };
  var gmVerify = function (proof, id) {
    if (!SUB || !S_VERIFY || typeof proof !== 'string' || !id) return Promise.resolve(null);
    var parts = proof.split('.'); if (parts.length !== 2) return Promise.resolve(null);
    var bodyB, sig, d;
    try { bodyB = b64u(parts[0]); sig = b64u(parts[1]); d = J_PARSE(new TD().decode(bodyB)); } catch (e) { return Promise.resolve(null); }
    if (!d || d.v !== 1 || d.u !== id.uid || !(Number(d.e) > Date.now())) return Promise.resolve(null);
    return S_IMPORT.call(SUB, 'jwk', GM_PUB, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify'])
      .then(function (k) { return S_VERIFY.call(SUB, { name: 'ECDSA', hash: 'SHA-256' }, k, sig, bodyB); })
      .then(function (ok) { if (!ok) return null; return S_DIGEST.call(SUB, 'SHA-256', new TE().encode('gmtok:' + id.token)).then(function (h) { return hex(h).slice(0, 32) === d.th ? { u: d.u, e: Number(d.e) } : null; }); })
      .catch(function () { return null; });
  };
  var gmBusy = false;
  var gmRefresh = function (force) {
    if (gmBusy) return; gmBusy = true;
    var id = gmIdent(), done = function () { gmBusy = false; };
    if (!id) { srvGm = null; done(); return; }
    var cached = null; try { cached = localStorage.getItem(GMP_KEY); } catch (e) {}
    gmVerify(cached, id).then(function (g) {
      if (g) { srvGm = g; ownerCache = new WeakMap(); }
      if (g && !force && g.e - Date.now() > 2 * 3600000) return;
      var base = ''; try { base = W.LineageSite && W.LineageSite.traveler; } catch (e) {}
      if (W.__afkOnlineClosed) return;   
      if (!base || typeof O_FETCH !== 'function') return;
      return O_FETCH.call(W, base + '/gm/proof', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ uid: id.uid, token: id.token }) })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j) return;
          if (!j.gm) { srvGm = null; ownerCache = new WeakMap(); try { localStorage.removeItem(GMP_KEY); } catch (e) {} return; }
          return gmVerify(j.p, id).then(function (g2) { if (g2) { srvGm = g2; ownerCache = new WeakMap(); try { localStorage.setItem(GMP_KEY, j.p); } catch (e) {} } });
        });
    }).catch(function () {}).then(done, done);
  };
  try { gmRefresh(false); setInterval(function () { gmRefresh(false); }, 30 * 60000); } catch (e) {}
  try { Object.defineProperty(W, '__afkAcGm', { value: function () { return srvGm ? { gm: true, until: srvGm.e } : { gm: false }; }, writable: false, configurable: false }); } catch (e) {}

  
  var signOf = function (p, x) { return fnv(SALT + x.ms + '|' + x.since + '|' + ident(p)); };
  var play = function (p) {
    var x = p.afkPlay;
    if (!x || typeof x !== 'object') { x = p.afkPlay = { ms: 0, since: Date.now() }; x.sig = signOf(p, x); }
    return x;
  };
  var checkPlay = function (p) { var x = play(p); if (x.sig !== signOf(p, x)) { x.ms = 0; x.since = Date.now(); x.bad = (x.bad || 0) + 1; x.sig = signOf(p, x); } };
  var hours = function (p) { return (play(p).ms || 0) / 3600000; };

  
  var DIM_H = [0.1, 10, 25, 45, 70, 120], DRG_H = [5, 15, 30, 50];
  var costOf = function (it) {
    var d = it && DB.items[it.id]; if (!d || it.acx) return 0;
    if (ONCE[it.id]) return ONCE[it.id];
    if (d.dimDragon != null) return DRG_H[d.dimDragon] || 0;
    if (d.dimRelic) return DIM_H[Math.min(5, Number(it.dimEn) || 0)];
    if (d.relicEvo != null) return 15 + 10;
    if (d.relicAsc != null && d.relicAsc >= 1) return d.relicAsc * 2;
    return 0;
  };
  
  var credit = function (p) {
    var c = function (id) { try { return typeof questCountId === 'function' ? questCountId(id) : 0; } catch (e) { return 0; } };
    return c('afk_alien_dust') + c('afk_star_dust') / 100 + (c('afk_rd_mirror') + c('afk_rd_dfrag') + c('afk_rd_pick')) * 5 + c('afk_dim_crystal') / 5000;
  };
  var store = function (p) {
    if (!p.afkAc || typeof p.afkAc !== 'object') {
      
      var key = dg('ac|' + ident(p)), had = initRec(key);
      p.afkAc = { v: 1, init: Date.now(), seen: {}, sp: [], q: [] };
      if (!had && !(p.afkPlay && p.afkPlay.ms > 0)) p.afkAc.fresh = 1;
      initRec(key, true);
    }
    var a = p.afkAc; a.seen = a.seen || {}; a.sp = a.sp || []; a.q = a.q || []; return a;
  };
  var allItems = function (p) {
    var out = []; (p.inv || []).forEach(function (it, i) { if (it) out.push({ it: it, where: 'inv', i: i }); });
    var eq = p.eq || {}; Object.keys(eq).forEach(function (k) { if (eq[k]) out.push({ it: eq[k], where: 'eq', k: k }); });
    return out;
  };
  var quarantine = function (p, ref, why) {
    var a = store(p), it = ref.it;
    if (ref.where === 'inv') { var i = p.inv.indexOf(it); if (i < 0) return; p.inv.splice(i, 1); }
    else { if (p.eq[ref.k] !== it) return; p.eq[ref.k] = null; }
    a.q.push({ it: it, at: Date.now(), why: why });
    var d = DB.items[it.id];
    sys('<span class="text-red-300 font-bold">⚠ 「' + (d ? d.n : '？') + '」的取得紀錄異常，已移到隔離區，3 天後刪除。</span>');
    return true;
  };

  
  
  
  var S_FROM = Date.UTC(2026, 10, 14, 16, 0);   
  
  var S_TIER = function (id) { var d = DB.items[id]; return !!d && (String(id) === '99998' || String(id) === '99999' || !!d.gmOnly); };
  var scan = function (force) {
    var p = P(); if (!p || p.classicMode) return;
    var a = store(p), changed = false;
    var back = a.q.filter(function (x) { return x && x.it && x.it.id !== 'afk_glitch'; });
    if (back.length) { back.forEach(function (x) { p.inv.push(x.it); }); sys('<span class="text-emerald-300">先前移到隔離區的 ' + back.length + ' 件道具已放回背包。</span>'); changed = true; }
    if (a.q.length) { a.q = []; changed = true; }
    a.sp = []; delete a.honey;
    allItems(p).forEach(function (r) { if (r.it.id === 'afk_glitch' && r.where === 'inv') { var i = p.inv.indexOf(r.it); if (i >= 0) { p.inv.splice(i, 1); changed = true; } } });
    
    if (Date.now() < S_FROM) allItems(p).forEach(function (r) { if (sKind(r.it.id) && !r.it.acPre) { r.it.acPre = 1; changed = true; } });
    if (changed) { try { if (typeof calcStats === 'function') calcStats(); if (typeof updateUI === 'function') updateUI(); } catch (e) {} }
  };
  
  
  
  
  
  
  
  
  
  var SEAL_H = { supreme: 500, genesis: 500, ascacc: 300 }    , DIM_SEAL = [1, 20, 50, 90, 140, 240], DRG_SEAL = [1, 15, 30, 50];
  var sKind = function (id) { return sealKind(id, DB.items[id]); };
  var ACCT_KEY = 'lineage_ac_acct_v1';
  var acctSig = function (a) { return fnv(ACCT_SALT + a.ms + '|' + a.sh); };
  var acct = function () { var a = null; try { a = JSON.parse(localStorage.getItem(ACCT_KEY) || 'null'); } catch (e) {} if (!a || a.k !== acctSig(a)) a = { ms: 0, sh: 0 }; return a; };
  
  var charCache = { t: 0, v: 0 };
  var charSumH = function () {
    if (Date.now() - charCache.t < 60000) return charCache.v;
    var sum = 0, seen = {};
    var add = function (q) { try { if (!q || !q.cls) return; var x = q.afkPlay; if (!x || x.sig !== signOf(q, x)) return; var id = ident(q) || ('#' + (q.name || '') + '|' + q.cls + '|' + (x.since || 0)); if (seen[id]) return; seen[id] = 1; sum += (Number(x.ms) || 0) / 3600000; } catch (e) {} };
    try { add(P()); } catch (e) {}
    try { var mx = typeof SAVE_SLOT_MAX !== 'undefined' ? SAVE_SLOT_MAX : 16; for (var s = 1; s <= mx; s++) add(typeof _roleReadSavePlayer === 'function' ? _roleReadSavePlayer(s) : null); } catch (e) {}
    charCache = { t: Date.now(), v: sum }; return sum;
  };
  var availH = function (a) { return Math.max((a || acct()).ms / 3600000, charSumH()); };
  
  
  
  
  var ONCE_DUE = Date.UTC(2026, 10, 30, 16, 0), ONCE_H = 400;
  var acctSave = function (a) { a.k = acctSig(a); try { localStorage.setItem(ACCT_KEY, JSON.stringify(a)); } catch (e) {} };
  var acctMs = 0;
  var costNow = function (it) {
    var k = it && sKind(it.id), d = it && DB.items[it.id]; if (!k || k === 'gm') return 0;
    if (k === 'dim') return d && d.dimDragon != null ? (DRG_SEAL[d.dimDragon] || 50) : DIM_SEAL[Math.min(5, Number(it.dimEn) || 0)];
    return SEAL_H[k] || 0;
  };
  
  var charge = function (x, cost) {
    if (x.a && x.k === stSig(x)) { x.c = Math.max(Number(x.c) || 0, cost); x.f = 0; x.k = stSig(x); return x; }   
    var need = cost - (Number(x.c) || 0); if (need <= 0 || x.f) return x;
    var a = acct(); if (availH(a) >= ONCE_H) { x.c = cost; x.f = 0; } else if (a.sh + need > availH(a)) x.f = 1; else { a.sh += need; x.c = cost; acctSave(a); }
    x.k = stSig(x); return x;
  };
  var mkStamp = function (cost, free) {
    var x = { t: Date.now(), n: Math.floor(Math.random() * 1e9).toString(36), f: 0, c: free ? cost : 0 };
    x.k = stSig(x); return free ? x : charge(x, cost);
  };
  var stamp = function (it, free) {
    try {
      var k = it && sKind(it.id); if (!k || k === 'gm' && !free) return;
      if (it.acs && it.acs.k === stSig(it.acs)) { if (!free) charge(it.acs, costNow(it)); }   
      else if (!it.acs) it.acs = mkStamp(costNow(it), free);
      sealCache = new WeakMap();
    } catch (e) {}
  };
  W.__afkAcStamp = function (it) { stamp(it, false); };
  
  
  var unsealOne = function (it) {
    if (!it || it.afkDup || !sKind(it.id) || stampOk(it.acs)) return false;
    var cost = costNow(it);
    if (!it.acs) { it.acs = mkStamp(cost, true); return stampOk(it.acs); }   
    var x = it.acs; if (x.k !== stSig(x)) return false;
    var need = cost - (Number(x.c) || 0), a = acct();
    if (need > 0 && a.sh + need > availH(a)) return false;
    if (need > 0) { a.sh += need; acctSave(a); }
    x.c = Math.max(Number(x.c) || 0, cost); x.f = 0; x.k = stSig(x); return true;
  };
  var petGear = function () {
    var out = [], ro = null;
    try { ro = typeof petRoster === 'function' ? petRoster() : null; } catch (e) {}
    (Array.isArray(ro) ? ro : []).forEach(function (pt) { if (pt && pt.eq) ['wpn', 'arm'].forEach(function (k) { if (pt.eq[k] && typeof pt.eq[k] === 'object') out.push(pt.eq[k]); }); });
    return out;
  };
  
  
  var whCache = { t: 0, w: null };
  var whLoad = function (fresh) {
    if (!fresh && whCache.w && Date.now() - whCache.t < 5000) return whCache.w;
    var w = null; try { w = typeof loadWarehouse === 'function' ? loadWarehouse() : null; } catch (e) { w = null; }
    if (!w || !Array.isArray(w.items)) w = null;
    whCache = { t: Date.now(), w: w }; return w;
  };
  var whSealed = function (w) { return w ? w.items.filter(function (it) { return it && typeof it === 'object' && sKind(it.id) && !it.afkDup && !stampOk(it.acs); }) : []; };
  
  
  
  
  
  var OLD_KEY = 'lineage_ac_old_v1', DUE_KEY = 'lineage_ac_due_v1', SS_H = 400, OLD_DUE = LAUNCH + SS_H * 3600000;
  var kSig = function (tag, v) { return fnv(ACCT_SALT + tag + '|' + v); };
  var kGet = function (key, tag) { var o = null; try { o = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) {} return (o && o.v > 0 && o.k === kSig(tag, o.v)) ? Number(o.v) : 0; };
  var kSet = function (key, tag, v) { try { localStorage.setItem(key, JSON.stringify({ v: v, k: kSig(tag, v) })); } catch (e) {} };
  var oldSeen = function (q) { var x = q && q.afkPlay; return !!(x && x.since > 0 && x.since < S_FROM && x.sig === signOf(q, x)); };
  var isOldAcct = function () {
    if (kGet(OLD_KEY, 'old')) return true;
    var hit = false;
    try { if (oldSeen(P())) hit = true; } catch (e) {}
    try { var mx = typeof SAVE_SLOT_MAX !== 'undefined' ? SAVE_SLOT_MAX : 16; for (var s = 1; !hit && s <= mx; s++) { var q = typeof _roleReadSavePlayer === 'function' ? _roleReadSavePlayer(s) : null; if (q && q.cls && oldSeen(q)) hit = true; } } catch (e) {}
    if (hit) kSet(OLD_KEY, 'old', 1);
    return hit;
  };
  var acctH = function () { return availH(); };
  var dueAt = function () {   
    if (isOldAcct()) return OLD_DUE;
    var d = kGet(DUE_KEY, 'due'); if (d) return d;
    if (acctH() >= SS_H) { d = Date.now(); kSet(DUE_KEY, 'due', d); return d; }
    return 0;
  };
  var sealedStamp = function (x) { return !!(x && x.k === stSig(x) && !stampOk(x)); };
  var dueCache = { t: 0, v: null };
  W.__afkAcSealDue = function () {   
    if (dueCache.v && Date.now() - dueCache.t < 5000) return dueCache.v;
    var v; try { var d = dueAt(); v = d ? { at: d } : { h: Math.max(0, SS_H - acctH()) }; } catch (e) { v = null; }
    dueCache = { t: Date.now(), v: v }; return v;
  };
  
  
  
  var allySnap = function (p) {
    var m = {};
    (p.allies || []).forEach(function (al) {
      if (!al || al._slot == null) return; var o = { it: {}, mio: null };
      Object.keys(al.eq || {}).forEach(function (k) { var it = al.eq[k]; if (it && typeof it === 'object' && it.uid) o.it[it.uid] = JSON.stringify(it.acs || null); });
      try { o.mio = JSON.stringify((al.afkMio && al.afkMio.acg) || null); } catch (e) {}
      m[String(al._slot)] = o;
    });
    return m;
  };
  var allySrcSync = function (p, before) {
    (p.allies || []).forEach(function (al) {
      if (!al || al._slot == null) return; var b = before[String(al._slot)]; if (!b) return;
      var ch = {}, any = false;
      Object.keys(al.eq || {}).forEach(function (k) { var it = al.eq[k]; if (it && typeof it === 'object' && it.uid && it.acs && b.it[it.uid] !== undefined && b.it[it.uid] !== JSON.stringify(it.acs)) { ch[it.uid] = it.acs; any = true; } });
      var mio = null; try { var mj = JSON.stringify((al.afkMio && al.afkMio.acg) || null); if (mj !== b.mio && al.afkMio && al.afkMio.acg) { mio = al.afkMio.acg; any = true; } } catch (e) {}
      if (!any || typeof _lzGet !== 'function' || typeof _lzSet !== 'function' || typeof _saveUnwrap !== 'function' || typeof _saveWrap !== 'function') return;
      var key = 'lineage_idle_save_' + al._slot, u = _saveUnwrap(_lzGet(key)); if (!u || !u.payload) return;
      var doc = JSON.parse(u.payload), sp = doc && doc.p; if (!sp || !sp.cls) return;
      if (al.enSeed && sp.enSeed && al.enSeed !== sp.enSeed) return;   
      var w = 0;
      Object.keys(sp.eq || {}).forEach(function (k) { var it = sp.eq[k]; if (it && typeof it === 'object' && it.uid && ch[it.uid]) { it.acs = JSON.parse(JSON.stringify(ch[it.uid])); w++; } });
      if (mio && sp.afkMio && sp.afkMio.cards) { sp.afkMio.acg = JSON.parse(JSON.stringify(mio)); w++; }
      if (w) _lzSet(key, _saveWrap(JSON.stringify(doc)));
    });
  };
  var unsealTick = function () {
    try {
      var p = P(); if (!p || p.classicMode) return;
      var list = [], push = function (it) { if (it && typeof it === 'object') list.push(it); };
      var fixed = 0;
      Object.keys(p.eq || {}).forEach(function (k) { push(p.eq[k]); });
      (p.inv || []).forEach(push);
      (p.allies || []).forEach(function (al) { if (al && al.eq) Object.keys(al.eq).forEach(function (k) { push(al.eq[k]); }); });
      
      [p].concat((p.allies || []).filter(Boolean)).forEach(function (ac) {
        var m = ac && ac.afkMio; if (!m || !m.cards) return;
        Object.keys(m.cards).forEach(function (i) {
          if (!(Number(m.cards[i]) >= 6)) return;
          m.acg = m.acg || {}; var x = m.acg[i], cost = SEAL_H.genesis;
          if (stampOk(x)) return;
          if (!x) { m.acg[i] = mkStamp(cost, true); fixed++; return; }
          if (x.k !== stSig(x)) return;
          var need = cost - (Number(x.c) || 0), a = acct();
          if (need > 0 && a.sh + need > availH(a)) return;
          if (need > 0) { a.sh += need; acctSave(a); }
          x.c = Math.max(Number(x.c) || 0, cost); x.f = 0; x.k = stSig(x); fixed++;
          try { sys('<span class="text-emerald-300">密奧卡的封印解除了。</span>'); } catch (e) {}
        });
      });
      
      var allyBefore = allySnap(p);
      var petN = list.length; petGear().forEach(push); petN = list.length - petN;
      var petList = petN ? list.slice(list.length - petN) : [];
      var wh = whLoad(true), whList = whSealed(wh), whBefore = whList.map(function (it) { return JSON.stringify(it.acs || null); });
      whList.forEach(push);
      var mioXs = []; [p].concat((p.allies || []).filter(Boolean)).forEach(function (ac) { var m = ac && ac.afkMio; if (m && m.cards && m.acg) Object.keys(m.cards).forEach(function (i) { if (Number(m.cards[i]) >= 6 && m.acg[i]) mioXs.push(m.acg[i]); }); });
      var due = 0, freed = 0; try { due = dueAt(); } catch (e) {}
      if (due && Date.now() >= due) {
        var free = function (x, cost) { if (!(Number(x.t) < due)) return; x.c = Math.max(Number(x.c) || 0, cost); x.f = 0; x.k = stSig(x); freed++; };
        list.forEach(function (it) { if (it && !it.afkDup && sKind(it.id) && it.acs && sealedStamp(it.acs)) free(it.acs, costNow(it)); });
        mioXs.forEach(function (x) { if (sealedStamp(x)) free(x, SEAL_H.genesis); });
        if (freed) { fixed += freed; dueCache.v = null; try { sys('<span class="text-emerald-300 font-bold">封印期滿，封印中的道具（' + freed + ' 件）全部解除了。</span>'); } catch (e) {} }
      }
      if (availH() >= ONCE_H || Date.now() >= ONCE_DUE) {
        var all400 = availH() >= ONCE_H;
        var freed2 = 0, free2 = function (x, cost) { if (!all400 && !(Number(x.t) < ONCE_DUE)) return; x.c = Math.max(Number(x.c) || 0, cost); x.f = 0; x.k = stSig(x); freed2++; };
        list.forEach(function (it) { if (it && !it.afkDup && sKind(it.id) && it.acs && sealedStamp(it.acs)) free2(it.acs, costNow(it)); });
        mioXs.forEach(function (x) { if (sealedStamp(x)) free2(x, SEAL_H.genesis); });
        if (freed2) { fixed += freed2; dueCache.v = null; try { sys('<span class="text-emerald-300 font-bold">封印解除：' + (all400 ? '帳號遊玩滿 400 小時，' : '12/1 之前封印的') + '道具（' + freed2 + ' 件）全部解除了。</span>'); } catch (e) {} }
      }
      var n = 0; list.forEach(function (it) { if (unsealOne(it)) { n++; try { sys('<span class="text-emerald-300">「' + (DB.items[it.id] ? DB.items[it.id].n : it.id) + '」的封印解除了。</span>'); } catch (e) {} } });
      if (n || fixed) { sealCache = new WeakMap(); try { if (typeof saveGame === 'function') saveGame(); } catch (e) {} }
      if (n || fixed) { try { allySrcSync(p, allyBefore); } catch (e) {} }
      if (wh && whList.some(function (it, i) { return JSON.stringify(it.acs || null) !== whBefore[i]; })) { try { if (typeof saveWarehouse === 'function') saveWarehouse(wh); } catch (e) {} whCache.t = 0; }
      if (petList.some(function (it) { return it.acs; })) try { (0, eval)('_petRosterDirty = true'); if (typeof petRosterSave === 'function') petRosterSave(); } catch (e) {}
    } catch (e) {}
  };
  setInterval(unsealTick, 60000); setTimeout(unsealTick, 8000);
  W.__afkAcUnseal = unsealTick;
  
  W.__afkAcStampFree = function (it) { try { if (!it || !sKind(it.id)) return; delete it.acs; delete it.afkDup; stamp(it, true); } catch (e) {} };
  
  W.__afkAcAdminFree = function (it) {
    try {
      if (!it || typeof it !== 'object') return false;
      if (it.acm && !sKind(it.id)) { delete it.acm; sealCache = new WeakMap(); return true; }
      if (!sKind(it.id)) return false;
      var was = !!it.acm || !!it.afkDup || !stampOk(it.acs) || !(it.acs && it.acs.a);
      var x = { t: Date.now(), n: Math.floor(Math.random() * 1e9).toString(36), f: 0, c: costNow(it), a: 1 }; x.k = stSig(x);
      it.acs = x; delete it.acm; delete it.afkDup; delete it.afkDupAt; sealCache = new WeakMap(); return was;
    } catch (e) { return false; }
  };
  
  W.__afkAcAdminSeal = function (it, oid) { try { if (!it || typeof it !== 'object' || it.acm) return false; it.acm = { t: Date.now(), o: oid || 0 }; sealCache = new WeakMap(); return true; } catch (e) { return false; } };
  W.__afkAcAdminFreeMio = function (actor, i) {
    try {
      var m = actor && actor.afkMio; if (!m || !m.cards || !(Number(m.cards[i]) >= 6)) return false;
      m.acg = m.acg || {}; var was = !stampOk(m.acg[i]);
      var x = { t: Date.now(), n: Math.floor(Math.random() * 1e9).toString(36), f: 0, c: SEAL_H.genesis, a: 1 }; x.k = stSig(x);
      m.acg[i] = x; sealCache = new WeakMap(); return was;
    } catch (e) { return false; }
  };
  W.__afkAcAdminHeld = function (it) { return !!(it && it.acm); };
  W.__afkAcIsS = function (id) { try { return !!sKind(id); } catch (e) { return false; } };
  W.__afkAcStampMio = function (p, i) { try { var m = p && p.afkMio; if (!m) return; m.acg = m.acg || {}; m.acg[i] = mkStamp(SEAL_H.genesis, false); sealCache = new WeakMap(); } catch (e) {} };
  var sealCache = new WeakMap();
  var exempt = function () { var p = P(); return !p || p.classicMode || !!W.__afkOnlineClosed || isOwner(p); };   
  var sealOf = function (actor) {
    if (!actor || !actor.eq || exempt()) return null;
    var c = sealCache.get(actor); if (c && c.t > Date.now() - 2000) return c.v;
    var n = 0, w = 0, keys = {}, hn = 0, hw = 0;
    Object.keys(actor.eq).forEach(function (k) {
      var it = actor.eq[k]; if (!it) return;
      if (k === 'mio') { var m = actor.afkMio, i = /^afk_mio_(\d\d)$/.exec(it.id || ''); if (m && i && Number((m.cards || {})[Number(i[1])]) >= 6 && !stampOk((m.acg || {})[Number(i[1])])) n++; return; }
      if (it.afkDup && sKind(it.id)) { n++; if (k === 'weapon' || k === 'wpn') w = 1; var dd = DB.items[it.id]; keys[(dd && dd.relicBase) || String(it.id).split('~')[0]] = 1; return; }   
      if (it.acm) { n++; hn++; if (k === 'weapon' || k === 'wpn') { w = 1; hw = 1; } var da = DB.items[it.id]; keys[(da && da.relicBase) || String(it.id).split('~')[0]] = 1; return; }   
      if (!sKind(it.id) || stampOk(it.acs)) return;
      n++; if (k === 'weapon' || k === 'wpn') w = 1;    
      var d = DB.items[it.id]; keys[(d && d.relicBase) || String(it.id).split('~')[0]] = 1;
    });
    var v = n ? { out: Math.min(0.8, 0.15 * (n - w) + 0.35 * w), inn: Math.min(0.8, 0.15 * n), keys: keys, n: n } : null;
    
    if (v) { var vn = n - hn, vw = w && !hw ? 1 : 0; v.vis = vn ? { out: Math.min(0.8, 0.15 * (vn - vw) + 0.35 * vw), inn: Math.min(0.8, 0.15 * vn), n: vn } : null; }
    sealCache.set(actor, { t: Date.now(), v: v }); return v;
  };
  
  W.__afkSealedEq = function (actor) { try { var v = sealOf(actor); return v && v.vis ? v.vis.n : 0; } catch (e) { return 0; } };
  var hookSeal = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function' || C.__afkSeal) return;
    var o = C.damage;
    C.damage = function (actor, target, amount) {
      var r = o.apply(this, arguments);
      try { if (r > 0 && actor && actor.cls) { var v = sealOf(actor); if (v && target && (target._train || target._afkBrk)) v = v.vis; if (v) { var r0 = r; r = Math.max(1, Math.floor(r * (1 - v.out))); if (typeof W.__afkSealTap === 'function') try { W.__afkSealTap(actor, r0 - r, target); } catch (e2) {} } } } catch (e) {}    
      return r;
    };
    C.__afkSeal = true;
  };
  
  var hookPetSeal = function () {
    var R = W.AFK_RELIC_RUNTIME; if (!R || typeof R.companionDamage !== 'function' || R.__afkSealPet) return; R.__afkSealPet = true;
    var o = R.companionDamage;
    R.companionDamage = function (owner, pet, target, dmg, extra) {
      var r = o.apply(this, arguments);
      try { if (r > 0 && pet && !pet.cls && pet.eq && target && !target._isAlly) { var v = sealOf(pet); if (v && (target._train || target._afkBrk)) v = v.vis; if (v) { var r0 = r; r = Math.max(1, Math.floor(r * (1 - v.out))); if (typeof W.__afkSealTap === 'function') try { W.__afkSealTap(pet, r0 - r, target); } catch (e2) {} } } } catch (e) {}
      return r;
    };
  };
  hookSeal(); hookPetSeal(); W.addEventListener('load', function () { hookSeal(); hookPetSeal(); });
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent) { var v = ent && ent.cls ? sealOf(ent) : null; return v ? 1 + v.inn : 1; });
  W.__afkAcSealInfo = function (actor) { var v = sealOf(actor); v = v && v.vis; return v ? { out: v.out, inn: v.inn, n: v.n } : null; };   
  W.__afkAcSealedItem = function (it) { try { if (!it || exempt()) return false; if (it.acm) return false;   if (it.afkDup && sKind(it.id)) return true; return !!(sKind(it.id) && !stampOk(it.acs));     } catch (e) { return false; } };   
  
  var mioIdx = function (it) { var m = /^afk_mio_(\d\d)$/.exec((it && it.id) || ''); return m ? Number(m[1]) : -1; };
  var mioSealed = function (it) { var p = P(), i = mioIdx(it); if (i < 0 || !p || exempt()) return false; var m = p.afkMio; return !!(m && m.cards && Number(m.cards[i]) >= 6 && !stampOk((m.acg || {})[i])); };
  var sealLeft = function (target, mioI) {   
    var p = P(); if (!p) return null;
    var a = acct(), have = availH(a) - a.sh, acc = 0, found = null;
    var step = function (x, cost, isT) {
      if (found) return;
      if (!x) { if (isT) found = { h: 0 }; return; }
      if (x.k !== stSig(x)) { if (isT) found = { never: '印記不符' }; return; }
      if (!x.f) return;
      var need = Math.max(0, cost - (Number(x.c) || 0)); acc += need;
      if (isT) found = { h: Math.max(0, acc - have) };
    };
    [p].concat((p.allies || []).filter(Boolean)).forEach(function (ac) { var m = ac && ac.afkMio; if (!m || !m.cards) return; Object.keys(m.cards).forEach(function (i) { if (Number(m.cards[i]) >= 6) step((m.acg || {})[i], SEAL_H.genesis, ac === p && mioI === Number(i)); }); });
    var list = []; Object.keys(p.eq || {}).forEach(function (k) { list.push(p.eq[k]); }); (p.inv || []).forEach(function (x) { list.push(x); });
    (p.allies || []).forEach(function (al) { if (al && al.eq) Object.keys(al.eq).forEach(function (k) { list.push(al.eq[k]); }); });
    petGear().forEach(function (x) { list.push(x); });
    whSealed(whLoad(false)).forEach(function (x) { list.push(x); });
    list.forEach(function (it) { if (!it || typeof it !== 'object' || it.afkDup || !sKind(it.id) || stampOk(it.acs)) return; step(it.acs, costNow(it), it === target || !!(target && it.uid != null && it.uid === target.uid && it.id === target.id)); });    
    if (!found && target && target.afkDup) found = { never: '複本' };
    try {
      var D = W.__afkAcSealDue(), tx = target ? target.acs : (mioI >= 0 && p.afkMio && p.afkMio.acg ? p.afkMio.acg[mioI] : null);
      if (found && !found.never) { if (tx && Number(tx.t) < ONCE_DUE) return { h: 0 }; var ah = availH(); return { h: Math.max(0, ONCE_H - ah), acct: ah }; }
      if (found && !found.never && D) {
        if (D.at && (!tx || Number(tx.t) < D.at)) { var hh = Math.max(0, (D.at - Date.now()) / 3600000); if (hh < found.h) found = { h: found.h, t: hh, due: D.at }; }
        else if (D.h != null && D.h < found.h) found = { h: D.h };
      }
    } catch (e) {}
    return found;
  };
  var sealTagHTML = function (item) {
    var mi = mioIdx(item), on = mi >= 0 ? mioSealed(item) : (W.__afkAcSealedItem && W.__afkAcSealedItem(item));
    if (!on) return '';
    var L = null; try { L = mi >= 0 ? sealLeft(null, mi) : sealLeft(item, -1); } catch (e) {}
    var t = !L ? '' : (L.acct != null && L.h > 0) ? '帳號目前 ' + Math.floor(L.acct).toLocaleString() + '／400 小時，滿 400 小時自動解除' : L.never ? (L.never === '複本' ? '同一件道具出現在兩處，不會自動解除' : '不會自動解除') : L.due != null ? (L.t > 0 ? '約 ' + Math.ceil(L.t).toLocaleString() + ' 小時後（' + (new Date(L.due).getMonth() + 1) + '/' + new Date(L.due).getDate() + ' ' + ('0' + new Date(L.due).getHours()).slice(-2) + ':' + ('0' + new Date(L.due).getMinutes()).slice(-2) + '）自動解除' : '一分鐘內自動解除') : L.h > 0 ? '再遊玩約 ' + Math.ceil(L.h).toLocaleString() + ' 小時自動解除' : '一分鐘內自動解除';
    return '<span class="font-bold" style="color:#f87171;border:1px solid #f87171;border-radius:4px;padding:0 6px;margin-right:4px">封印</span>' + (t ? '<span style="color:#fca5a5;font-size:12px">' + t + '</span>' : '') + '<br>';
  };
  W.__afkAcSealTag = sealTagHTML;
  var tagHook = function () {
    var o = W.buildItemDescHTML; if (typeof o !== 'function' || o.__afkSealTag) return;
    var f = function (item) { var r = o.apply(this, arguments); try { if (item) r = sealTagHTML(item) + r; } catch (e) {} return r; };
    f.__afkSealTag = true; W.buildItemDescHTML = f; try { (0, eval)('buildItemDescHTML = window.buildItemDescHTML'); } catch (e) {}
  };
  try { W.addEventListener('load', function () { setTimeout(tagHook, 3500); }); } catch (e) {}
  W.__afkAcSealedOn = function (actor) { var v = sealOf(actor); return v && v.vis ? v.vis.n : 0; };   
  W.__afkAcHealMult = function (owner, source) { var v = sealOf(owner); return v && source && v.keys[source] ? 0.5 : 1; };

  
  var external = function () {
    try {
      var lim = NE.stackTraceLimit; NE.stackTraceLimit = 80; var s = new NE().stack; NE.stackTraceLimit = lim;
      if (typeof s !== 'string') return false;
      var has = function (l, sub) { return RA(S_IDX, l, [sub]) >= 0; };
      var url = function (l) { return has(l, 'https://') || has(l, 'http://') || has(l, 'file://'); };
      var raw = RA(S_SPLIT, s, ['\n']), ls = [];
      for (var q = 0; q < raw.length; q++) { var t = raw[q]; if (!t || RA(S_IDX, t, ['Error']) === 0) continue; if (has(t, 'at ') || has(t, '@')) ls.push(t); }
      if (ls.length < 2) return false;
      var lastL = ls[ls.length - 1];
      if (!url(lastL)) return true;
      
      if (has(lastL, '__afkMoneyEntry')) return true;
      
      if (has(lastL, '__afkItemEntry')) return true;
      for (var i = 0; i < ls.length; i++) {
        var l = ls[i];
        if (has(l, 'blob:')) return true;                       
        if (has(l, '__afkConsoleTask')) return true;            
        if (i > 0 && has(l, 'debugger eval code')) return true; 
        if (i > 0 && !url(l)) { var k = RA(S_IDX, l, ['<anonymous>:']); if (k >= 0) { var c = RA(S_CC, l, [k + 12]); if (c >= 48 && c <= 57) return true; } }   
      }
      return false;
    } catch (e) { return false; }
  };
  var giveGlitch = function (p) {
    DB.items.afk_glitch.n = garble(6); DB.items.afk_glitch.d = garble(18);
    try { var r = oGain('afk_glitch', 1, true, true); if (r && typeof r === 'object') r.glitch = 1; return r; } catch (e) { return null; }
  };
  
  var markMade = function (p, pre, id, n) {
    if (!p || !W.LineageTrace) return; var hit = 0;
    (p.inv || []).slice().forEach(function (x) { var was = pre.get(x) || 0, now = Number(x && x.cnt) || 1; if (!x || now <= was) return; var it = x; if (was) { x.cnt = was; it = JSON.parse(JSON.stringify(x)); it.uid = uid(); it.cnt = now - was; p.inv.push(it); } hit++; W.LineageTrace.tag(it, W.LineageTrace.note('pwd', it.uid, id + ' ×' + n)); });
    if (!hit) W.LineageTrace.note('pwd', id, '×' + n);
    try { resetCatchupGainItemIndex(); } catch (e) {}
  };
  var oGain = W.gainItem;
  if (typeof oGain === 'function') {
    W.gainItem = function (id) {
      var st = (typeof state !== 'undefined' && state) || {};
      if (!inTick && !LOCAL() && external()) {   
        var p = P();
        if (!unlocked && !isOwner(p)) { try { W.LineageTrace.note('f12', id, '×' + (Number(arguments[1]) || 1)); } catch (e) {} if (S_TIER(id) && Date.now() >= S_FROM) return giveGlitch(p); try { console.warn('炸雞勇者'); } catch (e) {} return false; }   
        adminLog.push({ id: id, n: arguments[1], at: Date.now() });
        var pre1 = new Map(); (p && p.inv || []).forEach(function (x) { if (x) pre1.set(x, Number(x.cnt) || 1); });
        var r = oGain.apply(this, arguments);
        try { if (r && typeof r === 'object') stamp(r, true); } catch (e) {}
        try { markMade(p, pre1, String(id), Number(arguments[1]) || 1); } catch (e) {}
        try { if (p) { var a = store(p); if (r && r.uid != null) a.seen[r.uid] = costOf(r); (a.admin = a.admin || []).push([String(id), Number(arguments[1]) || 1, Date.now()]); if (a.admin.length > 200) a.admin.splice(0, a.admin.length - 200); } } catch (e) {}
        return r;
      }
      var pre = null; try { if (sKind(id)) { var pp0 = P(); pre = new Set(); (pp0 && pp0.inv || []).forEach(function (x) { if (x && x.id === id) pre.add(x); }); } } catch (e) {}
      var r2 = oGain.apply(this, arguments);
      try { if (r2 && typeof r2 === 'object' && sKind(r2.id)) stamp(r2, true); } catch (e) {}
      
      try { if (pre) { var pp1 = P(); (pp1 && pp1.inv || []).forEach(function (x) { if (x && x.id === id && !pre.has(x) && !x.acs) stamp(x, true); }); } } catch (e) {}   
      
      try { var R = W.__afkDimRift; if (r2 && r2.uid != null && R && typeof R.on === 'function' && R.on()) { var pp = P(); (pp && pp.inv || []).forEach(function (x) { if (x && x.uid === r2.uid) x.acx = 1; }); } } catch (e) {}
      return r2;
    };
    try { (0, eval)('gainItem = window.gainItem'); } catch (e) {}
  }
  
  
  
  var entries = new WeakSet();
  var itemEntry = function () {
    try {
      var cur = W.gainItem; if (typeof cur !== 'function' || entries.has(cur)) return;
      var f = function __afkItemEntry() { return cur.apply(this, arguments); };
      Object.keys(cur).forEach(function (k) { if (!(k in f)) f[k] = cur[k]; });
      entries.add(f); W.gainItem = f; try { (0, eval)('gainItem = window.gainItem'); } catch (e) {}
    } catch (e) {}
  };
  try { W.addEventListener('load', function () { setTimeout(itemEntry, 3000); setInterval(itemEntry, 10000); }); } catch (e) {}

  
  
  
  var CT = new WeakSet();
  var taint = function (fn) {
    if (typeof fn !== 'function' || CT.has(fn)) return fn;
    var t = function __afkConsoleTask() { return RA(fn, this, arguments); };
    CT.add(t); return t;
  };
  
  
  
  
  var schedOrigin = function () {
    if (inTick) return false;
    try {
      var lim = NE.stackTraceLimit; NE.stackTraceLimit = 16; var s = new NE().stack; NE.stackTraceLimit = lim;
      if (typeof s !== 'string') return false;
      var has = function (l, sub) { return RA(S_IDX, l, [sub]) >= 0; };
      var url = function (l) { return has(l, 'https://') || has(l, 'http://') || has(l, 'file://'); };
      var raw = RA(S_SPLIT, s, ['\n']), ls = [];
      for (var q = 0; q < raw.length; q++) { var t = raw[q]; if (!t || RA(S_IDX, t, ['Error']) === 0) continue; if (has(t, 'at ') || has(t, '@')) ls.push(t); }
      if (ls.length < 2) return false;
      var siteSeen = false;
      for (var i = 0; i < ls.length; i++) {
        var l = ls[i];
        if (has(l, '__afkConsoleTask') || has(l, 'blob:')) return true;
        if (i > 1 && url(l)) siteSeen = true;
        if (i > 0 && has(l, 'debugger eval code')) return true;
        if (i > 0 && !url(l)) { var k = RA(S_IDX, l, ['<anonymous>:']); if (k >= 0) { var c = RA(S_CC, l, [k + 12]); if (c >= 48 && c <= 57) return true; } }
      }
      if (ls.length >= 15) return !siteSeen;   
      return !url(ls[ls.length - 1]);
    } catch (e) { return false; }
  };
  var taintSched = function (obj, key, self) {
    try {
      var o = obj && obj[key]; if (typeof o !== 'function' || o.__afkTaint) return;
      var f = function () {
        if (typeof arguments[0] === 'function' && schedOrigin()) { var a = Array.prototype.slice.call(arguments); a[0] = taint(a[0]); return RA(o, self || this, a); }
        return RA(o, self || this, arguments);
      };
      f.__afkTaint = true; obj[key] = f;
    } catch (e) {}
  };
  var taintRealm = function (w) {
    try {
      if (!w || w.__afkTaintRealm) return; w.__afkTaintRealm = true;
      taintSched(w, 'setTimeout', w); taintSched(w, 'setInterval', w);   
      var PT = w.Promise && w.Promise.prototype, oThen = PT && PT.then;
      if (oThen && !oThen.__afkTaint) { var th = function (a, b) { if ((typeof a === 'function' || typeof b === 'function') && schedOrigin()) { a = taint(a); b = taint(b); } return RA(oThen, this, [a, b]); }; th.__afkTaint = true; PT.then = th; }
      var FP = w.Function && w.Function.prototype, oBind = FP && FP.bind;
      if (oBind && !oBind.__afkTaint) { var bd = function () { var r = RA(oBind, this, arguments); return schedOrigin() ? taint(r) : r; }; bd.__afkTaint = true; FP.bind = bd; }
    } catch (e) {}
  };
  taintRealm(W);
  
  try {
    var cwD = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'contentWindow');
    if (cwD && cwD.get) Object.defineProperty(HTMLIFrameElement.prototype, 'contentWindow', { configurable: true, enumerable: cwD.enumerable, get: function () { var w = RA(cwD.get, this, []); try { taintRealm(w); } catch (e) {} return w; } });
    var oOpen = W.open; if (typeof oOpen === 'function') W.open = function () { var w = RA(oOpen, W, arguments); try { taintRealm(w); } catch (e) {} return w; };
  } catch (e) {}

  
  var flushTamper = function () {
    var p = P(); if (!p || p.classicMode) return;
    var pend = []; try { pend = JSON.parse(localStorage.getItem('fb5_ac_tamper_v1') || '[]'); if (!Array.isArray(pend)) pend = []; } catch (e) { pend = []; }
    if (!tamperPend.length && !pend.length) return;
    if (unlocked || isOwner(p)) { tamperPend = []; try { localStorage.removeItem('fb5_ac_tamper_v1'); } catch (e) {} return; }
    var a = store(p); a.tam = a.tam || [];
    var add = pend.concat(tamperPend).filter(Array.isArray).map(function (x) { return [String(x[0]).slice(0, 40), String(x[1] == null ? '' : x[1]).slice(0, 80), Number(x[2]) || Date.now()]; });
    add.forEach(function (x) { a.tam.push(x); });
    if (a.tam.length > 30) a.tam.splice(0, a.tam.length - 30);
    
    try { var lg = JSON.parse(localStorage.getItem('fb5_ac_tamlog_v1') || '[]'); if (!Array.isArray(lg)) lg = []; lg = lg.concat(add).slice(-30); localStorage.setItem('fb5_ac_tamlog_v1', JSON.stringify(lg)); } catch (e) {}
    tamperPend = []; try { localStorage.removeItem('fb5_ac_tamper_v1'); } catch (e) {}
  };
  
  var gate = function () { try { return !inTick && !LOCAL() && !unlocked && external() && !isOwner(P()); } catch (e) { return false; } };
  try {
    Object.defineProperty(W, '__afkAcFlushTamper', { value: flushTamper, writable: false, configurable: false });
    Object.defineProperty(W, '__afkAcGate', { value: gate, writable: false, configurable: false });
    Object.defineProperty(W, '__afkAcNoteTamper', { value: noteTamper, writable: false, configurable: false });
    Object.defineProperty(W, '__afkAcAdminOk', { value: function () { try { return !!(unlocked || LOCAL() || isOwner(P())); } catch (e) { return false; } }, writable: false, configurable: false });
  } catch (e) {}

  
  
  var gateClanGive = function () {
    try {
      var C = W.LineageClanRewards; if (!C || typeof C.give !== 'function' || C.give.__afkGate) return;
      var mk = function (o, tag) { var f = function (x) { var st = null; try { st = C.status(); } catch (e) {} if (!st || !st.busy) { noteTamper(tag, x); throw Error('獎勵只能在結算時發放'); } return RA(o, this, arguments); }; f.__afkGate = true; return f; };
      var g = mk(C.give, 'clanGive'), d = typeof C.diamonds === 'function' ? mk(C.diamonds, 'clanDia') : C.diamonds;
      try { C.give = g; C.diamonds = d; } catch (e) {}
      if (C.give !== g) { var C2 = {}; Object.keys(C).forEach(function (k) { C2[k] = C[k]; }); C2.give = g; C2.diamonds = d; W.LineageClanRewards = C2; }
    } catch (e) {}
  };
  gateClanGive(); try { W.addEventListener('load', function () { setTimeout(gateClanGive, 2000); }); } catch (e) {}

  
  
  
  var GUARD_KEYS = ['gold', 'exp', 'lv', 'rebirth'], guarded = new WeakSet();   
  var guardFields = function (p) {
    if (!p || typeof p !== 'object' || !p.cls || guarded.has(p)) return;
    guarded.add(p);
    try { guardObjs(p); } catch (e) {}
    GUARD_KEYS.forEach(function (k) {
      try {
        var d0 = Object.getOwnPropertyDescriptor(p, k); if (d0 && (d0.get || d0.set || d0.configurable === false)) return;
        var cur = p[k]; if (cur === undefined && k === 'rebirth') cur = 0;   
        if (cur === undefined) return;
        Object.defineProperty(p, k, {
          enumerable: true, configurable: false,
          get: function () { return cur; },
          set: function (v) {
            if (!inTick && typeof v === 'number' && v > (typeof cur === 'number' ? cur : 0) && !LOCAL() && !unlocked && external() && !p.classicMode && !isOwner(p)) {
              try { console.warn('炸雞勇者'); } catch (e) {}
              try { var a = store(p); (a.tam = a.tam || []).push([k, Math.min(v, 9e15), Date.now()]); if (a.tam.length > 30) a.tam.splice(0, a.tam.length - 30); W.LineageTrace.note('f12', k, Math.min(v, 9e15), p); } catch (e) {}
              return;
            }
            if (!inTick && unlocked && typeof v === 'number' && v > (Number(cur) || 0) && external()) try { W.LineageTrace.note('pwd', k, Math.min(v, 9e15), p); } catch (e) {}
            cur = v;
          }
        });
      } catch (e) {}
    });
  };

  
  
  
  var OBJ_KEYS = ['awkTransfer', 'awkEvo'];
  var guardObjs = function (p) {
    OBJ_KEYS.forEach(function (k) {
      try {
        var d0 = Object.getOwnPropertyDescriptor(p, k); if (d0 && (d0.get || d0.set || d0.configurable === false)) return;
        var cur = p[k]; if (cur === undefined) cur = null;   
        if (cur && typeof cur === 'object') { try { Object.freeze(cur); } catch (e) {} }
        Object.defineProperty(p, k, {
          enumerable: true, configurable: false,
          get: function () { return cur; },
          set: function (v) {
            if (!inTick && !LOCAL() && !unlocked && external() && !p.classicMode && !isOwner(p)) { noteTamper(k, JSON.stringify(v == null ? null : v).slice(0, 60)); try { console.warn('炸雞勇者'); } catch (e) {} return; }
            if (v && typeof v === 'object') { try { Object.freeze(v); } catch (e) {} }
            cur = v;
          }
        });
      } catch (e) {}
    });
  };

  
  var honey = function () {
    var p = P();
    return p && !unlocked ? giveGlitch(p) : null;
  };
  var trap = function () { try { W.LineageTrace.note('honey', '假入口', ''); } catch (e) {} var r = honey(); return r ? { ok: true, item: r } : { ok: true }; };
  ['giveItem', 'gmSpawn', 'addItem', 'cheatItem', 'addGold', 'setGold', 'addDiamond', 'setLevel', 'godMode', 'unlockAll', 'createItem', 'spawnItem', 'gmCommand', 'devTools', 'giveRelic'].forEach(function (k) { if (!(k in W)) W[k] = trap; });
  if (!W.DEBUG) W.DEBUG = { addItem: trap, giveGold: trap, spawn: trap };

  
  var old = W.LineageAdmin || {};
  var admin = {};
  Object.keys(old).forEach(function (k) { admin[k] = old[k]; });
  admin.unlock = function (pw) { unlocked = dg(SALT + String(pw == null ? '' : pw)) === PWH; try { W.LineageTrace.note(unlocked ? 'pwd' : 'f12', unlocked ? '解鎖' : '密碼錯誤', ''); } catch (e) {} return unlocked; };
  admin.lock = function () { unlocked = false; return true; };
  
  admin.allowImport = function () { if (!unlocked) return false; importAllowUntil = Date.now() + 600000; adminLog.push({ t: Date.now(), a: 'allowImport' }); return '已放行：10 分鐘內的下一次匯入不會被「舊進度」擋下（只放行一次）'; };
  admin.consumeImportAllow = function () { if (importAllowUntil > Date.now()) { importAllowUntil = 0; return true; } importAllowUntil = 0; return false; };
  admin.quarantine = function () { if (!unlocked) return []; var p = P(); return p ? store(p).q.map(function (x, i) { var d = DB.items[x.it.id]; return i + ': ' + (d ? d.n : x.it.id) + '（' + x.why + '）'; }) : []; };
  admin.restore = function (i) { if (!unlocked) return false; var p = P(); if (!p) return false; var a = store(p), x = a.q[i]; if (!x) return false; a.q.splice(i, 1); a.seen[x.it.uid] = costOf(x.it); p.inv.push(x.it); try { updateUI(); } catch (e) {} return true; };
  admin.playHours = function () { var p = P(); return p ? Math.round(hours(p) * 100) / 100 : 0; };
  admin.log = function () { return unlocked ? adminLog.slice() : []; };
  admin.sealed = function () {
    if (!unlocked) return [];
    var p = P(); if (!p) return [];
    return allItems(p).filter(function (r) { return sKind(r.it.id) && !stampOk(r.it.acs); }).map(function (r) { var d = DB.items[r.it.id]; return (d ? d.n : r.it.id) + '（' + (r.where === 'eq' ? '穿著' : '背包') + '・' + (r.it.acs ? (r.it.acs.f ? '太快' : '印記不符') : '沒有正當來源') + '）'; });
  };
  admin.tamper = function () { if (!unlocked) return []; var p = P(); return p ? ((store(p).tam || []).map(function (x) { return x[0] + ' → ' + x[1] + '（' + new Date(x[2]).toLocaleString() + '）'; })) : []; };
  admin.account = function () { if (!unlocked) return null; var a = acct(); return { hours: Math.round(a.ms / 36000) / 100, usedS: a.sh, left: Math.round(a.ms / 36000) / 100 - a.sh }; };
  try { Object.defineProperty(W, 'LineageAdmin', { value: Object.freeze(admin), writable: false, configurable: false, enumerable: true }); } catch (e) { W.LineageAdmin = Object.freeze(admin); }   

  
  if (typeof W.tick === 'function') {
    var oTick = W.tick, n = 0;
    
    
    var swapRef = null, swapId = '', swapVals = null;
    var swapCheck = function () {
      var pc = P(); if (!pc || pc.classicMode) { swapRef = pc; return; }
      if (pc !== swapRef) {
        var id = ident(pc);
        if (swapRef && swapVals && id && id === swapId && !swapOk && !isOwner(pc) && !unlocked && !LOCAL()) {
          var fixed = [];
          GUARD_KEYS.forEach(function (k) { var o = swapVals[k], v = pc[k]; if (typeof o === 'number' && typeof v === 'number' && v > o) { pc[k] = o; fixed.push(k + ' ' + v + '→' + o); } });
          if (fixed.length) noteTamper('playerSwap', fixed.join(','));
        }
        swapRef = pc; swapId = id; swapOk = false;
      }
      swapVals = { gold: pc.gold, exp: pc.exp, lv: pc.lv };
    };
    W.tick = function () {
      try { swapCheck(); } catch (e) {}
      var r; inTick++; try { r = oTick.apply(this, arguments); } finally { inTick--; }
      try { var st0 = (typeof state !== 'undefined' && state) || null, p = P(); if (p && !p.classicMode) { var x = play(p); x.ms += TICK; x.sig = signOf(p, x); acctMs += TICK * ((st0 && st0.ff) || (document.body && document.body.classList.contains('afk-screen-on')) ? 0.5 : 1); if (++n % 100 === 0) { try { guardFields(p); } catch (e) {} try { flushTamper(); } catch (e) {} try { dayTick(p); } catch (e) {} try { if (W.__afkClock) p._clkSeen = W.__afkClock.seen(); } catch (e) {} var ac = acct(); ac.ms += acctMs; acctMs = 0; acctSave(ac); scan(); } } } catch (e) {}
      return r;
    };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }
  
  
  try {
    Object.defineProperty(W, '__afkAcPlayAdd', { value: function (ms) {
      try {
        if (external()) return 0;
        if (!(typeof W.__afkOfflineNow === 'function' && W.__afkOfflineNow())) return 0;
        ms = Math.min(Math.floor(Number(ms) || 0), 48 * 3600000); if (!(ms > 0)) return 0;
        var p = P(); if (!p || p.classicMode) return 0;
        var x = play(p); x.ms += ms; x.sig = signOf(p, x); acctMs += ms * 0.5;
        return ms;
      } catch (e) { return 0; }
    }, writable: false, configurable: false });
  } catch (e) {}
  
  
  if (typeof W._saveUnwrap === 'function' && !W._saveUnwrap.__afkAc) {
    var oUnwrap = W._saveUnwrap;
    var uw = function (raw) {
      var u = oUnwrap.apply(this, arguments);
      try { if (u && !u.signed && typeof u.payload === 'string' && RA(S_IDX, u.payload, ['"afkPlay":{']) >= 0 && RA(S_IDX, u.payload, ['"cls":']) >= 0) { noteTamper('unsignedSave', ''); return { payload: u.payload, signed: true, ok: false }; } } catch (e) {}
      return u;
    };
    uw.__afkAc = true; W._saveUnwrap = uw; try { (0, eval)('_saveUnwrap = window._saveUnwrap'); } catch (e) {}
  }
  
  var dayRef = null, dayLast = null, dayKill = 0;
  function dayTick(p) {
    var dia = 0; try { dia = Number(W.pandoraGetSharedDiamonds()) || 0; } catch (e) {}
    var now = { g: Number(p.gold) || 0, d: dia, x: Number(p.exp) || 0, l: Number(p.lv) || 1, s: play(p).ms };
    if (dayRef !== p) { dayRef = p; dayLast = now; dayKill = 0; return; }
    var a = p.afkDay && typeof p.afkDay === 'object' ? p.afkDay : (p.afkDay = {}), k = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10), r = a[k], o = dayLast;
    if (!Array.isArray(r)) { r = a[k] = [0, 0, 0, 0, 0, now.l]; var ks = Object.keys(a).sort(); while (ks.length > 60) delete a[ks.shift()]; }
    var x = now.x - o.x; if (now.l > o.l && typeof getExpReq === 'function') for (var i = o.l; i < now.l; i++) x += Number(getExpReq(i)) || 0;
    r[0] += Math.max(0, now.g - o.g); r[1] += Math.max(0, now.d - o.d); r[2] += now.l < o.l ? 0 : Math.max(0, x); r[3] += dayKill; r[4] += Math.round(Math.max(0, now.s - o.s) / 1000); r[5] = now.l;
    dayLast = now; dayKill = 0;
  }
  if (typeof W.killMob === 'function') {
    var oKillDay = W.killMob;
    W.killMob = function () { dayKill++; return oKillDay.apply(this, arguments); };
    Object.keys(oKillDay).forEach(function (k) { W.killMob[k] = oKillDay[k]; });
    try { (0, eval)('killMob = window.killMob'); } catch (e) {}
  }
  if (typeof W.saveGame === 'function' && swapCheck) {   
    var oSave = W.saveGame;
    W.saveGame = function () { try { swapCheck(); } catch (e) {} return oSave.apply(this, arguments); };
    Object.keys(oSave).forEach(function (k) { if (!(k in W.saveGame)) W.saveGame[k] = oSave[k]; });
    try { (0, eval)('saveGame = window.saveGame'); } catch (e) {}
  }
  if (typeof W.loadGame === 'function') {
    var oLoad = W.loadGame;
    W.loadGame = function (slot) {
      
      try { var CK = W.__afkClock; if (CK && typeof _roleReadSavePlayer === 'function') { var q0 = _roleReadSavePlayer(slot != null ? slot : currentSlot); if (q0 && q0._clkSeen) CK.absorb(q0._clkSeen); } } catch (e) {}
      
      try { var SS = W.__afkSaveShadow; if (SS && SS.checkSlot && SS.checkSlot(slot != null ? slot : currentSlot) === 'reverted') { noteTamper('lsEdit', 'slot ' + (slot != null ? slot : currentSlot)); sys('<span class="text-amber-300">角色存檔在遊戲外被修改過，已改回遊戲最後一次存的內容。</span>'); } } catch (e) {}
      swapOk = true;
      var r = oLoad.apply(this, arguments); try { swapOk = true; if (swapCheck) swapCheck(); } catch (e) {} swapOk = false; try { scan(true); } catch (e) {}
      
      try { var p1 = P(); if (p1 && p1.cls && !p1.soloId && String(p1.enSeed || '').length <= 9) p1.soloId = crypto.randomUUID ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); } catch (e) {}
      try { flushTamper(); } catch (e) {}
      try { guardFields(P()); } catch (e) {}
      try { setTimeout(unsealTick, 1500); } catch (e) {}   
      try { var C2 = W.__afkClock, p2 = P(); if (C2 && p2) { p2._clkSeen = C2.seen();
        if (C2.ahead() > 0) sys('<span class="text-amber-300">裝置的時間比實際時間快，遊戲以實際時間計算。</span>');
        else if (C2.debt() > 0 && C2.until() > C2.raw()) sys('<span class="text-amber-300">裝置時間比上次遊玩時還早：關閉遊戲的期間不計離線收益，每日重置也照原本的時間，直到 ' + C2.fmt(C2.until()) + ' 之後恢復。</span>'); } } catch (e) {}
      return r;
    };
    try { (0, eval)('loadGame = window.loadGame'); } catch (e) {}
  }
  
  
  if (typeof W.updateUI === 'function') {
    var oUI = W.updateUI, setDirty = null;
    try { setDirty = (0, eval)('(function () { if (typeof _uiDirty !== "undefined") _uiDirty = true; })'); } catch (e) {}
    W.updateUI = function () {
      try { if (typeof catchupActive === 'function' && catchupActive()) { if (setDirty) setDirty(); return; } } catch (e) {}
      return oUI.apply(this, arguments);
    };
    try { (0, eval)('updateUI = window.updateUI'); } catch (e) {}
  }
  
  
  
  
  (function () {
    var BLOOD = 'afk_blood_dia', AKEY = 'afk_curlog_v1', CSALT = 'cl:7d1:';
    var okCall = function () { var st = (typeof state !== 'undefined' && state) || {}; return LOCAL() || !external() || unlocked || isOwner(P()); };   
    var deny = function () { try { console.warn('炸雞勇者'); } catch (e) {} };
    var pend = { d: 0, b: 0 };
    var wrapFn = function (obj, name, mk) { try { var o = obj && obj[name]; if (typeof o === 'function' && !o.__afkCur) { var f = mk(o); f.__afkCur = true; obj[name] = f; } } catch (e) {} };
    wrapFn(W, 'pandoraAdjustSharedDiamonds', function (o) { return function __afkMoneyEntry(delta) { if (Number(delta) > 0 && !okCall()) { deny(); return { ok: false, error: '炸雞勇者' }; } var r = o.apply(this, arguments); if (r && r.ok && Number(delta) > 0) pend.d += Math.trunc(Number(delta)); return r; }; });
    wrapFn(W, 'pandoraRestoreSharedDiamonds', function (o) { return function __afkMoneyEntry() { if (!okCall()) { deny(); return { ok: false, error: '炸雞勇者' }; } var r = o.apply(this, arguments); rebase(true); return r; }; });   
    wrapFn(W, 'pandoraTestSetDiamonds', function (o) { return function __afkMoneyEntry() { if (!okCall()) { deny(); return false; } return o.apply(this, arguments); }; });
    wrapFn(W, 'performWanderingBuyerTrade', function (o) { return function () { var b0 = 0; try { b0 = Number(W.pandoraGetSharedDiamonds()) || 0; } catch (e) {} var r = o.apply(this, arguments); try { var b1 = Number(W.pandoraGetSharedDiamonds()) || 0; if (b1 > b0) pend.d += b1 - b0; } catch (e) {} return r; }; });
    wrapFn(W.__afkGameHall, 'credit', function (o) { return function __afkMoneyEntry() { if (!okCall()) { deny(); return false; } return o.apply(this, arguments); }; });
    ['cashOut', 'topUp', 'buyIn'].forEach(function (k) { wrapFn(W.__afkPoker, k, function (o) { return function __afkMoneyEntry() { if (!okCall()) { deny(); return { ok: false, msg: '炸雞勇者' }; } return o.apply(this, arguments); }; }); });
    wrapFn(W, 'gainItem', function (o) { return function (id, n) { var r = o.apply(this, arguments); try { if (id === BLOOD && r) pend.b += Math.max(1, Math.floor(Number(n) || 1)); } catch (e) {} return r; }; });
    
    var whB = null;
    var countWh = function (w) { return ((w && w.items) || []).reduce(function (s, it) { return s + (it && it.id === BLOOD ? (Number(it.cnt) || 1) : 0); }, 0); };
    wrapFn(W, 'saveWarehouse', function (o) { return function (w) { var r = o.apply(this, arguments); try { whB = countWh(w); } catch (e) {} return r; }; });
    try { (0, eval)('saveWarehouse = window.saveWarehouse'); } catch (e) {}
    var invB = function (p) { return ((p && p.inv) || []).reduce(function (s, it) { return s + (it && it.id === BLOOD ? (Number(it.cnt) || 1) : 0); }, 0); };
    var diaNow = function () { try { return Math.floor(Number(W.pandoraGetSharedDiamonds()) || 0); } catch (e) { return null; } };
    var BA = function () { return W.__afkBloodAcct; };
    var mvSeen = 0, mvNew = function () { var b = BA(); if (!b) return 0; var m = Number(b.moved()) || 0, d = m - mvSeen; mvSeen = m; return Math.max(0, d); };
    var csig = function (a) { return dg(CSALT + [a.d, a.t, a.b == null ? '' : a.b].join('|')); };
    var aRead = function () { try { var a = JSON.parse(localStorage.getItem(AKEY) || 'null'); if (a && typeof a === 'object') { a.bad = a.k !== csig(a); return a; } } catch (e) {} return null; };
    var aWrite = function (d) { var a = { d: d, t: Date.now() }; if (BA()) a.b = BA().get(); a.k = csig(a); try { localStorage.setItem(AKEY, JSON.stringify(a)); } catch (e) {} };
    var recOf = function (p) { var r = p.afkCurLog; if (!r || typeof r !== 'object') r = p.afkCurLog = { h: {}, an: [] }; if (!r.h || typeof r.h !== 'object') r.h = {}; if (!Array.isArray(r.an)) r.an = []; return r; };
    var hour = function (r) { var k = String(Math.floor(Date.now() / 3600000)); var h = r.h[k] || (r.h[k] = [0, 0, 0, 0]); return h; };
    var prune = function (r) { var lim = Math.floor(Date.now() / 3600000) - 720; Object.keys(r.h).forEach(function (k) { if (Number(k) < lim) delete r.h[k]; }); if (r.an.length > 200) r.an.splice(0, r.an.length - 200); };
    var anom = function (r, kind, n, why) { r.an.push([Date.now(), kind, n, why]); };
    var curP = null, lastB = null, lastD = null;
    function rebase(dOnly) { lastD = diaNow(); if (lastD != null) aWrite(lastD); if (!dOnly) { var p = P(); lastB = p ? invB(p) + (whB || 0) : null; } pend.d = 0; if (!dOnly) pend.b = 0; }
    var check = function () {
      var p = P(); if (!p || p.classicMode) return;
      var r = recOf(p), h = hour(r);
      if (curP !== p) {   
        curP = p; if (whB == null) { try { whB = countWh(loadWarehouse()); } catch (e) { whB = 0; } }
        var a = aRead(), d0 = diaNow();
        if (a && d0 != null) { if (a.bad) anom(r, 'dia', 0, '紀錄被改過'); else if (d0 > a.d) anom(r, 'dia', d0 - a.d, '遊戲沒開時增加'); }
        var ib = invB(p), mv0 = mvNew();
        if (BA()) { var b0 = BA().get(); if (a && !a.bad && a.b != null && b0 - mv0 > a.b) anom(r, 'blood', b0 - mv0 - a.b, '遊戲沒開時增加'); ib = b0; }
        else if (r.lb != null && ib > r.lb) anom(r, 'blood', ib - r.lb, '讀檔時比上次存檔多');
        lastD = d0; lastB = BA() ? ib : ib + whB; pend.d = 0; pend.b = 0; if (d0 != null) aWrite(d0); r.lb = ib; prune(r); return;
      }
      var d = diaNow(), b = BA() ? BA().get() : invB(p) + (whB || 0), mv = mvNew(); pend.b += mv;
      if (d != null && lastD != null) { var dd = d - lastD; if (dd > 0) { h[0] += dd; h[1] += Math.min(dd, pend.d); if (dd > pend.d) anom(r, 'dia', dd - pend.d, '沒有正規來源'); } }
      else if (pend.d > 0) h[1] += pend.d;
      if (lastB != null) { var db = b - lastB; if (db > 0) { h[2] += db; h[3] += Math.min(db, pend.b); if (db > pend.b) anom(r, 'blood', db - pend.b, '沒有正規來源'); } }
      lastD = d; lastB = b; pend.d = 0; pend.b = 0; if (d != null) aWrite(d); r.lb = invB(p); prune(r);
    };
    setInterval(function () { try { check(); } catch (e) {} }, 30000);
    W.addEventListener('load', function () { setTimeout(function () { try { check(); } catch (e) {} }, 6000); });
    W.__afkCurLog = {
      check: check,
      report: function () { if (!unlocked && !isOwner(P())) return '炸雞勇者'; var p = P(); if (!p) return null; var r = recOf(p); return { hours: Object.keys(r.h).sort().map(function (k) { var v = r.h[k]; return new Date(Number(k) * 3600000).toLocaleString('zh-TW') + '  龍鑽 +' + v[0] + '（正規 ' + v[1] + '）  血龍鑽 +' + v[2] + '（正規 ' + v[3] + '）'; }), anomalies: r.an.map(function (x) { return new Date(x[0]).toLocaleString('zh-TW') + ' ' + (x[1] === 'dia' ? '龍鑽' : '血龍鑽') + ' +' + x[2] + ' ' + x[3]; }) }; }
    };
  })();
  
  var playInfo = function (p) { var x = p && p.afkPlay; return x && typeof x === 'object' ? { ms: Number(x.ms) || 0, since: Number(x.since) || 0, bad: Number(x.bad) || 0, ok: x.sig === signOf(p, x) } : null; };
  W.__afkAntiCheat = { playInfo: playInfo, scan: scan, costOf: costOf, isOwner: isOwner, hours: hours, external: external, store: store, sKind: sKind, sealOf: sealOf, stampOk: stampOk, acct: acct, acctSave: acctSave, availH: availH, charSumH: charSumH, onceDue: ONCE_DUE };
})(window);

}catch(e){try{console.error("[pack] merged/anticheat.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
