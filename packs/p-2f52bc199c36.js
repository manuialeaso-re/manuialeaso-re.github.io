 
;try{ 






(function(root){
'use strict';
var VERSION=1,T={"count":[0,1,2,2,3,4,5,5,6,6,7,8,9],"must":[0,0,0,0,1,1,1,1,2,2,2,3,3],"strong":[3,5,7,9,10,11,12],"boost":1.15,"most":15,"skill":{"from":2,"most":3,"min":1,"max":3,"w":1},"lines":[{"k":"eliteLuck","n":"\u9047\u83c1\u82f1","t":"\u9047\u5230\u83c1\u82f1\u602a\u7684\u6a5f\u7387 +X%","min":2,"max":5,"w":1},{"k":"lordLuck","n":"\u9047\u9996\u9818","t":"\u9047\u5230\u7279\u6b8a\u9996\u9818\u8207\u5730\u5340\u9738\u4e3b\u7684\u6a5f\u7387 +X%","min":2,"max":5,"w":1},{"k":"worldEvent","n":"\u4e16\u754c\u4e8b\u4ef6","t":"\u4e16\u754c\u4e8b\u4ef6\u51b7\u537b\u6642\u9593 \u2212X%","min":2,"max":5,"w":1},{"k":"treasure","n":"\u5c0b\u5bf6","t":"\u5c0b\u5bf6\u7387 +X%","min":2,"max":5,"w":1},{"k":"material","n":"\u6750\u6599","t":"\u602a\u7269\u6389\u843d\u6750\u6599\u6642\uff0cX% \u6a5f\u7387\u591a\u5f97 1 \u500b","min":1,"max":3,"w":1,"x":10},{"k":"moveSpeed","n":"\u79fb\u52d5\u901f\u5ea6","t":"\u79fb\u52d5\u901f\u5ea6 +X%\uff08\u81ea\u7531\u6a21\u5f0f\u7121\u6548\uff09","min":1,"max":5,"w":1},{"k":"cut","n":"\u6e1b\u50b7","t":"\u53d7\u5230\u7684\u50b7\u5bb3 \u2212X%","min":1,"max":3,"w":1},{"k":"finalCut","n":"\u6700\u7d42\u6e1b\u50b7","t":"\u6700\u7d42\u53d7\u5230\u7684\u50b7\u5bb3 \u2212X%","min":1,"max":2,"w":1},{"k":"finalDamage","n":"\u6700\u7d42\u50b7\u5bb3","t":"\u6700\u7d42\u50b7\u5bb3 +X%","min":1,"max":2,"w":1},{"k":"revive","n":"\u5fa9\u6d3b","t":"\u50ad\u5175\u3001\u5bf5\u7269\u3001\u5b88\u885b\u5fa9\u6d3b\u6642\u9593 \u2212X \u79d2\uff08\u6700\u5c11 1 \u79d2\uff09","min":3,"max":5,"w":1},{"k":"summonDamage","n":"\u53ec\u559a\u7269\u50b7\u5bb3","t":"\u53ec\u559a\u7269\u50b7\u5bb3 +X%","min":1,"max":3,"w":1},{"k":"petDamage","n":"\u5bf5\u7269\u50b7\u5bb3","t":"\u5bf5\u7269\u50b7\u5bb3 +X%","min":1,"max":3,"w":1},{"k":"goddessCut","n":"\u5973\u795e\u6e1b\u50b7","t":"\u4e00\u8f49\u3001\u4e8c\u8f49\u5973\u795e\u5c0d\u4f60\u7684\u50b7\u5bb3 \u2212X%","min":1,"max":3,"w":1},{"k":"goddessDamage","n":"\u5973\u795e\u50b7\u5bb3","t":"\u4f60\u5c0d\u4e00\u8f49\u3001\u4e8c\u8f49\u5973\u795e\u7684\u50b7\u5bb3 +X%","min":1,"max":3,"w":1},{"k":"block","n":"\u683c\u64cb","t":"\u88dd\u5099\u76fe\u724c\u6642\uff0cX% \u6a5f\u7387\u8b93\u9019\u6b21\u50b7\u5bb3\u6e1b\u534a","min":2,"max":5,"w":1},{"k":"arrow","n":"\u591a\u91cd\u7bad","t":"\u62ff\u5f13\u666e\u901a\u653b\u64ca\u591a\u5c04 X \u7bad\uff08\u6bcf\u6b21\u6700\u591a 3 \u7bad\uff0c\u5404\u8017 1 \u652f\u7bad\uff09","min":1,"max":1,"w":1,"flat":true,"only":"ranged"},{"k":"recast","n":"\u518d\u6b21\u65bd\u653e","t":"\u65bd\u653e\u6cd5\u8853\u6642 X% \u6a5f\u7387\u518d\u653e\u4e00\u6b21\uff0c\u4e0d\u8017\u9b54\u529b","min":2,"max":5,"w":1},{"k":"castCd","n":"\u65bd\u6cd5\u51b7\u537b","t":"\u6cd5\u8853\u51b7\u537b\u6642\u9593 \u2212X%\uff08\u548c\u300c\u51b7\u537b\u300d\u5408\u8a08\u6700\u591a 60%\uff09","min":1,"max":3,"w":1},{"k":"skillCd","n":"\u51b7\u537b","t":"\u6cd5\u8853\u8207\u6280\u80fd\u51b7\u537b\u6642\u9593 \u2212X%\uff08\u548c\u300c\u65bd\u6cd5\u51b7\u537b\u300d\u5408\u8a08\u6700\u591a 60%\uff09","min":1,"max":3,"w":1},{"k":"crit","n":"\u7206\u64ca\u7387","t":"\u7269\u7406\u8207\u6cd5\u8853\u7206\u64ca\u7387 +X%","min":1,"max":5,"w":1},{"k":"physCritDamage","n":"\u7269\u7406\u7206\u50b7","t":"\u7269\u7406\u7206\u64ca\u50b7\u5bb3 +X%","min":10,"max":30,"w":1},{"k":"magicCritDamage","n":"\u6cd5\u8853\u7206\u50b7","t":"\u6cd5\u8853\u7206\u64ca\u50b7\u5bb3 +X%","min":10,"max":30,"w":1},{"k":"mio","n":"\u5bc6\u5967\u89f8\u767c","t":"\u5bc6\u5967\u4e4b\u5361\u7684\u89f8\u767c\u6a5f\u7387 +X%","min":1,"max":3,"w":1},{"k":"spellPoint","n":"\u9b54\u6cd5\u9ede\u6578","t":"\u984d\u5916\u9b54\u6cd5\u9ede\u6578 +X","min":1,"max":5,"w":1},{"k":"schoolCd","n":"\u6d41\u6d3e\u51b7\u537b","t":"\u6d41\u6d3e\u6280\u80fd\u51b7\u537b \u2212X \u79d2\uff08\u6700\u591a 5 \u79d2\uff0c\u5927\u7d55\u6700\u591a 15 \u79d2\uff0c\u6700\u77ed 1 \u79d2\uff09","min":1,"max":5,"w":1},{"k":"sunCast","n":"\u592a\u967d\u795e\u62c9","t":"\u592a\u967d\u795e\u62c9\u7684\u6cd5\u8853\u89f8\u767c\u6a5f\u7387 +X%","min":1,"max":3,"w":1},{"k":"peakExp","n":"\u5dd4\u5cf0\u7d93\u9a57","t":"\u6253\u5012\u602a\u7269\u5f97\u5230\u7684\u5dd4\u5cf0\u7d93\u9a57 +X%","min":20,"max":50,"w":1},{"k":"exp","n":"\u7d93\u9a57","t":"\u6253\u5012\u602a\u7269\u5f97\u5230\u7684\u7d93\u9a57 +X%","min":10,"max":50,"w":1}],"tags":[{"k":"boss","min":2.5,"max":4,"step":0.1,"strong":true,"w":1,"kinds":[["tag:boss","\u5c0d\u982d\u76ee\u50b7\u5bb3 +Y%"]]},{"k":"bossLow","min":2.5,"max":4,"step":0.1,"strong":true,"w":1,"kinds":[["tag:bossLow","\u5c0d\u534a\u8840\u4ee5\u4e0b\u982d\u76ee\u50b7\u5bb3 +Y%"]]},{"k":"race","min":2.5,"max":4,"step":0.1,"strong":true,"w":1,"kinds":[["tag:race:\u5730\u9748","\u5c0d\u5730\u9748\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u5996\u9b54","\u5c0d\u5996\u9b54\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u9ed1\u9a0e\u58eb","\u5c0d\u9ed1\u9a0e\u58eb\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u9ed1\u6697\u7cbe\u9748","\u5c0d\u9ed1\u6697\u7cbe\u9748\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u52d5\u7269","\u5c0d\u52d5\u7269\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u5143\u7d20","\u5c0d\u5143\u7d20\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u4e0d\u6b7b","\u5c0d\u4e0d\u6b7b\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u60e1\u9b54","\u5c0d\u60e1\u9b54\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u9ed1\u6697\u5996\u7cbe","\u5c0d\u9ed1\u6697\u5996\u7cbe\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u56db\u8272","\u5c0d\u56db\u8272\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u9b54\u6cd5\u751f\u7269","\u5c0d\u9b54\u6cd5\u751f\u7269\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u6606\u87f2","\u5c0d\u6606\u87f2\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u5f37\u76dc","\u5c0d\u5f37\u76dc\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u9577\u8001","\u5c0d\u9577\u8001\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u601d\u514b\u5df4","\u5c0d\u601d\u514b\u5df4\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u9b3c\u706b","\u5c0d\u9b3c\u706b\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u9b54\u72fc","\u5c0d\u9b54\u72fc\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u773c\u9b54","\u5c0d\u773c\u9b54\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u6bad\u5c4d","\u5c0d\u6bad\u5c4d\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u91ce\u7378","\u5c0d\u91ce\u7378\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u72fc\u4eba","\u5c0d\u72fc\u4eba\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u4e9e\u4eba","\u5c0d\u4e9e\u4eba\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u5deb\u5996","\u5c0d\u5deb\u5996\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u6b7b\u795e","\u5c0d\u6b7b\u795e\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u6b50\u59c6","\u5c0d\u6b50\u59c6\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u58b3\u5893\u5b88\u8b77\u8005","\u5c0d\u58b3\u5893\u5b88\u8b77\u8005\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u62c9\u65af\u5854\u5df4\u5fb7","\u5c0d\u62c9\u65af\u5854\u5df4\u5fb7\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u5e95\u6bd4\u65af","\u5c0d\u5e95\u6bd4\u65af\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u63d0\u5361\u723e","\u5c0d\u63d0\u5361\u723e\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u5996\u602a","\u5c0d\u5996\u602a\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u5361\u53f8\u7279","\u5c0d\u5361\u53f8\u7279\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u5de8\u4eba","\u5c0d\u5de8\u4eba\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u7570\u754c\u751f\u7269","\u5c0d\u7570\u754c\u751f\u7269\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u5580\u746a","\u5c0d\u5580\u746a\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u98db\u9f8d","\u5c0d\u98db\u9f8d\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u9ad8\u5d19","\u5c0d\u9ad8\u5d19\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u5947\u7f8e\u62c9","\u5c0d\u5947\u7f8e\u62c9\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u9b54\u65cf","\u5c0d\u9b54\u65cf\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u86c7\u5973","\u5c0d\u86c7\u5973\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u9f8d","\u5c0d\u9f8d\u7cfb\u50b7\u5bb3 +Y%"],["tag:race:\u4eba\u5f62","\u5c0d\u4eba\u5f62\u7cfb\u50b7\u5bb3 +Y%"]]},{"k":"size","min":2.5,"max":4,"step":0.1,"strong":true,"w":1,"kinds":[["tag:size:L","\u5c0d\u5927\u578b\u50b7\u5bb3 +Y%"],["tag:size:S","\u5c0d\u5c0f\u578b\u50b7\u5bb3 +Y%"]]},{"k":"ele","min":2.5,"max":4,"step":0.1,"strong":true,"w":1,"kinds":[["tag:ele:earth","\u5730\u5c6c\u6027\u50b7\u5bb3 +Y%"],["tag:ele:wind","\u98a8\u5c6c\u6027\u50b7\u5bb3 +Y%"],["tag:ele:fire","\u706b\u5c6c\u6027\u50b7\u5bb3 +Y%"],["tag:ele:water","\u6c34\u5c6c\u6027\u50b7\u5bb3 +Y%"]]},{"k":"melee","min":2.5,"max":4,"step":0.1,"strong":true,"w":1,"kinds":[["tag:melee","\u8fd1\u6230\u50b7\u5bb3 +Y%"]],"only":"melee"},{"k":"ranged","min":2.5,"max":4,"step":0.1,"strong":true,"w":1,"kinds":[["tag:ranged","\u9060\u653b\u50b7\u5bb3 +Y%"]],"only":"ranged"},{"k":"magic","min":2.5,"max":4,"step":0.1,"strong":true,"w":1,"kinds":[["tag:magic","\u9b54\u6cd5\u50b7\u5bb3 +Y%"]]},{"k":"nextPhys","min":1.5,"max":3,"step":0.1,"strong":false,"w":1,"kinds":[["tag:nextPhys","\u4e0b\u6b21\u7269\u50b7 ×1.5 \u6a5f\u7387 +X%"]]},{"k":"chase","min":1,"max":2.5,"step":0.1,"strong":false,"w":1,"kinds":[["tag:chase","\u7269\u7406\u8ffd\u64ca\u7387 +X%"]]},{"k":"echo","min":1,"max":2.5,"step":0.1,"strong":false,"w":1,"kinds":[["tag:echo","\u6cd5\u8853\u5171\u9cf4\u7387 +X%"]]},{"k":"vuln","min":2.5,"max":2.5,"step":0.1,"strong":false,"w":1,"kinds":[["tag:vuln:fire",{"2.5":"\u706b\u6613\u50b7 +2.5%\uff085 \u79d2\uff09"}],["tag:vuln:water",{"2.5":"\u6c34\u6613\u50b7 +2.5%\uff085 \u79d2\uff09"}],["tag:vuln:mg",{"2.5":"\u9b54\u6cd5\u6613\u50b7 +2.5%\uff085 \u79d2\uff09"}],["tag:vuln:earth",{"2.5":"\u5730\u6613\u50b7 +2.5%\uff085 \u79d2\uff09"}],["tag:vuln:wind",{"2.5":"\u98a8\u6613\u50b7 +2.5%\uff085 \u79d2\uff09"}],["tag:vuln:ph",{"2.5":"\u7269\u7406\u6613\u50b7 +2.5%\uff085 \u79d2\uff09"}]]},{"k":"dual","min":2.5,"max":2.5,"step":0.1,"strong":false,"w":1,"kinds":[["tag:dual:earth+wind",{"2.5":"\u5730\u3001\u98a8\u6613\u50b7 +2.5%\uff085 \u79d2\uff09"}],["tag:dual:wind+earth",{"2.5":"\u98a8\u3001\u5730\u6613\u50b7 +2.5%\uff085 \u79d2\uff09"}],["tag:dual:fire+water",{"2.5":"\u706b\u3001\u6c34\u6613\u50b7 +2.5%\uff085 \u79d2\uff09"}],["tag:dual:water+fire",{"2.5":"\u6c34\u3001\u706b\u6613\u50b7 +2.5%\uff085 \u79d2\uff09"}],["tag:dual:fire+earth",{"2.5":"\u706b\u3001\u5730\u6613\u50b7 +2.5%\uff085 \u79d2\uff09"}],["tag:dual:earth+water",{"2.5":"\u5730\u3001\u6c34\u6613\u50b7 +2.5%\uff085 \u79d2\uff09"}],["tag:dual:wind+water",{"2.5":"\u98a8\u3001\u6c34\u6613\u50b7 +2.5%\uff085 \u79d2\uff09"}],["tag:dual:wind+fire",{"2.5":"\u98a8\u3001\u706b\u6613\u50b7 +2.5%\uff085 \u79d2\uff09"}],["tag:dual:water+earth",{"2.5":"\u6c34\u3001\u5730\u6613\u50b7 +2.5%\uff085 \u79d2\uff09"}],["tag:dual:water+wind",{"2.5":"\u6c34\u3001\u98a8\u6613\u50b7 +2.5%\uff085 \u79d2\uff09"}],["tag:dual:earth+fire",{"2.5":"\u5730\u3001\u706b\u6613\u50b7 +2.5%\uff085 \u79d2\uff09"}]]},{"k":"limit","min":2.5,"max":2.5,"step":0.1,"strong":false,"w":1,"kinds":[["tag:limit",{"2.5":"\u6613\u50b7\u4e0a\u9650 +2.5%"}]]},{"k":"cast","min":0.5,"max":0.5,"step":0.1,"strong":false,"w":1,"kinds":[["tag:cast:\u76fe\u64ca",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u76fe\u64ca\u300d0.5%"}],["tag:cast:\u5730\u88c2\u8853",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u5730\u88c2\u8853\u300d0.5%"}],["tag:cast:\u8ff4\u65cb\u65ac",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u8ff4\u65cb\u65ac\u300d0.5%"}],["tag:cast:\u706b\u7130\u4e4b\u821e",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u706b\u7130\u4e4b\u821e\u300d0.5%"}],["tag:cast:\u6975\u5149\u96f7\u96fb",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u6975\u5149\u96f7\u96fb\u300d0.5%"}],["tag:cast:\u71c3\u71d2\u7684\u706b\u7403",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u71c3\u71d2\u7684\u706b\u7403\u300d0.5%"}],["tag:cast:\u5149\u7bad",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u5149\u7bad\u300d0.5%"}],["tag:cast:\u5730\u9762\u9707\u88c2",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u5730\u9762\u9707\u88c2\u300d0.5%"}],["tag:cast:\u9707\u88c2\u8853",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u9707\u88c2\u8853\u300d0.5%"}],["tag:cast:\u51b0\u96ea\u66b4",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u51b0\u96ea\u66b4\u300d0.5%"}],["tag:cast:\u5de8\u6c34\u70ae",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u5de8\u6c34\u70ae\u300d0.5%"}],["tag:cast:\u706b\u7130\u5674\u5410",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u706b\u7130\u5674\u5410\u300d0.5%"}],["tag:cast:\u9f8d\u6372\u98a8",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u9f8d\u6372\u98a8\u300d0.5%"}],["tag:cast:\u6bd2\u6c23\u98a8\u66b4",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u6bd2\u6c23\u98a8\u66b4\u300d0.5%"}],["tag:cast:\u706b\u4e4b\u77db",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u706b\u4e4b\u77db\u300d0.5%"}],["tag:cast:\u706b\u7130\u96e8",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u706b\u7130\u96e8\u300d0.5%"}],["tag:cast:\u706b\u7262",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u706b\u7262\u300d0.5%"}],["tag:cast:\u51b0\u88c2\u8853",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u51b0\u88c2\u8853\u300d0.5%"}],["tag:cast:\u95c7\u9ed1\u6ce2\u52d5",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u95c7\u9ed1\u6ce2\u52d5\u300d0.5%"}],["tag:cast:\u942e\u5200\u6ce2\u52d5",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u942e\u5200\u6ce2\u52d5\u300d0.5%"}],["tag:cast:\u7206\u708e\u7684\u706b\u7403",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u7206\u708e\u7684\u706b\u7403\u300d0.5%"}],["tag:cast:\u6c34\u67f1",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u6c34\u67f1\u300d0.5%"}],["tag:cast:\u5de8\u77f3\u4e4b\u64ca",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u5de8\u77f3\u4e4b\u64ca\u300d0.5%"}],["tag:cast:\u5c01\u5370\u7981\u5730",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u5c01\u5370\u7981\u5730\u300d0.5%"}],["tag:cast:\u5287\u6bd2",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u5287\u6bd2\u300d0.5%"}],["tag:cast:\u6728\u4e43\u4f0a\u7684\u8a5b\u5492",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u6728\u4e43\u4f0a\u7684\u8a5b\u5492\u300d0.5%"}],["tag:cast:\u5438\u8840\u9b3c\u4e4b\u543b",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u5438\u8840\u9b3c\u4e4b\u543b\u300d0.5%"}],["tag:cast:\u90aa\u9748\u4e4b\u6c23",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u90aa\u9748\u4e4b\u6c23\u300d0.5%"}],["tag:cast:\u885d\u64ca\u4e4b\u6688",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u885d\u64ca\u4e4b\u6688\u300d0.5%"}],["tag:cast:\u5de8\u77f3\u7206\u88c2",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u5de8\u77f3\u7206\u88c2\u300d0.5%"}],["tag:cast:\u96c6\u9ad4\u885d\u6688",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u96c6\u9ad4\u885d\u6688\u300d0.5%"}],["tag:cast:\u55ae\u5200\u65ac",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u55ae\u5200\u65ac\u300d0.5%"}],["tag:cast:\u8ff4\u65cb\u97ad\u6253",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u8ff4\u65cb\u97ad\u6253\u300d0.5%"}],["tag:cast:\u885d\u64ca\u6ce2\u52d5",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u885d\u64ca\u6ce2\u52d5\u300d0.5%"}],["tag:cast:\u5343\u5203\u7834\u8ecd",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u5343\u5203\u7834\u8ecd\u300d0.5%"}],["tag:cast:\u5149\u7403",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u5149\u7403\u300d0.5%"}],["tag:cast:\u706b\u7130\u7206\u767c",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u706b\u7130\u7206\u767c\u300d0.5%"}],["tag:cast:\u9ed1\u6697\u6d41\u661f\u96e8",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u9ed1\u6697\u6d41\u661f\u96e8\u300d0.5%"}],["tag:cast:\u5149\u7403\uff0e\u95c7",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u5149\u7403\uff0e\u95c7\u300d0.5%"}],["tag:cast:\u6d41\u661f\u96e8",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u6d41\u661f\u96e8\u300d0.5%"}],["tag:cast:\u653e\u5c04\u65ac",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u653e\u5c04\u65ac\u300d0.5%"}],["tag:cast:\u706b\u7130\u653e\u5c04",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u706b\u7130\u653e\u5c04\u300d0.5%"}],["tag:cast:\u9707\u88c2\u8e0f\u64ca",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u9707\u88c2\u8e0f\u64ca\u300d0.5%"}],["tag:cast:\u96f7\u9706\u98a8\u66b4",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u96f7\u9706\u98a8\u66b4\u300d0.5%"}],["tag:cast:\u5996\u72d0\u4e4b\u706b",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u5996\u72d0\u4e4b\u706b\u300d0.5%"}],["tag:cast:\u725b\u9b3c\u7a81\u9032",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u725b\u9b3c\u7a81\u9032\u300d0.5%"}],["tag:cast:\u69cc\u64ca",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u69cc\u64ca\u300d0.5%"}],["tag:cast:\u6c99\u5875\u66b4",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u6c99\u5875\u66b4\u300d0.5%"}],["tag:cast:\u5287\u6bd2\u5674\u5410",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u5287\u6bd2\u5674\u5410\u300d0.5%"}],["tag:cast:\u5bd2\u51b0\u5674\u5410",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u5bd2\u51b0\u5674\u5410\u300d0.5%"}],["tag:cast:\u70c8\u7130\u5674\u5410",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u70c8\u7130\u5674\u5410\u300d0.5%"}],["tag:cast:\u98b6\u98a8\u5674\u5410",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u98b6\u98a8\u5674\u5410\u300d0.5%"}],["tag:cast:\u77f3\u5316\u5674\u5410",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u77f3\u5316\u5674\u5410\u300d0.5%"}],["tag:cast:\u5730\u7344\u706b",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u5730\u7344\u706b\u300d0.5%"}],["tag:cast:\u706b\u7130\u4e4b\u9663",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u706b\u7130\u4e4b\u9663\u300d0.5%"}],["tag:cast:\u70c8\u6bd2",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u70c8\u6bd2\u300d0.5%"}],["tag:cast:\u51b0\u9310",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u51b0\u9310\u300d0.5%"}],["tag:cast:\u88c2\u708e\u8853",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u88c2\u708e\u8853\u300d0.5%"}],["tag:cast:\u6975\u9053\u843d\u96f7",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u6975\u9053\u843d\u96f7\u300d0.5%"}],["tag:cast:\u66b4\u8d70\u6bd2\u6db2",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u66b4\u8d70\u6bd2\u6db2\u300d0.5%"}],["tag:cast:\u528d\u6c23\u65ac",{"0.5":"\u653b\u64ca\u65bd\u653e\u300c\u528d\u6c23\u65ac\u300d0.5%"}]]},{"k":"counter","min":1.5,"max":1.5,"step":0.1,"strong":false,"w":1,"kinds":[["tag:counter:\u6975\u9053\u843d\u96f7",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u6975\u9053\u843d\u96f7\u300d1.5%"}],["tag:counter:\u9707\u88c2\u8853",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u9707\u88c2\u8853\u300d1.5%"}],["tag:counter:\u71c3\u71d2\u7684\u706b\u7403",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u71c3\u71d2\u7684\u706b\u7403\u300d1.5%"}],["tag:counter:\u66b4\u98a8\u4e4b\u5203",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u66b4\u98a8\u4e4b\u5203\u300d1.5%"}],["tag:counter:\u5927\u5730\u5d29\u88c2",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u5927\u5730\u5d29\u88c2\u300d1.5%"}],["tag:counter:\u70c8\u7130\u98a8\u66b4",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u70c8\u7130\u98a8\u66b4\u300d1.5%"}],["tag:counter:\u51b0\u971c\u65b0\u661f",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u51b0\u971c\u65b0\u661f\u300d1.5%"}],["tag:counter:\u5438\u8840\u9b3c\u4e4b\u543b",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u5438\u8840\u9b3c\u4e4b\u543b\u300d1.5%"}],["tag:counter:\u5730\u7344\u72ac\u5674\u5410",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u5730\u7344\u72ac\u5674\u5410\u300d1.5%"}],["tag:counter:\u706b\u98a8\u66b4",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u706b\u98a8\u66b4\u300d1.5%"}],["tag:counter:\u5bd2\u51b0\u5674\u5410",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u5bd2\u51b0\u5674\u5410\u300d1.5%"}],["tag:counter:\u9748\u5149\u7bad",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u9748\u5149\u7bad\u300d1.5%"}],["tag:counter:\u5730\u88c2\u8853",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u5730\u88c2\u8853\u300d1.5%"}],["tag:counter:\u6d41\u661f\u96e8",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u6d41\u661f\u96e8\u300d1.5%"}],["tag:counter:\u9b45\u9b54\u4e4b\u543b",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u9b45\u9b54\u4e4b\u543b\u300d1.5%"}],["tag:counter:\u7981\u5730\u5c01\u5370",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u7981\u5730\u5c01\u5370\u300d1.5%"}],["tag:counter:\u96f7\u9706\u98a8\u66b4",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u96f7\u9706\u98a8\u66b4\u300d1.5%"}],["tag:counter:\u5bd2\u51b0\u5410\u606f",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u5bd2\u51b0\u5410\u606f\u300d1.5%"}],["tag:counter:\u885d\u64ca\u4e4b\u6688",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u885d\u64ca\u4e4b\u6688\u300d1.5%"}],["tag:counter:\u6bd2\u9727",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u6bd2\u9727\u300d1.5%"}],["tag:counter:\u9583\u96fb\u98a8\u66b4",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u9583\u96fb\u98a8\u66b4\u300d1.5%"}],["tag:counter:\u9ebb\u75fa\u8718\u86db\u7db2",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u9ebb\u75fa\u8718\u86db\u7db2\u300d1.5%"}],["tag:counter:\u5e7b\u8c61\u5149\u7dda",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u5e7b\u8c61\u5149\u7dda\u300d1.5%"}],["tag:counter:\u591c\u9b54\u98db\u8972",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u591c\u9b54\u98db\u8972\u300d1.5%"}],["tag:counter:\u8150\u8755\u4e4b\u8840",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u8150\u8755\u4e4b\u8840\u300d1.5%"}],["tag:counter:\u6c89\u7761\u6253\u64ca",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u6c89\u7761\u6253\u64ca\u300d1.5%"}],["tag:counter:\u5730\u9762\u969c\u7919",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u5730\u9762\u969c\u7919\u300d1.5%"}],["tag:counter:\u6c34\u6c23\u7206\u88c2",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u6c34\u6c23\u7206\u88c2\u300d1.5%"}],["tag:counter:\u96d9\u5200\u65ac",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u96d9\u5200\u65ac\u300d1.5%"}],["tag:counter:\u942e\u5200\u6ce2\u52d5",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u942e\u5200\u6ce2\u52d5\u300d1.5%"}],["tag:counter:\u7206\u708e\u4e4b\u64ca",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u7206\u708e\u4e4b\u64ca\u300d1.5%"}],["tag:counter:\u5149\u7403\uff0e\u95c7",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u5149\u7403\uff0e\u95c7\u300d1.5%"}],["tag:counter:\u9748\u9b42\u6ce2\u52d5",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u9748\u9b42\u6ce2\u52d5\u300d1.5%"}],["tag:counter:\u9ad8\u7d1a\u6cbb\u7652\u8853",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u9ad8\u7d1a\u6cbb\u7652\u8853\u300d1.5%"}],["tag:counter:\u9ed1\u6697\u6d41\u661f\u96e8",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u9ed1\u6697\u6d41\u661f\u96e8\u300d1.5%"}],["tag:counter:\u706b\u7403",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u706b\u7403\u300d1.5%"}],["tag:counter:\u5be9\u5224\u4e4b\u96f7",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u5be9\u5224\u4e4b\u96f7\u300d1.5%"}],["tag:counter:\u9707\u88c2\u91cd\u64ca",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u9707\u88c2\u91cd\u64ca\u300d1.5%"}],["tag:counter:\u5e7d\u9b42\u6028\u5ff5",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u5e7d\u9b42\u6028\u5ff5\u300d1.5%"}],["tag:counter:\u5ca9\u6f3f\u6d41\u661f\u96e8",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u5ca9\u6f3f\u6d41\u661f\u96e8\u300d1.5%"}],["tag:counter:\u5730\u9762\u9707\u88c2",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u5730\u9762\u9707\u88c2\u300d1.5%"}],["tag:counter:\u5de8\u5ca9\u70ae",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u5de8\u5ca9\u70ae\u300d1.5%"}],["tag:counter:\u6c34\u9f8d\u6f29\u6e26",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u6c34\u9f8d\u6f29\u6e26\u300d1.5%"}],["tag:counter:\u7194\u5ca9\u7206\u88c2",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u7194\u5ca9\u7206\u88c2\u300d1.5%"}],["tag:counter:\u771f\u7a7a\u88c2\u5203",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u771f\u7a7a\u88c2\u5203\u300d1.5%"}],["tag:counter:\u51b0\u96ea\u98b6\u98a8",{"1.5":"\u53d7\u64ca\u53cd\u64ca\u300c\u51b0\u96ea\u98b6\u98a8\u300d1.5%"}]]},{"k":"eleDr","min":2.5,"max":4,"step":0.1,"strong":true,"w":1,"kinds":[["tag:eleDr:earth","\u5730\u5c6c\u6027\u6e1b\u50b7 +Y%"],["tag:eleDr:fire","\u706b\u5c6c\u6027\u6e1b\u50b7 +Y%"],["tag:eleDr:wind","\u98a8\u5c6c\u6027\u6e1b\u50b7 +Y%"],["tag:eleDr:water","\u6c34\u5c6c\u6027\u6e1b\u50b7 +Y%"]]},{"k":"bossDr","min":1.5,"max":3,"step":0.1,"strong":true,"w":1,"kinds":[["tag:bossDr","\u982d\u76ee\u6e1b\u50b7 +Y%"]]},{"k":"physDr","min":1.5,"max":3,"step":0.1,"strong":true,"w":1,"kinds":[["tag:physDr","\u7269\u7406\u6e1b\u50b7 +Y%"]]},{"k":"magDr","min":1.5,"max":2.5,"step":0.1,"strong":true,"w":1,"kinds":[["tag:magDr","\u6cd5\u8853\u6e1b\u50b7 +Y%"]]},{"k":"lowDr","min":3.5,"max":5,"step":0.1,"strong":true,"w":1,"kinds":[["tag:lowDr","\u4f4e\u65bc\u4e09\u6210\u751f\u547d\u6e1b\u50b7 +Y%"]]},{"k":"resist","min":5,"max":10,"step":1,"strong":false,"w":1,"kinds":[["tag:resist","\u7570\u5e38\u6297\u6027 +X%"]]},{"k":"ero","min":5,"max":10,"step":1,"strong":false,"w":1,"kinds":[["tag:ero","\u4fb5\u8755\u6e1b\u7de9 \u2212X%"]]},{"k":"recoil","min":7.5,"max":15,"step":0.5,"strong":false,"w":1,"kinds":[["tag:recoil","\u53cd\u566c\u6e1b\u50b7 \u2212X%"]]},{"k":"cheat","min":360,"max":540,"step":30,"strong":false,"w":1,"kinds":[["tag:cheat","\u81f4\u547d\u6642\u4fdd\u7559 1 HP\uff08\u51b7\u537b X \u79d2\uff09"]]},{"k":"regen","min":0.25,"max":1,"step":0.05,"strong":false,"w":1,"kinds":[["tag:regen","\u6bcf 5 \u79d2\u56de\u5fa9\u751f\u547d +X%"]]},{"k":"mpTick","min":2,"max":5,"step":1,"strong":false,"w":1,"kinds":[["tag:mpTick",{"2":"\u6bcf 5 \u79d2\u56de\u5fa9 MP +2\uff0c\u518d\u52a0\u6700\u5927 MP \u7684 0.25%","3":"\u6bcf 5 \u79d2\u56de\u5fa9 MP +3\uff0c\u518d\u52a0\u6700\u5927 MP \u7684 0.5%","4":"\u6bcf 5 \u79d2\u56de\u5fa9 MP +4\uff0c\u518d\u52a0\u6700\u5927 MP \u7684 0.75%","5":"\u6bcf 5 \u79d2\u56de\u5fa9 MP +5\uff0c\u518d\u52a0\u6700\u5927 MP \u7684 1%"}]]},{"k":"leech","min":0.1,"max":0.3,"step":0.1,"strong":false,"w":1,"kinds":[["tag:leech","\u7269\u7406\u547d\u4e2d\u56de\u5fa9\u751f\u547d +X%"]]},{"k":"hitMp","min":0.1,"max":0.3,"step":0.1,"strong":false,"w":1,"kinds":[["tag:hitMp","\u653b\u64ca\u547d\u4e2d\u6642\u56de\u5fa9\u6700\u5927 MP\uff08\u6bcf\u79d2\u6700\u591a\u4e00\u6b21\uff09 +X%"]]},{"k":"swift","min":1.5,"max":3,"step":0.1,"strong":false,"w":1,"kinds":[["tag:swift",{"2":"\u547d\u4e2d\u6642 2% \u6a5f\u7387\uff1a\u653b\u901f\u3001\u65bd\u6cd5\u901f\u5ea6\u3001\u79fb\u52d5\u901f\u5ea6 +3.3%\uff085 \u79d2\uff0c\u53d6\u6700\u9ad8\uff09","3":"\u547d\u4e2d\u6642 3% \u6a5f\u7387\uff1a\u653b\u901f\u3001\u65bd\u6cd5\u901f\u5ea6\u3001\u79fb\u52d5\u901f\u5ea6 +5%\uff085 \u79d2\uff0c\u53d6\u6700\u9ad8\uff09","1.5":"\u547d\u4e2d\u6642 1.5% \u6a5f\u7387\uff1a\u653b\u901f\u3001\u65bd\u6cd5\u901f\u5ea6\u3001\u79fb\u52d5\u901f\u5ea6 +2.5%\uff085 \u79d2\uff0c\u53d6\u6700\u9ad8\uff09","1.6":"\u547d\u4e2d\u6642 1.6% \u6a5f\u7387\uff1a\u653b\u901f\u3001\u65bd\u6cd5\u901f\u5ea6\u3001\u79fb\u52d5\u901f\u5ea6 +2.7%\uff085 \u79d2\uff0c\u53d6\u6700\u9ad8\uff09","1.7":"\u547d\u4e2d\u6642 1.7% \u6a5f\u7387\uff1a\u653b\u901f\u3001\u65bd\u6cd5\u901f\u5ea6\u3001\u79fb\u52d5\u901f\u5ea6 +2.8%\uff085 \u79d2\uff0c\u53d6\u6700\u9ad8\uff09","1.8":"\u547d\u4e2d\u6642 1.8% \u6a5f\u7387\uff1a\u653b\u901f\u3001\u65bd\u6cd5\u901f\u5ea6\u3001\u79fb\u52d5\u901f\u5ea6 +3%\uff085 \u79d2\uff0c\u53d6\u6700\u9ad8\uff09","1.9":"\u547d\u4e2d\u6642 1.9% \u6a5f\u7387\uff1a\u653b\u901f\u3001\u65bd\u6cd5\u901f\u5ea6\u3001\u79fb\u52d5\u901f\u5ea6 +3.2%\uff085 \u79d2\uff0c\u53d6\u6700\u9ad8\uff09","2.1":"\u547d\u4e2d\u6642 2.1% \u6a5f\u7387\uff1a\u653b\u901f\u3001\u65bd\u6cd5\u901f\u5ea6\u3001\u79fb\u52d5\u901f\u5ea6 +3.5%\uff085 \u79d2\uff0c\u53d6\u6700\u9ad8\uff09","2.2":"\u547d\u4e2d\u6642 2.2% \u6a5f\u7387\uff1a\u653b\u901f\u3001\u65bd\u6cd5\u901f\u5ea6\u3001\u79fb\u52d5\u901f\u5ea6 +3.7%\uff085 \u79d2\uff0c\u53d6\u6700\u9ad8\uff09","2.3":"\u547d\u4e2d\u6642 2.3% \u6a5f\u7387\uff1a\u653b\u901f\u3001\u65bd\u6cd5\u901f\u5ea6\u3001\u79fb\u52d5\u901f\u5ea6 +3.8%\uff085 \u79d2\uff0c\u53d6\u6700\u9ad8\uff09","2.4":"\u547d\u4e2d\u6642 2.4% \u6a5f\u7387\uff1a\u653b\u901f\u3001\u65bd\u6cd5\u901f\u5ea6\u3001\u79fb\u52d5\u901f\u5ea6 +4%\uff085 \u79d2\uff0c\u53d6\u6700\u9ad8\uff09","2.5":"\u547d\u4e2d\u6642 2.5% \u6a5f\u7387\uff1a\u653b\u901f\u3001\u65bd\u6cd5\u901f\u5ea6\u3001\u79fb\u52d5\u901f\u5ea6 +4.2%\uff085 \u79d2\uff0c\u53d6\u6700\u9ad8\uff09","2.6":"\u547d\u4e2d\u6642 2.6% \u6a5f\u7387\uff1a\u653b\u901f\u3001\u65bd\u6cd5\u901f\u5ea6\u3001\u79fb\u52d5\u901f\u5ea6 +4.3%\uff085 \u79d2\uff0c\u53d6\u6700\u9ad8\uff09","2.7":"\u547d\u4e2d\u6642 2.7% \u6a5f\u7387\uff1a\u653b\u901f\u3001\u65bd\u6cd5\u901f\u5ea6\u3001\u79fb\u52d5\u901f\u5ea6 +4.5%\uff085 \u79d2\uff0c\u53d6\u6700\u9ad8\uff09","2.8":"\u547d\u4e2d\u6642 2.8% \u6a5f\u7387\uff1a\u653b\u901f\u3001\u65bd\u6cd5\u901f\u5ea6\u3001\u79fb\u52d5\u901f\u5ea6 +4.7%\uff085 \u79d2\uff0c\u53d6\u6700\u9ad8\uff09","2.9":"\u547d\u4e2d\u6642 2.9% \u6a5f\u7387\uff1a\u653b\u901f\u3001\u65bd\u6cd5\u901f\u5ea6\u3001\u79fb\u52d5\u901f\u5ea6 +4.8%\uff085 \u79d2\uff0c\u53d6\u6700\u9ad8\uff09"}]]},{"k":"killHeal","min":1,"max":2.5,"step":0.1,"strong":false,"w":1,"kinds":[["tag:killHeal","\u64ca\u6bba\u56de\u5fa9\u751f\u547d +X%"]]},{"k":"killMp","min":3,"max":7,"step":1,"strong":false,"w":1,"kinds":[["tag:killMp","\u64ca\u6bba\u56de\u5fa9 MP +X"]]},{"k":"potion","min":5,"max":8,"step":1,"strong":false,"w":1,"kinds":[["tag:potion","\u85e5\u6c34\u56de\u5fa9\u91cf +X%"]]},{"k":"shield","min":5,"max":8,"step":1,"strong":false,"w":1,"kinds":[["tag:shield","\u6ea2\u88dc\u8b77\u76fe +X%"]]},{"k":"petHeal","min":1.5,"max":3,"step":0.1,"strong":false,"w":1,"kinds":[["tag:petHeal","\u5bf5\u7269\u547d\u4e2d\u56de\u5fa9 1% \u751f\u547d\u6a5f\u7387 +X%"]]},{"k":"bite","min":2,"max":2,"step":1,"strong":false,"w":1,"kinds":[["tag:bite",{"2":"\u5bf5\u7269\u6495\u54ac\u6613\u50b7\u4e0a\u9650 +2 \u5c64\uff08\u540c\u985e\u53d6\u6700\u9ad8\uff09"}]]}],"skills":{"mage":["sk_heal1","sk_lightarrow","sk_icearrow","sk_windblade","sk_cold_shiver","sk_firearrow","sk_hell_fang","sk_aurora","sk_heal_mid","sk_chill","sk_shield","sk_ench_wpn","sk_shield2","sk_holy_wpn","sk_haste_spell","sk_greater_haste","sk_poison_curse","sk_undead_bane","sk_dark_blind","sk_load_up","sk_fireball","sk_vampire","sk_rock_prison","sk_thunder","sk_heal2","sk_ice_spike","sk_earthquake","sk_blaze","sk_regen","sk_ice_lance","sk_tornado","sk_zombie","sk_summon","sk_dex_up","sk_meditation","sk_str_up","sk_bless_wpn","sk_berserk","sk_break","sk_slow","sk_mummy_curse","sk_mana_drain","sk_dark_shadow","sk_weaken","sk_disease","sk_full_heal","sk_blizzard","sk_quake","sk_thunder_storm","sk_fire_storm","sk_meteor","sk_disintegrate","sk_soul_up","sk_holy_barrier","sk_cls_potfrost","sk_cls_greatreveal","sk_cls_massslow","sk_cls_polymorph","sk_cls_createwpn","sk_sleep_mist","sk_seal","sk_fire_prison","sk_blizzard_storm","sk_heal_energy_storm"],"knight":["sk_heal1","sk_lightarrow","sk_icearrow","sk_windblade","sk_shock_stun","sk_counter_barrier","sk_shield","sk_solid_shield","sk_holy_wpn","sk_reduction_armor","sk_spike_armor"],"elf":["sk_heal1","sk_lightarrow","sk_icearrow","sk_windblade","sk_cold_shiver","sk_firearrow","sk_hell_fang","sk_aurora","sk_heal_mid","sk_chill","sk_elf_triple","sk_shield","sk_ench_wpn","sk_shield2","sk_elf_mr","sk_elf_purify","sk_elf_eleres","sk_elf_firewpn","sk_elf_earthguard","sk_holy_wpn","sk_haste_spell","sk_elf_singleres","sk_poison_curse","sk_undead_bane","sk_dark_blind","sk_elf_mind","sk_elf_soul","sk_elf_release","sk_elf_groundtrap","sk_elf_worldtree","sk_load_up","sk_elf_watervital","sk_fireball","sk_vampire","sk_rock_prison","sk_thunder","sk_heal2","sk_ice_spike","sk_earthquake","sk_blaze","sk_zombie","sk_elf_summon","sk_dex_up","sk_meditation","sk_str_up","sk_bless_wpn","sk_elf_dancefire","sk_elf_stormeye","sk_elf_earthbless","sk_elf_waterguard","sk_elf_windshot","sk_cls_eledown","sk_cls_firebreath","sk_break","sk_slow","sk_mummy_curse","sk_mana_drain","sk_dark_shadow","sk_weaken","sk_elf_magicerase","sk_elf_lifebless","sk_elf_muddywater","sk_elf_spiritstun","sk_elf_summon2","sk_elf_blazewpn","sk_elf_stormshot","sk_elf_steelguard","sk_elf_ironmorale","sk_elf_attrfire","sk_cls_windshackle","sk_elf_seal","sk_elf_mirror"],"dark":["sk_heal1","sk_lightarrow","sk_icearrow","sk_windblade","sk_cold_shiver","sk_firearrow","sk_hell_fang","sk_dark_burn","sk_dark_crit","sk_dark_armorbreak","sk_dark_poison","sk_dark_erup","sk_dark_double","sk_shield","sk_ench_wpn","sk_dark_str","sk_dark_mrup","sk_dark_dex","sk_dark_fang","sk_holy_wpn","sk_dark_walkhaste","sk_cls_darkblind","sk_dark_refine","sk_load_up","sk_dark_poisonres","sk_dark_dodge","sk_dark_shadowstun"],"royal":["sk_heal1","sk_lightarrow","sk_icearrow","sk_windblade","sk_cold_shiver","sk_firearrow","sk_hell_fang","sk_shield","sk_ench_wpn","sk_holy_wpn","sk_royal_precise","sk_royal_callally","sk_royal_burnweapon","sk_cls_cover","sk_royal_shield","sk_royal_bravewill","sk_royal_kingguard","sk_cls_inspire","sk_cls_impact"],"warrior":["sk_heal1","sk_lightarrow","sk_icearrow","sk_windblade","sk_warrior_throwaxe","sk_shield","sk_holy_wpn","sk_warrior_roar","sk_warrior_crush","sk_warrior_armorbody","sk_warrior_berserk","sk_warrior_titan_rock","sk_warrior_titan_magic","sk_warrior_titan_bullet","sk_warrior_outlaw","sk_warrior_endurance"],"illusion":["sk_illu_confuse","sk_illu_crush","sk_illu_fantasy","sk_illu_ogre","sk_illu_lich","sk_illu_golem","sk_illu_mirror","sk_illu_focus","sk_illu_endure","sk_cls_wpnbreak","sk_illu_mindbreak","sk_illu_skullbreak","sk_illu_cube_burn","sk_illu_cube_quake","sk_illu_cube_shock","sk_illu_pain","sk_illu_insight","sk_illu_avatar","sk_illu_panic","sk_illu_cube_harmony"],"dragon":["sk_dragon_lavaspit","sk_dragon_slaughter","sk_dragon_lavabolt","sk_dragon_deathlightning","sk_dragon_awaken_antares","sk_dragon_awaken_falion","sk_dragon_awaken_baraka","sk_dragon_deadlybody","sk_dragon_armor","sk_dragon_bloodlust","sk_cls_shockskin","sk_cls_icebreath","sk_dragon_guardbreak","sk_dragon_terror","sk_dragon_reaper","sk_dragon_flameslash"],"thunder":["sk_aw_thunder_mark","sk_aw_thunder_mastery","sk_aw_thunder_bolt","sk_aw_thunder_arrow","sk_aw_thunder_plasma","sk_aw_thunder_stun","sk_aw_thunder_static","sk_aw_thunder_strike","sk_aw_thunder_crit","sk_aw_thunder_armorhp","sk_aw_thunder_chain","sk_aw_thunder_potential","sk_aw_thunder_armor","sk_aw_thunder_flash","sk_aw_thunder_overload","sk_aw_thunder_guard","sk_aw_thunder_mark2","sk_aw_thunder_bolt2","sk_aw_thunder_chain2","sk_aw_thunder_plasma2","sk_aw_thunder_valkyrie","sk_aw_thunder_flash2","sk_aw_thunder_overload2","sk_aw_thunder_tempest","sk_aw_thunder_ragnarok"],"darkknight":["sk_aw_darkknight_sword","sk_aw_darkknight_impact","sk_aw_darkknight_fatal","sk_aw_darkknight_stun","sk_aw_darkknight_guard","sk_aw_darkknight_soul","sk_aw_darkknight_revenge","sk_aw_darkknight_dk","sk_aw_darkknight_body","sk_aw_darkknight_mirror","sk_aw_darkknight_barrier","sk_aw_darkknight_eye","sk_aw_darkknight_hand","sk_aw_darkknight_nether","sk_aw_darkknight_soul2","sk_aw_darkknight_mimic","sk_aw_darkknight_stun2","sk_aw_darkknight_illusion","sk_aw_darkknight_calypso","sk_aw_darkknight_myth_barrier","sk_aw_darkknight_dk2"],"paladin":["sk_aw_paladin_raid","sk_aw_paladin_ench1","sk_aw_paladin_chaos1","sk_aw_paladin_brave","sk_aw_paladin_master","sk_aw_paladin_storm","sk_aw_paladin_stun","sk_aw_paladin_judge","sk_aw_paladin_pray","sk_aw_paladin_defense","sk_aw_paladin_bless","sk_aw_paladin_recover","sk_aw_paladin_unity","sk_aw_paladin_protect","sk_aw_paladin_grace","sk_aw_paladin_cross","sk_aw_paladin_stun2","sk_aw_paladin_raid2","sk_aw_paladin_stun3","sk_aw_paladin_chaser","sk_aw_paladin_ench3","sk_aw_paladin_sanction","sk_aw_paladin_avatar","sk_aw_paladin_recover2"],"runeblade":["sk_aw_runeblade_master","sk_aw_runeblade_speed","sk_aw_runeblade_life","sk_aw_runeblade_weapon","sk_aw_runeblade_phalanx","sk_aw_runeblade_strike","sk_aw_runeblade_burst","sk_aw_runeblade_cycle","sk_aw_runeblade_stun","sk_aw_runeblade_armor","sk_aw_runeblade_sand","sk_aw_runeblade_sonic","sk_aw_runeblade_illusion","sk_aw_runeblade_super","sk_aw_runeblade_trinity","sk_aw_runeblade_weapon2","sk_aw_runeblade_fly","sk_aw_runeblade_flow","sk_aw_runeblade_burst2","sk_aw_runeblade_master2","sk_aw_runeblade_dance","sk_aw_runeblade_myth_strike","sk_aw_runeblade_phalanx2","sk_aw_runeblade_illusion2"],"berserker":["sk_aw_berserker_crush","sk_aw_berserker_roar","sk_aw_berserker_body","sk_aw_berserker_speed","sk_aw_berserker_warrior","sk_aw_berserker_blood","sk_aw_berserker_guard","sk_aw_berserker_pressure","sk_aw_berserker_arrow","sk_aw_berserker_slayer","sk_aw_berserker_potion","sk_aw_berserker_heavy","sk_aw_berserker_limit","sk_aw_berserker_bind","sk_aw_berserker_axes","sk_aw_berserker_body2","sk_aw_berserker_outlaw","sk_aw_berserker_crisis","sk_aw_berserker_gaia","sk_aw_berserker_heart","sk_aw_berserker_titanstun","sk_aw_berserker_golden"]},"names":{"sk_heal1":"\u521d\u7d1a\u6cbb\u7652\u8853","sk_lightarrow":"\u5149\u7bad","sk_icearrow":"\u51b0\u7bad","sk_windblade":"\u98a8\u5203","sk_cold_shiver":"\u5bd2\u51b7\u6230\u6144","sk_firearrow":"\u706b\u7bad","sk_hell_fang":"\u5730\u7344\u4e4b\u7259","sk_aurora":"\u6975\u5149\u96f7\u96fb","sk_heal_mid":"\u4e2d\u7d1a\u6cbb\u7652\u8853","sk_chill":"\u5bd2\u51b0\u6c23\u606f","sk_shield":"\u4fdd\u8b77\u7f69","sk_ench_wpn":"\u64ec\u4f3c\u9b54\u6cd5\u6b66\u5668","sk_shield2":"\u93a7\u7532\u8b77\u6301","sk_holy_wpn":"\u795e\u8056\u6b66\u5668","sk_haste_spell":"\u52a0\u901f\u8853","sk_greater_haste":"\u5f37\u529b\u52a0\u901f\u8853","sk_poison_curse":"\u6bd2\u5492","sk_undead_bane":"\u8d77\u6b7b\u56de\u751f\u8853","sk_dark_blind":"\u95c7\u76f2\u5492\u8853","sk_load_up":"\u8ca0\u91cd\u5f37\u5316","sk_fireball":"\u71c3\u71d2\u7684\u706b\u7403","sk_vampire":"\u5438\u8840\u9b3c\u4e4b\u543b","sk_rock_prison":"\u5ca9\u7262","sk_thunder":"\u6975\u9053\u843d\u96f7","sk_heal2":"\u9ad8\u7d1a\u6cbb\u7652\u8853","sk_ice_spike":"\u51b0\u9310","sk_earthquake":"\u5730\u88c2\u8853","sk_blaze":"\u70c8\u708e\u8853","sk_regen":"\u9ad4\u529b\u56de\u5fa9\u8853","sk_ice_lance":"\u51b0\u77db\u570d\u7c6c","sk_tornado":"\u9f8d\u6372\u98a8","sk_zombie":"\u9020\u5c4d\u8853","sk_summon":"\u53ec\u559a\u8853","sk_dex_up":"\u901a\u66a2\u6c23\u8108\u8853","sk_meditation":"\u51a5\u60f3\u8853","sk_str_up":"\u9ad4\u9b44\u5f37\u5065\u8853","sk_bless_wpn":"\u795d\u798f\u9b54\u6cd5\u6b66\u5668","sk_berserk":"\u72c2\u66b4\u8853","sk_break":"\u58de\u7269\u8853","sk_slow":"\u7de9\u901f\u8853","sk_mummy_curse":"\u6728\u4e43\u4f0a\u7684\u8a5b\u5492","sk_mana_drain":"\u9b54\u529b\u596a\u53d6","sk_dark_shadow":"\u9ed1\u95c7\u4e4b\u5f71","sk_weaken":"\u5f31\u5316\u8853","sk_disease":"\u75be\u75c5\u8853","sk_full_heal":"\u5168\u90e8\u6cbb\u7652\u8853","sk_blizzard":"\u51b0\u96ea\u66b4","sk_quake":"\u9707\u88c2\u8853","sk_thunder_storm":"\u96f7\u9706\u98a8\u66b4","sk_fire_storm":"\u706b\u98a8\u66b4","sk_meteor":"\u6d41\u661f\u96e8","sk_disintegrate":"\u7a76\u6975\u5149\u88c2\u8853","sk_soul_up":"\u9748\u9b42\u6607\u83ef","sk_holy_barrier":"\u8056\u7d50\u754c","sk_cls_potfrost":"\u85e5\u6c34\u971c\u5316\u8853","sk_cls_greatreveal":"\u5f37\u529b\u7121\u6240\u9041\u5f62\u8853","sk_cls_massslow":"\u96c6\u9ad4\u7de9\u901f\u8853","sk_cls_polymorph":"\u8b8a\u5f62\u8853","sk_cls_createwpn":"\u5275\u9020\u9b54\u6cd5\u6b66\u5668","sk_sleep_mist":"\u6c89\u7761\u4e4b\u9727","sk_seal":"\u9b54\u6cd5\u5c01\u5370","sk_fire_prison":"\u706b\u7262","sk_blizzard_storm":"\u51b0\u96ea\u98b6\u98a8","sk_heal_energy_storm":"\u6cbb\u7652\u80fd\u91cf\u98a8\u66b4","sk_shock_stun":"\u885d\u64ca\u4e4b\u6688","sk_counter_barrier":"\u53cd\u64ca\u5c4f\u969c","sk_solid_shield":"\u5805\u56fa\u9632\u8b77","sk_reduction_armor":"\u589e\u5e45\u9632\u79a6","sk_spike_armor":"\u5c16\u523a\u76d4\u7532","sk_elf_triple":"\u4e09\u91cd\u77e2","sk_elf_mr":"\u9b54\u6cd5\u9632\u79a6","sk_elf_purify":"\u6de8\u5316\u7cbe\u795e","sk_elf_eleres":"\u5c6c\u6027\u9632\u79a6","sk_elf_firewpn":"\u706b\u7130\u6b66\u5668","sk_elf_earthguard":"\u5927\u5730\u9632\u8b77","sk_elf_singleres":"\u55ae\u5c6c\u6027\u9632\u79a6","sk_elf_mind":"\u5fc3\u9748\u8f49\u63db","sk_elf_soul":"\u9b42\u9ad4\u8f49\u63db","sk_elf_release":"\u91cb\u653e\u5143\u7d20","sk_elf_groundtrap":"\u5730\u9762\u969c\u7919","sk_elf_worldtree":"\u4e16\u754c\u6a39\u7684\u547c\u559a","sk_elf_watervital":"\u6c34\u4e4b\u5143\u6c23","sk_elf_summon":"\u53ec\u559a\u5c6c\u6027\u7cbe\u9748","sk_elf_dancefire":"\u821e\u8e8d\u4e4b\u706b","sk_elf_stormeye":"\u66b4\u98a8\u4e4b\u773c","sk_elf_earthbless":"\u5927\u5730\u7684\u795d\u798f","sk_elf_waterguard":"\u6c34\u4e4b\u9632\u8b77","sk_elf_windshot":"\u98a8\u4e4b\u795e\u5c04","sk_cls_eledown":"\u5f31\u5316\u5c6c\u6027","sk_cls_firebreath":"\u70c8\u708e\u6c23\u606f","sk_elf_magicerase":"\u9b54\u6cd5\u6d88\u9664","sk_elf_lifebless":"\u751f\u547d\u7684\u795d\u798f","sk_elf_muddywater":"\u6c61\u6fc1\u4e4b\u6c34","sk_elf_spiritstun":"\u7cbe\u9748\u4e4b\u6688","sk_elf_summon2":"\u53ec\u559a\u5f37\u529b\u5c6c\u6027\u7cbe\u9748","sk_elf_blazewpn":"\u70c8\u708e\u6b66\u5668","sk_elf_stormshot":"\u66b4\u98a8\u795e\u5c04","sk_elf_steelguard":"\u92fc\u9435\u9632\u8b77","sk_elf_ironmorale":"\u92fc\u9435\u58eb\u6c23","sk_elf_attrfire":"\u5c6c\u6027\u4e4b\u706b","sk_cls_windshackle":"\u98a8\u4e4b\u67b7\u9396","sk_elf_seal":"\u5c01\u5370\u7981\u5730","sk_elf_mirror":"\u93e1\u53cd\u5c04","sk_dark_burn":"\u71c3\u71d2\u9b25\u5fd7","sk_dark_crit":"\u6703\u5fc3\u4e00\u64ca","sk_dark_armorbreak":"\u7834\u58de\u76d4\u7532","sk_dark_poison":"\u9644\u52a0\u5287\u6bd2","sk_dark_erup":"\u8ff4\u907f\u63d0\u5347","sk_dark_double":"\u96d9\u91cd\u7834\u58de","sk_dark_str":"\u529b\u91cf\u63d0\u5347","sk_dark_mrup":"\u5f71\u4e4b\u9632\u8b77","sk_dark_dex":"\u654f\u6377\u63d0\u5347","sk_dark_fang":"\u6697\u5f71\u4e4b\u7259","sk_dark_walkhaste":"\u884c\u8d70\u52a0\u901f","sk_cls_darkblind":"\u6697\u9ed1\u76f2\u5492","sk_dark_refine":"\u63d0\u7149\u9b54\u77f3","sk_dark_poisonres":"\u6bd2\u6027\u62b5\u6297","sk_dark_dodge":"\u6697\u5f71\u9583\u907f","sk_dark_shadowstun":"\u6697\u5f71\u885d\u64ca","sk_royal_precise":"\u7cbe\u6e96\u76ee\u6a19","sk_royal_callally":"\u547c\u559a\u76df\u53cb","sk_royal_burnweapon":"\u707c\u71b1\u6b66\u5668","sk_cls_cover":"\u63f4\u8b77\u76df\u53cb","sk_royal_shield":"\u9583\u4eae\u4e4b\u76fe","sk_royal_bravewill":"\u52c7\u731b\u610f\u5fd7","sk_royal_kingguard":"\u738b\u8005\u52a0\u8b77","sk_cls_inspire":"\u6fc0\u52f5\u58eb\u6c23","sk_cls_impact":"\u885d\u64ca\u58eb\u6c23","sk_warrior_throwaxe":"\u6230\u65a7\u6295\u64f2","sk_warrior_roar":"\u5486\u54ee\uff08\u6230\u58eb\uff09","sk_warrior_crush":"\u7c89\u788e\uff08\u6230\u58eb\uff09","sk_warrior_armorbody":"\u8b77\u7532\u8eab\u8ec0","sk_warrior_berserk":"\u72c2\u66b4","sk_warrior_titan_rock":"\u6cf0\u5766\uff1a\u5ca9\u77f3","sk_warrior_titan_magic":"\u6cf0\u5766\uff1a\u9b54\u6cd5","sk_warrior_titan_bullet":"\u6cf0\u5766\uff1a\u5b50\u5f48","sk_warrior_outlaw":"\u4ea1\u547d\u4e4b\u5f92\uff08\u6230\u58eb\uff09","sk_warrior_endurance":"\u9ad4\u80fd\u5f37\u5316\uff08\u6230\u58eb\uff09","sk_illu_confuse":"\u6df7\u4e82","sk_illu_crush":"\u7c89\u788e\u80fd\u91cf","sk_illu_fantasy":"\u5e7b\u60f3","sk_illu_ogre":"\u5e7b\u89ba\uff1a\u6b50\u5409","sk_illu_lich":"\u5e7b\u89ba\uff1a\u5deb\u5996","sk_illu_golem":"\u5e7b\u89ba\uff1a\u947d\u77f3\u9ad8\u5d19","sk_illu_mirror":"\u93e1\u50cf","sk_illu_focus":"\u5c08\u6ce8","sk_illu_endure":"\u8010\u529b","sk_cls_wpnbreak":"\u6b66\u5668\u7834\u58de\u8005","sk_illu_mindbreak":"\u5fc3\u9748\u7834\u58de","sk_illu_skullbreak":"\u9ab7\u9acf\u6bc0\u58de","sk_illu_cube_burn":"\u7acb\u65b9\uff1a\u71c3\u71d2","sk_illu_cube_quake":"\u7acb\u65b9\uff1a\u5730\u88c2","sk_illu_cube_shock":"\u7acb\u65b9\uff1a\u885d\u64ca","sk_illu_pain":"\u75bc\u75db\u7684\u6b61\u6109","sk_illu_insight":"\u6d1e\u5bdf","sk_illu_avatar":"\u5e7b\u89ba\uff1a\u5316\u8eab","sk_illu_panic":"\u6050\u614c","sk_illu_cube_harmony":"\u7acb\u65b9\uff1a\u548c\u8ae7","sk_dragon_lavaspit":"\u5ca9\u6f3f\u5674\u5410","sk_dragon_slaughter":"\u5c60\u5bb0\u8005","sk_dragon_lavabolt":"\u5ca9\u6f3f\u4e4b\u7bad","sk_dragon_deathlightning":"\u596a\u547d\u4e4b\u96f7","sk_dragon_awaken_antares":"\u89ba\u9192\uff1a\u5b89\u5854\u745e\u65af","sk_dragon_awaken_falion":"\u89ba\u9192\uff1a\u6cd5\u5229\u6602","sk_dragon_awaken_baraka":"\u89ba\u9192\uff1a\u5df4\u62c9\u5361\u65af","sk_dragon_deadlybody":"\u81f4\u547d\u8eab\u8ec0","sk_dragon_armor":"\u9f8d\u4e4b\u8b77\u93a7","sk_dragon_bloodlust":"\u8840\u4e4b\u6e34\u671b","sk_cls_shockskin":"\u885d\u64ca\u4e4b\u819a","sk_cls_icebreath":"\u5bd2\u51b0\u5674\u5410","sk_dragon_guardbreak":"\u8b77\u885b\u6bc0\u6ec5","sk_dragon_terror":"\u6050\u61fc\u7121\u52a9","sk_dragon_reaper":"\u9a5a\u609a\u6b7b\u795e","sk_dragon_flameslash":"\u71c3\u71d2\u64ca\u780d","sk_aw_thunder_mark":"\u9583\u96f7\u6a19\u8a18","sk_aw_thunder_mastery":"\u6b66\u5668\u7cbe\u901a","sk_aw_thunder_bolt":"\u843d\u96f7","sk_aw_thunder_arrow":"\u96f7\u96fb\u7bad","sk_aw_thunder_plasma":"\u7b49\u96e2\u5b50\u9ad4\u63a8\u9032\u5668","sk_aw_thunder_stun":"\u96f7\u96fb\u660f\u8ff7","sk_aw_thunder_static":"\u975c\u614b\u5834","sk_aw_thunder_strike":"\u9583\u96fb\u653b\u64ca","sk_aw_thunder_crit":"\u9583\u96fb\u7206\u64ca","sk_aw_thunder_armorhp":"\u96f7\u9706\u76d4\u7532","sk_aw_thunder_chain":"\u9396\u93c8\u9583\u5149","sk_aw_thunder_potential":"\u96fb\u4f4d","sk_aw_thunder_armor":"\u96f7\u96fb\u93a7\u7532","sk_aw_thunder_flash":"\u96f7\u96fb\u4e00\u9583","sk_aw_thunder_overload":"\u8d85\u8f09\u5145\u80fd","sk_aw_thunder_guard":"\u96f7\u9706\u9632\u8b77","sk_aw_thunder_mark2":"\u96f7\u9706\u6a19\u8a18\uff08\u795e\u79d8\uff09","sk_aw_thunder_bolt2":"\u843d\u96f7\uff08\u795e\u79d8\uff09","sk_aw_thunder_chain2":"\u9396\u93c8\u9583\u5149\uff08\u795e\u79d8\uff09","sk_aw_thunder_plasma2":"\u7b49\u96e2\u5b50\u96fb\u5834","sk_aw_thunder_valkyrie":"\u5973\u6b66\u795e","sk_aw_thunder_flash2":"\u96f7\u96fb\u4e00\u9583\uff08\u795e\u79d8\uff09","sk_aw_thunder_overload2":"\u8d85\u8f09\u5145\u80fd\uff08\u795e\u79d8\uff09","sk_aw_thunder_tempest":"\u66b4\u98a8\u96e8","sk_aw_thunder_ragnarok":"\u8af8\u795e\u9ec3\u660f","sk_aw_darkknight_sword":"\u6697\u9ed1\u4e4b\u528d","sk_aw_darkknight_impact":"\u6697\u9ed1\u885d\u64ca","sk_aw_darkknight_fatal":"\u6697\u9ed1\u81f4\u547d","sk_aw_darkknight_stun":"\u6697\u9ed1\u4e4b\u6688","sk_aw_darkknight_guard":"\u9ed1\u6697\u5b88\u8b77","sk_aw_darkknight_soul":"\u6697\u9ed1\u4e4b\u9b42","sk_aw_darkknight_revenge":"\u6697\u9ed1\u5fa9\u4ec7","sk_aw_darkknight_dk":"\u9ed1\u6697\u9a0e\u58eb","sk_aw_darkknight_body":"\u6697\u9ed1\u9632\u8b77","sk_aw_darkknight_mirror":"\u9ed1\u6697\u4e4b\u93e1","sk_aw_darkknight_barrier":"\u5fa9\u4ec7\u5c4f\u969c","sk_aw_darkknight_eye":"\u6697\u9ed1\u4e4b\u773c","sk_aw_darkknight_hand":"\u9ed1\u624b","sk_aw_darkknight_nether":"\u5e7d\u51a5\u9632\u8b77","sk_aw_darkknight_soul2":"\u6697\u9ed1\u4e4b\u9b42\uff08\u5fa9\u4ec7\u8005\uff09","sk_aw_darkknight_mimic":"\u8b8a\u5f62\u602a\u738b","sk_aw_darkknight_stun2":"\u6697\u9ed1\u4e4b\u6688\uff08\u5fa9\u4ec7\u8005\uff09","sk_aw_darkknight_illusion":"\u5e7b\u89ba","sk_aw_darkknight_calypso":"\u5361\u5442\u666e\u7d22","sk_aw_darkknight_myth_barrier":"\u5fa9\u4ec7\u5c4f\u969c\uff08\u9ed1\u9b54\u738b\uff09","sk_aw_darkknight_dk2":"\u9ed1\u6697\u9a0e\u58eb\uff08\u5fa9\u4ec7\u8005\uff09","sk_aw_paladin_raid":"\u795e\u8056\u72c2\u8972","sk_aw_paladin_ench1":"\u9644\u9b54\u6b66\u5668\uff1a\u72c2\u8972 Lv1","sk_aw_paladin_chaos1":"\u9644\u9b54\u6b66\u5668\uff1a\u6df7\u4e82 Lv1","sk_aw_paladin_brave":"\u795e\u8056\u52c7\u731b","sk_aw_paladin_master":"\u795e\u8056\u528d\u4e4b\u7cbe\u901a","sk_aw_paladin_storm":"\u795e\u8056\u98a8\u66b4","sk_aw_paladin_stun":"\u795e\u8056\u885d\u6688","sk_aw_paladin_judge":"\u5be9\u5224","sk_aw_paladin_pray":"\u795e\u8056\u795d\u79b1","sk_aw_paladin_defense":"\u795e\u8056\u9632\u79a6","sk_aw_paladin_bless":"\u795e\u8056\u795d\u798f","sk_aw_paladin_recover":"\u795e\u8056\u56de\u5fa9","sk_aw_paladin_unity":"\u5718\u7d50","sk_aw_paladin_protect":"\u795e\u8056\u4fdd\u8b77","sk_aw_paladin_grace":"\u795e\u8056\u6069\u5178","sk_aw_paladin_cross":"\u795e\u8056\u5341\u5b57\u67b6","sk_aw_paladin_stun2":"\u7d55\u4e16\u885d\u6688","sk_aw_paladin_raid2":"\u795e\u8056\u72c2\u8972\uff08\u9810\u8a00\uff09","sk_aw_paladin_stun3":"\u795e\u8056\u885d\u6688\uff08\u9810\u8a00\uff09","sk_aw_paladin_chaser":"\u795e\u8056\u8ffd\u8d95\u8005","sk_aw_paladin_ench3":"\u9644\u9b54\u6b66\u5668\uff1a\u72c2\u8972 Lv3","sk_aw_paladin_sanction":"\u795e\u8056\u5236\u88c1","sk_aw_paladin_avatar":"\u5316\u8eab","sk_aw_paladin_recover2":"\u795e\u8056\u56de\u5fa9\uff08\u9810\u8a00\uff09","sk_aw_runeblade_master":"\u7b26\u77f3\u7cbe\u901a","sk_aw_runeblade_speed":"\u4ee5\u592a\u63a8\u9032","sk_aw_runeblade_life":"\u4ee5\u592a\u9632\u79a6","sk_aw_runeblade_weapon":"\u4ee5\u592a\u6b66\u5668","sk_aw_runeblade_phalanx":"\u65b9\u9663","sk_aw_runeblade_strike":"\u7b26\u77f3\u6253\u64ca","sk_aw_runeblade_burst":"\u7b26\u77f3\u7206\u88c2","sk_aw_runeblade_cycle":"\u751f\u547d\u671f","sk_aw_runeblade_stun":"\u7b26\u77f3\u660f\u8ff7","sk_aw_runeblade_armor":"\u4ee5\u592a\u76d4\u7532","sk_aw_runeblade_sand":"\u6c99\u5b50\u98a8\u66b4","sk_aw_runeblade_sonic":"\u8072\u6ce2\u5200\u5203","sk_aw_runeblade_illusion":"\u5e7b\u89ba\u53cd\u64ca","sk_aw_runeblade_super":"\u8d85\u7d1a\u8072\u6ce2","sk_aw_runeblade_trinity":"\u4e09\u4f4d\u4e00\u9ad4","sk_aw_runeblade_weapon2":"\u4ee5\u592a\u6b66\u5668\uff08\u738b\u724c\uff09","sk_aw_runeblade_fly":"\u98db\u528d","sk_aw_runeblade_flow":"\u751f\u547d\u6d41","sk_aw_runeblade_burst2":"\u7b26\u77f3\u7206\u88c2\uff08\u738b\u724c\uff09","sk_aw_runeblade_master2":"\u7b26\u77f3\u7cbe\u901a\uff08\u50b3\u8aaa\uff09","sk_aw_runeblade_dance":"\u5200\u528d\u98db\u821e","sk_aw_runeblade_myth_strike":"\u7b26\u77f3\u6253\u64ca\uff08\u795e\u8a71\uff09","sk_aw_runeblade_phalanx2":"\u65b9\u9663\uff08\u738b\u724c\uff09","sk_aw_runeblade_illusion2":"\u5e7b\u89ba\u53cd\u64ca\uff08\u50b3\u8aaa\uff09","sk_aw_berserker_crush":"\u7c89\u788e\uff08\u72c2\u6230\u58eb\uff09","sk_aw_berserker_roar":"\u5486\u54ee\uff08\u72c2\u6230\u58eb\uff09","sk_aw_berserker_body":"\u9ad4\u80fd\u5f37\u5316\uff08\u72c2\u6230\u58eb\uff09","sk_aw_berserker_speed":"\u901f\u5ea6\u63d0\u5347","sk_aw_berserker_warrior":"\u6230\u58eb","sk_aw_berserker_blood":"\u529b\u91cf\u4e4b\u8840","sk_aw_berserker_guard":"\u93a7\u7532\u5b88\u885b","sk_aw_berserker_pressure":"\u58d3\u529b","sk_aw_berserker_arrow":"\u7bad\u77e2\u9632\u8b77","sk_aw_berserker_slayer":"\u5c60\u622e\u8005","sk_aw_berserker_potion":"\u96d9\u91cd\u85e5\u6c34","sk_aw_berserker_heavy":"\u6cf0\u5766\uff1a\u91cd\u64ca","sk_aw_berserker_limit":"\u529b\u91cf\u7a81\u7834","sk_aw_berserker_bind":"\u62d8\u675f\u79fb\u52d5","sk_aw_berserker_axes":"\u5370\u5730\u5b89\u6230\u65a7","sk_aw_berserker_body2":"\u9ad4\u80fd\u5f37\u5316\uff08\u4e0a\u5347\uff09","sk_aw_berserker_outlaw":"\u4ea1\u547d\u4e4b\u5f92\uff08\u72c2\u6230\u58eb\uff09","sk_aw_berserker_crisis":"\u6cf0\u5766\uff1a\u5371\u6025","sk_aw_berserker_gaia":"\u84cb\u4e9e","sk_aw_berserker_heart":"\u71c3\u71d2\u4e4b\u5fc3","sk_aw_berserker_titanstun":"\u6cf0\u5766\u4e4b\u6688","sk_aw_berserker_golden":"\u9ec3\u91d1\u76d4\u7532"},"weapon":{"melee":["afk_awq_wpn_berserker","afk_awq_wpn_darkknight","afk_awq_wpn_paladin","afk_awq_wpn_runeblade","afk_awq_wpn_thunder","afk_kuze_dagger","afk_lion_axe","afk_lion_dual","afk_lion_sword","afk_lion_wand","afk_qw40_dark","afk_qw40_dragon","afk_qw40_illusion","afk_qw40_knight","afk_qw40_mage","afk_qw40_royal","afk_qw40_warrior","afk_qw60_dark","afk_qw60_dragon","afk_qw60_illusion","afk_qw60_knight","afk_qw60_mage","afk_qw60_royal","afk_qw60_warrior","jq_weak_ttmi_10518","jq_weak_ttmi_10944","jq_weak_ttmi_11481","jq_weak_ttmi_11483","jq_weak_ttmi_11485","jq_weak_ttmi_11498","jq_weak_ttmi_11500","jq_weak_ttmi_11718","jq_weak_ttmi_12928","jq_weak_ttmi_13863","jq_weak_ttmi_13865","jq_weak_ttmi_14474","jq_weak_ttmi_14550","jq_weak_ttmi_14716","jq_weak_ttmi_14802","relic_amp_staff","relic_ancient_spider_claw","relic_ant_pincer","relic_apprentice_wand","relic_armor_spareblade","relic_aruba_haste","relic_ash_fist","relic_ashwarrior_flamesword","relic_axetaurus_brutalaxe","relic_beheading_scythe","relic_beholder_gaze","relic_bk_lance","relic_blacktiger_whip","relic_blood_ritual_dagger","relic_bloodknight_dual","relic_cerberus_pin","relic_cerberus_wand","relic_cockatrice_gaze","relic_cold_blueflame","relic_crab_claw","relic_croc_fang","relic_croc_soul","relic_crusher_hammer","relic_dark_metal_club","relic_darkelf_chainsword","relic_darkelf_grindblade","relic_darkscorpion_pincers","relic_darkthief_claw","relic_deadgeneral_greatsword","relic_doberman_fang","relic_dream_flamesoul","relic_dream_mushroom_soul","relic_earthshatter_sword","relic_elastic_rib","relic_elder_thunder","relic_elmo_spear","relic_elmore_greatsword","relic_eto_wand","relic_eto_whip","relic_evillizard_eye","relic_executor_axe","relic_executor_skewer","relic_fearless_charge","relic_fighter_axe","relic_fireking_blast","relic_flame_dk_sword","relic_forgotten_spear","relic_frostdeath_breath","relic_gale_fistblade","relic_ghoul_fang","relic_giant_throwstone","relic_giant_toothpick","relic_gladiator_scimitar","relic_goblin_blade","relic_golem_fist","relic_gremlin_club","relic_griffin_claw","relic_guard_pike","relic_guard_spear","relic_guardian_greatsword","relic_harvey_claw","relic_healer_wand","relic_hellfire_hammer","relic_hobgoblin_grinder","relic_husky_bone","relic_icefield_pick","relic_icestone_maul","relic_kaira_fang","relic_killerbee_sting","relic_lava_fists","relic_lava_nozzle","relic_lightbeam_wand","relic_lizard_tongue","relic_lizardman_cleaver","relic_mage_dagger","relic_mageblade_knife","relic_mandra_spirit","relic_maze_demon_glare","relic_medusa_stinger","relic_mini_darkelf","relic_minotaur_flail","relic_monkey_staff","relic_morph_blade","relic_mud_idol","relic_mutant_lamia_scale","relic_ocean_orb","relic_ogi_greataxe","relic_ohm_maul","relic_orc_butcher","relic_orc_cleaver","relic_orc_nail","relic_orc_pole","relic_pan_staff","relic_parrot_beak","relic_pirate_dual","relic_pirate_scimitar","relic_ratman_skewer","relic_reaper_scythe","relic_rockmage_secret","relic_scorch_greatsword","relic_scorpion_sting","relic_serpent_fang","relic_serrated_fangs","relic_shadow_stinger","relic_shark_teeth","relic_silent_venom","relic_ska_soul","relic_soulreaper_dual","relic_sparta_grudge","relic_sparto_shard","relic_spider_claw","relic_sr_kama_blade","relic_sr_kettle_maul","relic_sr_kyuubi_wand","relic_sr_nue_tail","relic_sr_ushioni_horn","relic_starfish_arm","relic_steelmonk_staff","relic_strong_femur","relic_succubus_wand","relic_summoner_whip","relic_teo_hammer","relic_thorn_needle","relic_true_dragonslayer","relic_unsealed_baphomet_wand","relic_venom_fang","relic_veteran_greatsword","relic_warlock_grimoire","relic_warrior_blackblade","relic_water_orb","relic_waterking_caress","relic_weathered_obelisk","relic_werewolf_mace","relic_windking_roar","relic_wing_chaos_blades","relic_wisp_remnant","relic_zombie_shin","ttmi_10277","ttmi_10278","ttmi_10279","ttmi_10280","ttmi_10282","ttmi_10283","ttmi_10284","ttmi_10483","ttmi_10488","ttmi_10489","ttmi_10490","ttmi_10492","ttmi_10496","ttmi_10518","ttmi_10638","ttmi_10640","ttmi_10641","ttmi_10767","ttmi_10768","ttmi_10770","ttmi_10771","ttmi_10944","ttmi_10947","ttmi_11481","ttmi_11483","ttmi_11484","ttmi_11485","ttmi_11497","ttmi_11498","ttmi_11499","ttmi_11500","ttmi_11718","ttmi_11719","ttmi_11720","ttmi_11721","ttmi_11722","ttmi_11820","ttmi_11825","ttmi_11898","ttmi_12911","ttmi_12922","ttmi_12923","ttmi_12925","ttmi_12926","ttmi_12927","ttmi_12928","ttmi_12941","ttmi_1315","ttmi_13186","ttmi_13187","ttmi_13188","ttmi_13191","ttmi_13192","ttmi_13426","ttmi_13427","ttmi_13429","ttmi_13430","ttmi_13431","ttmi_13432","ttmi_13630","ttmi_13709","ttmi_13711","ttmi_13713","ttmi_13727","ttmi_13859","ttmi_13863","ttmi_13865","ttmi_13867","ttmi_14080","ttmi_14081","ttmi_14083","ttmi_14084","ttmi_14474","ttmi_14477","ttmi_14547","ttmi_14549","ttmi_14550","ttmi_14551","ttmi_14552","ttmi_14553","ttmi_14560","ttmi_14569","ttmi_14571","ttmi_14713","ttmi_14716","ttmi_14802","ttmi_1481","ttmi_1487","ttmi_1526","ttmi_1553","ttmi_1562","ttmi_1616","ttmi_1619","ttmi_1623","ttmi_1626","ttmi_1676","ttmi_1689","ttmi_1763","ttmi_1769","ttmi_1814","ttmi_1884","ttmi_1888","ttmi_1900","ttmi_4279","ttmi_5045","ttmi_5046","ttmi_5084","ttmi_5085","ttmi_5086","ttmi_5087","ttmi_5088","ttmi_5089","ttmi_5090","ttmi_5091","ttmi_5096","ttmi_5109","ttmi_5410","ttmi_5413","ttmi_7149","ttmi_9050","ttmi_9077","ttmi_9081","ttmi_9082","ttmi_9083","ttmi_9085","ttmi_9086","ttmi_9087","ttmi_9521","ttmi_9522","ttmi_9523","ttmi_9525","ttmi_9526","ttmi_9675","ttmi_9677","ttmi_9678","ttmi_9679","ttmi_9680","ttmi_9704","ttmi_9705","ttmi_9707","ttmi_9708","ttmi_9826","ttmi_9827","ttmi_9830","ttmi_9942","ttmi_9943","ttmi_9945","ttmi_9946","wpn_1","wpn_10","wpn_11","wpn_12","wpn_13","wpn_14","wpn_15","wpn_16","wpn_17","wpn_18","wpn_19","wpn_2","wpn_20","wpn_21","wpn_23","wpn_24","wpn_25","wpn_26","wpn_27","wpn_28","wpn_2hsword","wpn_33","wpn_34","wpn_35","wpn_36","wpn_37","wpn_38","wpn_39","wpn_4","wpn_40","wpn_41","wpn_6","wpn_7","wpn_9","wpn_abyss_dualblade","wpn_aden_axe","wpn_aden_dual","wpn_aden_sword","wpn_aden_wand","wpn_alien","wpn_ancient_axe","wpn_ancient_darkelf_sword","wpn_ancient_spear","wpn_angel_wand","wpn_assassin_mark","wpn_baless","wpn_baphomet_wand","wpn_baranka_claw","wpn_baranka_steelclaw","wpn_battleaxe","wpn_beastking_claw","wpn_berserker","wpn_blackflame_sword","wpn_blood_2hsword","wpn_chain_annihilator","wpn_chain_bloodthirst","wpn_chain_destroyer","wpn_chain_frost","wpn_chain_resonance","wpn_chaos_thorn","wpn_claw_abyss","wpn_claw_bronze","wpn_claw_damascus","wpn_claw_dark","wpn_claw_destroy","wpn_claw_gloom","wpn_claw_shadow","wpn_claw_silver","wpn_claw_steel","wpn_crimson_spear","wpn_crystal_dagger","wpn_crystalwand","wpn_cursed_emperor_blade","wpn_dagger1","wpn_dagger2","wpn_dagger_rasta","wpn_damascus","wpn_dark_crystalball","wpn_dark_sword","wpn_darkmage_wand","wpn_death_finger","wpn_demon_axe","wpn_demon_axehead","wpn_demon_chain_hidden","wpn_demon_claw","wpn_demon_claw_hidden","wpn_demon_dual","wpn_demon_qigu_hidden","wpn_demon_scythe","wpn_demon_sword","wpn_demon_sword_hidden","wpn_demon_wand_hidden","wpn_demonking_2hsword","wpn_demonking_dual","wpn_demonking_spear","wpn_demonking_wand","wpn_dk_flameblade","wpn_dragon_2h","wpn_dragonslayer","wpn_dual_abyss","wpn_dual_bronze","wpn_dual_damascus","wpn_dual_dark","wpn_dual_destroy","wpn_dual_gloom","wpn_dual_rasta","wpn_dual_shadow","wpn_dual_silver","wpn_dual_spike","wpn_dual_steel","wpn_elfsword","wpn_emperor_blade","wpn_eva_scold","wpn_frost_spear","wpn_giant_axehead","wpn_giantaxe","wpn_giltas_sword","wpn_giltas_wand","wpn_glory_sword","wpn_golden_scepter","wpn_greatsword","wpn_halberd","wpn_hate_claw","wpn_holycrystal_wand","wpn_icequeen_wand","wpn_illu_wand","wpn_invader","wpn_iron_axehead","wpn_katana","wpn_kukulkan_spear","wpn_kurt_sword","wpn_laia_wand","wpn_longsword","wpn_mailbreaker","wpn_manadagger","wpn_manawand","wpn_mapler_punish","wpn_master_axe","wpn_mithril_dagger","wpn_oakwand","wpn_official_2h","wpn_official_blade","wpn_old_greatsword","wpn_old_sword","wpn_onmyoji_fan","wpn_ori_dagger","wpn_osis_hammer","wpn_pagrio_wrath","wpn_pirate_cutlass","wpn_pirate_dagger","wpn_pirate_shortblade","wpn_powerless_baless","wpn_powerless_baphomet","wpn_priest_wand","wpn_qigu_frost","wpn_qigu_meditate","wpn_qigu_obsidian","wpn_qigu_resonance","wpn_qigu_sapphire","wpn_rapier","wpn_red_crystalwand","wpn_redflame_sword","wpn_redknight","wpn_redshadow_dual","wpn_rond_dual","wpn_saga_dark","wpn_saga_dragon","wpn_saga_illusion","wpn_saga_knight","wpn_saga_mage","wpn_saga_royal","wpn_saga_warrior","wpn_scimitar","wpn_shortsword","wpn_silveraxe","wpn_silversword","wpn_siruge","wpn_small_katana","wpn_spear_rasta","wpn_steel_manawand_blue","wpn_steel_manawand_red","wpn_strwand","wpn_sword_rasta","wpn_taurus_axe","wpn_thebes_2hsword","wpn_thebes_dual","wpn_thebes_wand","wpn_thor_hammer","wpn_thunder_sword","wpn_uncursed_emperor_blade","wpn_vander_sword","wpn_vengeance","wpn_wand_rasta","wpn_warrior_trial_axe","wpn_windblade_dagger","wpn_witchwand"],"ranged":["afk_lion_bow","afk_qw40_elf","afk_qw60_elf","jq_weak_ttmi_10519","relic_avenger_crossbow","relic_bone_bow","relic_corpse_needle","relic_earthking_resist","relic_forgotten_sniperbow","relic_giantant_antenna","relic_jack_sling","relic_modded_crossbow","relic_orcarcher_bow","relic_sharpshooter_bow","relic_sr_tengu_fan","relic_watersprite_string","relic_whirlwind_xbow","relic_yuka_blowdart","ttmi_10281","ttmi_10491","ttmi_10498","ttmi_10519","ttmi_10579","ttmi_10581","ttmi_10639","ttmi_10769","ttmi_10946","ttmi_11122","ttmi_11514","ttmi_11644","ttmi_11723","ttmi_12924","ttmi_13189","ttmi_13428","ttmi_14082","ttmi_1414","ttmi_14314","ttmi_14315","ttmi_1454","ttmi_14548","ttmi_1636","ttmi_1640","ttmi_1643","ttmi_1647","ttmi_1649","ttmi_5412","ttmi_9051","ttmi_9088","ttmi_9524","ttmi_9676","ttmi_9706","ttmi_9825","ttmi_9944","wpn_29","wpn_3","wpn_31","wpn_32","wpn_8","wpn_aden_bow","wpn_ancient_elf_xbow","wpn_bow_rasta","wpn_crimson_xbow","wpn_demon_bow_hidden","wpn_demon_xbow","wpn_demonking_bow","wpn_elfbow","wpn_flaming_angel","wpn_kukulkan_gauntlet","wpn_old_xbow","wpn_redflame_bow","wpn_rotten_longbow","wpn_saga_elf","wpn_shaha_bow","wpn_shortbow","wpn_silent_crossbow","wpn_thebes_bow","wpn_xbow_abyss","wpn_xbow_dark","wpn_xbow_gloom","wpn_xbow_heavy_rasta","wpn_xbow_rasta"]}};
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
 if(!v||v.uid==null||v.uid===''||typeof v.id!=='string'||!v.id||typeof v.cls!=='string'||!(v.grade>=0&&v.grade<T.count.length&&v.grade%1===0))throw Error('\u8a5e\u7db4\u8f38\u5165\u4e0d\u5b8c\u6574');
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
  if(l[0].indexOf('skill:')===0)return {name:'\u6280\u80fd\u589e\u5f37',text:T.names[l[0].slice(6)]+' +'+l[1]+' \u7d1a',value:l[1]};
  var strong=T.strong.indexOf(v.grade)>=0,value;
  if(l[0].indexOf('tag:')===0){
   var g=T.tags.filter(function(x){return x.k===l[0].split(':')[1]})[0],t=g.kinds.filter(function(x){return x[0]===l[0]})[0][1];
   value=strong&&g.strong?round(l[1]*T.boost):l[1];
   return {name:'\u6a19\u7c64',text:one(typeof t==='string'?t.replace('X',Math.round(value*100)/100).replace('Y',value):t[value]),value:value};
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
 const LADDER=['\u767d','\u7da0','\u85cd','\u7d2b','\u91d1','\u7d05','\u6697\u7d05','\u6697\u91d1','\u9ed1\u7d05','\u9ed1\u91d1','\u51cc\u5f69','\u795e\u8a71','\u552f\u4e00'];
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
 const texts=it=>lines(it).map(l=>l.text.replace('\uff08\u81ea\u7531\u6a21\u5f0f\u7121\u6548\uff09',''));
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
 const say=(it,g)=>{if(g<4||typeof state!=='undefined'&&state.ff)return;try{logSys('<span style="color:'+COLOR[g]+';font-weight:700">\u7372\u5f97'+LADDER[g]+'\u8272\u54c1\u968e\uff1a'+W.getItemFullName(it)+'</span>');}catch(e){}};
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
 const JOBS=['royal','knight','mage','elf','dark','illusion','dragon','warrior','berserker','thunder','paladin','darkknight','runeblade'];   
 
 const NOHOST={8:'summon_cloth',256:'boss_gorun boss_spartoi boss_gate boss_giantking boss_armor37 fill_m07 fill_m32 fill_m52 fill_m61 fill_b03 fill_b06 fill_b28 fill_b62 fill_b70 echo_flame_avatar echo_iv_imp',512:'boss_saka boss_ronin boss_reaper boss_necro fill_m04 fill_m20 fill_m24 fill_m55 fill_b07 fill_b36 fill_b56 fill_b77 fill_b78 r126_036 r126_050 r126_061',2048:'boss_skelwar fill_m25 fill_m43 fill_b17 fill_b22 fill_b42 fill_b66 fill_b75 echo_giant_ancient echo_nm_034 echo_de_elder_taimas r126_015 r126_040 r126_065 r126_102',2560:'echo_de_elder_andis echo_sanct_giltas',3840:'echo_ant_earth_wild_dragon',4608:'echo_sanct_cursed_knight echo_iv_deathsword',6656:'echo_iv_hatin echo_pride_vander_mob echo_pride_vander_boss true_dk_flameblade',6912:'echo_ant_giant_white echo_tomb_guardian echo_tomb_guardian_giant',7424:'echo_iv_flameslave echo_flameshadow_guard_baphomet echo_de_king_heruby',7936:'echo_pride_small_phantom'},off=new Map();for(const k in NOHOST)for(const r of NOHOST[k].split(' '))off.set('relic_'+r,+k);
 function jobFor(id,cls){const d=DB.items[baseOf(id)],can=d?JOBS.filter((j,i)=>!((off.get(baseOf(id))||0)&1<<i)&&(W.AfkAwakenAllows?W.AfkAwakenAllows(baseOf(id),j,reqAllowsClass):reqAllowsClass(d,j))):[];return can.length&&!can.includes(cls)?can[0]:JOBS.includes(cls)?cls:'';}
 const jobless=it=>!!(it&&it.gd&&it.gd.m==='own'&&!it.gd.c&&honest(it));
 const need=it=>bare(it)||jobless(it);
 function dress(it,cls){const c=jobFor(it.id,cls);if(!c)return false;const g=red(it),r={g,m:'own',t:0,u:String(it.uid),i:baseOf(it.id),c,v:VER,s:''};it.reGrade=g;r.s=seal(it,r);it.gd=r;return true;}
 function dressAll(p){
  if(!p||p.classicMode)return 0;let n=0;const add=[];
  if(!jobFor('',p.cls))return 0;
  for(const it of p.inv||[])if(need(it)){for(let k=Math.floor(N(it.cnt)||1);k>1;k--){const x=JSON.parse(JSON.stringify(it));x.uid=uid();x.cnt=1;dress(x,p.cls);add.push(x);n++;}it.cnt=1;dress(it,p.cls);n++;}
  if(add.length)p.inv.push(...add);
  for(const who of [p,...(p.allies||[])])for(const it of Object.values(who&&who.eq||{}))if(need(it)&&!(N(it.cnt)>1)&&dress(it,who.cls))n++;
  if(n)try{resetCatchupGainItemIndex();}catch(e){}
  return n;
 }
 setInterval(()=>{try{if(typeof state!=='undefined'&&state.running&&!state.ff&&!(W.__afkOfflineNow&&W.__afkOfflineNow())&&dressAll(P()))renderTabs(true);}catch(e){console.warn('[gear-grade]',e);}},1500);
 {const o=W.itemSig,f=function(it){return o.apply(this,arguments)+sig(it);};Object.keys(o).forEach(k=>{f[k]=o[k];});W.itemSig=f;glob('itemSig');}
 
 
 
 const show=it=>honest(it);
 {const o=W.getItemFullName;W.getItemFullName=function(it){const r=o.apply(this,arguments);if(!show(it))return r;const g=of(it);return '<span class="gear-grade" style="color:'+COLOR[g]+'"><i>\u3010</i>'+LADDER[g]+'<i>\u3011</i></span>'+r;};Object.keys(o).forEach(k=>{W.getItemFullName[k]=o[k];});glob('getItemFullName');}
 function describe(it){
  if(!show(it))return '';const g=of(it);
  return '<span style="color:'+COLOR[g]+';font-weight:700">\u54c1\u968e\uff1a'+LADDER[g]+'</span><br>'+texts(it).map(t=>'<span style="color:#fcd34d">\u30fb'+t+'</span><br>').join('')+'<span style="color:#94a3b8">\u8a5e\u7db4\u80fd\u529b\u5c07\u5728\u8aa1\u547d\u7248\u751f\u6548</span><br>';
 }
 if(typeof W.buildItemDescHTML==='function'){const o=W.buildItemDescHTML,f=function(it){const r=o.apply(this,arguments);let h='';try{h=describe(it);}catch(e){}return h+r;};Object.keys(o).forEach(k=>{f[k]=o[k];});W.buildItemDescHTML=f;glob('buildItemDescHTML');}
 
 function tidy(){const p=P();if(!p||!p.junkPrefs)return;const live=new Set((p.inv||[]).filter(graded).map(x=>String(x.uid)));for(const k of Object.keys(p.junkPrefs)){const m=/\|G([^|]*)/.exec(k);if(m&&!live.has(m[1]))delete p.junkPrefs[k];}}
 if(typeof W.loadGame==='function'){const o=W.loadGame;W.loadGame=function(){const r=o.apply(this,arguments);try{dressAll(P());tidy();}catch(e){}return r;};glob('loadGame');}
 W.LineageGrade=Object.freeze({LADDER,COLOR,plain,of,sig,honest,lines,texts,dressAll,jobFor,label:it=>LADDER[of(it)]});
})(window);

}catch(e){try{console.error("[pack] merged/gear-grade.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'bagtidy', name: '\u80cc\u5305\u6574\u7406\uff08\u4fdd\u7559\u8a5e\u7db4\u3001\u53ef\u63db\u3001\u540c\u540d\u6536\u5408\uff09', group: '\u904a\u6232\u4ecb\u9762', desc: '\u81ea\u52d5\u8ca9\u8ce3\u53ef\u4ee5\u4fdd\u7559\u6307\u5b9a\u8a5e\u7db4\u3001\u80cc\u5305\u6a19\u51fa\u53ef\u63db\u7684\u88dd\u5099\u3001\u540c\u540d\u88dd\u5099\u6536\u6210\u4e00\u683c' });
  if (T && !T.enabled('bagtidy')) return;
  if (typeof DB === 'undefined' || !W.LineageGrade || !W.__afkItemGuard || typeof W._autoSellDecision !== 'function') { console.warn('[AFK-bagtidy] \u7f3a\u6838\u5fc3\u51fd\u5f0f\uff0c\u505c\u7528'); return; }
  var G = W.LineageGrade, IG = W.__afkItemGuard;
  var P = function () { return typeof player !== 'undefined' && player && Array.isArray(player.inv) ? player : null; };
  var glob = function (n) { try { (0, eval)(n + ' = window.' + n); } catch (e) {} };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var say = function (h) { try { logSys(h); } catch (e) {} };
  var base = function (id) { return String(id).split('~')[0]; };
  var relic = function (d) { return !!(d && (d.relic || (typeof isRelic === 'function' && isRelic(d)))); };

  
  var A = (W.AffixFrozen || {})[1], TAG = { boss: '\u5c0d\u982d\u76ee', bossLow: '\u5c0d\u534a\u8840\u982d\u76ee', race: '\u5c0d\u7a2e\u65cf', size: '\u5c0d\u9ad4\u578b', ele: '\u5c6c\u6027\u50b7\u5bb3', melee: '\u8fd1\u6230\u50b7\u5bb3', ranged: '\u9060\u653b\u50b7\u5bb3', magic: '\u9b54\u6cd5\u50b7\u5bb3', nextPhys: '\u4e0b\u6b21\u7269\u50b7', chase: '\u7269\u7406\u8ffd\u64ca', echo: '\u6cd5\u8853\u5171\u9cf4', vuln: '\u6613\u50b7', dual: '\u96d9\u5c6c\u6613\u50b7', limit: '\u6613\u50b7\u4e0a\u9650', cast: '\u653b\u64ca\u65bd\u653e', counter: '\u53d7\u64ca\u53cd\u64ca', eleDr: '\u5c6c\u6027\u6e1b\u50b7', bossDr: '\u982d\u76ee\u6e1b\u50b7', physDr: '\u7269\u7406\u6e1b\u50b7', magDr: '\u6cd5\u8853\u6e1b\u50b7', lowDr: '\u4f4e\u8840\u6e1b\u50b7', resist: '\u7570\u5e38\u6297\u6027', ero: '\u4fb5\u8755\u6e1b\u7de9', recoil: '\u53cd\u566c\u6e1b\u50b7', cheat: '\u81f4\u547d\u4fdd\u547d', regen: '\u56de\u5fa9\u751f\u547d', mpTick: '\u56de\u5fa9 MP', leech: '\u547d\u4e2d\u56de\u8840', hitMp: '\u547d\u4e2d\u56de\u9b54', swift: '\u547d\u4e2d\u52a0\u901f', killHeal: '\u64ca\u6bba\u56de\u8840', killMp: '\u64ca\u6bba\u56de\u9b54', potion: '\u85e5\u6c34\u56de\u5fa9', shield: '\u6ea2\u88dc\u8b77\u76fe', petHeal: '\u5bf5\u7269\u56de\u8840', bite: '\u5bf5\u7269\u6495\u54ac' };
  var seen = new WeakMap();
  var keysOf = function (i) {
    var g = i && i.gd; if (!g || !G.honest(i)) return [];
    var c = seen.get(g); if (c) return c; c = [];
    try { var F = (W.AffixFrozen || {})[g.v]; if (F) F.roll({ uid: g.u, id: g.i, grade: g.g, cls: g.c }).forEach(function (l) { var k = l[0]; if (k.indexOf('skill:') === 0) c.push('skill', k); else c.push(k.indexOf('tag:') === 0 ? k.split(':').slice(0, 2).join(':') : k); }); } catch (e) {}
    seen.set(g, c); return c;
  };
  var kept = function (i, r) {
    if (i && i.gd && !(W.AffixFrozen || {})[i.gd.v]) return true;   
    r = r || (P() && getAutoSellRules()); var m = r && r.keepAffix; if (!m) return false;
    for (var k in m) return keysOf(i).some(function (x) { return m[x] === true; });
    return false;
  };
  var oDec = W._autoSellDecision;
  W._autoSellDecision = function (i, r) { r = r || (P() ? getAutoSellRules() : undefined); return kept(i, r) ? { sell: false } : oDec.call(this, i, r, arguments[2]); }; glob('_autoSellDecision');

  
  var eqType = function (d) { return typeof _asEquipType === 'function' ? _asEquipType(d) : null; };
  if (typeof W.gainItem === 'function') {
    var same = function (i, id) { return !!i && (i.id === id || (typeof i.id === 'string' && i.id.indexOf('~') > 0 && base(i.id) === id)); };
    var oGain = W.gainItem, f = function (id) {
      
      var p = P(), et = p && typeof _lootMobInfo !== 'undefined' && _lootMobInfo && p.autoSellOn !== false ? eqType(DB.items[id]) : null, r = et && getAutoSellRules(), had = null;
      if (r && r.instant !== false && r.equip[et] && !(typeof _asBackup !== 'undefined' && _asBackup)) { had = new Set(); p.inv.forEach(function (i) { if (same(i, id)) had.add(i.uid); }); }
      var res = oGain.apply(this, arguments);
      if (had) try {
        for (var k = 0; k < p.inv.length; k++) {
          var i = p.inv[k]; if (!same(i, id) || had.has(i.uid) || i.lock) continue;
          if (r.protectCraftEquip && _craftEquipNeeds()[i.id]) continue;   
          var x = W._autoSellDecision(i); if (!x.sell) continue;
          i.junk = true; i._ruleJunk = true; i.junkSince = 1; i._autoSellQty = x.qty;
        }
      } catch (e) { console.warn('[AFK-bagtidy] \u64bf\u5230\u5c31\u8ce3', e); }
      return res;
    };
    Object.keys(oGain).forEach(function (k) { f[k] = oGain[k]; }); W.gainItem = f; glob('gainItem');
  }

  var boxes = function (list, m) { return '<div style="display:flex;flex-wrap:wrap;gap:4px 12px;margin:4px 0">' + list.map(function (x) { return '<label style="white-space:nowrap;cursor:pointer"><input type="checkbox" class="as-bt-keep" data-k="' + esc(x[0]) + '"' + (m[x[0]] ? ' checked' : '') + '> ' + esc(x[1]) + '</label>'; }).join('') + '</div>'; };
  if (typeof W.openAutoSellRules === 'function' && A) {
    var oOpen = W.openAutoSellRules;
    W.openAutoSellRules = function () {
      var res = oOpen.apply(this, arguments);
      try {
        var at = document.getElementById('as-ig-sec'); if (!at || document.getElementById('as-bt-sec')) return res;
        var r = getAutoSellRules(), m = r.keepAffix || {}, S = A.table, sk = (S.skills[player.cls] || []).map(function (s) { return ['skill:' + s, S.names[s] || s]; });
        var mine = {}; sk.forEach(function (x) { mine[x[0]] = 1; });
        Object.keys(m).forEach(function (k) { if (k.indexOf('skill:') === 0 && !mine[k]) sk.push([k, S.names[k.slice(6)] || k.slice(6)]); });   
        var part = function (t, list) { var n = list.filter(function (x) { return m[x[0]]; }).length; return '<details' + (n ? ' open' : '') + ' style="margin:4px 0"><summary style="cursor:pointer;color:#fbbf24;font-weight:bold;padding:4px 0">' + t + (n ? '\uff08\u5df2\u52fe ' + n + '\uff09' : '') + '</summary>' + boxes(list, m) + '</details>'; };
        var sec = document.createElement('div'); sec.className = 'as-sec'; sec.id = 'as-bt-sec';
        sec.innerHTML = '<label class="as-row"><input id="as-bt-now" type="checkbox"' + (r.instant === false ? '' : ' checked') + '> \u6253\u602a\u6389\u7684\u88dd\u5099\u64bf\u5230\u5c31\u8ce3\uff0c\u4e0d\u7b49\u79d2\u6578</label>'
          + '<div class="as-title" style="margin-top:8px">\u5e36\u9019\u4e9b\u8a5e\u7db4\u7684\u4e00\u5f8b\u4fdd\u7559</div>'
          + part('\u80fd\u529b', [['skill', '\u6280\u80fd\u589e\u5f37\uff08\u4efb\u4e00\uff09']].concat(S.lines.map(function (x) { return [x.k, x.n]; }))) + part('\u6a19\u7c64', S.tags.map(function (x) { return ['tag:' + x.k, TAG[x.k] || x.k]; })) + part('\u6307\u5b9a\u6280\u80fd', sk);
        at.parentNode.insertBefore(sec, at.nextSibling);
        var asked = false;
        at.addEventListener('change', function (ev) {
          var x = ev.target; if (!x.matches('.as-ig-grade') || Number(x.getAttribute('data-g')) < 5) return;
          if (!x.checked) { asked = false; return; }
          if (asked) return;
          if (W.confirm('\u7d05\u8272\u4ee5\u4e0a\u52fe\u4e86\u6703\u81ea\u52d5\u8ce3\u6389\uff0c\u8ce3\u6389\u62ff\u4e0d\u56de\u4f86\u3002\u8981\u52fe\u9078\u55ce\uff1f')) asked = true; else x.checked = false;
        });
      } catch (e) { console.warn('[AFK-bagtidy] \u898f\u5247\u8996\u7a97', e); }
      return res;
    }; glob('openAutoSellRules');
    var oRead = W._readAutoSellForm;
    W._readAutoSellForm = function () {
      var r = oRead.apply(this, arguments), now = document.getElementById('as-bt-now');
      if (r && now) { r.instant = now.checked; var m = {}; document.querySelectorAll('#as-bt-sec .as-bt-keep').forEach(function (x) { if (x.checked) m[x.getAttribute('data-k')] = true; }); r.keepAffix = m; }
      return r;
    }; glob('_readAutoSellForm');
  }

  
  
  var bl = function (i) { return i.bless === true ? Math.max(1, Number(i.blessLv) || 1) : 0; }, al = function (i) { return i.anc ? Math.max(1, Number(i.ancLv) || 1) : 0; };
  var atLow = function (i, e) { return !!e.attr && (String(i.attr || '').slice(0, 2) !== String(e.attr).slice(0, 2) || N(String(i.attr).slice(2)) < N(String(e.attr).slice(2))); };   
  var MARK = ['attrMagic', 'dimSet', 'will', 'dmark', 'dscar', 'tree', 'dres', 'seteff'], SKIP = { p: 1, safe: 1, gachaWeight: 1, w: 1, wt: 1, weight: 1, lv: 1, tier: 1 };
  var N = function (v) { return Number(v) || 0; };
  var better = function (i, e) {
    var d = DB.items[i.id], q = DB.items[e.id], g, h, k;
    if (!q || N(i.en) < N(e.en) || (i.id !== e.id && (d.type === 'acc' || d.type !== q.type || (d.type === 'wpn' && N(d.dmgS) < N(q.dmgS))))) return false;   
    g = G.of(i); h = G.of(e);
    if (g < h || i.bless === 'cursed' || bl(i) < bl(e) || al(i) < al(e) || (e.anc && i.anc !== e.anc)) return false;
    var plus = bl(i) > bl(e) || al(i) > al(e);
    for (k = 0; k < MARK.length; k++) if (e[MARK[k]] && JSON.stringify(i[MARK[k]]) !== JSON.stringify(e[MARK[k]])) return false;
    if (atLow(i, e)) return false;
    if ((e.afkCarve && e.afkCarve.k) || (Array.isArray(e.sockets) && e.sockets.some(Boolean))) return false;
    if (i.id === e.id) return plus || g > h || N(i.en) > N(e.en);
    if (d.type === 'acc' || relic(d) || relic(q) || (q.set && d.set !== q.set) || (q.legend && !d.legend) || (q.eff && q.eff !== d.eff) || N(i.en) < N(e.en)) return false;
    if (d.type === 'wpn' && equipCatKey(i.id, d) !== equipCatKey(e.id, q)) return false;
    var up = plus || g > h || N(i.en) > N(e.en);
    for (k in q) { if (SKIP[k]) continue; var v = q[k]; if (typeof v === 'number') { if (N(d[k]) < v) return false; if (N(d[k]) > v) up = true; } else if (v && typeof v === 'object' && JSON.stringify(v) !== JSON.stringify(d[k])) return false; }
    return up;
  };
  var canSwap = function (i) {
    var p = P(), d = i && DB.items[i.id]; if (!p || !d || d.xv || !eqType(d) || /^pet/.test(d.slot || '') || d.slot === 'doll' || d.remains) return false;
    var two = p.eq.wpn && typeof effTwoHanded === 'function' && effTwoHanded(DB.items[p.eq.wpn.id], p.eq.wpn.id);
    var s = d.type === 'wpn' ? ['wpn'] : d.slot === 'ring' ? ['ring1', 'ring2'].concat(p.lv >= 76 ? ['ring3'] : [], p.lv >= 81 ? ['ring4'] : []) : d.slot === 'ear' ? ['ear1'].concat(p.lv >= 59 ? ['ear2'] : []) : [d.slot];
    if (d.slot === 'shield' && !d.armguard && (two || p.eq.offwpn)) return false;
    if (d.unique && Object.values(p.eq).some(function (e) { return e && e.id === i.id; }) && !s.some(function (k) { return p.eq[k] && p.eq[k].id === i.id; })) return false;
    if (!s.some(function (k) { return k && (p.eq[k] ? better(i, p.eq[k]) : i.bless !== 'cursed'); })) return false;
    try { return !!checkCanEquip(i); } catch (e) { return false; }
  };

  
  var memo = new WeakMap(), wornKey = '', wornRead = function () {
    var p = P(), s = [p.cls, p.lv, p.avatar, Math.floor(Date.now() / 10000)];
    for (var k in p.eq) { var e = p.eq[k]; if (e) s.push(k, e.uid, e.id, e.en, e.bless, e.anc, e.attr, e.seteff, e.reGrade); }
    wornKey = s.join('|');
  };
  var swapNow = function (i) {
    var c = memo.get(i); if (c && c[0] === wornKey && c[1] === i.en && c[2] === i.bless && c[3] === i.anc && c[4] === i.attr && c[5] === i.id) return c[6];
    var v = canSwap(i); memo.set(i, [wornKey, i.en, i.bless, i.anc, i.attr, i.id, v]); return v;
  };

  
  var tabOf = function (d) { var t = eqType(d); return t === 'wpn' ? 'wpn' : t ? 'arm' : ''; };
  var picks = function (type) {
    var p = P(), r = JSON.parse(JSON.stringify(getAutoSellRules())), left = _craftReserveMap(r), out = [];
    r.parts = null; r.grades = {}; ['wpn', 'arm', 'acc'].forEach(function (k) { r.equip[k] = { on: true, max: 99 }; });
    p.inv.forEach(function (i) {
      var d = i && DB.items[i.id]; if (!d || d.xv || tabOf(d) !== type || i.lock || (i.afkCarve && i.afkCarve.k)) return;
      var x = W._autoSellDecision(i, r, left); if (x.sell && !canSwap(i)) out.push({ i: i, q: Math.min(N(i.cnt) || 1, x.qty), g: Math.max(0, IG.gradeOf(i)) });
    });
    return out;
  };
  var sellPicks = function (list) {
    var p = P(), held = [], want = new Map(list.map(function (x) { return [x.i.uid, x.q]; }));
    
    p.inv.forEach(function (i) { if (!want.has(i.uid)) { if (i.junk) { held.push(i); i.junk = false; } } else if (!i.lock) { i.junk = true; i._autoSellQty = want.get(i.uid); } });
    try { W.autoSellJunk(true); } finally { held.forEach(function (i) { i.junk = true; }); }
    if (held.length) try { saveGame(); } catch (e) {}
    try { renderTabs(true); } catch (e) {}
  };
  var openSell = function (type) {
    var old = document.getElementById('afk-bt-modal'); if (old) old.__close();
    var ask = '', all = picks(type), by = {}, off = {}; all.forEach(function (x) { (by[x.g] = by[x.g] || []).push(x); });
    var what = type === 'wpn' ? '\u6b66\u5668' : '\u9632\u5177\u3001\u98fe\u54c1', ov = document.createElement('div'); ov.id = 'afk-bt-modal';
    ov.style.cssText = 'position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:10070;background:#020617aa;display:flex;align-items:center;justify-content:center;color:#e2e8f0';
    var btn = 'border-radius:6px;padding:10px 16px;font-size:16px;font-weight:bold;flex:1;';
    ov.innerHTML = '<div role="dialog" aria-modal="true" aria-label="\u8ce3\u6389\u672a\u9396\u5b9a" style="width:min(420px,94vw);max-height:calc((100dvh - var(--orig-bar-h,0px)) * .92);overflow:auto;background:#172033;border:2px solid #b7791f;border-radius:14px;padding:16px;box-shadow:0 18px 60px #000">'
      + '<b style="font-size:20px;color:#fde68a">\u8ce3\u6389\u672a\u9396\u5b9a\u7684' + what + '</b><div style="margin:8px 0;font-size:14px;color:#cbd5e1">\u9396\u5b9a\u3001\u53ef\u63db\u3001\u8a2d\u4e86\u4fdd\u8b77\u7684\u6703\u7559\u4e0b\u3002\u8ce3\u6389\u62ff\u4e0d\u56de\u4f86\u3002</div>'
      + (all.length ? Object.keys(by).map(Number).sort(function (a, b) { return a - b; }).map(function (g) { return '<label style="display:flex;align-items:center;gap:10px;padding:8px 4px;border-bottom:1px solid #334155;cursor:pointer;font-size:16px"><input type="checkbox" data-bt-g="' + g + '" checked style="width:20px;height:20px"><b style="color:' + G.COLOR[g] + '">' + G.LADDER[g] + '</b><span style="margin-left:auto">' + by[g].reduce(function (a, x) { return a + x.q; }, 0).toLocaleString() + ' \u4ef6</span></label>'; }).join('') : '<div style="padding:12px 4px">\u6c92\u6709\u53ef\u4ee5\u8ce3\u7684\u3002</div>')
      + '<div data-bt-sum style="margin:12px 0;font-weight:bold;color:#fcd34d"></div><div style="display:flex;gap:10px"><button type="button" data-bt-x style="' + btn + 'background:#334155;border:1px solid #64748b;color:#fff">\u53d6\u6d88</button><button type="button" data-bt-ok style="' + btn + 'background:#b45309;border:1px solid #f59e0b;color:#fff">\u8ce3\u6389</button></div></div>';
    document.body.appendChild(ov);
    var on = function () { return all.filter(function (x) { return !off[x.g]; }); };
    var sum = function () {
      var a = on(), n = 0, gold = 0, top = -1, rel = 0, b1 = 0, a1 = 0; a.forEach(function (x) { n += x.q; if (bl(x.i)) b1 += x.q; if (al(x.i)) a1 += x.q; top = Math.max(top, x.g); if (relic(DB.items[x.i.id])) rel += x.q; else gold += getSellPrice(x.i) * x.q; });
      ov.querySelector('[data-bt-sum]').innerHTML = n ? '\u5171 ' + n.toLocaleString() + ' \u4ef6\uff0c\u6700\u9ad8 <span style="color:' + G.COLOR[top] + '">' + G.LADDER[top] + '</span>\uff0c\u5f97 ' + gold.toLocaleString() + ' \u91d1\u5e63' + (rel ? '\uff0c\u907a\u7269 ' + rel + ' \u4ef6\u63db\u9f8d\u4e4b\u947d\u77f3' : '') + (b1 || a1 ? '<div data-bt-good style="color:#fca5a5">\u88e1\u9762\u6709' + [b1 ? '\u795d\u798f ' + b1.toLocaleString() + ' \u4ef6' : '', a1 ? '\u9060\u53e4\u7cfb ' + a1.toLocaleString() + ' \u4ef6' : ''].filter(Boolean).join('\u3001') + '</div>' : '') : '';
      ask = [top >= 5 ? '\u7d05\u8272\u4ee5\u4e0a' : '', b1 ? '\u795d\u798f' : '', a1 ? '\u9060\u53e4\u7cfb' : ''].filter(Boolean).join('\u3001');
      var b = ov.querySelector('[data-bt-ok]'); b.disabled = !n; b.style.opacity = n ? 1 : .4; return ask;
    };
    var nav = null; try { if (W.AFK_NAV) nav = W.AFK_NAV.push(function () { nav = null; ov.remove(); }); } catch (e) {}
    var close = ov.__close = function () { if (nav && W.AFK_NAV) { var h = nav; nav = null; try { W.AFK_NAV.pop(h); } catch (e) {} } ov.remove(); };
    ov.addEventListener('change', function (ev) { var g = ev.target.getAttribute('data-bt-g'); if (g == null) return; off[g] = !ev.target.checked; sum(); });
    ov.addEventListener('click', function (ev) {
      if (ev.target === ov || ev.target.closest('[data-bt-x]')) return close();
      if (!ev.target.closest('[data-bt-ok]')) return;
      if (sum() && !W.confirm('\u88e1\u9762\u6709' + ask + '\u7684\u88dd\u5099\uff0c\u78ba\u5b9a\u4e00\u8d77\u8ce3\u6389\uff1f')) return;
      
      var ok = new Map(on().map(function (x) { return [x.i.uid, x.q]; })), list = picks(type).filter(function (x) { if (!ok.has(x.i.uid) || off[x.g]) return false; x.q = Math.min(x.q, ok.get(x.i.uid)); return true; });
      close(); if (list.length) sellPicks(list);
    });
    sum();
  };
  W.openBagSell = openSell;

  
  var KEY = 'afk_bagfold', folded = true; try { folded = localStorage.getItem(KEY) !== '0'; } catch (e) {}
  var open = new Set(), heads = new Map();
  
  var order = function (tab, items) {
    heads = new Map(); if (!folded || (tab !== 'weapons' && tab !== 'armors')) return null;
    var by = new Map(); items.forEach(function (i) { var d = DB.items[i.id]; if (!d || d.xv || !eqType(d)) return; var k = base(i.id), a = by.get(k); if (a) a.push(i); else by.set(k, [i]); });
    var out = [], hit = false;
    items.forEach(function (i) {
      var k = base(i.id), a = by.get(k); if (!a || a.length < 2) { out.push(i); return; }
      hit = true; if (a[0] !== i) return;
      var id = 'fold:' + k; heads.set(id, { k: k, a: a }); out.push({ id: DB.items[k] ? k : i.id, uid: id, cnt: 1, en: 0, bless: false, anc: false, attr: false, seteff: false, lock: false, junk: false });
      if (open.has(k)) out.push.apply(out, a.slice().sort(function (x, y) { return bl(y) + al(y) - bl(x) - al(x) || G.of(y) - G.of(x) || N(y.en) - N(x.en); }));
    });
    return hit ? out : null;
  };
  var chip = function (box, cls, text) { var s = document.createElement('span'); s.className = cls; s.textContent = text; box.appendChild(s); return s; };
  
  var paint = function (el, i) {
    if (!el || !i || el.getAttribute('data-tip-uid') !== String(i.uid)) return;
    var h = heads.get(i.uid), flags = el.querySelector('.classic-item-flags'), icon = el.querySelector('.classic-icon-box');
    if (h) {
        var n = 0, top = 0, up = false, b1 = 0, a1 = 0; h.a.forEach(function (i) { var c = N(i.cnt) || 1; n += c; if (bl(i)) b1 += c; if (al(i)) a1 += c; top = Math.max(top, G.of(i)); if (!up && swapNow(i)) up = true; });
        var name = el.querySelector('.classic-name-box > span'), isOpen = open.has(h.k);
        el.classList.remove('tip-host', 'bg-red-950/40'); el.classList.add('afk-fold', 'bg-slate-800'); if (isOpen) el.classList.add('afk-fold-open'); el.removeAttribute('data-tip-uid'); el.removeAttribute('data-tip-src'); el.dataset.fold = h.k;
        if (name) { name.className = 'font-bold'; name.style.color = G.COLOR[top]; name.textContent = (DB.items[h.k] || DB.items[h.a[0].id]).n + ' ×' + n.toLocaleString(); }
        if (flags) { flags.textContent = ''; if (up) chip(flags, 'afk-bt-up', '\u53ef\u63db'); chip(flags, 'afk-bt-top', '\u6700\u9ad8 ' + G.LADDER[top]).style.color = G.COLOR[top]; if (b1) chip(flags, 'afk-bt-bless', '\u795d\u798f ×' + b1); if (a1) chip(flags, 'afk-bt-anc', '\u9060\u53e4 ×' + a1); chip(flags, 'afk-bt-arrow', isOpen ? '\u25be' : '\u25b8'); }
        if (icon) { chip(icon, 'afk-bt-n', '×' + n); if (up) chip(icon, 'afk-bt-dot', '\u63db'); }
        el.setAttribute('role', 'button'); el.setAttribute('aria-expanded', String(isOpen)); el.tabIndex = 0;
        el.ondblclick = null; el.onclick = function () { if (open.has(h.k)) open.delete(h.k); else open.add(h.k); renderTabs(true); };
        el.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); } };
        return;
      }
      if (swapNow(i)) { if (flags) flags.insertBefore(chip(flags, 'afk-bt-up', '\u53ef\u63db'), flags.firstChild); if (icon) chip(icon, 'afk-bt-dot', '\u63db'); }
      if (heads.has('fold:' + base(i.id))) {
        el.classList.add('afk-fold-in'); var t = G.texts(i).join('\u3001'), nb = el.querySelector('.classic-name-box');
        if (t && nb) { el.classList.add('afk-fold-txt'); chip(nb, 'classic-item-flags afk-bt-aff', t); }
      }
  };
  var css = document.createElement('style'); css.textContent = [
    '.afk-bt-up{color:#052e16!important;background:#4ade80;border-radius:4px;padding:0 5px;font-weight:700}.afk-bt-top{font-weight:700}.afk-bt-arrow{color:#fde68a;padding:0 2px}',
    'body.afk-invlist .classic-inventory-viewport>.list-item .classic-item-flags>:is(.afk-bt-up,.afk-bt-top,.afk-bt-bless,.afk-bt-anc,.afk-bt-arrow):not(#_):not(#_){font-size:13px!important;line-height:18px!important}body.afk-invlist .classic-inventory-viewport>.afk-fold .afk-bt-arrow:not(#_):not(#_):not(#_){font-size:18px!important}',
    'body.afk-invlist .classic-inventory-viewport>.afk-fold-in:not(#_):not(#_){padding-left:20px!important}',
    '.afk-bt-n,.afk-bt-dot{position:absolute;z-index:2;font-size:11px;line-height:13px;font-weight:700;text-shadow:0 1px 2px #000;pointer-events:none}.afk-bt-n{right:1px;bottom:0;color:#fff}.afk-bt-dot{left:0;top:0;color:#052e16;background:#4ade80;border-radius:3px;padding:0 2px;text-shadow:none}',
    'body.afk-invlist :is(.afk-bt-n,.afk-bt-dot){display:none}',
    '.classic-inventory-viewport>.afk-fold.afk-fold-open{border-color:#b89243!important}.classic-inventory-viewport>.afk-fold-in{box-shadow:inset 3px 0 0 #b89243!important}',
    '.afk-bt-bless{color:#fcd34d!important;font-weight:700}.afk-bt-anc{color:#c4b5fd!important;font-weight:700}',
    
    'body.afk-invlist .classic-inventory-viewport>.afk-fold .classic-name-box:not(#_):not(#_){flex-flow:row wrap!important;gap:0 8px!important;align-content:center}',
    'body.afk-invlist .classic-inventory-viewport>.afk-fold .classic-name-box>span.classic-item-flags:not(#_):not(#_):not(#_){display:flex!important;flex:1 0 100%!important;gap:0 8px;align-items:center;white-space:nowrap!important;overflow:hidden}',
    
    'body.afk-invlist .classic-inventory-viewport>.afk-fold-txt .classic-name-box:not(#_):not(#_){flex-flow:row wrap!important;gap:0 8px!important;align-content:center}',
    'body.afk-invlist .classic-inventory-viewport>.afk-fold-txt .classic-name-box>span.font-bold:not(#_):not(#_):not(#_){display:block!important;flex:0 1 auto!important;max-width:100%;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis;line-height:19px!important}',
    'body.afk-invlist .classic-inventory-viewport>.afk-fold-txt .classic-name-box>span.afk-bt-aff:not(#_):not(#_):not(#_){display:block!important;flex:1 0 100%!important;max-width:100%;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis;font-size:12px!important;line-height:16px!important;color:#fcd34d}',
    '.afk-bt-bar{display:flex;gap:4px;margin-top:4px}.afk-bt-bar button{flex:1;min-height:32px;font-size:14px;font-weight:700;border-radius:4px;white-space:nowrap}'
  ].join('\n'); document.head.appendChild(css);

  
  if (typeof W.buildQuickHeader === 'function') {
    var oHdr = W.buildQuickHeader;
    W.buildQuickHeader = function (type) {
      var hdr = oHdr.apply(this, arguments);
      try {
        if (hdr && (type === 'wpn' || type === 'arm') && !quickJunk[type].active && !quickEnh[type].active) {
          var bar = document.createElement('div'); bar.className = 'afk-bt-bar';
          bar.innerHTML = '<button type="button" data-bt="sell" class="btn border-amber-700 bg-slate-800 text-amber-200">\u8ce3\u6389\u672a\u9396\u5b9a</button><button type="button" data-bt="fold" class="btn border-slate-600 bg-slate-800 text-slate-300">' + (folded ? '\u540c\u540d\u5206\u958b\u5217' : '\u540c\u540d\u6536\u4e00\u683c') + '</button>';
          bar.onclick = function (ev) {
            var b = ev.target.closest('[data-bt]'); if (!b) return;
            if (b.dataset.bt === 'sell') return openSell(type);
            folded = !folded; try { localStorage.setItem(KEY, folded ? '1' : '0'); } catch (e) {} renderTabs(true);
          };
          hdr.appendChild(bar);
        }
      } catch (e) {}
      return hdr;
    }; glob('buildQuickHeader');
  }
  W.AfkBagTidy = { order: order, begin: function () { wornRead(); heads = new Map(); }, paint: paint, kept: kept, keysOf: keysOf, canSwap: canSwap, better: better, picks: picks, open: open, isFolded: function () { return folded; } };
})();

}catch(e){try{console.error("[pack] afk-bagtidy.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function(W){
 'use strict';
 const K=W.__afkNpcKit;if(!K||typeof DB==='undefined'||typeof W.killMob!=='function')return;
 const SRC="orc|\u5996\u9b54|orc_lid\ngoblin|\u54e5\u5e03\u6797|goblin_blade\nbaless|\u5df4\u5217\u65af|goat_demon_feet\norc_archer|\u5996\u9b54\u5f13\u7bad\u624b|orcarcher_bow\ngremlin|\u5730\u9748|gremlin_club\nnm_001|\u6c61\u67d3\u7684\u5730\u7cbe\u9748|gnomeearth_tshirt\nnm_002|\u8611\u83c7|mushroom_cap\nnm_003|\u72fc|wolf_shawl\nnm_004|\u54c8\u58eb\u5947|husky_bone\n\u4f8f\u5112|\u4f8f\u5112|dwarf_sheet\nnm_005|\u718a|bear_fishbone\nzombie|\u4eba\u5f62\u6bad\u5c4d|zombie_shin\ndoberman|\u675c\u8cd3\u72d7|doberman_fang\nwild_tiger|\u8001\u864e|tiger_fur\nwild_cat|\u8c93|cat_paw\nwild_panda|\u718a\u8c93|panda_eyes\nwild_koreapup|\u9ad8\u9e97\u5e7c\u72ac|pup_fang\nwild_raccoon|\u6d63\u718a|raccoon_leaf\nwild_stbernard|\u8056\u4f2f\u7d0d\u72ac|stbernard_barrel\nwild_fox|\u72d0\u72f8|fox_scarf\nwild_rabbit|\u66b4\u8d70\u5154|rabbit_foot\nwild_beagle|\u5c0f\u7375\u72ac|beagle_nose\nwild_collie|\u67ef\u5229|collie_fur\nwild_kangaroo|\u888b\u9f20|kangaroo_gloves\nwild_monkey|\u7334\u5b50|monkey_staff\nnm_006|\u5b89\u666e\u9577\u8001|amp_staff\nnm_007|\u6c61\u67d3\u7684\u5b89\u7279|ent_bark\nfloating_eye|\u6f02\u6d6e\u4e4b\u773c|eye_crystal\nfighter|\u5996\u9b54\u9b25\u58eb|gladiator_scimitar\nice_wolf|\u51b0\u539f\u72fc\u4eba|icefield_pick\nnm_008|\u602a\u624b|monsterhand_skin\nwolf|\u72fc\u4eba|werewolf_mace\ngnome_warrior|\u4f8f\u5112\u6230\u58eb|dwarf_chainmail\nskeleton|\u9ab7\u9acf|weathered_skull\norc_zombie|\u5996\u9b54\u6bad\u5c4d|orc_nail\ngandi_orc|\u7518\u5730\u5996\u9b54|orc_gloves\nnm_009|\u6c61\u67d3\u7684\u6f58|pan_staff\ncroc|\u9c77\u9b5a|croc_tshirt\nant|\u5de8\u87fb|giantant_antenna\norc_mage|\u5996\u9b54\u6cd5\u5e2b|orcmage_cloth\nskel_archer|\u9ab7\u9acf\u5f13\u7bad\u624b|elastic_rib\nroach|\u87d1\u8782\u4eba|roach_shell\nstone_golem|\u77f3\u982d\u9ad8\u5d19|golem_fist\nrova_orc|\u7f85\u5b5a\u5996\u9b54|orc_cleaver\nskel_axe|\u9ab7\u9acf\u65a7\u624b|strong_femur forgotten_spear\nskel_spear|\u9ab7\u9acf\u69cd\u5175|forgotten_spear\nspider|\u590f\u6d1b\u4f2f|spider_claw\norc_scout|\u5996\u9b54\u5de1\u5b88|scout_scope\nhobgoblin|\u54c8\u67cf\u54e5\u5e03\u6797|hobgoblin_grinder\natuba_orc|\u963f\u5410\u5df4\u5996\u9b54|orc_butcher\nduda_orc|\u90fd\u9054\u746a\u62c9\u5996\u9b54|orc_pole\nbear|\u6b50\u718a|bear_fur\nlizardman|\u8725\u8734\u4eba|lizard_shield\ntroglodyte|\u7a74\u5c45\u4eba|caveman_webbing\nsparto|\u53f2\u5df4\u6258|sparta_grudge\nghoul|\u98df\u5c4d\u9b3c|ghoul_bracelet\nnm_010|\u9bca\u9b5a|shark_teeth\nb_knight|\u9ed1\u9a0e\u58eb|guard_towershield\nnm_011|\u9ed1\u9a0e\u58eb\u641c\u7d22\u968a|guard_spear\nmermaid|\u4eba\u9b5a|mermaid_tear\nneruga_orc|\u90a3\u9b6f\u52a0\u5996\u9b54|orc_loincloth\nlycan|\u840a\u80af|crescent_earring\nungoliant|\u694a\u679c\u91cc\u6069|ungoliant_plate\ncrabman|\u87f9\u4eba|crab_claw\ngiant|\u5de8\u4eba|giant_clubfrag\ngiant_warrior|\u5de8\u4eba\u6230\u58eb|giant_toothpick\ngiant_elder|\u5de8\u4eba\u9577\u8001|giant_throwstone\ngiant_ancient|\u53e4\u4ee3\u5de8\u4eba|giant_throwstone\ngiant_ant|\u5de8\u5927\u5175\u87fb|soldierant_carapace\nratman|\u9f20\u4eba|ratman_skewer\nstarfish|\u6d77\u661f|starfish_arm\nelder|\u9577\u8001|elder_thunder\ngaster|\u5361\u53f8\u7279|green_imp_nail\nogre|\u98df\u4eba\u5996\u7cbe|ogre_mawashi\nlamia|\u86c7\u5973|lamia_tailscale\ncerberus|\u5730\u7344\u72ac|cerberus_wand\nsildeis|\u5e0c\u723e\u9edb\u65af|watersprite_string\ndragon_turtle|\u9f8d\u9f9c|dragonturtle_shell\nscorpion|\u6bd2\u880d|scorpion_sting\nharpy|\u54c8\u7dad|harvey_claw\nskel_sniper|\u9ab7\u9acf\u795e\u5c04\u624b|sharpshooter_bow\nskel_guard|\u9ab7\u9acf\u8b66\u885b|guard_pike\ndark_elf|\u9ed1\u6697\u7cbe\u9748|whirlwind_xbow\nogre_warrior|\u6b50\u5409|ogi_greataxe\ntroll|\u591a\u7f85|doro_vitality\nelecton|\u4f0a\u840a\u514b\u9813|deepfish_skin\nbandit|\u5f37\u76dc|bandit_token\nnm_012|\u96ea\u4eba|yeti_fist\nnm_013|\u7d19\u4eba|paper_cloak\nskel_fighter|\u9ab7\u9acf\u9b25\u58eb|fighter_axe\ncrustacean|\u594e\u65af\u5766\u4fee|hermitcrab_shell\nbomb_flower|\u7206\u5f48\u82b1|bombflower_core\nogre_king|\u98df\u4eba\u5996\u7cbe\u738b|ogreking_collar\nmonia|\u83ab\u59ae\u4e9e|monia_sandals\nnm_014|\u827e\u723e\u6469\u58eb\u5175|wornout_underwear\ngriffon|\u683c\u5229\u82ac|griffin_claw\nnm_015|\u827e\u723e\u6469\u6cd5\u5e2b|wither_amulet\nnm_016|\u5bc6\u5bc6|stalker_chest\ngiant_croc|\u5de8\u5927\u9c77\u9b5a|croc_fang\nnm_017|\u51b0\u77f3\u9ad8\u5d19|icestone_maul\ngaster_king|\u5361\u53f8\u7279\u738b|redimp_nail\nnm_018|\u6d3b\u93a7\u7532|armor_spareblade\nbeholder|\u591a\u773c\u602a|beholder_gaze\ndragon_fly|\u9f8d\u8805|fly_curse\nnm_019|\u51b0\u539f\u8001\u864e|whitetiger_coat\nnm_020|\u96ea\u602a|yeti_foot\ndoppelganger|\u8b8a\u5f62\u602a|shapeshifter_underwear\narian|\u4e9e\u529b\u5b89|cockatrice_gaze\naruba|\u963f\u9b6f\u5df4|aruba_haste\nfire_warrior|\u706b\u7130\u6230\u58eb|ashwarrior_flamesword\nnm_021|\u827e\u723e\u6469\u5c07\u8ecd|deadgeneral_greatsword\nnm_022|\u92fc\u9435\u9ad8\u5d19|steel_bulwark\nbandit_boss|\u5f37\u76dc\u982d\u76ee|raider_belt\nevil_lizard|\u90aa\u60e1\u8725\u8734|evillizard_eye\nfire_archer|\u706b\u7130\u5f13\u7bad\u624b|flamearcher_bracer\nsuccubus|\u601d\u514b\u5df4|charm_heart\nsalamander|\u706b\u8725\u8734|lizard_tongue\nfire_egg|\u706b\u708e\u86cb|flame_belt\nnm_023|\u5922\u5e7b\u4e4b\u5cf6\u9583\u96fb\u7403|thunder_crown\nnm_024|\u5922\u5e7b\u4e4b\u5cf6\u93a7\u7532\u5b88\u885b|guardian_greatsword\ncyclops|\u7368\u773c\u5de8\u4eba|jack_sling\nsuccubus_queen|\u601d\u514b\u5df4\u5973\u7687|succubus_temptation\nnm_025|\u5f71\u9b54|shadow_stinger\nnm_026|\u9b3c\u9b42|wisp_thought\nnecromancer|\u5deb\u5e2b|warlock_grimoire\nlava_golem|\u7194\u5ca9\u9ad8\u5d19|lava_fists\nnm_027|\u7d05\u9b3c\u9b42|magic_resist_shirt\nnm_028|\u5922\u5e7b\u4e4b\u5cf6\u706b\u7cbe\u9748\u738b|fireking_blast\nnm_029|\u5922\u5e7b\u4e4b\u5cf6\u6c34\u7cbe\u9748\u738b|waterking_caress\nnm_030|\u5922\u5e7b\u4e4b\u5cf6\u98a8\u7cbe\u9748\u738b|windking_roar\nnm_031|\u5922\u5e7b\u4e4b\u5cf6\u5730\u7cbe\u9748\u738b|earthking_resist\nnm_032|\u7368\u89d2\u7378|pure_maiden_love\nnm_037|\u5922\u9b58|endless_nightmare\nnm_038|\u5922\u5e7b\u4e4b\u5cf6\u8611\u83c7|dream_mushroom_soul\nnm_039|\u5922\u5e7b\u4e4b\u5cf6\u9b3c\u706b|wisp_remnant\nnm_040|\u5922\u5e7b\u4e4b\u5cf6\u706b\u8725\u8734|flame_avatar\nnm_041|\u5922\u5e7b\u4e4b\u5cf6\u6bba\u4eba\u8702|killerbee_sting\nnm_042|\u5922\u5e7b\u4e4b\u5cf6\u66b4\u8d70\u5154|runaway_carrot\nnm_043|\u5922\u5e7b\u4e4b\u5cf6\u706b\u708e\u86cb|dream_flamesoul\nnm_044|\u5922\u5e7b\u4e4b\u5cf6\u51b0\u77f3\u9ad8\u5d19|frost_stone_shield\nnm_045|\u5922\u5e7b\u4e4b\u5cf6\u5927\u9b3c\u706b|dullahan_ember\nnm_046|\u51b0\u4eba|frostdeath_breath\nice_maid|\u51b0\u4e4b\u5973\u738b\u4f8d\u5973|maid_gift\nbatus|\u5df4\u571f\u745f|rockmage_secret\ncasper|\u5361\u58eb\u67cf|flamemage_robe\nmarcus|\u99ac\u5eab\u723e|ocean_orb\nashitakio|\u963f\u897f\u5854\u57fa\u5967|ash_fist\nnm_033|\u6b7b\u795e|reaper_scythe\nifrit|\u4f0a\u5f17\u5229\u7279|djinn_promise\nfire_beast|\u70c8\u708e\u7378|lava_nozzle\nwyvern|\u98db\u9f8d|griffin_claw\nblackelder|\u9ed1\u9577\u8005|elder_obsidian_orb\ndoppel_boss|\u8b8a\u5f62\u602a\u9996\u9818|myriad_avatar\nbaphomet|\u5df4\u98a8\u7279|unsealed_baphomet_wand\nkurt|\u514b\u7279|kurt_shield\ndk|\u6b7b\u4ea1\u9a0e\u58eb|flame_dk_sword\nphoenix|\u4e0d\u6b7b\u9ce5|firefang_ember\nnm_035|\u7267\u7f8a\u72ac|shepherd_boots\nnm_036|\u5922\u5e7b\u4e4b\u5cf6\u51b0\u4eba|frost_avatar\nsema|\u897f\u746a|orin_ring\nthebes_mandra_w|\u5e95\u6bd4\u65af \u66fc\u9640\u7f85\u8349(\u767d)|mandra_spirit\nthebes_mandra|\u5e95\u6bd4\u65af \u66fc\u9640\u7f85\u8349|death_leaf\nthebes_scarab|\u5e95\u6bd4\u65af \u8056\u7532\u87f2|scarab_shin\nthebes_scarab_b|\u5e95\u6bd4\u65af \u8056\u7532\u87f2(\u85cd)|scarab_nest\nthebes_kebis_b|\u5e95\u6bd4\u65af \u51f1\u6bd4\u65af(\u9ed1)|darkscorpion_pincers\nthebes_kebis_r|\u5e95\u6bd4\u65af \u51f1\u6bd4\u65af(\u7d05)|redscorpion_ring\nthebes_obelisk|\u5e95\u6bd4\u65af \u5c16\u7891\u77f3\u5974|weathered_obelisk\nthebes_obelisk_b|\u5e95\u6bd4\u65af \u5c16\u7891\u77f3\u5974(\u9ed1)|burden_gauntlet\nthebes_sphinx|\u5e95\u6bd4\u65af \u65af\u82ac\u514b\u65af|guardian_riddle\nthebes_sphinx_b|\u5e95\u6bd4\u65af \u65af\u82ac\u514b\u65af(\u9ed1)|sphinx_black_wing\nthebes_nehos|\u5e95\u6bd4\u65af \u5c3c\u8377\u65af|overlook_thunder\nthebes_nehos_b|\u5e95\u6bd4\u65af \u5c3c\u8377\u65af(\u85cd)|sky_god_avatar\ntikal_azt|\u63d0\u5361\u723e\u827e\u5eab\u963f\u8332\u7279|azt_mirror\ntikal_azt_y|\u63d0\u5361\u723e\u827e\u5eab\u963f\u8332\u7279(\u9ec3)|azt_prism\ntikal_yuka_b|\u63d0\u5361\u723e\u827e\u5eab\u5c24\u5361(\u85cd)|yuka_blowdart\ntikal_kaira_b|\u63d0\u5361\u723e\u827e\u5eab\u5361\u4f0a\u62c9(\u85cd)|kaira_fang\ntikal_kaira_y|\u63d0\u5361\u723e\u827e\u5eab\u5361\u4f0a\u62c9(\u9ec3)|kaira_hood\ntikal_bara|\u63d0\u5361\u723e\u827e\u5eab\u5df4\u62c9|bara_wing\ntikal_bara_r|\u63d0\u5361\u723e\u827e\u5eab\u5df4\u62c9(\u7d05)|bara_eye\ntikal_eto|\u63d0\u5361\u723e\u827e\u5eab\u827e\u6258|eto_whip\ntikal_eto_dry|\u63d0\u5361\u723e\u827e\u5eab\u827e\u6258(\u67af\u7aed)|eto_wand\ntikal_mud|\u63d0\u5361\u723e\u85a9\u5fb7\u6ce5\u5076|mud_idol\ntikal_mud_k|\u63d0\u5361\u723e\u85a9\u5fb7\u6ce5\u5076(\u9ed1)|mud_jar\ntikal_ska_p|\u63d0\u5361\u723e\u85a9\u5fb7\u53f8\u5361(\u7d2b)|ska_soul\ntikal_ska_r|\u63d0\u5361\u723e\u85a9\u5fb7\u53f8\u5361(\u7d05)|ska_armguard\ntikal_teo_b|\u63d0\u5361\u723e\u85a9\u5fb7\u63d0\u6b50(\u85cd)|teo_hammer\ntikal_teo_y|\u63d0\u5361\u723e\u85a9\u5fb7\u63d0\u6b50(\u9ec3)|teo_footprint\ntikal_boss_m|\u63d0\u5361\u723e\u6770\u5f17\u96f7\u5eab(\u96c4)|serpent_fang\ntikal_boss_f|\u63d0\u5361\u723e\u6770\u5f17\u96f7\u5eab(\u96cc)|serpent_gaze\nsr_narikama|\u55da\u91dc|sr_kettle_lid\nsr_kamaitachi|\u938c\u9f2c|sr_kama_pot\nsr_rokurokubi|\u8f46\u8f64\u9996|sr_neck_scarf\nsr_karakasa|\u5510\u5098\u5c0f\u50e7|sr_old_umbrella\nsr_narikama_rage|\u61a4\u6012\u7684\u55da\u91dc|sr_kettle_maul\nsr_kamaitachi_elder|\u938c\u9f2c\u9577\u5144|sr_kama_blade\nsr_kappa|\u6cb3\u7ae5|sr_kappa_plate\nsr_akaoni|\u8d64\u9b3c|sr_akaoni_pants\nsr_aooni|\u9752\u9b3c|sr_aooni_shirt\nsr_nue|\u9d7a|sr_nue_tail\nsr_tengu|\u5929\u72d7|sr_tengu_fan\nsr_asura|\u963f\u4fee\u7f85\u50cf|sr_asura_arm\nsr_ushioni_child|\u725b\u9b3c\u4e4b\u5b50|sr_child_ring\nsr_sessyoseki|\u767d\u9762\u91d1\u6bdb\u4e5d\u5c3e\u72d0\u30fb\u6bba\u751f\u77f3|sr_kyuubi_wand\nsr_ushioni|\u725b\u9b3c|sr_ushioni_horn\nsr_gashadokuro|\u5de8\u5927\u9ab7\u9acf|sr_gasha_skull\nohm|\u6b50\u59c6|ohm_shackle\nohm_rage|\u72c2\u66b4\u7684\u6b50\u59c6|ohm_hidepants\nohm_armor|\u6b50\u59c6\u88dd\u7532\u5175|ohm_heavyarmor\nohm_armor_rage|\u72c2\u66b4\u7684\u6b50\u59c6\u88dd\u7532\u5175|ohm_maul\nde_remnant_bow|\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u5f13)|darkremnant_boots\nde_remnant_sword|\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u528d)|darkelf_grindblade\nde_remnant_xbow|\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u5341\u5b57\u5f13)|darkelf_shootglove\nde_remnant_mage|\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u6cd5\u5e2b)|remnant_barrier\nde_remnant_2h|\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u96d9\u624b\u528d)|veteran_greatsword\ndark_spirit_caller|\u9ed1\u6697\u7cbe\u9748\u4f7f|mini_darkelf\nde_gate_xbow|\u9ed1\u6697\u5996\u7cbe\u8b66\u885b(\u5341\u5b57\u5f13)|modded_crossbow\nde_gate_apprentice|\u9ed1\u6697\u5996\u7cbe\u9b54\u6cd5\u5b78\u5f92|apprentice_wand\nde_gate_spear|\u9ed1\u6697\u5996\u7cbe\u8b66\u885b(\u77db)|guard_roughgloves\nde_gate_patrol|\u9ed1\u6697\u5996\u7cbe\u5de1\u5b88|scout_scope\nde_gate_soldier|\u9ed1\u6697\u5996\u7cbe\u58eb\u5175|soldier_medal\nde_gate_general|\u9ed1\u6697\u5996\u7cbe\u5c07\u8ecd|general_swordguard\nde_train_blacktiger|\u9ed1\u864e|blacktiger_whip\nde_train_tamer|\u62c9\u65af\u5854\u5df4\u5fb7\u99b4\u7378\u5e2b|tamer_feedbag\nde_train_hellhound|\u5730\u7344\u675f\u7e1b\u72ac|hellhound_chain\nde_train_soulknight|\u9b42\u9a0e\u58eb|soulreaper_dual\nde_train_summoner|\u559a\u7378\u5e2b|summoner_whip\nde_train_gatekeeper|\u62c9\u65af\u5854\u5df4\u5fb7\u5b88\u9580\u4eba|gatekeeper_boots\nde_lab_earth|\u5730\u5143\u7d20\u5b88\u8b77\u8005|earth_barrier\nde_lab_water|\u6c34\u5143\u7d20\u5b88\u8b77\u8005|water_barrier\nde_lab_wind|\u98a8\u5143\u7d20\u5b88\u8b77\u8005|wind_barrier\nde_lab_fire|\u706b\u5143\u7d20\u5b88\u8b77\u8005|fire_barrier\nde_lab_mage|\u9ed1\u6697\u5996\u7cbe\u6cd5\u5e2b|dark_manaball\nde_lab_blackmage|\u9ed1\u6cd5\u5e2b|blackmage_pants\nde_necro_avenger|\u9ed1\u6697\u5fa9\u4ec7\u8005|avenger_crossbow\nde_necro_warlock|\u8840\u8272\u8853\u58eb|blood_ritual_dagger\nde_necro_omwarrior|\u6b50\u59c6\u6230\u58eb|heavy_belt\nde_necro_darklord|\u95c7\u9ed1\u541b\u738b|mana_array_boots\nde_necro_bloodknight|\u8840\u9a0e\u58eb|bloodknight_dual\nde_necro_omheavy|\u91cd\u88dd\u6b50\u59c6\u6230\u58eb|crusher_hammer\nde_elder_guard|\u62c9\u65af\u5854\u5df4\u5fb7\u8fd1\u885b\u968a|lining_chainshirt\nde_elder_follower|\u9577\u8001\u96a8\u5f9e|follower_cloak\nsanct_hellslave|\u5730\u7344\u5974\u96b8|slave_shirt\nsanct_dantes|\u771f\u2027\u6b7b\u4ea1\u9a0e\u58eb \u51a5\u7687\u4e39\u7279\u65af|wpn_uncursed_emperor_blade\npride_lamia|\u8b8a\u7a2e\u86c7\u5973|mutant_lamia_scale\npride_ungoliant|\u8b8a\u7a2e\u694a\u679c\u91cc\u6069|thorn_needle\npride_medusa|\u6885\u675c\u838e|medusa_stinger\npride_chimera|\u5947\u7f8e\u62c9|cerberus_horn\npride_jenis|\u626d\u66f2\u7684\u6f54\u5c3c\u65af\u5973\u738b|spider_claw\npride_wolf|\u9b54\u72fc|blackmane_coat\npride_mimic|\u90aa\u60e1\u5bc6\u5bc6|evilchest_relic\npride_beholder|\u90aa\u60e1\u591a\u773c\u602a|lightbeam_wand\npride_deathsword|\u6b7b\u4ea1\u4e4b\u528d|swordsman_underwear\npride_phantom_boss|\u4e0d\u5e78\u7684\u5e7b\u8c61\u773c\u9b54|beholder_gaze\npride_fireegg|\u6050\u6016\u7684\u706b\u708e\u86cb|fireegg_orb\npride_nightmare|\u6050\u6016\u5922\u9b58|wearying_dream\npride_hellhound|\u6050\u6016\u7684\u5730\u7344\u72ac|cerberus_pin\npride_imp|\u5c0f\u60e1\u9b54|green_imp_nail\npride_ifrit|\u6050\u6016\u7684\u4f0a\u5f17\u5229\u7279|genie_wishes\npride_vampire_boss|\u6050\u6016\u7684\u5438\u8840\u9b3c|bat_wing\npride_skel_axe|\u6b98\u66b4\u7684\u9ab7\u9acf\u65a7\u5175|executor_axe\npride_ghoul2|\u6b98\u66b4\u7684\u98df\u5c4d\u9b3c|ghoul_fang\npride_skel_spear|\u6b98\u66b4\u7684\u9ab7\u9acf\u69cd\u5175|executor_skewer\npride_sparto|\u6b98\u66b4\u7684\u53f2\u5df4\u6258|sparto_shard\npride_skel_archer|\u6b98\u66b4\u7684\u9ab7\u9acf\u795e\u5c04\u624b|bone_bow\npride_skel_fighter|\u6b98\u66b4\u7684\u9ab7\u9acf\u9b25\u58eb|fighter_armor\npride_zombie_king|\u6b7b\u4ea1\u7684\u6bad\u5c4d\u738b|zombie_shin\npride_drake|\u5e7c\u9f8d|drake_pawprint\npride_flamesoul_r|\u706b\u7130\u4e4b\u9748\u9b42(\u7d05)|red_wraith\npride_flamesoul_b|\u706b\u7130\u4e4b\u9748\u9b42(\u85cd)|cold_blueflame\npride_irongolem|\u6050\u6016\u7684\u92fc\u9435\u9ad8\u5d19|iron_stone_shield\npride_flamemage|\u706b\u7130\u4e4b\u9b54\u6cd5\u5e2b|mana_spring_boots\npride_bonedragon|\u9aa8\u9f8d|weathered_skull\npride_panther_boss|\u5730\u7344\u7684\u9ed1\u8c79|blacktiger_whip\npride_curse_zombie|\u53d7\u8a5b\u5492\u7684\u5996\u9b54\u6bad\u5c4d|corpse_needle\npride_curse_soldier|\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u58eb\u5175|elmo_spear\npride_curse_mage|\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u6cd5\u5e2b|mage_dagger\npride_curse_general|\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u5c07\u8ecd|elmore_greatsword\npride_dark_lycan|\u6697\u9ed1\u840a\u80af|dark_metal_club\npride_ice_tiger|\u51b7\u9177\u51b0\u539f\u8001\u864e|icefang_armguard\npride_flame_beast|\u706b\u7130\u70c8\u708e\u7378|scorch_greatsword\npride_flame_atki|\u706b\u7130\u963f\u897f\u5854\u57fa\u5967|ashbeast_chain\npride_dark_blackknight|\u6697\u9ed1\u9ed1\u9a0e\u58eb|bk_lance\npride_dark_flamewarrior|\u6697\u9ed1\u706b\u7130\u6230\u58eb|warrior_blackblade\npride_dark_succubus_queen|\u6697\u9ed1\u601d\u514b\u5df4\u5973\u7687|succubus_queen_kiss\npride_proud_jenis|\u50b2\u6162\u7684\u6f54\u5c3c\u65af\u5973\u738b|spider_queen_footprints\nelf_earthfang|\u5730\u4e4b\u7259|earthfang_core\nelf_windfang|\u98a8\u4e4b\u7259|windfang_breeze\nelf_waterfang|\u6c34\u4e4b\u7259|waterfang_tear\nelf_firefang|\u706b\u4e4b\u7259|firefang_ember\nelf_waterlord|\u6c34\u9748\u4e4b\u4e3b|water_orb\nobli_croc|\u907a\u5fd8\u4e4b\u5cf6\u9c77\u9b5a|croc_soul\nobli_werewolf|\u907a\u5fd8\u4e4b\u5cf6\u72fc\u4eba|moonhowl_helm\nobli_sharlob|\u907a\u5fd8\u4e4b\u5cf6\u590f\u6d1b\u4f2f|poison_vial\nobli_arian|\u907a\u5fd8\u4e4b\u5cf6\u4e9e\u529b\u5b89|petrify_essence\nobli_darkelf|\u907a\u5fd8\u4e4b\u5cf6\u9ed1\u6697\u7cbe\u9748|forgotten_sniperbow\nobli_bear|\u907a\u5fd8\u4e4b\u5cf6\u6b50\u718a|arrowfur_cloak\nobli_lizardman|\u907a\u5fd8\u4e4b\u5cf6\u8725\u8734\u4eba|lizard_scale\nobli_kasta|\u907a\u5fd8\u4e4b\u5cf6\u5361\u53f8\u7279|silent_venom\nobli_lamia|\u907a\u5fd8\u4e4b\u5cf6\u86c7\u5973|venom_avatar\nobli_lycan|\u907a\u5fd8\u4e4b\u5cf6\u840a\u80af|lycan_swiftlegs\nobli_axetaurus|\u907a\u5fd8\u4e4b\u5cf6\u5de8\u65a7\u725b\u4eba|axetaurus_brutalaxe\nobli_troll|\u907a\u5fd8\u4e4b\u5cf6\u98df\u4eba\u5996\u7cbe|troll_belly\nobli_ungoliant|\u907a\u5fd8\u4e4b\u5cf6\u694a\u679c\u91cc\u6069|ancient_spider_claw\nobli_griffon|\u907a\u5fd8\u4e4b\u5cf6\u683c\u5229\u82ac|griffin_feather\nobli_hammertaurus|\u907a\u5fd8\u4e4b\u5cf6\u93c8\u939a\u725b\u4eba|minotaur_flail\nobli_harpy|\u907a\u5fd8\u4e4b\u5cf6\u54c8\u7dad|vigor_belt\nobli_shapeshifter|\u907a\u5fd8\u4e4b\u5cf6\u8b8a\u5f62\u602a|morph_blade\nobli_bigcroc|\u907a\u5fd8\u4e4b\u5cf6\u5de8\u5927\u9c77\u9b5a|croc_leather\nobli_kastaking|\u907a\u5fd8\u4e4b\u5cf6\u5361\u53f8\u7279\u738b|kasta_hump\nobli_doro|\u907a\u5fd8\u4e4b\u5cf6\u591a\u7f85|troll_regen_ring\nobli_aruba|\u907a\u5fd8\u4e4b\u5cf6\u963f\u9b6f\u5df4|broken_halfhelm\nobli_trollking|\u907a\u5fd8\u4e4b\u5cf6\u98df\u4eba\u5996\u7cbe\u738b|fire_hide\nobli_evillizard|\u907a\u5fd8\u4e4b\u5cf6\u90aa\u60e1\u8725\u8734|lizardlord_crown\nobli_cyclops|\u907a\u5fd8\u4e4b\u5cf6\u7368\u773c\u5de8\u4eba|cyclops_dollsuit\nobli_wyvern|\u907a\u5fd8\u4e4b\u5cf6\u98db\u9f8d|griffin_claw\nobli_bigtaurus|\u907a\u5fd8\u4e4b\u5cf6\u5de8\u5927\u725b\u4eba|maze_demon_glare\nabyss_ghoul|\u6df1\u6df5\u98df\u5c4d\u9b3c|ghoul_visage\nabyss_archer|\u6df1\u6df5\u5f13\u7bad\u624b|marksman_corset\nelf_earthlord|\u5730\u9748\u4e4b\u4e3b|earthshatter_sword\nelf_windlord|\u98a8\u9748\u4e4b\u4e3b|gale_fistblade\nelf_firelord|\u706b\u9748\u4e4b\u4e3b|hellfire_hammer\nabyss_sith|\u897f\u65af|beheading_scythe\nabyss_water|\u6df1\u6df5\u6c34\u9748|water_orb\nabyss_earth|\u6df1\u6df5\u5730\u9748|earthfang_core\nabyss_wind|\u6df1\u6df5\u98a8\u9748|windfang_breeze\nabyss_fire|\u6df1\u6df5\u706b\u9748|firefang_ember\nmambo_rabbit|\u66fc\u6ce2\u5154|treasured_carrot\nabyss_lord|\u6df1\u6df5\u4e4b\u4e3b|water_orb\ndemon_bat|\u9b54\u8759\u8760|bat_wing\nde_thief|\u9ed1\u6697\u5996\u7cbe\u76dc\u8cca|darkthief_claw\ndark_spirit_mob|\u95c7\u4e4b\u7cbe\u9748|darkspirit_shroud\narmadillo|\u72b0\u72f3|armadillo_helm fill_m05\ndemon_bear|\u9b54\u718a|bear_vitality\nohm_militia|\u6b50\u59c6\u6c11\u5175|militia_armor\ndark_spirit_king|\u95c7\u7cbe\u9748\u738b|darkelf_chainsword\nmetal_centipede|\u91d1\u5c6c\u8708\u86a3|metalshell_shin\nbeast_tamer|\u99b4\u7378\u5e2b|tamer_dogclub\ntomb_guardian|\u58b3\u5893\u5b88\u8b77\u8005|guard_towershield\ntomb_guardian_mage|\u58b3\u5893\u5b88\u8b77\u8005\u6cd5\u5e2b|pet_devotion steelmonk_staff\ntomb_guardian_knight|\u58b3\u5893\u5b88\u8b77\u8005\u9a0e\u58eb|pet_devotion cross_tombshield\ntomb_guardian_giant|\u5de8\u5927\u58b3\u5893\u5b88\u8b77\u8005|giant_clubfrag\nflame_avatar|\u708e\u9b54\u7684\u5206\u8eab|flame_avatar\ndarkdweller|\u9ed1\u6697\u68f2\u6797\u8005|thorn_curse\nflame_skba|\u708e\u9b54\u7684\u601d\u514b\u5df4|burning_love\nflame_skba_queen|\u708e\u9b54\u7684\u601d\u514b\u5df4\u5973\u7687|succubus_wand\nflame_imp|\u708e\u9b54\u7684\u5c0f\u60e1\u9b54|summon_cloth\nflame_baphomet|\u708e\u9b54\u7684\u5df4\u98a8\u7279|flame_baphomet_armor\nfallen_priest1|\u58ae\u843d\u7684\u53f8\u796d(\u4e00\u968e)|priest_hood\nfallen_priest2|\u58ae\u843d\u7684\u53f8\u796d(\u4e8c\u968e)|priest_gloves\nfallen_priest3|\u58ae\u843d\u7684\u53f8\u796d(\u4e09\u968e)|priest_collar\nflame_baless|\u708e\u9b54\u7684\u5df4\u5217\u65af|flame_belt\nfallen_priest4|\u58ae\u843d\u7684\u53f8\u796d(\u56db\u968e)|priest_robe\nfallen_priest5|\u58ae\u843d\u7684\u53f8\u796d(\u4e94\u968e)|priest_sandals\nflame_demon|\u708e\u9b54\u7684\u60e1\u9b54|ashwarrior_flamesword\nfallen_boss|\u58ae\u843d|darkspirit_shroud\ndeath_priest_succubus|\u6b7b\u4ea1\u7684\u53f8\u796d(\u601d\u514b\u5df4)|necro_book\ndeath_priest_baphomet|\u6b7b\u4ea1\u7684\u53f8\u796d(\u5df4\u98a8\u7279)|blackmage_pants\nchaos_priest_wing|\u6df7\u6c8c\u7684\u53f8\u796d(\u98db\u7ffc)|wing_chaos_blades\nchaos_priest_beast|\u6df7\u6c8c\u7684\u53f8\u796d(\u91ce\u7378)|wild_mane_coat\nflameshadow_guard_baphomet|\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u968a(\u5df4\u98a8\u7279)|flamearcher_bracer\nchaos_boss|\u6df7\u6c8c|black_gale\ndeath_boss|\u6b7b\u4ea1|weathered_skull\niv_paper|\u8c61\u7259\u5854\u7d19\u4eba|mage_scrap_note\niv_stone_golem|\u8c61\u7259\u5854\u77f3\u982d\u9ad8\u5d19|golem_lifemark\niv_iron_golem|\u8c61\u7259\u5854\u92fc\u9435\u9ad8\u5d19|mageblade_knife\niv_jelly|\u8c61\u7259\u5854\u679c\u51cd\u602a|corrosive_jelly_skin\niv_mimi|\u8c61\u7259\u5854\u5bc6\u5bc6|serrated_fangs\niv_karuta|\u5361\u9b6f\u5854|ghost_teardrop\nant_white|\u767d\u879e\u87fb\u7fa4|whiteant_shell\nant_enh|\u5f37\u5316\u5de8\u87fb|giantant_eye\nant_enh_white|\u5f37\u5316\u767d\u879e\u87fb\u7fa4|ant_incubessence\nant_assault|\u5de8\u5927\u7a81\u64ca\u879e\u87fb|fearless_charge\nant_giant_enh_white|\u5de8\u5927\u5f37\u5316\u767d\u879e\u87fb|healer_wand\nant_guard|\u5de8\u5927\u5b88\u8b77\u879e\u87fb|ant_pincer\npirate_wildpoison|\u72c2\u91ce\u4e4b\u6bd2|wild_mane_coat\npirate_lizardrage|\u72c2\u66b4\u8725\u8734\u4eba|veteran_lizard_gauntlet\npirate_wildfang|\u72c2\u91ce\u6bd2\u7259|venom_fang\npirate_wilddemon|\u72c2\u91ce\u4e4b\u9b54|black_gale\npirate_lizardhigh|\u9ad8\u7b49\u8725\u8734\u4eba|high_lizard_armguard\npirate_bluetail|\u85cd\u5c3e\u8725\u8734|bluetail_tail\npirate_parrot|\u5947\u7570\u9e1a\u9d61|parrot_beak\npirate_chest|\u85cf\u5bf6\u7bb1|pirate_ring\npirate_skeleton|\u6d77\u8cca\u9ab7\u9acf|pirate_scimitar\npirate_lizardheavy|\u91cd\u88dd\u8725\u8734\u4eba|lizardman_cleaver\npirate_skelsoldier|\u6d77\u8cca\u9ab7\u9acf\u58eb\u5175|seawater_shirt\npirate_skelblade|\u6d77\u8cca\u9ab7\u9acf\u5200\u624b|pirate_bandana\npirate_skelchief|\u6d77\u8cca\u9ab7\u9acf\u9996\u9818|pirate_ring\npirate_drake|\u5fb7\u96f7\u514b|pirate_dual\nriver_0|\u5f15\u6f6e\u4eba|water_orb\nriver_1|\u711a\u65d7\u5b98|flame_belt\nriver_2|\u66ff\u8a93\u8005|shapeshifter_underwear\nriver_3|\u5b88\u6a4b\u8005|guard_pike\nriver_4|\u9010\u87a2\u9e7f|wisp_remnant\nriver_5|\u9006\u6f6e\u6c34\u624b|seawater_shirt\nriver_6|\u6367\u71ed\u7ae5|bombflower_core\nriver_7|\u5f15\u96f7\u9df2|harvey_claw\nriver_8|\u4e0d\u6b78\u65a5\u5019|scout_scope\nriver_9|\u6c34\u78e8\u8725|croc_fang\nriver_10|\u63a1\u84ee\u9b3c|dream_mushroom_soul\nriver_11|\u9394\u91d1\u5de8\u5320|ogi_greataxe\nriver_12|\u9aa8\u7ffc\u7375\u72ac|doberman_fang\nriver_13|\u785d\u7159\u9748|firefang_ember\nriver_14|\u9cf4\u9418\u4f8d\u8005|frostdeath_breath\nriver_15|\u91d1\u7ffc\u88c1\u5224|soldier_medal\nriver_16|\u5b62\u5b50\u7344\u5352|mushroom_cap\nriver_17|\u523b\u6f0f\u6c99\u87f2|giantant_antenna\nriver_18|\u523a\u68d8\u8056\u885b|thorn_curse\nriver_19|\u6f5b\u6f6e\u4fee\u58eb|waterfang_tear\nriver_20|\u62fe\u9328\u4eba|pirate_bandana\nriver_21|\u9396\u820c\u7378|icestone_maul\nriver_22|\u9f52\u8f2a\u5b78\u5f92|apprentice_wand\nriver_23|\u796d\u7259\u4f7f|venom_fang\nriver_24|\u5410\u7d72\u4f7f|spider_claw\nriver_25|\u9001\u70ad\u9b54|ashwarrior_flamesword\nriver_26|\u7167\u5f71\u5deb|frost_avatar\nriver_27|\u7e2b\u9aa8\u91ab|zombie_shin\nriver_28|\u6536\u5377\u5b98|weathered_skull\nafk_ttmi_87|\u5996\u9b54\u69cd\u5175|gladiator_scimitar\nafk_ttmi_38|\u58eb\u5175\u7684\u6028\u9748|wisp_thought\nafk_ttmi_39|\u6028\u9748(\u7537)|wisp_thought\nafk_ttmi_40|\u6028\u9748(\u5973)|magic_resist_shirt\nafk_ttmi_91|\u7cbe\u82f1\u9ed1\u9a0e\u58eb|bk_lance\nafk_ttmi_135|\u6df1\u6d77\u6bad\u5c4d|zombie_shin\nafk_ttmi_140|\u8239\u8236\u4e4b\u5893\u6bad\u5c4d(\u7537)|zombie_shin\nafk_ttmi_141|\u8239\u8236\u4e4b\u5893\u6bad\u5c4d(\u5973)|zombie_shin\nafk_ttmi_56|\u7cbe\u92b3 \u4f8f\u5112\u5c07\u8ecd|dwarf_chainmail\nafk_ttmi_55|\u7cbe\u92b3 \u4f8f\u5112\u5492\u8853\u5e2b|dwarf_sheet\nafk_ttmi_46|\u9ad8\u5d19\u5b88\u8b77\u8005(\u77f3\u982d)|golem_fist\nafk_ttmi_49|\u9ad8\u5d19\u5b88\u8b77\u8005(\u9ec3)|steel_bulwark\nafk_ttmi_166|\u4e0d\u5e78\u7684\u601d\u514b\u5df4|charm_heart\nafk_ttmi_164|\u4e0d\u5e78\u7684\u591a\u773c\u602a|lightbeam_wand\nafk_ttmi_193|\u4e0d\u6b7b\u7684\u827e\u723e\u6469\u5175\u58eb|elmore_greatsword\nafk_ttmi_196|\u4e0d\u6b7b\u7684\u827e\u723e\u6469\u5c07\u8ecd|elmore_greatsword\nafk_ttmi_221|\u50b2\u6162\u7684\u963f\u65af\u6469\u592a|succubus_queen_kiss\nafk_ttmi_182|\u6b7b\u4ea1\u7684\u9ab7\u9acf\u8fd1\u885b\u5175|strong_femur forgotten_spear\nafk_ttmi_179|\u6b7b\u4ea1\u7684\u53f2\u5df4\u6258|sparto_shard\nafk_ttmi_171|\u6050\u6016\u7684\u5922\u9b58|wearying_dream\nafk_ttmi_170|\u6050\u6016\u7684\u5730\u7344\u72ac(\u652f\u914d)|cerberus_pin\nafk_ttmi_206|\u9ed1\u6697\u7684\u9ed1\u9a0e\u58eb|bk_lance\nafk_ttmi_47|\u9ad8\u5d19\u5b88\u8b77\u8005(\u7d05)|lava_fists\nafk_ttmi_48|\u9ad8\u5d19\u5b88\u8b77\u8005(\u85cd)|icestone_maul\nafk_ttmi_157|\u6b6a\u66f2\u7684\u6885\u675c\u838e|medusa_stinger\nafk_ttmi_156|\u6b6a\u66f2\u7684\u5947\u7f8e\u62c9|cerberus_horn\nafk_ttmi_194|\u4e0d\u6b7b\u7684\u827e\u723e\u6469\u9b54\u6cd5\u5e2b|elmore_greatsword\nafk_ttmi_216|\u50b2\u6162\u7684\u963f\u897f\u5854\u57fa\u5967|ashbeast_chain\nafk_ttmi_217|\u50b2\u6162\u7684\u601d\u514b\u5df4\u5973\u7687|succubus_queen_kiss\nafk_ttmi_155|\u6b6a\u66f2\u7684\u694a\u679c\u91cc\u6069|thorn_needle\nafk_ttmi_154|\u6b6a\u66f2\u7684\u4e9e\u529b\u5b89|cockatrice_gaze\nafk_ttmi_198|\u6b98\u5fcd\u7684\u840a\u80af|dark_metal_club\nafk_ttmi_199|\u6b98\u5fcd\u7684\u51b0\u539f\u8001\u864e|icefang_armguard\nafk_ttmi_7|\u6bd2\u6bba\u4eba\u8702|killerbee_sting\nafk_ttmi_69|\u6b7b\u4ea1\u7684\u53f8\u796d(\u5c0f\u60e1\u9b54)|necro_book\nafk_ttmi_184|\u5730\u7344\u7684\u9748\u9b42|red_wraith\nafk_ttmi_185|\u5730\u7344\u7684\u9748\u9b42(\u5927\u578b)|cold_blueflame\nafk_ttmi_207|\u9ed1\u6697\u7684\u601d\u514b\u5df4\u5973\u7687|succubus_queen_kiss\nafk_ttmi_205|\u9ed1\u6697\u7684\u706b\u7130\u6230\u58eb|warrior_blackblade\nafk_ttmi_100|\u6f06\u9ed1\u7684\u98df\u4eba\u5996\u7cbe\u738b|ogreking_collar\nafk_ttmi_98|\u6f06\u9ed1\u7684\u5730\u7344\u72ac|cerberus_pin\nafk_ttmi_127|\u8b8a\u7570\u6d77\u661f|starfish_arm\nafk_ttmi_129|\u8b8a\u7570\u89f8\u9b1a\u4eba|caveman_webbing\nafk_ttmi_175|\u6050\u6016\u7684\u963f\u845b\u59ae|genie_wishes\nafk_ttmi_173|\u6050\u6016\u7684\u4f0a\u5f17\u5229\u7279(\u652f\u914d)|genie_wishes\nafk_ttmi_210|\u4e0d\u6ec5\u7684\u9ab7\u9acf\u5f13\u7bad\u624b|bone_bow\nafk_ttmi_211|\u4e0d\u6ec5\u7684\u9ab7\u9acf\u6230\u58eb|strong_femur forgotten_spear\nafk_ttmi_59|\u51b7\u51bd\u7684 \u51b0\u4eba|frostdeath_breath\nafk_ttmi_60|\u51b7\u51bd\u7684 \u51b0\u77f3\u9ad8\u5d19|icestone_maul\nafk_ttmi_103|\u571f\u4e4b\u5b88\u8b77\u8005|earth_barrier\nafk_ttmi_200|\u6b98\u5fcd\u7684\u70c8\u708e\u7378|scorch_greatsword\nafk_ttmi_202|\u6b98\u5fcd\u7684\u963f\u897f\u5854\u57fa\u5967|ashbeast_chain\nafk_ttmi_107|\u5c0f\u72c4\u9ad8|water_orb\nafk_ttmi_109|\u5c0f\u5b89\u52a0\u65af|hellfire_hammer\nafk_ttmi_112|\u5c0f\u5df4\u85a9\u65af|gale_fistblade\nafk_ttmi_128|\u8b8a\u7570\u8725\u8734|evillizard_eye\nafk_ttmi_189|\u5730\u7344\u7684\u5e7c\u9f8d|drake_pawprint\nafk_ttmi_214|\u4e0d\u6ec5\u7684\u9ab7\u9acf\u9a0e\u58eb|bk_lance\nafk_ttmi_212|\u4e0d\u6ec5\u7684\u9ab7\u9acf\u8fd1\u885b\u5175|strong_femur forgotten_spear\nafk_ttmi_81|\u4f8f\u5112\u5f13\u624b|dwarf_sheet\nafk_ttmi_82|\u4f8f\u5112\u528d\u58eb|dwarf_chainmail\nafk_ttmi_83|\u4f8f\u5112\u69cd\u5175|dwarf_chainmail\nafk_ttmi_84|\u904a\u8d70\u7684\u5e7d\u9748(\u7d05)|magic_resist_shirt\nafk_ttmi_85|\u904a\u8d70\u7684\u5e7d\u9748(\u7da0)|wisp_thought\nafk_ttmi_86|\u4f8f\u5112\u5492\u8853\u5e2b|dwarf_sheet\nafk_ttmi_88|\u9577\u8005|elder_thunder\nafk_ttmi_89|\u963f\u52d2\u5c3c\u4e9e|spider_claw\nafk_ttmi_90|\u53db\u5f92 \u9577\u8005|elder_thunder\nafk_ttmi_134|\u60e1\u9748\u53ec\u559a\u7269|wisp_thought\nafk_ttmi_136|\u6df1\u6d77\u7a74\u5c45\u4eba|caveman_webbing\nafk_ttmi_137|\u96b1\u85cf\u7684\u6df1\u6d77\u7a74\u5c45\u4eba|caveman_webbing\nafk_ttmi_138|\u6df1\u6d77\u98df\u5c4d\u9b3c|ghoul_bracelet\nafk_ttmi_139|\u6df1\u6d77\u5de8\u5927\u9c77\u9b5a|croc_fang\nafk_ttmi_143|\u96b1\u85cf\u7684\u534a\u9b5a\u4eba|mermaid_tear\nafk_ttmi_144|\u5730\u5e95\u87f9\u4eba|crab_claw\nafk_ttmi_145|\u5730\u5e95\u5de8\u738b\u87f2|giantant_antenna\nafk_ttmi_146|\u5730\u5e95\u8725\u8734\u4eba|lizard_shield\nafk_ttmi_147|\u5730\u5e95\u86c7\u880d|scorpion_sting\nafk_ttmi_148|\u5730\u5e95\u9b54\u880d|scorpion_sting\nafk_ttmi_149|\u5730\u5e95\u591a\u773c\u602a|beholder_gaze\nafk_ttmi_150|\u5730\u5e95\u5de8\u738b\u9f9c|dragonturtle_shell\nafk_ttmi_151|\u5730\u5e95\u4f0a\u840a\u514b\u9813|deepfish_skin\nafk_ttmi_152|\u9a0e\u58eb\u54c8\u9054|soulreaper_dual\nafk_ttmi_153|\u9808\u66fc|fill_b39\nafk_ttmi_41|\u54c8\u8499\u5c07\u8ecd\u7684\u6028\u9748|fill_b01\nafk_ttmi_42|\u4ea1\u8005\u7684\u76e3\u7763\u5b98|reaper_scythe\nafk_ttmi_43|\u9ed1\u9a0e\u58eb\u968a\u9577|bk_lance\nafk_ttmi_92|\u90aa\u60e1\u7684\u9ad8\u5d19|lava_fists\nafk_ttmi_93|\u7ffc\u9b54|fill_m27\nafk_ttmi_94|\u90aa\u60e1\u7684\u98df\u4eba\u5996\u7cbe|ogre_mawashi\nafk_ttmi_95|\u90aa\u60e1\u7684\u98df\u4eba\u5996\u7cbe\u9996\u9818|ogreking_collar\nafk_ttmi_96|\u90aa\u60e1\u7684\u9ed1\u9a0e\u58eb|bk_lance\nafk_ttmi_97|\u6f06\u9ed1\u7684\u98df\u4eba\u5996\u7cbe|ogre_mawashi\nafk_ttmi_99|\u5b89\u666e\u6cd5\u5e2b|warlock_grimoire\nafk_ttmi_102|\u5947\u7f8e\u62c9\u723e\u5fb7|cerberus_horn\nafk_ttmi_104|\u6c34\u4e4b\u5b88\u8b77\u8005|water_barrier\nafk_ttmi_105|\u706b\u4e4b\u5b88\u8b77\u8005|fire_barrier\nafk_ttmi_106|\u98a8\u4e4b\u5b88\u8b77\u8005|wind_barrier\nafk_ttmi_108|\u72c4\u9ad8|fill_b12\nafk_ttmi_110|\u5b89\u52a0\u65af|fill_b13\nafk_ttmi_113|\u5df4\u85a9\u65af|fill_b14\nafk_ttmi_115|\u60e1\u9b54\u5be6\u9a57\u9ad4(\u9ed1\u6697\u5b89\u7279)|ent_bark\nafk_ttmi_116|\u60e1\u9b54\u5be6\u9a57\u9ad4(\u7194\u5ca9\u9ad8\u5d19)|lava_fists\nafk_ttmi_117|\u60e1\u9b54\u5be6\u9a57\u9ad4(\u98df\u8150\u7378)|fill_m16\nafk_ttmi_118|\u60e1\u9b54\u5be6\u9a57\u9ad4(\u9b54\u72fc)|blackmane_coat\nafk_ttmi_119|\u60e1\u9b54\u5be6\u9a57\u9ad4(\u53f2\u840a\u59c6)|corrosive_jelly_skin\nafk_ttmi_120|\u60e1\u9b54\u5be6\u9a57\u9ad4(\u6df1\u6df5\u4e4b\u82b1)|bombflower_core\nafk_ttmi_121|\u60e1\u9b54\u5be6\u9a57\u9ad4(\u63d0\u5361\u723e \u85a9\u5fb7\u6ce5\u5076)|mud_idol\nafk_ttmi_122|\u60e1\u9b54\u5be6\u9a57\u9ad4(\u6df1\u6df5\u706b\u9748)|fill_m17\nafk_ttmi_124|\u79d8\u5bc6\u5be6\u9a57\u5ba4\u8b66\u5099\u968a(\u69cd\u5175)|lining_chainshirt\nafk_ttmi_125|\u79d8\u5bc6\u5be6\u9a57\u5ba4\u8b66\u5099\u968a(\u7a7a\u5175)|wing_chaos_blades\nafk_ttmi_126|\u79d8\u5bc6\u5be6\u9a57\u5ba4\u9a0e\u5175|soulreaper_dual\nafk_ttmi_130|\u5be6\u9a57\u8b8a\u7570\u602a(\u5486\u54ee\u7ffc\u9b54)|fill_m60\nafk_ttmi_131|\u5be6\u9a57\u8b8a\u7570\u602a(\u6c34\u6676\u60e1\u9b54)|fill_m61\nafk_ttmi_132|\u5be6\u9a57\u8b8a\u7570\u602a(\u8766\u87f9\u7570\u9b54)|crab_claw\nafk_ttmi_133|\u53ef\u7591\u7684\u9b54\u65cf\u53f2\u52d2\u592b|fill_b37\nafk_boss_mutant|\u8b8a\u7570\u5be6\u9a57\u9ad4|fill_b38\nafk_ttmi_44|\u602a\u624b(\u9ad8\u5d19\u7814\u7a76\u6240)|monsterhand_skin\nafk_ttmi_45|\u725b\u4eba\u9ad8\u5d19|steel_bulwark\nafk_ttmi_50|\u6cf0\u5766\u9ad8\u5d19|iron_stone_shield\nafk_mb_kraken|\u5927\u738b\u70cf\u8cca|mermaid_tear boss_kraken\nafk_ttmi_23|\u5f37\u76dc\u72d9\u64ca\u624b|bandit_token\nafk_ttmi_24|\u5f37\u76dc(\u5200)|bandit_token\nafk_ttmi_25|\u5f37\u76dc(\u91d8\u9318)|bandit_token\nafk_ttmi_26|\u5f37\u76dc\u6e38\u64ca\u968a\u9577|bandit_token\nafk_ttmi_27|\u827e\u591a\u502b|giant_clubfrag\nafk_ttmi_28|\u5b89\u666e|amp_staff\nafk_ttmi_2|\u68ee\u6797\u8001\u864e|whitetiger_coat\nafk_ttmi_29|\u6df1\u6df5\u4e4b\u82b1|bombflower_core\nafk_ttmi_31|\u90aa\u60e1\u7684\u590f\u6d1b\u4f2f|spider_claw\nafk_ttmi_1|\u8725\u8734|evillizard_eye\nafk_ttmi_32|\u512a\u5361|yuka_blowdart\nafk_ttmi_34|\u90aa\u60e1\u7684\u694a\u679c\u91cc\u6069|thorn_needle\nafk_ttmi_35|\u5361\u4f0a\u62c9|kaira_fang\nafk_ttmi_36|\u5e03\u840a\u5fb7|bara_wing\nafk_ttmi_37|\u827e\u6258|eto_whip\nafk_ttmi_18|\u5730\u9f8d\u7684\u83ab\u59ae\u4e9e|monia_sandals\nafk_ttmi_19|\u6ce5\u9f8d(\u5730)|fill_b68\nafk_ttmi_20|\u5730\u9f8d\u7684\u7cbe\u82f1\u5175|giant_toothpick\nafk_ttmi_21|\u8352\u9f8d(\u5730)|fill_b70\nafk_ttmi_22|\u6050\u6016\u7684\u5b89\u5854\u745e\u65af|fill_b72\nafk_ttmi_51|\u7cbe\u92b3 \u4f8f\u5112\u5f13\u624b|dwarf_chainmail\nafk_ttmi_52|\u7cbe\u92b3 \u4f8f\u5112\u528d\u58eb|dwarf_chainmail\nafk_ttmi_53|\u7cbe\u92b3 \u4f8f\u5112\u69cd\u5175|dwarf_chainmail\nafk_ttmi_54|\u7cbe\u92b3 \u4f8f\u5112\u65a7\u982d\u5175|dwarf_chainmail\nafk_ttmi_57|\u51b0\u4e4b\u5973\u738b\u7981\u885b\u5175(\u5f13)|frostdeath_breath\nafk_ttmi_58|\u51b0\u4e4b\u5973\u738b\u7981\u885b\u5175(\u77db)|frostdeath_breath\nafk_ttmi_61|\u51b7\u51bd\u7684 \u6bd2\u880d|scorpion_sting\nafk_ttmi_62|\u6d3b\u93a7\u7532(\u528d)|armor_spareblade\nafk_ttmi_63|\u9583\u96fb\u7403|fill_m23\nafk_ttmi_64|\u679c\u51cd\u602a|corrosive_jelly_skin\nafk_ttmi_65|\u6d3b\u93a7\u7532(\u76fe\u724c)|armor_spareblade\nafk_ttmi_67|\u6df7\u6c8c\u7684\u53f8\u796d(\u7a7a\u5175)|wing_chaos_blades\nafk_ttmi_72|\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u5c0f\u60e1\u9b54)|fill_m50\nafk_ttmi_73|\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u5df4\u5217\u65af)|fill_m51\nafk_ttmi_78|\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u7a7a\u5175)|wing_chaos_blades\nafk_ttmi_79|\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u9a0e\u5175)|fill_m56\nafk_ttmi_80|\u706b\u7130\u4e4b\u5f71|fill_b17\nafk_ttmi_12|\u746a\u4f9d\u5974|lizard_shield\nafk_ttmi_16|\u746a\u4f9d\u5974\u590f\u9580|evillizard_eye\nafk_ttmi_3|\u8725\u8734\u4eba\u528d\u58eb|lizard_shield\nafk_ttmi_4|\u8725\u8734\u4eba\u6230\u58eb|lizard_shield\nafk_ttmi_5|\u8725\u8734\u4eba\u9b54\u6cd5\u5e2b|evillizard_eye\nafk_ttmi_6|\u5361\u723e\u514b|jack_sling\nafk_ttmi_8|\u4f69\u5229\u514b|griffin_claw\nafk_ttmi_9|\u83f2\u723e\u83f2\u723e|harvey_claw\nafk_ttmi_11|\u85cd\u54c8\u7dad|harvey_claw\nafk_ttmi_13|\u8352\u9f8d(\u98a8)|fill_b69\nafk_ttmi_15|\u98a8\u9f8d\u7684\u5b88\u8b77\u8005|fill_b63\nafk_ttmi_17|\u6050\u6016\u7684\u6797\u5fb7\u62dc\u723e|fill_b76\nafk_nz_afk_nzm_p_cactus_82|\u760b\u72c2\u4ed9\u4eba\u638c|fill_m02\nafk_nz_afk_nzm_p_spore_82|\u5b62\u5b50\u4eba|fill_m03\nafk_nz_afk_nzm_p_cactusdog_82|\u4ed9\u4eba\u638c\u72d7|fill_m01\nafk_nz_afk_nzm_p_beetle_83|\u7532\u87f2|fill_m07\nafk_nz_afk_nzm_p_bug_83|\u6bd2\u87f2|fill_m09\nafk_nz_afk_nzm_p_wingspider_83|\u7ffc\u8718\u86db|fill_m10\nafk_nz_afk_nzm_p_hippogriff_83|\u9df9\u7345|fill_m08\nafk_nz_afk_nzm_p_desertlizard_83|\u6c99\u6f20\u8725\u8734|fill_m11\nafk_nz_afk_nzm_p_sandfin_84|\u6c99\u9c2d|fill_m19\nafk_nz_afk_nzm_p_sabertooth_84|\u528d\u9f52\u864e|fill_m20\nafk_nz_afk_nzm_p_bluetongue_84|\u85cd\u820c|fill_m18\nafk_nz_afk_nzm_p_rockwar_84|\u5ca9\u77f3\u6230\u58eb|fill_b04\nafk_nz_afk_nzm_p_sandman_84|\u6c99\u4eba|fill_b02\nafk_nz_afk_nzm_p_rockbeast_84|\u5ca9\u77f3\u91ce\u7378|fill_b03\nafk_nz_afk_nzm_p_thief_war_85_fire|\u76dc\u8cca\u5718\u6230\u58eb|fill_m12\nafk_nz_afk_nzm_p_thief_mage_85_fire|\u76dc\u8cca\u5718\u9b54\u6cd5\u5e2b|fill_m14\nafk_nz_afk_nzm_p_thief_bow_85_fire|\u76dc\u8cca\u5718\u5f13\u624b|fill_m13\nafk_nz_afk_mb_bandit_85_fire|\u5f37\u76dc\u7684\u6e38\u64ca\u982d\u5b50 \u5df4\u6d1b|bandit_token boss_bandit\nafk_nz_afk_nzm_p_earthgolem_86_fire|\u4f69\u7279\u62c9\u5927\u5730\u9b54\u50cf|fill_b26\nafk_nz_afk_nzm_p_golem_86_fire|\u4f69\u7279\u62c9\u9b54\u50cf|fill_b27\nafk_nz_afk_nzm_p_guardian_86_fire|\u4f69\u7279\u62c9\u5b88\u8b77\u8005|fill_b28\nafk_ttmi_158|\u6b6a\u66f2\u7684\u86c7\u5973|mutant_lamia_scale\nafk_ttmi_160|\u942e\u5200\u6b7b\u795e\u7684\u76e3\u8996\u8005|reaper_scythe\nafk_ttmi_161|\u6b6a\u66f2\u7684\u6f54\u5c3c\u65af\u5973\u738b|fill_b44\nafk_ttmi_162|\u4e0d\u5e78\u7684\u5bc6\u5bc6|evilchest_relic\nafk_ttmi_163|\u4e0d\u5e78\u7684\u9b54\u72fc|blackmane_coat\nafk_ttmi_165|\u4e0d\u5e78\u7684\u6b7b\u4ea1\u4e4b\u528d|swordsman_underwear\nafk_ttmi_167|\u4e0d\u5e78\u7684\u53f2\u5854\u4f2f\u6d1b|fill_b43\nafk_ttmi_168|\u4e0d\u5e78\u7684\u5e7b\u8c61\u773c\u9b54(\u652f\u914d)|fill_b45\nafk_ttmi_169|\u6050\u6016\u7684\u706b\u708e\u86cb(\u652f\u914d)|flame_belt\nafk_ttmi_174|\u6050\u6016\u7684\u963f\u5361\u6797|djinn_promise\nafk_ttmi_176|\u6050\u6016\u7684\u5438\u8840\u9b3c(\u652f\u914d)|fill_b46\nafk_ttmi_177|\u6b7b\u4ea1\u7684\u4eba\u5f62\u6bad\u5c4d|zombie_shin\nafk_ttmi_180|\u6b7b\u4ea1\u7684\u9ab7\u9acf\u65a7\u624b|strong_femur forgotten_spear\nafk_ttmi_181|\u6b7b\u4ea1\u7684\u9ab7\u9acf\u795e\u5c04\u624b|bone_bow\nafk_ttmi_178|\u6b7b\u4ea1\u7684\u9b6f\u80af|sparto_shard\nafk_ttmi_183|\u6b7b\u4ea1\u7684\u6bad\u5c4d\u738b(\u652f\u914d)|fill_b58\nafk_ttmi_187|\u5730\u7344\u7684\u9b54\u6cd5\u5e2b|mana_spring_boots\nafk_ttmi_188|\u5730\u7344\u7684\u92fc\u9435\u9ad8\u5d19|iron_stone_shield\nafk_ttmi_191|\u5730\u7344\u7684\u9ed1\u8c79(\u652f\u914d)|fill_b59\nafk_ttmi_192|\u4e0d\u6b7b\u7684\u98df\u5c4d\u9b3c|ghoul_fang\nafk_ttmi_195|\u4e0d\u6b7b\u7684\u51f1\u4f0a\u745f|elmore_greatsword\nafk_ttmi_197|\u4e0d\u6b7b\u7684\u6728\u4e43\u4f0a\u738b(\u652f\u914d)|fill_b60\nafk_ttmi_201|\u6b98\u5fcd\u7684\u5eb7\u6069\u5fb7|icefang_armguard\nafk_ttmi_203|\u6b98\u5fcd\u7684\u827e\u8389\u7d72|fill_b61\nafk_ttmi_208|\u9ed1\u6697\u7684\u6f54\u897f|succubus_queen_kiss\nafk_ttmi_209|\u9ed1\u6697\u7684\u9a0e\u58eb\u8303\u5fb7|fill_b62\nafk_ttmi_213|\u4e0d\u6ec5\u7684\u62c9\u5eab\u5361|sparto_shard\nafk_ttmi_215|\u4e0d\u6ec5\u7684\u5deb\u5996(\u652f\u914d)|fill_b64\nafk_ttmi_219|\u50b2\u6162\u7684\u5967\u99ac\u723e|fill_b65\nafk_ttmi_220|\u50b2\u6162\u7684\u70cf\u683c\u5974\u65af|fill_b66\nafk_ttmi_222|\u6f54\u5c3c\u65af\u5973\u738b|fill_m62\nafk_ttmi_223|\u5e7b\u8c61\u773c\u9b54|fill_m63\nafk_ttmi_224|\u5438\u8840\u9b3c|fill_m64\nafk_ttmi_225|\u6bad\u5c4d\u738b|fill_m65\nafk_ttmi_226|\u9ed1\u8c79|fill_m66\nafk_ttmi_227|\u6728\u4e43\u4f0a\u738b(\u652f\u914d)|fill_m67\nafk_ttmi_228|\u827e\u8389\u7d72(\u652f\u914d)|fill_m68\nafk_ttmi_229|\u9a0e\u58eb\u8303\u5fb7(\u652f\u914d)|fill_m69\nafk_ttmi_230|\u5deb\u5996|fill_m70\nafk_ttmi_231|\u70cf\u683c\u5974\u65af|fill_m71\nafk_ttmi_232|\u90aa\u60e1\u7684\u942e\u5200\u6b7b\u795e(\u652f\u914d)|fill_b71";
 const MEND={chips:30,gold:3e5},SAME=10,MIX=15,CHIP=10,LATE=1;
 const PARTS=new Set(['wpn','armor','helm','cloak','tshirt','gloves','boots','shield','shin','belt','amulet','ring','ear']);
 const N=v=>Number(v)||0,P=()=>typeof player!=='undefined'&&player&&player.cls?player:null;
 const slotOf=base=>{const d=DB.items[base];return !d?'':d.type==='wpn'?'wpn':String(d.slot||'');};
 const plans=new Map(),chips=new Map(),broken=new Map();
 for(const r of SRC.split('\n')){
  const [key,name,list]=r.split('|'),bases=list.split(' ').map(x=>'relic_'+x).filter(x=>DB.items[x]&&PARTS.has(slotOf(x)));if(!bases.length)continue;
  const chip='numeric_splinter_'+key,plan={key,name,chip,bases};plans.set(name,plan);chips.set(chip,plan);
  const icon=getIconUrl(DB.items[bases[0]]);
  DB.items[chip]={n:name+'\u7684\u7834\u640d\u907a\u7269',type:'misc',p:0,gachaWeight:0,noSell:true,noJunk:true,c:'text-sky-300',...(icon?{img:icon}:{}),d:'\u540c\u4e00\u7a2e\u602a\u7269\u7684 10 \u7247\u53ef\u4ee5\u8acb\u71c3\u67f3\u6751\u7684\u788e\u7247\u5de5\u5320\u62fc\u6210\u7834\u788e\u907a\u7269\u3002'};
  for(const b of bases){const id='numeric_fracture_'+key+':'+b;broken.set(id,{base:b,name,plan});const d=DB.items[b];DB.items[id]={n:'\u7834\u788e\u7684'+d.n,type:'misc',p:0,gachaWeight:0,noSell:true,noJunk:true,c:'c-relic',img:getIconUrl(d),d:'\u4f86\u81ea'+name+'\u3002\u53ef\u4ee5\u8acb\u71c3\u67f3\u6751\u7684\u788e\u7247\u5de5\u5320\u4fee\u5fa9\u6210\u771f\u6b63\u7684\u907a\u7269\u3002'};}
 }
 
 {const o=W.killMob;W.killMob=function(i){let m=null,p=P();try{m=mapState.mobs[i]||null;}catch(e){}const live=m&&!m._dead,r=o.apply(this,arguments);
  try{if(live&&m._dead&&p&&p===P()&&!p.classicMode&&!m.noGold){const pl=plans.get(m.n);if(pl&&Math.random()*1000<(N(p.rebirth)>0?LATE:CHIP))W.gainItem(pl.chip,1);}}catch(e){console.warn('[broken-relic]',e);}return r;};
  try{(0,eval)('killMob = window.killMob');}catch(e){}}
 
 const count=(p,id)=>(p.inv||[]).reduce((n,x)=>n+(x&&x.id===id&&!x.lock?N(x.cnt)||1:0),0);
 const total=p=>[...chips.keys()].reduce((n,id)=>n+count(p,id),0);
 function spend(p,id,n){for(let i=p.inv.length-1;i>=0&&n>0;i--){const x=p.inv[i];if(!x||x.id!==id||x.lock)continue;const c=N(x.cnt)||1,k=Math.min(n,c);n-=k;if(k===c)p.inv.splice(i,1);else x.cnt=c-k;}if(n)throw Error('\u6750\u6599\u4e0d\u5920\u3002');}
 function grind(p,n){if(total(p)<n)throw Error('\u7834\u640d\u907a\u7269\u4e0d\u5920\uff08\u9700\u8981 '+n+' \u7247\uff09\u3002');for(const [id,k] of [...chips.keys()].map(id=>[id,count(p,id)]).filter(x=>x[1]).sort((a,b)=>a[1]-b[1])){const u=Math.min(n,k);spend(p,id,u);if(!(n-=u))return;}}
 function put(p,id,extra){const it={id,uid:typeof uid==='function'?uid():String(Date.now()+Math.random()),cnt:1,en:0,bless:false,anc:false,attr:false,seteff:false,lock:false,junk:false,...extra};const x=W.invAddOrStack?W.invAddOrStack(it):null;if(!x)p.inv.push(it);return it;}
 const ACT={
  join(p,v){const pl=chips.get(v.id);if(!pl||!pl.bases.includes(v.base))throw Error('\u8acb\u5148\u9078\u64c7\u8981\u62fc\u6210\u54ea\u4e00\u4ef6\u3002');spend(p,pl.chip,SAME);const id='numeric_fracture_'+pl.key+':'+v.base;put(p,id);return '\u62fc\u6210\u4e86'+DB.items[id].n+'\u3002';},
  mix(p){grind(p,MIX);const l=[...broken.keys()],id=l[Math.floor(Math.random()*l.length)];put(p,id);return '\u62fc\u6210\u4e86'+DB.items[id].n+'\u3002';},
  mend(p,v){const f=broken.get(v.id);if(!f)throw Error('\u627e\u4e0d\u5230\u9019\u4ef6\u7834\u788e\u907a\u7269\u3002');if(N(p.gold)<MEND.gold)throw Error('\u91d1\u5e63\u4e0d\u5920\uff08\u9700\u8981 '+MEND.gold.toLocaleString()+'\uff09\u3002');spend(p,v.id,1);grind(p,MEND.chips);p.gold-=MEND.gold;const it=put(p,f.base,{bnd:2,reRestored:true});try{if(W.__afkAcStamp)W.__afkAcStamp(it);if(typeof registerRelicObtained==='function')registerRelicObtained(f.base);}catch(e){}return '\u4fee\u5fa9\u6210'+DB.items[f.base].n+'\u3002';}
 };
 function act(op,v){
  const p=P();if(!p||p.classicMode||p.dead||typeof state!=='undefined'&&state.ff)return {ok:false,msg:'\u73fe\u5728\u4e0d\u80fd\u4f7f\u7528\u3002'};
  const inv=JSON.stringify(p.inv),gold=p.gold;let msg;
  const back=()=>{p.inv=JSON.parse(inv);p.gold=gold;};
  try{msg=ACT[op](p,v||{});if(W.saveGame()===false)throw Error('\u5b58\u6a94\u5931\u6557\uff0c\u4ec0\u9ebc\u90fd\u6c92\u6709\u6539\u8b8a\u3002');}catch(e){back();return {ok:false,msg:e.message};}
  try{calcStats();updateUI();renderTabs(true);}catch(e){}return {ok:true,msg};
 }
 
 const NPC='npc_afk_shardsmith',NAME='\u788e\u7247\u5de5\u5320',esc=K.esc,ui={msg:'',ok:true};
 function html(){
  const p=P();if(!p)return '';if(p.classicMode)return '<div class="afk-ax">\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u7834\u788e\u907a\u7269\u3002</div>';
  const all=total(p),h=['<div class="afk-ax"><div class="'+(ui.ok?'ax-msg':'ax-err')+'" role="status">'+esc(ui.msg)+'</div>'];
  h.push('<div class="ax-h">\u62fc\u5408\uff08\u7834\u640d\u907a\u7269 '+all+' \u7247\uff09</div>');
  for(const [id,pl] of chips){const n=count(p,id);if(!n)continue;
   h.push(K.rowHtml({ico:K.itemIco(id,true),name:esc(DB.items[id].n),req:K.reqTxt(n,SAME,'\u7247'),pick:'<select aria-label="\u62fc\u6210\u54ea\u4e00\u4ef6">'+pl.bases.map(b=>'<option value="'+b+'">'+esc(DB.items[b].n)+'</option>').join('')+'</select>',btns:[[JSON.stringify({op:'join',id}),'\u62fc\u5408',n>=SAME]]},'data-br'));}
  h.push(K.rowHtml({name:'\u96a8\u6a5f\u62fc\u5408',desc:'\u4e0d\u5206\u602a\u7269\uff0c\u96a8\u6a5f\u62fc\u6210\u4e00\u4ef6\u7834\u788e\u907a\u7269\u3002',req:K.reqTxt(all,MIX,'\u7247'),btns:[[JSON.stringify({op:'mix'}),'\u62fc\u5408',all>=MIX]]},'data-br'));
  const bag=(p.inv||[]).filter(x=>x&&broken.has(x.id));
  h.push('<div class="ax-h">\u80cc\u5305\u88e1\u7684\u7834\u788e\u907a\u7269</div>');if(!bag.length)h.push('<div class="ax-note">\u76ee\u524d\u6c92\u6709\u3002</div>');
  for(const x of bag){const f=broken.get(x.id);
   h.push(K.rowHtml({ico:K.itemIco(f.base,true),name:esc(DB.items[x.id].n)+(N(x.cnt)>1?' ×'+x.cnt:''),req:K.reqTxt(all,MEND.chips,'\u7247')+'\u3000'+K.reqTxt(N(p.gold),MEND.gold,'\u91d1\u5e63'),btns:[[JSON.stringify({op:'mend',id:x.id}),'\u4fee\u5fa9\u6210\u907a\u7269',!x.lock&&all>=MEND.chips&&N(p.gold)>=MEND.gold]]},'data-br'));}
  return h.join('')+'</div>';
 }
 function draw(box){if(!box)return;K.css();K.repaint(box,html());
  if(box.__br)return;box.__br=true;box.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-br]');if(!b||b.disabled||!box.contains(b))return;const v=JSON.parse(b.getAttribute('data-br')),s=b.parentNode.querySelector('select');if(s)v.base=s.value;const r=act(v.op,v);ui.msg=r.msg;ui.ok=r.ok;K.repaint(box,html());});}
 const home=()=>{for(const [id,t] of Object.entries(DB.towns||{}))if((t.npcs||[]).some(x=>x&&/\u54c8\u746a\u5927\u5e2b/.test(x.n||'')))return id;return '';};
 const place=()=>{const t=home();if(t)K.addNpc(t,{id:NPC,n:NAME,title:'\u7834\u788e\u907a\u7269',type:'quest',classicHide:true,d:'\u628a\u602a\u7269\u8eab\u4e0a\u6389\u843d\u7684\u907a\u7269\u788e\u7247\u62fc\u56de\u539f\u6a23\u7684\u5de5\u5320\u3002'});return !!t;};
 if(!place())W.addEventListener('load',place);
 K.hookNpc(NPC,NAME,'\u7834\u788e\u907a\u7269',box=>{ui.msg='';draw(box);});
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
 const had=new WeakSet();   
 function begin(p){had.add(p);const b=book();p.afkAc.tr=[];write(p,b);b[role(p)].n=Number(b[role(p)].n)||0;keep(b);}
 
 function check(p=P()){
  if(!p||p.classicMode&&!p.afkAc)return;try{if(!obj(p.afkAc)||!obj(p.afkPlay))return;}catch(e){return;}had.add(p);
  const id=role(p),b=book(),mine=b[id],pl=places(id),l=list(p),ar=areas(p,b),have=pl.filter(([a,k])=>a<3&&ar[a]&&k in ar[a]).length,found=[];
  if(!l&&!have){const known=mine&&Array.isArray(mine.l),late=known&&(Number(p._clkSeen)||0)>(mine.since||0)+60000||played(p);p.afkAc.tr=known?mine.l.slice():[];write(p,b);b[id].n=Math.max(Number(b[id].n)||0,top(p.afkAc.tr));keep(b);if(late)note('erased','','\u6574\u4efd\u5c65\u6b77\u4e0d\u898b\u4e86',p);return scan(p);}
  const cur=l||[],code=coder(id,cur),bad=pl.filter(([a,k],i)=>a<3&&(!ar[a]||ar[a][k]!==code(i))).length;if(!l||bad)found.push(['erased','','\u5c0d\u4e0d\u4e0a '+bad+' \u8655']);
  if(l&&high(p)>Math.max(top(l),Number((mine||{}).n)||0))found.push(['erased','','\u9053\u5177\u4e0a\u7684\u7de8\u865f\u6bd4\u5c65\u6b77\u5927']);for(const k of BAIT)if(p[k]!==bait(id,k))found.push(['honey',k,String(p[k])]);
  try{const c=get.call(LS,CFG);if(c&&c!==CONFIG)found.push(['honey',CFG,'']);}catch(e){}
  const merged=new Map();for(const x of [...(mine&&Array.isArray(mine.l)?mine.l:[]),...cur])if(obj(x)&&x.n)merged.set(x.n+'|'+x.at,x);
  p.afkAc.tr=[...merged.values()].sort((x,y)=>x.n-y.n||x.at-y.at);write(p,b);b[id].n=Math.max(Number(b[id].n)||0,top(p.afkAc.tr));keep(b);
  for(const x of found)note(x[0],x[1],x[2],p);scan(p);
 }
 
 function scan(p){const AU=W.LineageItemAudit,GR=W.LineageGrade;for(const it of [...(p.inv||[]),...Object.values(p.eq||{})]){if(!it||it.tr)continue;const d=DB.items[it.id];let why='';
  try{if(d&&AU&&AU.item(it,d).sealed)why='\u6c92\u6709\u4f86\u6e90\u5370\u8a18';else if(GR&&(it.reGrade||it.gd)&&!GR.honest(it))why='\u54c1\u968e\u6c92\u6709\u6389\u843d\u7d00\u9304';}catch(e){}if(why)tag(it,note('source',it.uid==null?it.id:it.uid,why+' '+it.id,p));}}
 function audit(p){const l=list(p)||[],id=role(p),ar=areas(p,book()),code=coder(id,l);return {count:l.length,max:top(l),hash:digest(l),bad:places(id).filter(([a,k],i)=>a<3&&(!ar[a]||ar[a][k]!==code(i))).length,bait:BAIT.filter(k=>p[k]!==bait(id,k)),started:!!list(p),played:played(p),item:high(p),worst:l.reduce((m,x)=>Math.max(m,x.lv||0),0),list:l.slice(-200)};}
 {const o=W.itemSig,f=function(it){return o.apply(this,arguments)+(it&&it.tr?'|T'+it.tr:'');};Object.keys(o).forEach(k=>{f[k]=o[k];});W.itemSig=f;try{(0,eval)('itemSig = window.itemSig');}catch(e){}}
 {const o=W.loadGame;if(typeof o==='function'){W.loadGame=function(){const r=o.apply(this,arguments);try{check();}catch(e){console.warn('[trace]',e);}return r;};try{(0,eval)('loadGame = window.loadGame');}catch(e){}}}
 {const o=W.saveGame;if(typeof o==='function'){W.saveGame=function(){try{const p=P();if(p&&obj(p.afkAc)&&obj(p.afkPlay)&&!list(p)&&!(book()[role(p)])){const gone=had.has(p);begin(p);if(gone)note('erased','','\u904a\u6232\u4e2d\u6574\u4efd\u5c65\u6b77\u4e0d\u898b\u4e86',p);}}catch(e){}return o.apply(this,arguments);};try{(0,eval)('saveGame = window.saveGame');}catch(e){}}}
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

  
  var GL = '\u0337\u0338\u0335\u0334\u2591\u2592\u2593\u2588\u2599\u259b\u259c\u259f\u25c8\u25c7\u2307\u2301\u235c\u2349\u2394\u23c3\u23da';
  var garble = function (n) { var s = ''; for (var i = 0; i < n; i++) s += GL.charAt(Math.floor(Math.random() * GL.length)); return s; };
  DB.items.afk_glitch = { n: garble(6), type: 'misc', p: 0, gachaWeight: 0, noSell: true, noTrade: true, c: 'text-slate-500', img: 'assets/icons/items/\u539f\u77f3\u788e\u7247.png', d: garble(18) };

  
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
    sys('<span class="text-red-300 font-bold">\u26a0 \u300c' + (d ? d.n : '\uff1f') + '\u300d\u7684\u53d6\u5f97\u7d00\u9304\u7570\u5e38\uff0c\u5df2\u79fb\u5230\u9694\u96e2\u5340\uff0c3 \u5929\u5f8c\u522a\u9664\u3002</span>');
    return true;
  };

  
  
  
  var S_FROM = Date.UTC(2026, 10, 14, 16, 0);   
  
  var S_TIER = function (id) { var d = DB.items[id]; return !!d && (String(id) === '99998' || String(id) === '99999' || !!d.gmOnly); };
  var scan = function (force) {
    var p = P(); if (!p || p.classicMode) return;
    var a = store(p), changed = false;
    var back = a.q.filter(function (x) { return x && x.it && x.it.id !== 'afk_glitch'; });
    if (back.length) { back.forEach(function (x) { p.inv.push(x.it); }); sys('<span class="text-emerald-300">\u5148\u524d\u79fb\u5230\u9694\u96e2\u5340\u7684 ' + back.length + ' \u4ef6\u9053\u5177\u5df2\u653e\u56de\u80cc\u5305\u3002</span>'); changed = true; }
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
          try { sys('<span class="text-emerald-300">\u5bc6\u5967\u5361\u7684\u5c01\u5370\u89e3\u9664\u4e86\u3002</span>'); } catch (e) {}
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
        if (freed) { fixed += freed; dueCache.v = null; try { sys('<span class="text-emerald-300 font-bold">\u5c01\u5370\u671f\u6eff\uff0c\u5c01\u5370\u4e2d\u7684\u9053\u5177\uff08' + freed + ' \u4ef6\uff09\u5168\u90e8\u89e3\u9664\u4e86\u3002</span>'); } catch (e) {} }
      }
      if (availH() >= ONCE_H || Date.now() >= ONCE_DUE) {
        var all400 = availH() >= ONCE_H;
        var freed2 = 0, free2 = function (x, cost) { if (!all400 && !(Number(x.t) < ONCE_DUE)) return; x.c = Math.max(Number(x.c) || 0, cost); x.f = 0; x.k = stSig(x); freed2++; };
        list.forEach(function (it) { if (it && !it.afkDup && sKind(it.id) && it.acs && sealedStamp(it.acs)) free2(it.acs, costNow(it)); });
        mioXs.forEach(function (x) { if (sealedStamp(x)) free2(x, SEAL_H.genesis); });
        if (freed2) { fixed += freed2; dueCache.v = null; try { sys('<span class="text-emerald-300 font-bold">\u5c01\u5370\u89e3\u9664\uff1a' + (all400 ? '\u5e33\u865f\u904a\u73a9\u6eff 400 \u5c0f\u6642\uff0c' : '12/1 \u4e4b\u524d\u5c01\u5370\u7684') + '\u9053\u5177\uff08' + freed2 + ' \u4ef6\uff09\u5168\u90e8\u89e3\u9664\u4e86\u3002</span>'); } catch (e) {} }
      }
      var n = 0; list.forEach(function (it) { if (unsealOne(it)) { n++; try { sys('<span class="text-emerald-300">\u300c' + (DB.items[it.id] ? DB.items[it.id].n : it.id) + '\u300d\u7684\u5c01\u5370\u89e3\u9664\u4e86\u3002</span>'); } catch (e) {} } });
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
      if (x.k !== stSig(x)) { if (isT) found = { never: '\u5370\u8a18\u4e0d\u7b26' }; return; }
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
    if (!found && target && target.afkDup) found = { never: '\u8907\u672c' };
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
    var t = !L ? '' : (L.acct != null && L.h > 0) ? '\u5e33\u865f\u76ee\u524d ' + Math.floor(L.acct).toLocaleString() + '\uff0f400 \u5c0f\u6642\uff0c\u6eff 400 \u5c0f\u6642\u81ea\u52d5\u89e3\u9664' : L.never ? (L.never === '\u8907\u672c' ? '\u540c\u4e00\u4ef6\u9053\u5177\u51fa\u73fe\u5728\u5169\u8655\uff0c\u4e0d\u6703\u81ea\u52d5\u89e3\u9664' : '\u4e0d\u6703\u81ea\u52d5\u89e3\u9664') : L.due != null ? (L.t > 0 ? '\u7d04 ' + Math.ceil(L.t).toLocaleString() + ' \u5c0f\u6642\u5f8c\uff08' + (new Date(L.due).getMonth() + 1) + '/' + new Date(L.due).getDate() + ' ' + ('0' + new Date(L.due).getHours()).slice(-2) + ':' + ('0' + new Date(L.due).getMinutes()).slice(-2) + '\uff09\u81ea\u52d5\u89e3\u9664' : '\u4e00\u5206\u9418\u5167\u81ea\u52d5\u89e3\u9664') : L.h > 0 ? '\u518d\u904a\u73a9\u7d04 ' + Math.ceil(L.h).toLocaleString() + ' \u5c0f\u6642\u81ea\u52d5\u89e3\u9664' : '\u4e00\u5206\u9418\u5167\u81ea\u52d5\u89e3\u9664';
    return '<span class="font-bold" style="color:#f87171;border:1px solid #f87171;border-radius:4px;padding:0 6px;margin-right:4px">\u5c01\u5370</span>' + (t ? '<span style="color:#fca5a5;font-size:12px">' + t + '</span>' : '') + '<br>';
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
        if (!unlocked && !isOwner(p)) { try { W.LineageTrace.note('f12', id, '×' + (Number(arguments[1]) || 1)); } catch (e) {} if (S_TIER(id) && Date.now() >= S_FROM) return giveGlitch(p); try { console.warn('\u70b8\u96de\u52c7\u8005'); } catch (e) {} return false; }   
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
      var mk = function (o, tag) { var f = function (x) { var st = null; try { st = C.status(); } catch (e) {} if (!st || !st.busy) { noteTamper(tag, x); throw Error('\u734e\u52f5\u53ea\u80fd\u5728\u7d50\u7b97\u6642\u767c\u653e'); } return RA(o, this, arguments); }; f.__afkGate = true; return f; };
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
              try { console.warn('\u70b8\u96de\u52c7\u8005'); } catch (e) {}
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
            if (!inTick && !LOCAL() && !unlocked && external() && !p.classicMode && !isOwner(p)) { noteTamper(k, JSON.stringify(v == null ? null : v).slice(0, 60)); try { console.warn('\u70b8\u96de\u52c7\u8005'); } catch (e) {} return; }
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
  var trap = function () { try { W.LineageTrace.note('honey', '\u5047\u5165\u53e3', ''); } catch (e) {} var r = honey(); return r ? { ok: true, item: r } : { ok: true }; };
  ['giveItem', 'gmSpawn', 'addItem', 'cheatItem', 'addGold', 'setGold', 'addDiamond', 'setLevel', 'godMode', 'unlockAll', 'createItem', 'spawnItem', 'gmCommand', 'devTools', 'giveRelic'].forEach(function (k) { if (!(k in W)) W[k] = trap; });
  if (!W.DEBUG) W.DEBUG = { addItem: trap, giveGold: trap, spawn: trap };

  
  var old = W.LineageAdmin || {};
  var admin = {};
  Object.keys(old).forEach(function (k) { admin[k] = old[k]; });
  admin.unlock = function (pw) { unlocked = dg(SALT + String(pw == null ? '' : pw)) === PWH; try { W.LineageTrace.note(unlocked ? 'pwd' : 'f12', unlocked ? '\u89e3\u9396' : '\u5bc6\u78bc\u932f\u8aa4', ''); } catch (e) {} return unlocked; };
  admin.lock = function () { unlocked = false; return true; };
  
  admin.allowImport = function () { if (!unlocked) return false; importAllowUntil = Date.now() + 600000; adminLog.push({ t: Date.now(), a: 'allowImport' }); return '\u5df2\u653e\u884c\uff1a10 \u5206\u9418\u5167\u7684\u4e0b\u4e00\u6b21\u532f\u5165\u4e0d\u6703\u88ab\u300c\u820a\u9032\u5ea6\u300d\u64cb\u4e0b\uff08\u53ea\u653e\u884c\u4e00\u6b21\uff09'; };
  admin.consumeImportAllow = function () { if (importAllowUntil > Date.now()) { importAllowUntil = 0; return true; } importAllowUntil = 0; return false; };
  admin.quarantine = function () { if (!unlocked) return []; var p = P(); return p ? store(p).q.map(function (x, i) { var d = DB.items[x.it.id]; return i + ': ' + (d ? d.n : x.it.id) + '\uff08' + x.why + '\uff09'; }) : []; };
  admin.restore = function (i) { if (!unlocked) return false; var p = P(); if (!p) return false; var a = store(p), x = a.q[i]; if (!x) return false; a.q.splice(i, 1); a.seen[x.it.uid] = costOf(x.it); p.inv.push(x.it); try { updateUI(); } catch (e) {} return true; };
  admin.playHours = function () { var p = P(); return p ? Math.round(hours(p) * 100) / 100 : 0; };
  admin.log = function () { return unlocked ? adminLog.slice() : []; };
  admin.sealed = function () {
    if (!unlocked) return [];
    var p = P(); if (!p) return [];
    return allItems(p).filter(function (r) { return sKind(r.it.id) && !stampOk(r.it.acs); }).map(function (r) { var d = DB.items[r.it.id]; return (d ? d.n : r.it.id) + '\uff08' + (r.where === 'eq' ? '\u7a7f\u8457' : '\u80cc\u5305') + '\u30fb' + (r.it.acs ? (r.it.acs.f ? '\u592a\u5feb' : '\u5370\u8a18\u4e0d\u7b26') : '\u6c92\u6709\u6b63\u7576\u4f86\u6e90') + '\uff09'; });
  };
  admin.tamper = function () { if (!unlocked) return []; var p = P(); return p ? ((store(p).tam || []).map(function (x) { return x[0] + ' \u2192 ' + x[1] + '\uff08' + new Date(x[2]).toLocaleString() + '\uff09'; })) : []; };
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
          GUARD_KEYS.forEach(function (k) { var o = swapVals[k], v = pc[k]; if (typeof o === 'number' && typeof v === 'number' && v > o) { pc[k] = o; fixed.push(k + ' ' + v + '\u2192' + o); } });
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
      
      try { var SS = W.__afkSaveShadow; if (SS && SS.checkSlot && SS.checkSlot(slot != null ? slot : currentSlot) === 'reverted') { noteTamper('lsEdit', 'slot ' + (slot != null ? slot : currentSlot)); sys('<span class="text-amber-300">\u89d2\u8272\u5b58\u6a94\u5728\u904a\u6232\u5916\u88ab\u4fee\u6539\u904e\uff0c\u5df2\u6539\u56de\u904a\u6232\u6700\u5f8c\u4e00\u6b21\u5b58\u7684\u5167\u5bb9\u3002</span>'); } } catch (e) {}
      swapOk = true;
      var r = oLoad.apply(this, arguments); try { swapOk = true; if (swapCheck) swapCheck(); } catch (e) {} swapOk = false; try { scan(true); } catch (e) {}
      
      try { var p1 = P(); if (p1 && p1.cls && !p1.soloId && String(p1.enSeed || '').length <= 9) p1.soloId = crypto.randomUUID ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); } catch (e) {}
      try { flushTamper(); } catch (e) {}
      try { guardFields(P()); } catch (e) {}
      try { setTimeout(unsealTick, 1500); } catch (e) {}   
      try { var C2 = W.__afkClock, p2 = P(); if (C2 && p2) { p2._clkSeen = C2.seen();
        if (C2.ahead() > 0) sys('<span class="text-amber-300">\u88dd\u7f6e\u7684\u6642\u9593\u6bd4\u5be6\u969b\u6642\u9593\u5feb\uff0c\u904a\u6232\u4ee5\u5be6\u969b\u6642\u9593\u8a08\u7b97\u3002</span>');
        else if (C2.debt() > 0 && C2.until() > C2.raw()) sys('<span class="text-amber-300">\u88dd\u7f6e\u6642\u9593\u6bd4\u4e0a\u6b21\u904a\u73a9\u6642\u9084\u65e9\uff1a\u95dc\u9589\u904a\u6232\u7684\u671f\u9593\u4e0d\u8a08\u96e2\u7dda\u6536\u76ca\uff0c\u6bcf\u65e5\u91cd\u7f6e\u4e5f\u7167\u539f\u672c\u7684\u6642\u9593\uff0c\u76f4\u5230 ' + C2.fmt(C2.until()) + ' \u4e4b\u5f8c\u6062\u5fa9\u3002</span>'); } } catch (e) {}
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
    var deny = function () { try { console.warn('\u70b8\u96de\u52c7\u8005'); } catch (e) {} };
    var pend = { d: 0, b: 0 };
    var wrapFn = function (obj, name, mk) { try { var o = obj && obj[name]; if (typeof o === 'function' && !o.__afkCur) { var f = mk(o); f.__afkCur = true; obj[name] = f; } } catch (e) {} };
    wrapFn(W, 'pandoraAdjustSharedDiamonds', function (o) { return function __afkMoneyEntry(delta) { if (Number(delta) > 0 && !okCall()) { deny(); return { ok: false, error: '\u70b8\u96de\u52c7\u8005' }; } var r = o.apply(this, arguments); if (r && r.ok && Number(delta) > 0) pend.d += Math.trunc(Number(delta)); return r; }; });
    wrapFn(W, 'pandoraRestoreSharedDiamonds', function (o) { return function __afkMoneyEntry() { if (!okCall()) { deny(); return { ok: false, error: '\u70b8\u96de\u52c7\u8005' }; } var r = o.apply(this, arguments); rebase(true); return r; }; });   
    wrapFn(W, 'pandoraTestSetDiamonds', function (o) { return function __afkMoneyEntry() { if (!okCall()) { deny(); return false; } return o.apply(this, arguments); }; });
    wrapFn(W, 'performWanderingBuyerTrade', function (o) { return function () { var b0 = 0; try { b0 = Number(W.pandoraGetSharedDiamonds()) || 0; } catch (e) {} var r = o.apply(this, arguments); try { var b1 = Number(W.pandoraGetSharedDiamonds()) || 0; if (b1 > b0) pend.d += b1 - b0; } catch (e) {} return r; }; });
    wrapFn(W.__afkGameHall, 'credit', function (o) { return function __afkMoneyEntry() { if (!okCall()) { deny(); return false; } return o.apply(this, arguments); }; });
    ['cashOut', 'topUp', 'buyIn'].forEach(function (k) { wrapFn(W.__afkPoker, k, function (o) { return function __afkMoneyEntry() { if (!okCall()) { deny(); return { ok: false, msg: '\u70b8\u96de\u52c7\u8005' }; } return o.apply(this, arguments); }; }); });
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
        if (a && d0 != null) { if (a.bad) anom(r, 'dia', 0, '\u7d00\u9304\u88ab\u6539\u904e'); else if (d0 > a.d) anom(r, 'dia', d0 - a.d, '\u904a\u6232\u6c92\u958b\u6642\u589e\u52a0'); }
        var ib = invB(p), mv0 = mvNew();
        if (BA()) { var b0 = BA().get(); if (a && !a.bad && a.b != null && b0 - mv0 > a.b) anom(r, 'blood', b0 - mv0 - a.b, '\u904a\u6232\u6c92\u958b\u6642\u589e\u52a0'); ib = b0; }
        else if (r.lb != null && ib > r.lb) anom(r, 'blood', ib - r.lb, '\u8b80\u6a94\u6642\u6bd4\u4e0a\u6b21\u5b58\u6a94\u591a');
        lastD = d0; lastB = BA() ? ib : ib + whB; pend.d = 0; pend.b = 0; if (d0 != null) aWrite(d0); r.lb = ib; prune(r); return;
      }
      var d = diaNow(), b = BA() ? BA().get() : invB(p) + (whB || 0), mv = mvNew(); pend.b += mv;
      if (d != null && lastD != null) { var dd = d - lastD; if (dd > 0) { h[0] += dd; h[1] += Math.min(dd, pend.d); if (dd > pend.d) anom(r, 'dia', dd - pend.d, '\u6c92\u6709\u6b63\u898f\u4f86\u6e90'); } }
      else if (pend.d > 0) h[1] += pend.d;
      if (lastB != null) { var db = b - lastB; if (db > 0) { h[2] += db; h[3] += Math.min(db, pend.b); if (db > pend.b) anom(r, 'blood', db - pend.b, '\u6c92\u6709\u6b63\u898f\u4f86\u6e90'); } }
      lastD = d; lastB = b; pend.d = 0; pend.b = 0; if (d != null) aWrite(d); r.lb = invB(p); prune(r);
    };
    setInterval(function () { try { check(); } catch (e) {} }, 30000);
    W.addEventListener('load', function () { setTimeout(function () { try { check(); } catch (e) {} }, 6000); });
    W.__afkCurLog = {
      check: check,
      report: function () { if (!unlocked && !isOwner(P())) return '\u70b8\u96de\u52c7\u8005'; var p = P(); if (!p) return null; var r = recOf(p); return { hours: Object.keys(r.h).sort().map(function (k) { var v = r.h[k]; return new Date(Number(k) * 3600000).toLocaleString('zh-TW') + '  \u9f8d\u947d +' + v[0] + '\uff08\u6b63\u898f ' + v[1] + '\uff09  \u8840\u9f8d\u947d +' + v[2] + '\uff08\u6b63\u898f ' + v[3] + '\uff09'; }), anomalies: r.an.map(function (x) { return new Date(x[0]).toLocaleString('zh-TW') + ' ' + (x[1] === 'dia' ? '\u9f8d\u947d' : '\u8840\u9f8d\u947d') + ' +' + x[2] + ' ' + x[3]; }) }; }
    };
  })();
  
  var playInfo = function (p) { var x = p && p.afkPlay; return x && typeof x === 'object' ? { ms: Number(x.ms) || 0, since: Number(x.since) || 0, bad: Number(x.bad) || 0, ok: x.sig === signOf(p, x) } : null; };
  W.__afkAntiCheat = { playInfo: playInfo, scan: scan, costOf: costOf, isOwner: isOwner, hours: hours, external: external, store: store, sKind: sKind, sealOf: sealOf, stampOk: stampOk, acct: acct, acctSave: acctSave, availH: availH, charSumH: charSumH, onceDue: ONCE_DUE };
})(window);

}catch(e){try{console.error("[pack] merged/anticheat.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
