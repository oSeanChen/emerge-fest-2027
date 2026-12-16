// 浮現祭 2027 陣容資料（每週更新只需要改這個檔案）
// 注意：A 裡的藝人名稱不要改動，使用者的清單是用名稱算出的代碼辨識藝人。
(function(){
const UPDATED='2026/12/16';
// A：[名稱, 國籍代碼, 類型('idol'＝偶像), 第幾波, 簡介]
const A=[
 ['拍謝少年 Sorry Youth','TW','top',6,'台語搖滾代表團，金曲常勝軍'],
 ['Tele','JP','top',1,'谷口喜多朗的個人企劃，首度來台；2024 年登上武道館，2027 年將唱 K-Arena'],
 ['美秀集團','TW','top',2,'台灣音樂祭的常駐主打'],
 ['血肉果汁機 Flesh Juicer','TW','top',3,'台灣重金屬代表團'],
 ['康士坦的變化球 KST','TW','top',1,'資深人氣樂團'],
 ['TRASH','TW','top',1,'硬派搖滾指標團'],
 ['ハンブレッダーズ','JP','top',3,'日本人氣搖滾樂團'],
 ['FCO.','JP','mid',2,'Tempalay 主唱小原綾斗組成，成員來自 millennium parade、She Her Her Hers、MONO NO AWARE'],
 ['溫蒂漫步 Wendy Wander','TW','mid',1,''],
 ['イルカポリス 海豚刑警','TW','mid',1,''],
 ['Crispy 脆樂團','TW','mid',2,''],
 ['甜約翰 Sweet John','TW','mid',4,''],
 ['淺堤 Shallow Levée','TW','mid',2,''],
 ['我是機車少女 i\'mdifficult','TW','mid',2,''],
 ['回聲樂團 Echo of Your Soul','TW','mid',3,''],
 ['異族亡魂 Alien Avenge','TW','mid',4,''],
 ['P!SCO','TW','mid',4,''],
 ['陳如山（四分衛阿山）','TW','mid',6,'四分衛主唱阿山的個人演出'],
 ['溫室雜草 Easy Weeds','TW','mid',6,''],
 ['莉莉周她說 Lily Chou-Chou Lied','TW','mid',6,'清澈深邃的後搖／另類搖滾'],
 ['Ochunism','JP','new',6,'關西五人組，首度來台；Funk、Soul、Hip-Hop 交錯'],
 ['TheΣ','JP','new',6,'名古屋四人另類搖滾樂團，首度來台'],
 ['산보 Sanbo','KR','new',6,'韓國樂評看好的新星，首度登台（GCA 推薦）'],
 ['luv','JP','new',1,'關西 Y2K 新生代潮團，浪漫 R&B 律動'],
 ['ねぎ塩豚丼（蔥鹽豬肉蓋飯）','JP','new',1,'東京 18 歲少女組成的女子龐克'],
 ['NEK!','JP','new',2,'成軍兩年就主流出道，擔任過 BAND-MAID 開場嘉賓'],
 ['ひとひら','JP','new',3,''],
 ['다다다 DADADA','KR','new',1,'韓國新秀'],
 ['까치산 KACHISAN','KR','new',3,''],
 ['胡凱兒 Who Cares','TW','new',2,''],
 ['上山','TW','new',2,''],
 ['梁河懸','TW','new',3,''],
 ['薄暮 EVENFALL','TW','new',3,''],
 ['SONG NING','MY','new',3,''],
 ['Sabrina 胡恂舞','TW','new',4,''],
 ['A_Root 同根生','TW','new',4,''],
 ['PompadollS','JP','new',4,''],
 ['Blue Mash','JP','new',4,''],
 ['GX 鼓鼓呂思緯 蕭秉治 x Tilly Birds','TH','top',7,'GX（鼓鼓＋蕭秉治）與泰國破億神曲樂團 Tilly Birds 合體，合作單曲〈All I Need Is Your Love〉'],
 ['公館青少年','TW','mid',7,'青春抒情獨立樂團，代表作〈終於可以說晚安〉'],
 ['JOYCE就以斯','TW','mid',7,'甜系流行／R&B 創作女聲，代表作〈你說話的聲音好細〉'],
 ['震樂堂','TW','new',7,'北管、陣頭廟會音樂融合饒舌與搖滾，畫神將臉譜上台，曾登捷克 Colours of Ostrava'],
 ['秋波愛麗','TW','new',7,'建成公園起家的四人搖滾樂團，2024 年發行首張 EP《愛麗》'],
 ['RIKI feat. 小尾巴','TW','new',7,'台式迪斯可樂團 RIKI，攜迷因音樂 YouTuber 小尾巴同台'],
 ['TRACK15','JP','new',7,'日本青春流行搖滾樂團，代表作〈夏色日記〉'],
 ['怕胖團 PAPUN BAND','TW','top',8,'熱血流行龐克樂團，代表作〈魚〉'],
 ['粗大Band','TW','mid',8,'2014 年台北成軍，受西洋龐克與滑板文化影響，2026 年登上大阪 RUSH BALL'],
 ['Suming 舒米恩・ana','TW','mid',8,'阿美族金曲歌手、阿米斯音樂節創辦人舒米恩，與 ana 同台'],
 ['KORLUX feat. 茗伃','TW','new',8,'代表作〈睡衣派對〉，與茗伃同台'],
 ['Rol3ert','JP','top',8,'2005 年生的創作歌手，以英語演唱為主，曾登 FUJI ROCK ’25'],
 ['クレイジーウォウウォ!!','JP','top',8,'2024 年成軍的四人樂團，〈トンツカタンタン〉在 TikTok 爆紅'],
 ['CORNBOI','TH','top',8,'泰國五人獨立流行樂團，代表作〈ก่อนที่... (Moon)〉'],
 ...['yosugala (Band Set)','Quubi with 九尾Band','衛星とカラテア','HIBANA'].map(n=>[n,'JP','idol',5,'']),
 ['AKIRA KURØ','TH','idol',5,''],
 ['Maru Z','HK','idol',5,''],
 ...['Ruka Banana','Pure makeR','月宵◇クレシェンテ','木苺FRUCTOSE','Primulav','THEΔRAREz','天国地獄','幻獣','Happy Holiday!!','Immerse'].map(n=>[n,'TW','idol',5,'官方名單未標國籍，暫列台灣'])
];
// SP：Spotify [藝人 ID, 每月聽眾, 配對待確認?]；null＝找不到
const SP={
 '美秀集團':['3n16EAnJtz6SZGx2zJssrI',710163],'TRASH':['3KZMUYrA5eIfgZdIFRmNe4',394494],'康士坦的變化球 KST':['4fmdz90I7bCk35iK6GZ9fK',115494],
 'Crispy 脆樂團':['5AO5nzx14PfLNfVgYVd0rw',314906],'甜約翰 Sweet John':['78UcIEW1VFh2WOgNk0E7mm',130589],'血肉果汁機 Flesh Juicer':['78ltY2tUrZpkWJ9CWYGZfl',38727],
 '拍謝少年 Sorry Youth':['6c4IBMTcnFDhsKHXNSBBvp',49835],'溫蒂漫步 Wendy Wander':['5YVLwkimiEhl8L409NfySF',197351],'溫室雜草 Easy Weeds':['6DZ6tvZTWTDO1vEBvUYfbP',107470],
 'イルカポリス 海豚刑警':['5F14oggNO5Nvl08UsULzaT',25107],'淺堤 Shallow Levée':['6xDRh6bnmn1CQhRUntBka9',98580],"我是機車少女 i'mdifficult":['00RNgtcAow7k32rk5KiUcl',154553],
 '胡凱兒 Who Cares':['0AiFba38vwZy2L1SJGX4mW',93396],'上山':['7N2rbojmxF4iaq8QhM0UfH',53310],'莉莉周她說 Lily Chou-Chou Lied':['5UfZ1oU7ItOTwb2AUqOfDK',42892],
 'P!SCO':['5ucZzHHKydsmjyZJT9vOWe',5320],'Sabrina 胡恂舞':['378nUaqWlvNG3xRIszxzLs',225377],'回聲樂團 Echo of Your Soul':['0TEJQb3o4DFVAnBBoVWQmy',15440],
 '陳如山（四分衛阿山）':['4fdRkWCkkoYq7gmuVacccR',294],'A_Root 同根生':['4GNkB3y24Z3AV8itXAUGxE',2133],'梁河懸':['658bjrNw6ZPjs1rcg6Uloo',18777],
 '薄暮 EVENFALL':['778rPzhc5oSLtFOeA3SfyF',2249],'異族亡魂 Alien Avenge':null,'ハンブレッダーズ':['32k7rSC70F3C7qif9Pgavi',298280],
 'Tele':['2DesRdo7rppo0VC8cR3vsf',545434],'PompadollS':['5LNw7upmiw5BIrN2UPLeL0',145201],'luv':['2Gy7SZvabW5UQgL0oljfeB',406360],
 'Blue Mash':['1qG4m6PAWqUuJ2b3Ahfr07',113422],'FCO.':['4J9kLpFakm3b9gYfdFfkAq',11901],'NEK!':['69bgop9pQQD8inX5vVOl5r',16770],
 'ねぎ塩豚丼（蔥鹽豬肉蓋飯）':['6oV6Z93crY9rgbJtOyKE0X',25199],'ひとひら':['3PKV6Xh7jBI15NF76VX0hp',56492],'Ochunism':['3w5Y9qujoqMYzjk6aIgpnS',28224],
 'TheΣ':['51hIpf6Xp3v2fyZ6OejPdf',9027],'까치산 KACHISAN':['20pVcZq4VeWqe3CxlWx2nH',26289],'다다다 DADADA':['2QJ3Y9xgZFulkgbDnteypu',7671],
 '산보 Sanbo':['2rKxDvJDT1Pv93k4ohx8Cp',24429],'SONG NING':['0HSetAKLsr5qfFODMMZUvo',66024],'yosugala (Band Set)':['1Wo7GAbqe7gsicTckUS8u4',7826],
 'Quubi with 九尾Band':['0PcqeH6fXBeoIoQ0met7Zb',5748],'衛星とカラテア':['5KfaVWBhzEaFwt2v37JXK6',3568],'HIBANA':['6UANXRxys3n1xkNv8dLRUp',116684,true],
 'AKIRA KURØ':['0cOYHUFa2s7VRfOaPntwBR',210],'Maru Z':['56yW41HbRhGxGb3RGIFVsa',114],'Ruka Banana':['6Bzb5Bl73sv4RiTF6dMQGi',196],
 'Pure makeR':['0XrlESmCbYn81Opfx0wFP4',69],'月宵◇クレシェンテ':['6QX3ZJDqpvk7xBmqGxN1PP',22],'木苺FRUCTOSE':['40WoonwozLzj9wWRvFTTRP',211],
 'Primulav':['5oWu18ReqZ0qaAmRbMIbVp',110],'THEΔRAREz':['6KLbj79t0R5tlCtNWCyf39',338],'天国地獄':['3g5NRPAL7jGTAXOGFw0THM',203],
 '幻獣':['0UJhbGSjibyegyfK9FB0fZ',129],'Happy Holiday!!':['5twfaBad19jdQftaj9mkCi',91],'Immerse':['2RfbkDWPcCNF8cLCo5wsKC',54],
 'GX 鼓鼓呂思緯 蕭秉治 x Tilly Birds':['4esoPgrgPKbWa6gwU8EGmH',1595208,true],'公館青少年':['70tzNPv1y3Ft17QI4KLdSp',212778],'JOYCE就以斯':['2rnMTHqTdSXZ9h9drhPanv',230756],
 '震樂堂':['7JdvpeT6SiyVpfQDp9QmBi',2949],'秋波愛麗':['6p1vdG8rS3mMuGb0G62yWV',655,true],'RIKI feat. 小尾巴':['03sz3uNFikpSX6YtwtXz1z',16153],
 'TRACK15':['2yBeBpGsS9sgRa4rlJldIT',94806],
 '怕胖團 PAPUN BAND':['0jz8mea3EKbqvOxZY6skBz',250424],'粗大Band':['3Y5AMY2fQMtIcI0oquKJWi',50592],'Suming 舒米恩・ana':['3jV6Ro12GySf82kJiksE7D',13651],
 'KORLUX feat. 茗伃':['5nEEn89RjwjpTOrAJrU8PV',17,true],'Rol3ert':['3fJfvyieATQfDE47J42H2E',276441],'クレイジーウォウウォ!!':['7GSqiihDPb6AjoK8lh40fh',258259],
 'CORNBOI':['1OgywX1Q6OWOoGNmChavLi',261954]
};
// GE：樂風 [大類, 細分曲風, 不確定?]
const GE={
 '美秀集團':['rock','台式搖滾／賽博台客'],'TRASH':['rock','搖滾（英搖、Grunge 影響）'],'拍謝少年 Sorry Youth':['rock','台語搖滾'],
 '溫室雜草 Easy Weeds':['rock','英式搖滾'],'淺堤 Shallow Levée':['rock','獨立搖滾（華台語）'],'回聲樂團 Echo of Your Soul':['rock','華麗搖滾／英搖'],
 '陳如山（四分衛阿山）':['rock','搖滾（四分衛主唱個人計畫）',true],'梁河懸':['rock','流行搖滾'],'ハンブレッダーズ':['rock','青春 J-Rock'],
 'PompadollS':['rock','鋼琴搖滾'],'NEK!':['rock','Slang Rock（女子搖滾）'],'TheΣ':['rock','另類搖滾'],'다다다 DADADA':['rock','旋律搖滾'],
 '산보 Sanbo':['rock','另類搖滾'],'까치산 KACHISAN':['rock','搖滾',true],
 'ねぎ塩豚丼（蔥鹽豬肉蓋飯）':['punk','女子龐克'],'上山':['punk','Emo 龐克'],'Blue Mash':['punk','J-Rock／流行龐克'],
 '康士坦的變化球 KST':['post','後搖滾'],'甜約翰 Sweet John':['post','數學搖滾＋爵士流行'],'ひとひら':['post','Emo／後搖／瞪鞋'],
 'Crispy 脆樂團':['indie','流行／民謠／電子'],'溫蒂漫步 Wendy Wander':['indie','夢幻流行／合成器流行'],"我是機車少女 i'mdifficult":['indie','實驗流行／夢幻流行'],
 'Sabrina 胡恂舞':['indie','創作流行'],'Tele':['indie','獨立搖滾／流行'],'SONG NING':['indie','抒情流行'],
 '胡凱兒 Who Cares':['indie','獨立樂團',true],'イルカポリス 海豚刑警':['indie','獨立流行',true],
 '莉莉周她說 Lily Chou-Chou Lied':['electro','冷調電子'],'FCO.':['electro','Dream Pop／迷幻搖滾'],
 'luv':['groove','Neo Soul／R&B'],'Ochunism':['groove','Funk／Soul／Hip-Hop'],'P!SCO':['groove','跳舞搖滾'],
 '血肉果汁機 Flesh Juicer':['metal','重金屬'],'異族亡魂 Alien Avenge':['metal','旋律死亡金屬'],'薄暮 EVENFALL':['metal','Metalcore'],
 'A_Root 同根生':['folk','民俗／電子／另類搖滾融合'],
 'GX 鼓鼓呂思緯 蕭秉治 x Tilly Birds':['rock','泰式流行搖滾 × 華語嘻哈流行',true],'公館青少年':['indie','青春獨立流行／搖滾'],'JOYCE就以斯':['groove','R&B／甜系流行',true],
 '震樂堂':['folk','北管廟會音樂 × 饒舌／搖滾／電子'],'秋波愛麗':['rock','獨立搖滾',true],'RIKI feat. 小尾巴':['groove','台式迪斯可／復古電子流行'],
 'TRACK15':['rock','青春流行搖滾'],
 '怕胖團 PAPUN BAND':['punk','流行龐克／熱血搖滾',true],'粗大Band':['punk','流行龐克'],'Suming 舒米恩・ana':['folk','阿美語民謠搖滾／電子'],
 'Rol3ert':['indie','英語流行／獨立流行'],'クレイジーウォウウォ!!':['rock','流行搖滾／吉他搖滾'],'CORNBOI':['indie','泰式獨立流行']
};
// TT：官方時程表，公布前為 null。
// 格式 {stages:['舞台名',...], walk:{'舞台A|舞台B':步行分鐘}, slots:[['藝人名',日(1|2),'HH:MM','HH:MM','舞台名'],...]}
const TT=null;
// STAGE_GEO：舞台座標（官方場地圖公布後填入，用於定位判斷所在舞台）[{stage:'舞台名',lat:24.xx,lng:120.xx,r:公尺}]
const STAGE_GEO=null;
window.DATA={UPDATED,A,SP,GE,TT,STAGE_GEO};
})();
