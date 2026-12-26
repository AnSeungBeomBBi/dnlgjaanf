const C=["#c77700","#b4232f","#6b3fa0","#1765b0","#23794a","#6d5a48"];
// 류: [이름, 암기법, 공통 성질, 소화·주의]
const K=[
["산화성 고체","「아염과무 50 / 아브질 300 / 과다 1000」","불연성·조연성, 산소 함유, 비중>1, 가열·충격·마찰 시 산소 방출","주수소화. 단 알칼리금속 과산화물은 주수금지(산소 발생). 가연물접촉주의, 화기·충격주의"],
["가연성 고체","「황화적황 100 / 철마금 500 / 인화성고체 1000」","낮은 온도에서 착화, 연소가 빠름. 산화제와 접촉 금지","철분·금속분·마그네슘은 주수금지(수소 발생). 인화성고체는 화기엄금, 그 외 화기주의"],
["자연발화성·금수성","「알알칼나 10, 황린 20, 알토유 50, 수인탄 300」","공기 중 자연발화 또는 물과 반응해 가연성 가스 발생","금수성은 마른모래·팽창질석·팽창진주암·탄산수소염류. 황린은 물속 저장(pH 9), 주수 가능"],
["인화성 액체","「특 50 / 1석 200·400 / 알 400 / 2석 1000·2000 / 3석 2000·4000 / 4석 6000 / 동 10000」 (수용성은 2배)","대부분 물보다 가볍고 증기는 공기보다 무거움, 정전기 주의","질식소화, 화기엄금"],
["자기반응성 물질","「질유 / 하·나·아·하」, 지정수량 1종 10kg·2종 100kg","가연물+산소를 함께 가짐(자기연소), 연소 빠르고 폭발 위험","다량의 물로 냉각. 화기엄금, 충격주의"],
["산화성 액체","「과·과·질 300」 전부 Ⅰ등급","불연성, 산소 함유. 과산화수소 36wt% 이상, 질산 비중 1.49 이상","가연물접촉주의. 주수소화(다량)"]];
// 물질: 이름|화학식|등급|지정수량|끓는점℃|인화점℃|특징
const S=[
`아염소산나트륨|NaClO2|Ⅰ|50kg|||산과 접촉하면 이산화염소 발생
염소산칼륨|KClO3|Ⅰ|50kg|||냉수·알코올에 잘 안 녹음, 분해온도 약 400℃
염소산나트륨|NaClO3|Ⅰ|50kg|||조해성, 철제용기를 부식시킴
과염소산칼륨|KClO4|Ⅰ|50kg|||물·알코올에 잘 안 녹는 무색 결정, 녹는점 610℃
과산화칼륨|K2O2|Ⅰ|50kg|||물과 반응해 산소, 산과 반응해 과산화수소 발생
과산화나트륨|Na2O2|Ⅰ|50kg|||CO2와 반응해 탄산나트륨과 산소 발생
질산칼륨|KNO3|Ⅱ|300kg|||흑색화약 원료(황·숯과 혼합)
질산암모늄|NH4NO3|Ⅱ|300kg|||ANFO 폭약 원료, 물에 녹을 때 흡열
과망가니즈산칼륨|KMnO4|Ⅲ|1000kg|||흑자색 결정, 수용액은 진한 보라색
다이크로뮴산칼륨|K2Cr2O7|Ⅲ|1000kg|||등적색(주황색) 결정`,
`삼황화인|P4S3|Ⅱ|100kg|||황색, 황화인 중 발화점이 가장 낮음(약 100℃), 조해성 없음
오황화인|P2S5|Ⅱ|100kg|514||담황색, 조해성, 물과 반응해 황화수소 발생
칠황화인|P4S7|Ⅱ|100kg|523||담황색, 조해성, 물과 반응해 인산·아인산 생성
적린|P|Ⅱ|100kg|||암적색, 황린의 동소체, CS2에 안 녹음
황|S|Ⅱ|100kg|445||순도 60wt% 이상, 전기부도체, 분진폭발
철분|Fe|Ⅲ|500kg|||53㎛ 체 통과 50wt% 이상
마그네슘|Mg|Ⅲ|500kg|1090||CO2 속에서도 타며 탄소 생성
알루미늄분|Al|Ⅲ|500kg|||산·알칼리와 반응해 수소 발생`,
`트라이에틸알루미늄|(C2H5)3Al|Ⅰ|10kg|||물과 반응해 에테인 발생, 불활성기체 봉입
칼륨|K|Ⅰ|10kg|759||보라색 불꽃, 석유 속 저장, 비중 0.86
나트륨|Na|Ⅰ|10kg|883||노란색 불꽃, 석유 속 저장, 비중 0.97
황린|P4|Ⅰ|20kg|280||발화점 34℃, 맹독성, 물속 저장
리튬|Li|Ⅱ|50kg|1342||빨간색 불꽃, 가장 가벼운 금속
수소화칼슘|CaH2|Ⅲ|300kg|||물과 반응해 수소 발생
인화칼슘|Ca3P2|Ⅲ|300kg|||적갈색, 물·산과 반응해 포스핀 발생
탄화칼슘|CaC2|Ⅲ|300kg|||물과 반응해 아세틸렌 발생
탄화알루미늄|Al4C3|Ⅲ|300kg|||물과 반응해 메테인 발생`,
`이황화탄소|CS2|Ⅰ|50L|46|-30|물속 저장, 발화점 약 90℃
다이에틸에터|C2H5OC2H5|Ⅰ|50L|35|-45|마취성, 과산화물 생성, 연소범위 1.9~48%
아세트알데하이드|CH3CHO|Ⅰ|50L|21|-38|수용성, 구리·은·수은·마그네슘 용기 금지
산화프로필렌|CH3CHCH2O|Ⅰ|50L|34|-37|수용성, 연소범위 2.5~38.5%
휘발유|C5~C10|Ⅱ|200L|30~200|-43~-20|연소범위 1.4~7.6%
벤젠|C6H6|Ⅱ|200L|80|-11|1급 발암물질, 비수용성 방향족
톨루엔|C6H5CH3|Ⅱ|200L|111|4|TNT의 원료
메틸에틸케톤|CH3COC2H5|Ⅱ|200L|80|-9|탈지작용
아세톤|CH3COCH3|Ⅱ|400L|56|-18|수용성 케톤, 갈색병 보관
피리딘|C5H5N|Ⅱ|400L|115|20|약알칼리성, 악취
사이안화수소|HCN|Ⅱ|400L|26|-18|맹독성, 증기가 공기보다 가벼움
메틸알코올|CH3OH|Ⅱ|400L|65|11|실명 위험, 산화하면 폼알데하이드
에틸알코올|C2H5OH|Ⅱ|400L|78|13|아이오도폼 반응, 산화하면 아세트알데하이드
클로로벤젠|C6H5Cl|Ⅲ|1000L|132|27|물보다 무거운 비수용성 2석유류
아세트산|CH3COOH|Ⅲ|2000L|118|40|빙초산, 물보다 무거움
폼산|HCOOH|Ⅲ|2000L|101|55|개미산, 환원성(은거울 반응)
하이드라진|N2H4|Ⅲ|2000L|114|38|로켓 연료, 과산화수소와 격렬히 반응
아닐린|C6H5NH2|Ⅲ|2000L|184|70|나이트로벤젠을 환원해 제조
나이트로벤젠|C6H5NO2|Ⅲ|2000L|211|88|벤젠을 나이트로화해 제조
에틸렌글리콜|C2H4(OH)2|Ⅲ|4000L|197|111|2가 알코올, 부동액
글리세린|C3H5(OH)3|Ⅲ|4000L|290|160|3가 알코올, 화장품 원료`,
`질산메틸|CH3ONO2|종별|10/100kg|66||무색 액체의 질산에스터
질산에틸|C2H5ONO2|종별|10/100kg|87||방향성 액체, 증기비중 3.14
나이트로글리세린|C3H5(ONO2)3|종별|10/100kg|||규조토에 흡수시켜 다이너마이트
나이트로셀룰로오스|-|종별|10/100kg|||알코올·물로 습윤시켜 보관
과산화벤조일|(C6H5CO)2O2|종별|10/100kg|||무색 고체, 희석제로 프탈산다이메틸
트라이나이트로톨루엔|C6H2(NO2)3CH3|종별|10/100kg|||TNT, 담황색, 햇빛에 다갈색
트라이나이트로페놀|C6H2(NO2)3OH|종별|10/100kg|||피크린산, 쓴맛, 금속과 염 생성`,
`과염소산|HClO4|Ⅰ|300kg|||가열하면 분해해 염화수소 발생
과산화수소|H2O2|Ⅰ|300kg|150||구멍 뚫린 마개·갈색병, 안정제 인산·요산
질산|HNO3|Ⅰ|300kg|83||햇빛에 분해해 NO2 발생, 크산토프로테인 반응`];
const D=S.flatMap((t,i)=>t.split("\n").map(l=>{const[n,f,g,q,b,fp,x]=l.split("|");return{k:i+1,n,f,g,q,b,fp,x}}));
// 반응식: 류|반응|식|생성 기체·물질
const R=`1|과산화칼륨+물|2K2O2 + 2H2O → 4KOH + O2|산소
1|과산화나트륨+CO2|2Na2O2 + 2CO2 → 2Na2CO3 + O2|산소
1|과산화나트륨+염산|Na2O2 + 2HCl → 2NaCl + H2O2|과산화수소
1|염소산칼륨 분해|2KClO3 → 2KCl + 3O2|산소
1|질산암모늄 분해|2NH4NO3 → 2N2 + O2 + 4H2O|질소, 산소, 수증기
2|삼황화인 연소|P4S3 + 8O2 → 2P2O5 + 3SO2|오산화인, 이산화황
2|오황화인+물|P2S5 + 8H2O → 2H3PO4 + 5H2S|인산, 황화수소
2|적린 연소|4P + 5O2 → 2P2O5|오산화인
2|마그네슘+물|Mg + 2H2O → Mg(OH)2 + H2|수소
2|알루미늄+염산|2Al + 6HCl → 2AlCl3 + 3H2|수소
3|칼륨+에탄올|2K + 2C2H5OH → 2C2H5OK + H2|칼륨에틸레이트, 수소
3|트라이에틸알루미늄+물|(C2H5)3Al + 3H2O → Al(OH)3 + 3C2H6|에테인
3|트라이메틸알루미늄+물|(CH3)3Al + 3H2O → Al(OH)3 + 3CH4|메테인
3|인화칼슘+물|Ca3P2 + 6H2O → 3Ca(OH)2 + 2PH3|포스핀
3|탄화칼슘+물|CaC2 + 2H2O → Ca(OH)2 + C2H2|아세틸렌
3|황린+수산화나트륨|P4 + 3NaOH + 3H2O → 3NaH2PO2 + PH3|차아인산나트륨, 포스핀
4|이황화탄소 연소|CS2 + 3O2 → CO2 + 2SO2|이산화탄소, 이산화황
4|메탄올 연소|2CH3OH + 3O2 → 2CO2 + 4H2O|이산화탄소, 물
5|나이트로글리세린 분해|4C3H5(ONO2)3 → 12CO2 + 10H2O + 6N2 + O2|CO2, 물, 질소, 산소
6|과산화수소 분해|2H2O2 → 2H2O + O2|물, 산소
6|질산 분해|4HNO3 → 4NO2 + 2H2O + O2|이산화질소, 물, 산소`.split("\n").map(l=>{const[k,n,e,p]=l.split("|");return{k:+k,n,e,p}});
const $=s=>document.querySelector(s),sub=s=>s.replace(/([A-Za-z\)\]])(\d+)/g,"$1<sub>$2</sub>");
// 구조식: 사슬은 "원자-원자", ^ 위쪽, _ 아래쪽 결합 / @ 벤젠고리(위치:치환기)
const M={CS2:"S=C=S",C2H5OC2H5:"H3C-CH2-O-CH2-CH3",CH3CHO:"H3C-C^=O-H",CH3CHCH2O:"H3C-CH-CH2",C6H6:"@",C6H5CH3:"@0:CH3",CH3COC2H5:"H3C-C^=O-CH2-CH3",CH3COCH3:"H3C-C^=O-CH3",C5H5N:"@N",HCN:"H-C≡N",CH3OH:"H3C-OH",C2H5OH:"H3C-CH2-OH",C6H5Cl:"@0:Cl",CH3COOH:"H3C-C^=O-OH",HCOOH:"H-C^=O-OH",N2H4:"H2N-NH2",C6H5NH2:"@0:NH2",C6H5NO2:"@0:NO2","C2H4(OH)2":"HO-CH2-CH2-OH","C3H5(OH)3":"HO-CH2-CH^-OH-CH2-OH",CH3ONO2:"H3C-O-NO2",C2H5ONO2:"H3C-CH2-O-NO2","C3H5(ONO2)3":"H2C^-ONO2-CH^-ONO2-CH2^-ONO2","(C6H5CO)2O2":"C6H5-C^=O-O-O-C^=O-C6H5","C6H2(NO2)3CH3":"@0:CH3,1:NO2,3:NO2,5:NO2","C6H2(NO2)3OH":"@0:OH,1:NO2,3:NO2,5:NO2",H2O2:"H-O-O-H",HNO3:"H-O-N^=O-O",HClO4:"H-O-Cl^=O_=O=O"};
const txt=(t,x,y)=>`<text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" stroke="none">${t.replace(/\d+/g,n=>`<tspan font-size="10" dy="3">${n}</tspan><tspan dy="-3">&#8203;</tspan>`)}</text>`;
const line=(x,y,a,b,n)=>{const L=Math.hypot(a-x,b-y),dx=-(b-y)/L*3,dy=(a-x)/L*3;return(n==1?[0]:n==2?[-1,1]:[-1.6,0,1.6]).map(k=>`<path d="M${x+dx*k} ${y+dy*k}L${a+dx*k} ${b+dy*k}" stroke-width="1.6"/>`).join("")};
const ord=c=>c=="="?2:c=="≡"?3:1,svg=(w,h,g)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}">${g}</svg>`;
function struct(f){const m=M[f];if(!m)return"";let g="";
if(m[0]=="@"){const P=(i,r)=>[120+r*Math.sin(i*Math.PI/3),105-r*Math.cos(i*Math.PI/3)];
for(let i=0;i<6;i++){const n=m=="@N"&&(i==0||i==1)?1:0,a=P(i,n&&i==0?35:35),b=P(i+1,35);g+=line(...a,...b,1);if(i%2==0)g+=line(...P(i,27),...P(i+1,27),1)}
if(m=="@N"){const[x,y]=P(0,35);g+=`<circle cx="${x}" cy="${y}" r="9" style="fill:var(--soft)" stroke="none"/>`+txt("N",x,y)}
else if(m.length>1)m.slice(1).split(",").forEach(t=>{const[i,l]=t.split(":");g+=line(...P(+i,35),...P(+i,55),1)+txt(l,...P(+i,72))});
return svg(240,210,g)}
const T=[...m.matchAll(/([-=≡]?)([A-Za-z0-9]+)((?:[\^_][-=][A-Za-z0-9]+)*)/g)];
T.forEach((t,i)=>{const x=30+i*56;if(t[1])g+=line(x-40,70,x-16,70,ord(t[1]));g+=txt(t[2],x,70);for(const s of t[3].matchAll(/([\^_])([-=])([A-Za-z0-9]+)/g)){const d=s[1]=="^"?-1:1;g+=line(x,70+d*12,x,70+d*34,ord(s[2]))+txt(s[3],x,70+d*46)}});
if(f=="CH3CHCH2O")g+=txt("O",114,24)+line(90,58,107,33,1)+line(138,58,121,33,1);
return svg(T.length*56+4,140,g)}
// 원자 구성 모형
const COL={H:"#d9d9de",C:"#48484a",N:"#3b6fe0",O:"#e5484d",S:"#f2c200",P:"#f08a24",Cl:"#30a46c",Na:"#8e5bd0",K:"#a23ea8",Ca:"#8a8f98",Al:"#9fb0bf",Mg:"#6fbf8f",Fe:"#b0643a",Li:"#d96a8b",Mn:"#8c4fb5",Cr:"#3f8f8a"};
function count(f){const st=[{}];for(const m of f.matchAll(/([A-Z][a-z]?)(\d*)|(\()|\)(\d*)/g)){const top=st[st.length-1];if(m[1])top[m[1]]=(top[m[1]]||0)+(+m[2]||1);else if(m[3])st.push({});else{const g=st.pop(),p=st[st.length-1];for(const e in g)p[e]=(p[e]||0)+g[e]*(+m[4]||1)}}return st[0]}
function balls(f){const a=Object.entries(count(f)).flatMap(([e,n])=>Array(n).fill(e)),w=Math.min(a.length,7)*30+6;
return svg(w,Math.ceil(a.length/7)*30+6,a.map((e,i)=>{const x=18+i%7*30,y=18+Math.floor(i/7)*30;return`<circle cx="${x}" cy="${y}" r="14" style="fill:${COL[e]||"#999"}" stroke="none"/><text x="${x}" y="${y+4}" font-size="11" text-anchor="middle" stroke="none" style="fill:${e=="H"?"#000":"#fff"}">${e}</text>`}).join(""))}
const GAS={"산소":"O2","수소":"H2","질소":"N2","이산화황":"SO2","오산화인":"P2O5","황화수소":"H2S","에테인":"C2H6","메테인":"CH4","포스핀":"PH3","아세틸렌":"C2H2","이산화탄소":"CO2","CO2":"CO2","이산화질소":"NO2","과산화수소":"H2O2"};
function picture(name,cells){const d=D.find(x=>x.n==name);
if(d){if(!/^[A-Z(]/.test(d.f)||d.f.includes("~"))return"";const s=struct(d.f);return`<div class="pic">${s||balls(d.f)}<small>${s?"구조식":"원자 구성 모형 (실제 구조 아님)"}</small></div>`}
if(R.some(r=>r.n==name)){const p=String(cells[1]).split(", ").filter(x=>GAS[x]);return p.length?`<div class="pic">${p.map(x=>`${balls(GAS[x])}<small class="h">${x}</small>`).join("")}</div>`:""}return""}
const table=(h,r)=>`<div class="grid">${r.map(a=>`<div class="card"><h3>${a[0]}</h3>${picture(a[0],a.slice(1))}<dl>${a.slice(1).map((x,i)=>`<dt>${h[i+1]}</dt><dd class="h">${x||"-"}</dd>`).join("")}</dl></div>`).join("")}</div>`;
const card=h=>`<div class="box">${h}</div>`,opt=a=>a.map((x,i)=>`<option value="${i}">${x}</option>`).join("");
const N="type=number min=0 step=any",ans=id=>`<p id="${id}" style="font-weight:700"></p>`;
const AW={H:1,Li:7,C:12,N:14,O:16,Na:23,Mg:24,Al:27,P:31,S:32,Cl:35.5,K:39,Ca:40,Cr:52,Mn:55,Fe:56};
const QD=D.filter(d=>d.k!=5),FD=D.filter(d=>/^[A-Z(]/.test(d.f)&&!d.f.includes("~"));
let sum=[];
// 시설 기준: 질문|정답
const F=`제조소 안전거리: 주거용 건축물|10m 이상
제조소 안전거리: 고압가스·LPG·도시가스 시설|20m 이상
제조소 안전거리: 학교·병원·극장|30m 이상
제조소 안전거리: 유형문화재·지정문화재|50m 이상
제조소 보유공지: 지정수량 10배 이하|3m 이상
제조소 보유공지: 지정수량 10배 초과|5m 이상
배출설비 배출능력: 1시간당 배출장소 용적의 몇 배 이상?|20배
옥내저장탱크와 탱크전용실 벽의 간격|0.5m 이상
지하저장탱크 윗부분은 지면에서 얼마 이상 아래?|0.6m
간이저장탱크 1기의 용량|600L 이하
옥외탱크 방유제 높이|0.5m 이상 3m 이하
방유제 용량: 인화성 액체 탱크 1기|탱크 용량의 110% 이상
주유공지 크기|너비 15m 이상, 길이 6m 이상
판매취급소 배합실 바닥면적|6㎡ 이상 15㎡ 이하
옥내소화전 수원 (설치개수 n, 최대 5)|n × 7.8㎥
옥외소화전 수원 (설치개수 n, 최대 4)|n × 13.5㎥
고체 / 액체 위험물 운반용기 수납률|95% 이하 / 98% 이하`.split("\n").map(l=>l.split("|"));
const X={
"배수·소요단위":v=>{v.innerHTML=card(`<b>지정수량 배수와 소요단위</b><p><select id="m">${opt(QD.map(d=>d.n+" ("+d.q+")"))}</select> <input id="a" ${N} placeholder="저장량 (kg 또는 L)"> <button id="add">더하기</button> <button id="clr">비우기</button></p>`+ans("out"));
const show=()=>{const t=sum.reduce((p,[d,a])=>p+a/parseFloat(d.q),0);$("#out").innerHTML=sum.map(([d,a])=>`${d.n} ${a} ÷ ${d.q} = ${+(a/parseFloat(d.q)).toFixed(2)}배`).join("<br>")+(sum.length?`<br>합계 ${+t.toFixed(2)}배, 소요단위 ${+(t/10).toFixed(2)}<br>${t>=1?"지정수량 이상입니다.":"지정수량 미만입니다."}`:"")};
$("#add").onclick=()=>{const a=+$("#a").value;if(a>0){sum.push([QD[$("#m").value],a]);show()}};$("#clr").onclick=()=>{sum=[];show()};show()},
"증기비중·부피":v=>{v.innerHTML=card(`<b>분자량, 증기비중, 증발한 기체의 부피</b><p><select id="m">${opt(FD.map(d=>d.n))}</select></p><p>질량(g) <input id="w" ${N} value="16"> 온도(℃) <input id="t" type=number value="90"> 압력(atm) <input id="p" ${N} value="1"></p>`+ans("out")+`<p class="sub">증기비중 = 분자량 ÷ 29, V = wRT ÷ PM (R = 0.082). 상온에서 고체인 물질은 분자량 확인용으로 쓰세요.</p>`);
const run=()=>{const M=Object.entries(count(FD[$("#m").value].f)).reduce((p,[e,n])=>p+AW[e]*n,0),V=$("#w").value*0.082*(273+ +$("#t").value)/($("#p").value*M);$("#out").innerHTML=`분자량 ${M}<br>증기비중 ${(M/29).toFixed(2)}<br>부피 ${isFinite(V)?V.toFixed(2):"-"} L`};
v.oninput=run;$("#m").value=Math.max(0,FD.findIndex(d=>d.n=="벤젠"));run()},
"혼재 확인":v=>{const c=opt([1,2,3,4,5,6].map(i=>"제"+i+"류"));v.innerHTML=card(`<b>함께 실을 수 있을까?</b><p><select id="x">${c}</select> <select id="y">${c}</select></p>`+ans("out")+`<p class="sub">암기: 423, 524, 61. 지정수량의 1/10 이하인 위험물에는 이 기준을 적용하지 않습니다. 같은 류끼리는 혼재할 수 있습니다.</p>`);
const run=()=>{const a=+$("#x").value+1,b=+$("#y").value+1,ok=a==b||["24","34","25","45","16"].includes([a,b].sort().join(""));$("#out").textContent=ok?"혼재 가능":"혼재 불가"};v.oninput=run;$("#y").value=1;run()},
"시설 기준 카드":v=>{v.innerHTML=`<p class="sub">카드의 가려진 답을 누르면 보입니다.</p><div class="grid">${F.map(([q,a])=>`<div class="card"><h3>${q}</h3><dd class="h">${a}</dd></div>`).join("")}</div>`;v.className="blur";v.querySelectorAll(".h").forEach(e=>e.onclick=()=>e.classList.toggle("show"))},
"필답형 시험":v=>{const pool=[...D.filter(d=>!cls||d.k==cls).flatMap(d=>[d.f!="-"&&[d.n+"의 화학식",d.f],d.k!=5&&[d.n+"의 지정수량 (단위 포함)",d.q]]),...R.filter(r=>!cls||r.k==cls).map(r=>[r.n+" 반응의 생성물 (쉼표로 구분)",r.p])].filter(Boolean);
const set=mix(pool).slice(0,10);v.innerHTML=set.map(([q],i)=>card(`${i+1}. ${q}<p><input id="i${i}" autocomplete="off"></p><span id="r${i}"></span>`)).join("")+`<button id="go">채점하기</button> <button id="new">새 문제</button>`+ans("out");
const norm=t=>t.replace(/\s/g,"");$("#go").onclick=()=>{let n=0;set.forEach(([q,a],i)=>{const ok=norm($("#i"+i).value)==norm(a);n+=ok;$("#r"+i).innerHTML=(ok?"정답":"오답, 정답은 ")+(ok?"":sub(a))});n&&boom();$("#out").textContent=`${set.length}문제 중 ${n}개 일치 (표현이 다르면 직접 비교해 보세요)`};$("#new").onclick=()=>X["필답형 시험"](v)}};
const cards=t=>`<div class="grid">${t.split("\n").map(l=>{const[h,...b]=l.split("|");return`<div class="card"><h3>${h}</h3>${b.join("<br>")}</div>`}).join("")}</div>`;
const SYM="H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr".split(" ");
const NAME="수소 헬륨 리튬 베릴륨 붕소 탄소 질소 산소 플루오린 네온 나트륨 마그네슘 알루미늄 규소 인 황 염소 아르곤 칼륨 칼슘 스칸듐 타이타늄 바나듐 크로뮴 망가니즈 철 코발트 니켈 구리 아연 갈륨 저마늄 비소 셀레늄 브로민 크립톤".split(" ");
const MASS="1 4 7 9 11 12 14 16 19 20 23 24 27 28 31 32 35.5 40 39 40 45 48 51 52 55 56 59 58.7 63.5 65 70 73 75 79 80 84".split(" ");
function config(z){const o={};let left=z;for(const[n,m]of[["1s",2],["2s",2],["2p",6],["3s",2],["3p",6],["4s",2],["3d",10],["4p",6]]){const k=Math.min(m,left);if(k)o[n]=k;left-=k}if(z==24||z==29){o["4s"]--;o["3d"]++}return o}
const confText=z=>Object.entries(config(z)).map(([k,n])=>`${k}<sup>${n}</sup>`).join(" ");
const boxes=z=>Object.entries(config(z)).map(([k,n])=>{const c={s:1,p:3,d:5}[k[1]];return`<p><b>${k}</b> ${Array.from({length:c},(_,i)=>`<span style="display:inline-block;min-width:34px;text-align:center;border:1px solid var(--sub);border-radius:8px;margin:2px;padding:4px">${n>i?"↑":"&nbsp;"}${n>i+c?"↓":""}</span>`).join("")}</p>`}).join("");
const info=z=>`<h3>${z}번 ${NAME[z-1]} (${SYM[z-1]})</h3>원자량 ${MASS[z-1]}<br>전자배치 ${confText(z)}`;
Object.assign(X,{
"암기 비법":v=>v.innerHTML=cards(`운반 혼재|423, 524, 61
불꽃색|리튬 빨강, 나트륨 노랑, 칼륨 보라
물과 만나면 산소|무기과산화물 (K2O2, Na2O2)
물과 만나면 수소|K, Na, Li, Mg, Al, Zn, Fe, 금속수소화물
물과 만나면 탄화수소|탄화칼슘은 아세틸렌|탄화알루미늄은 메테인|트라이에틸알루미늄은 에테인
물과 만나면 독성가스|인화칼슘·인화알루미늄은 포스핀|오황화인은 황화수소
보호액|황린·이황화탄소는 물|칼륨·나트륨은 석유
옥외저장탱크 저장온도 (압력탱크 외)|아세트알데하이드 15℃ 이하|산화프로필렌·다이에틸에터 30℃ 이하
분말소화약제 색|1종 백색, 2종 담회색|3종 담홍색, 4종 회백색
피복|차광: 1류, 자연발화성, 특수인화물, 5류, 6류|방수: 알칼리금속 과산화물, 철·금속·마그네슘, 금수성`),
"기초 화학":v=>v.innerHTML=cards(`원자와 분자|원자는 양성자·중성자·전자로 구성|원자번호 = 양성자 수
몰(mol)|입자 6.02×10²³개|몰수 = 질량 ÷ 분자량|0℃ 1atm의 기체 1mol = 22.4L
산화와 환원|산화: 산소를 얻거나 전자를 잃음|환원: 그 반대|산화제는 자신이 환원됨
이온결합·공유결합|금속+비금속은 주로 이온결합|비금속끼리는 전자를 공유
원자가로 화학식 만들기|Al은 +3, O는 -2|전하 합이 0이 되게 교차: Al2O3|Ca(+2)와 P(-3): Ca3P2
분석값으로 화학식 구하기|1) 각 원소 질량(%) ÷ 원자량|2) 가장 작은 값으로 나눠 정수비(실험식)|3) n = 분자량 ÷ 실험식량
예제|C 40%, H 6.7%, O 53.3%, 분자량 60|3.33 : 6.7 : 3.33 = 1 : 2 : 1|실험식 CH2O(30), n=2, 분자식 C2H4O2
반응식 계수 맞추기|C, H를 먼저 맞추고 O를 마지막에|C2H5OH + 3O2 → 2CO2 + 3H2O
연소의 3요소|가연물, 산소공급원, 점화원|연쇄반응까지 넣으면 4요소`),
"계산식 정리":v=>v.innerHTML=cards(`지정수량 배수|저장량 ÷ 지정수량 (여러 개면 합산)
소요단위|위험물: 지정수량의 10배|제조소·취급소: 내화 100㎡, 비내화 50㎡|저장소: 내화 150㎡, 비내화 75㎡
이상기체|PV = (w/M)RT, R = 0.082
증기비중|분자량 ÷ 29
위험도|H = (상한 - 하한) ÷ 하한
현열과 잠열|Q = cmΔT, Q = λm|얼음 80, 물 539 kcal/kg
탱크 내용적 (횡형 원통)|πr²(l + (l1+l2)/3)|용량 = 내용적 - 공간용적(5~10%)
탱크 내용적 (타원형, 양쪽 볼록)|πab/4 × (l + (l1+l2)/3)
방유제 (제조소 옥외 취급탱크)|최대 탱크의 50% + 나머지 합의 10%
하이드록실아민 안전거리|D = 51.1 × ∛N (N: 지정수량 배수)
방화상 유효한 담|H ≤ pD² + α 이면 h = 2|H > pD² + α 이면 h = H - p(D² - d²)`),
"주기율표":v=>{const pos=z=>z==1?[1,1]:z==2?[1,18]:z<=10?[2,z<=4?z-2:z+8]:z<=18?[3,z<=12?z-10:z]:[4,z-18];
v.innerHTML=`<div class="wrap"><div style="display:grid;grid-template-columns:repeat(18,44px);gap:4px">${SYM.map((e,i)=>{const[r,c]=pos(i+1);return`<button data-z="${i+1}" style="grid-area:${r}/${c};padding:4px 0;border-radius:8px;line-height:1.3"><small>${i+1}</small><br><b>${e}</b></button>`}).join("")}</div></div>`+card(`<div id="el">${info(1)}</div>`)+`<p class="sub">1~36번만 담았습니다. 원자량 암기(1~20번): 홀수 번호는 2n+1, 짝수는 2n. 예외는 H, Be, N, Cl, Ar.</p>`;
v.querySelectorAll("[data-z]").forEach(b=>b.onclick=()=>$("#el").innerHTML=info(+b.dataset.z))},
"오비탈":v=>{v.innerHTML=cards(`오비탈 종류|s 1칸(전자 2), p 3칸(6)|d 5칸(10), f 7칸(14)|껍질의 최대 전자 수 2n²
채우는 규칙|쌓음 원리: 1s 2s 2p 3s 3p 4s 3d 4p|파울리: 한 칸에 반대 스핀 2개|훈트: 같은 에너지 칸은 하나씩 먼저
예외|Cr은 4s¹ 3d⁵|Cu는 4s¹ 3d¹⁰`)+card(`<select id="z">${opt(SYM.map((e,i)=>`${i+1} ${e}`))}</select><div id="orb"></div>`);
const run=()=>{const z=+$("#z").value+1;$("#orb").innerHTML=info(z)+boxes(z)};$("#z").onchange=run;$("#z").value=7;run()}});
let cls=1,mode="홈",hide=false;
const TABS=["노트","반응식","끓는점·인화점","퀴즈",...Object.keys(X)];
const G={"📚 공부":[["노트","📒"],["반응식","🧪"],["끓는점·인화점","🌡️"],["기초 화학","⚛️"],["계산식 정리","📐"],["주기율표","🔬"],["오비탈","🪐"]],"🧠 암기":[["암기 비법","💡"],["시설 기준 카드","🏭"]],"🎯 시험":[["퀴즈","🎲"],["필답형 시험","✍️"]],"🧰 도구":[["배수·소요단위","⚖️"],["증기비중·부피","🎈"],["혼재 확인","🚚"]]};
const THEMES={light:"☀️ 화이트",navy:"🌌 네이비",pink:"🌸 핑크",mint:"🌿 민트",black:"🌙 블랙"};
let theme="light";try{theme=localStorage.getItem("theme")||theme}catch(e){}
function setTheme(t){theme=t;try{localStorage.setItem("theme",t)}catch(e){}draw()}
function go(g){mode=G[g][0][0];draw();scrollTo(0,0)}
function menu(){document.documentElement.setAttribute("data-theme",theme);const cur=Object.keys(G).find(g=>G[g].some(t=>t[0]==mode));
$("#tabs").innerHTML=`<div class="row">${Object.entries(THEMES).map(([k,n])=>`<button class="${k==theme?"on":""}" onclick="setTheme('${k}')">${n}</button>`).join("")}</div><div class="dock">${Object.keys(G).map(g=>`<button class="${g==cur?"on":""}" onclick="go('${g}')">${g}</button>`).join("")}</div><div class="tiles">${G[cur].map(([t,e])=>`<button class="${t==mode?"on":""}" onclick="mode='${t}';draw()"><span>${e}</span>${t}</button>`).join("")}</div>`+(["노트","반응식","끓는점·인화점","퀴즈","필답형 시험"].includes(mode)?`<div class="row">${["🗂️ 전체","🔥 1류","🧱 2류","💧 3류","🛢️ 4류","💥 5류","🧴 6류"].map((n,i)=>`<button class="${i==cls?"on":""}" onclick="cls=${i};draw()">${n}</button>`).join("")}</div>`:"")}
function draw(){
document.documentElement.style.setProperty("--c",C[cls-1]||"#56636d");
menu();
const list=D.filter(d=>!cls||d.k==cls),v=$("#view");
v.oninput=null;v.className="";if(mode=="퀴즈")return setup();if(X[mode])return X[mode](v);
let h=`<button onclick="hide=!hide;draw()">${hide?"정답 모두 보기":"가리고 외우기 (칸을 누르면 보임)"}</button>`;
if(mode=="노트")K.forEach((k,i)=>{if(cls&&cls!=i+1)return;h+=`<div class="box" style="--c:${C[i]}"><h3>${E[i]} 제${i+1}류 ${k[0]}</h3><p>🧠 <b>암기</b> ${k[1]}</p><p>🔍 <b>성질</b> ${k[2]}</p><p>🧯 <b>소화·주의</b> ${k[3]}</p></div><div class="grid">${D.filter(d=>d.k==i+1).map(d=>color(i,d.n,picture(d.n,[])+row("🧬 화학식",sub(d.f))+row("⚖️ 등급 / 지정수량",d.g+" / "+d.q)+row("✨ 특징",sub(d.x)))).join("")}</div>`});
if(mode=="반응식")h+=`<div class="grid">${R.filter(r=>!cls||r.k==cls).map(r=>color(r.k-1,r.n,picture(r.n,[r.e,r.p])+row("🧪 반응식",tex(r.e))+row("💨 생성물",r.p))).join("")}</div>`;
if(mode=="끓는점·인화점")h+=`<p class="sub">끓는점은 대부분 PDF에 없어 일반 화학 자료의 근삿값으로 보충했습니다. '-'는 분해되거나 암기 비중이 낮아 비운 칸입니다.</p>`+table(["물질","류","끓는점 ℃","인화점 ℃"],list.filter(d=>d.b||d.fp).map(d=>[d.n,d.k+"류",d.b,d.fp]))+`<div class="box"><b>인화점 낮은 순</b><br>다이에틸에터 → 아세트알데하이드 → 산화프로필렌 → 이황화탄소 → 아세톤 → 벤젠 → 톨루엔 → 메탄올 → 에탄올<br><b>발화점</b><br>황린 34, 이황화탄소 90, 다이에틸에터 180, 아세트알데하이드 185, 황 232, 적린 260℃</div>`;
v.innerHTML=h;v.className=hide?"blur":"";v.querySelectorAll(".h").forEach(e=>e.onclick=()=>e.classList.toggle("show"))}
const mix=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const TYPES={
"화학식":()=>D.filter(d=>d.f!="-").map(d=>[d.k,`${d.n}의 화학식은?`,d.f,D.map(x=>x.f).filter(f=>f!="-"),d]),
"특징":()=>D.map(d=>[d.k,`설명에 맞는 물질은? "${sub(d.x)}"`,d.n,D.filter(x=>x.k==d.k).map(x=>x.n),d]),
"지정수량":()=>D.filter(d=>d.k!=5).map(d=>[d.k,`${d.n}의 지정수량은?`,d.q,D.filter(x=>x.k!=5).map(x=>x.q),d]),
"끓는점":()=>D.filter(d=>d.b&&!d.b.includes("~")).map(d=>[d.k,`${d.n}의 끓는점(℃)은?`,d.b,D.map(x=>x.b).filter(b=>b&&!b.includes("~")),d]),
"반응식":()=>R.map(r=>[r.k,`${r.n}의 생성물은?`,r.p,R.map(x=>x.p),{x:r.e}])};
let type="종합",qs=[],i=0,score=0,wrong=[];
function setup(){$("#view").className="";$("#view").innerHTML=`<div class="box">위에서 류를 고르고 유형을 정하세요.<p><select id="ty">${["종합",...Object.keys(TYPES)].map(t=>`<option ${t==type?"selected":""}>${t}</option>`).join("")}</select> <button onclick="type=$('#ty').value;start()">10문제 시작</button></p></div>`}
function start(again){const all=(type=="종합"?Object.values(TYPES):[TYPES[type]]).flatMap(f=>f()).filter(q=>!cls||q[0]==cls);qs=again?mix(wrong):mix(all).slice(0,10);i=score=0;wrong=[];ask()}
function ask(){const v=$("#view");if(!qs.length){v.innerHTML="<p>이 류에는 해당 유형 문제가 없습니다. 다른 류나 유형을 고르세요.</p>";return}
if(i>=qs.length){v.innerHTML=`<div class="box"><b>${qs.length}문제 중 ${score}개 정답</b></div>`+(wrong.length?`<button onclick="start(true)">틀린 문제 다시 풀기</button> `:"")+`<button onclick="setup()">새 퀴즈</button>`;return}
const[k,q,a,pool,d]=qs[i],o=mix([a,...mix([...new Set(pool)].filter(x=>x!=a)).slice(0,3)]);
v.innerHTML=`<div class="box" style="--c:${C[k-1]}"><span class="sub">${i+1} / ${qs.length}, 제${k}류</span><br><b>${q}</b></div><div id="opts"></div><div id="fb"></div>`;
o.forEach(x=>{const b=document.createElement("button");b.innerHTML=sub(x);b.dataset.a=x==a?1:"";b.onclick=()=>{if($("#fb").innerHTML)return;x==a?(score++,boom()):wrong.push(qs[i]);if(x!=a)b.className="no";$("#opts [data-a='1']").className="ok";$("#fb").innerHTML=`<p>${x==a?"정답입니다.":"틀렸습니다."} ${sub((d.n?d.n+": ":"")+d.x)}</p><button onclick="i++;ask()">다음 문제</button>`};$("#opts").append(b)})}
// '#'카드 제목, '='소제목, '$'수식, '!'팁
const HUE=["#e5484d","#f76b15","#d49a00","#30a46c","#0090a8","#3e63dd","#8e4ec6","#d6409f"];
const note=src=>`<div class="grid">${src.trim().split(/\n#/).map((c,i)=>{const[h,...rows]=c.replace(/^#/,"").split("\n");return`<div class="card note" style="--k:${HUE[i%8]}"><h3>${h}</h3><div>${rows.filter(Boolean).map(r=>{const t=r.slice(1).trim();return r[0]=="="?`<b>${t}</b>`:r[0]=="$"?`<div class="math">\\[${t}\\]</div>`:r[0]=="!"?`<p class="tip">💬 ${t}</p>`:`<p>${r}</p>`}).join("")}</div></div>`}).join("")}</div>`;
const tex=e=>"\\("+"\\mathrm{"+e.replace(/([A-Za-z\)])(\d+)/g,"$1_{$2}").replace(/→/g,"\\rightarrow ").replace(/ /g,"\\ ")+"}\\)";
const BASIC=String.raw`
#⚛️ 원자와 분자
= 원자의 구성
🔴 양성자 + ⚪ 중성자 = 원자핵
🔵 전자는 원자핵 주위에 있음
$ \text{원자번호}=\text{양성자 수}
#⚖️ 몰(mol)
= 1몰이란
$ 1\,\mathrm{mol}=6.02\times10^{23}\text{개}
= 몰수 구하기
$ n=\frac{w\ (\text{질량})}{M\ (\text{분자량})}
! 0℃, 1atm의 기체 1mol은 22.4 L
#🔥 산화와 환원
🟥 산화: 산소를 얻음, 전자를 잃음
🟦 환원: 산소를 잃음, 전자를 얻음
! 산화제는 남을 산화시키고 자신은 환원됨
#🔗 화학 결합
= 이온결합
금속 + 비금속 (예: NaCl)
= 공유결합
비금속 + 비금속 (예: H₂O, CO₂)
#✏️ 원자가로 화학식 만들기
= 전하의 합이 0이 되게 교차
$ \mathrm{Al^{3+}+O^{2-}\rightarrow Al_2O_3}
$ \mathrm{Ca^{2+}+P^{3-}\rightarrow Ca_3P_2}
#🔍 분석값으로 화학식 구하기
= 1단계: 원자 수 비
$ \frac{\text{질량 \%}}{\text{원자량}}
= 2단계: 가장 작은 값으로 나눠 정수비(실험식)
= 3단계: 분자식
$ n=\frac{\text{분자량}}{\text{실험식량}}
#📝 예제
C 40%, H 6.7%, O 53.3%, 분자량 60
$ \mathrm{C:H:O}=\frac{40}{12}:\frac{6.7}{1}:\frac{53.3}{16}
$ \approx 1:2:1
실험식 CH₂O (식량 30)
$ n=\frac{60}{30}=2\ \Rightarrow\ \mathrm{C_2H_4O_2}
#🧩 반응식 계수 맞추기
C → H → O 순서로 맞추기
$ \mathrm{C_2H_5OH+3O_2\rightarrow 2CO_2+3H_2O}
#🕯️ 연소의 3요소
🪵 가연물　💨 산소공급원　✨ 점화원
! 연쇄반응까지 더하면 4요소`;
const CALC=String.raw`
#📦 지정수량 배수
$ \text{배수}=\sum\frac{\text{저장량}}{\text{지정수량}}
! 배수의 합이 1 이상이면 지정수량 이상
#🧯 소요단위
= 위험물
지정수량의 10배가 1단위
= 건축물 (내화 / 비내화)
🏭 제조소·취급소: 100㎡ / 50㎡
📦 저장소: 150㎡ / 75㎡
#🎈 이상기체 상태방정식
$ PV=\frac{w}{M}RT
$ V=\frac{wRT}{PM}
P: atm, V: L, w: g, T: K(℃+273)
! R = 0.082 atm·L/(mol·K)
#💨 증기비중
$ \text{증기비중}=\frac{\text{분자량}}{29}
#⚠️ 위험도
$ H=\frac{U-L}{L}
U: 연소상한, L: 연소하한
#🌡️ 열량
= 현열 (온도 변화)
$ Q=cm\Delta T
= 잠열 (상태 변화)
$ Q=\lambda m
! 얼음 80, 물 539 kcal/kg
#🛢️ 탱크 내용적
= 원통형 (횡)
$ V=\pi r^2\left(l+\frac{l_1+l_2}{3}\right)
= 타원형 (양쪽 볼록)
$ V=\frac{\pi ab}{4}\left(l+\frac{l_1+l_2}{3}\right)
! 용량 = 내용적 - 공간용적(5~10%)
#🧱 방유제 최소용량
제조소 옥외 취급탱크 2개 이상
$ V=0.5V_{\max}+0.1\sum V_{\text{나머지}}
#📏 하이드록실아민 안전거리
$ D=51.1\sqrt[3]{N}
N: 지정수량의 배수
#🚧 방화상 유효한 담
$ H\le pD^2+\alpha\ \Rightarrow\ h=2
$ H>pD^2+\alpha
$ h=H-p(D^2-d^2)
H: 인근 건물 높이, α: 제조소 외벽 높이
D: 건물까지 거리, d: 담까지 거리, p: 상수`;
X["기초 화학"]=v=>v.innerHTML=note(BASIC);
X["계산식 정리"]=v=>v.innerHTML=note(CALC);
const baseDraw=draw;draw=()=>{baseDraw();globalThis.MathJax?.typesetPromise?.()};
const E=["🔥","🧱","💧","🛢️","💥","🧴"];
const row=(t,v)=>`<b>${t}</b><p class="h">${v}</p>`;
const color=(i,name,body)=>`<div class="card note" style="--k:${C[i]}"><h3>${E[i]} ${name}</h3><div>${body}</div></div>`;
function boom(){if(globalThis.matchMedia?.("(prefers-reduced-motion:reduce)").matches)return;
for(let i=0;i<45;i++){const p=document.createElement("i");p.className="spark";p.textContent=["🎉","✨","⭐","💥","🧪"][i%5];document.body.append(p);
const a=Math.random()*6.283,r=90+Math.random()*220;
p.animate([{transform:"translate(0,0) scale(.4)",opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r+120}px) rotate(${r*2}deg) scale(1.2)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.15,.7,.4,1)"}).onfinish=()=>p.remove()}}
const HOME=[["📚 공부","📚","공부하기","노트, 반응식, 주기율표"],["🧠 암기","🧠","암기하기","암기 비법, 시설 기준"],["🎯 시험","🎯","시험 보기","퀴즈와 필답형"],["🧰 도구","🧰","계산하기","배수, 증기비중, 혼재"]];
function home(){mode="홈";draw();scrollTo(0,0)}
const baseMenu=menu;menu=()=>{if(mode=="홈"){document.documentElement.setAttribute("data-theme",theme);$("#tabs").innerHTML=`<div class="row">${Object.entries(THEMES).map(([k,n])=>`<button class="${k==theme?"on":""}" onclick="setTheme('${k}')">${n}</button>`).join("")}</div>`}else{baseMenu();$("#tabs").innerHTML=`<button class="homebtn" onclick="home()">🏠 처음 화면</button>`+$("#tabs").innerHTML}};
const pageDraw=draw;draw=()=>{if(mode!="홈")return pageDraw();menu();const v=$("#view");v.className="";v.oninput=null;
v.innerHTML=`<div class="mascot"><img src="mascot.png" alt="합격 증서를 든 안전모 고양이" width="581" height="600"></div><p class="lead">오늘은 무엇을 할까요?</p><div class="home">${HOME.map(([g,e,t,d],i)=>`<button style="--k:${C[[3,2,1,4][i]]}" onclick="go('${g}')"><span>${e}</span><strong>${t}</strong><small>${d}</small></button>`).join("")}</div>`};
draw();
