/* ==========================================================================
   On & Company — BRAIN LAB (v5 홈 섹션 · /brain-lab/ 전용 페이지)
   - home : #brain-lab (.blab) — 캔버스 뇌 지도, 겉면/내부 구조, 8종 HRD 프로그램
   - page : .blab-page — 뇌 부위 탐색 / 교육 프로그램 탐색 전용 페이지
   데이터 출처: documents/onncom-brain-lab-preview/index-light.html
   ========================================================================== */
(function () {
  'use strict';

  var D = (function () {
const R={
pfc:{n:'전전두피질',en:'Prefrontal cortex',c:'#f1a37e',v:'outer',t:['집행 기능','의사결정','충동 조절'],f:'목표에 맞게 주의를 조절하고 정보를 작업 기억에 유지하며, 선택의 결과를 비교하고 행동을 조정하는 데 관여합니다.',case:'회의에서 반대 의견을 들었을 때 즉각 반박하기보다 근거를 검토하고 대안을 선택하는 과정입니다.',act:'의사결정 매트릭스',desc:'상황 카드 → 대안 3개 생성 → 기준별 평가 → 선택과 근거 설명',q:'처음 떠오른 답과 최종 선택은 왜 달라졌나요?'},
frontal:{n:'전두엽(전전두피질 외)',en:'Frontal lobe',c:'#e5c18a',v:'outer',t:['운동 계획','행동 조절','언어 표현(산출)'],f:'전두엽에는 전전두피질뿐 아니라 운동을 계획·실행하고 일부 언어 표현(산출)에 관여하는 영역이 포함됩니다.',case:'발표할 말을 구성하고 실제 말과 몸짓으로 표현합니다.',act:'발표 리허설',desc:'핵심 메시지 정리 → 1분 발표 → 동료 피드백 → 다시 발표',q:'생각한 메시지와 실제 전달 사이에 어떤 차이가 있었나요?'},
parietal:{n:'두정엽',en:'Parietal lobe',c:'#78c6bf',v:'outer',t:['감각 통합','공간 인지','주의'],f:'몸과 공간에서 들어오는 감각 정보를 통합하고, 공간적 주의를 배분하며 여러 인지 과제에 참여합니다.',case:'복잡한 작업 현장에서 위험 물체와 이동 동선을 파악합니다.',act:'위험요인 찾기',desc:'현장 사진 관찰 → 위험요인 표시 → 팀별 배치·동선 비교',q:'무엇을 집중해서 보았고, 그 결과 무엇을 놓쳤나요?'},
temporal:{n:'측두엽',en:'Temporal lobe',c:'#cf99d7',v:'outer',t:['청각 처리','언어 이해','대상 인식'],f:'소리와 의미, 대상에 대한 정보 처리에 관여하며 내측 측두엽의 구조는 기억 형성과도 연결됩니다.',case:'동료의 말과 음성 단서에서 내용을 이해하고 의도를 추론합니다.',act:'경청과 재진술',desc:'상대의 경험 듣기 → 사실과 해석 구분 → 요약 후 확인 질문',q:'들은 내용과 내가 추론한 내용은 어떻게 달랐나요?'},
occipital:{n:'후두엽',en:'Occipital lobe',c:'#8dabe9',v:'outer',t:['시각 처리','형태·색·움직임'],f:'눈으로 들어오는 시각 정보의 특징을 처리하며 다른 영역과 협력해 장면과 대상을 인식합니다.',case:'안전 표지판의 색과 모양을 식별하고 대피 동선을 이해합니다.',act:'시각 정보 재설계',desc:'복잡한 안내문을 관찰 → 핵심 시각 단서 선택 → 한 장의 표지로 개선',q:'정보를 빠르게 찾게 해 주는 시각 단서는 무엇인가요?'},
cerebellum:{n:'소뇌',en:'Cerebellum',c:'#91bd91',v:'both',t:['운동 협응','시간적 조절','오차 기반 적응 학습'],f:'운동의 정확성, 시간적 조절, 균형과 오차를 활용한 적응에 중요하며 일부 인지 기능에도 참여합니다.',case:'장비 조작을 반복하며 힘과 움직임을 점차 정교하게 조절합니다.',act:'단계별 동작 시연',desc:'시범 관찰 → 직접 수행 → 오차 피드백 → 반복 수행',q:'반복 중에 어떤 오차를 발견했고 어떻게 교정했나요?'},
stem:{n:'뇌간',en:'Brainstem',c:'#a5a7b1',v:'both',t:['각성','호흡','생명 유지'],f:'호흡과 심박 조절 등 기본 생리 기능을 담당하고 각성 및 수면-각성 조절에 참여합니다.',case:'피로가 누적된 상태에서는 높은 각성을 유지하기 어려울 수 있습니다.',act:'집중 조건 점검',desc:'학습 전 컨디션 확인 → 짧은 휴식과 환경 조정 → 주의 변화 관찰',q:'나의 각성 상태가 학습 참여에 어떤 영향을 주었나요?'},
hippo:{n:'해마',en:'Hippocampus',c:'#f1cd77',v:'inner',t:['새로운 기억 형성','일화 기억','공간 기억'],f:'새로운 사건과 사실에 대한 기억을 형성하고 연결하는 데 중요합니다. 기억은 여러 뇌 영역에 걸쳐 표현됩니다.',case:'안전교육에서 배운 절차를 실제 현장 상황에 맞춰 떠올립니다.',act:'인출 연습과 분산 학습',desc:'교재 닫고 핵심 3개 회상 → 정답 피드백 → 다음 날과 일주일 뒤 다시 회상',q:'자료를 보지 않고 설명할 수 있었던 내용은 무엇인가요?'},
amyg:{n:'편도체',en:'Amygdala',c:'#f18b99',v:'inner',t:['정서적 중요성 평가','위협·보상 관련 학습'],f:'위협과 보상을 포함한 정서적으로 중요한 정보를 평가하고, 기억·주의·행동 조절에 영향을 줍니다. 공포만 담당하는 기관은 아닙니다.',case:'질책을 예상하는 직원이 피드백 상황에서 긴장하고 주의가 좁아질 수 있습니다.',act:'감정 인식과 인지적 재평가',desc:'갈등 상황 읽기 → 감정 이름 붙이기 → 다른 해석 두 가지 만들기 → 대응 연습',q:'사건의 해석을 바꾸자 어떤 대응 선택지가 생겼나요?'},
thalamus:{n:'시상',en:'Thalamus',c:'#93cde8',v:'inner',t:['감각 정보 중계','주의','각성'],f:'후각을 제외한 주요 감각 경로의 중계에 중요한 역할을 하며 피질과의 회로를 통해 주의 및 각성 조절에도 관여합니다.',case:'집중할 신호를 선별하는 과정에는 시상과 피질의 상호작용이 관여합니다.',act:'주의 전환 체험',desc:'두 종류의 신호 중 목표 신호 찾기 → 방해 요소 제거 전후 비교',q:'무엇을 제거했을 때 목표 정보가 더 잘 보였나요?'},
hypo:{n:'시상하부',en:'Hypothalamus',c:'#f5ac75',v:'inner',t:['항상성(내부 균형)','호르몬 조절','스트레스 반응'],f:'체온, 에너지 균형, 수분 조절과 내분비·자율신경계 조절의 중요한 부분을 담당합니다.',case:'긴장되는 상황에서 스트레스 반응이 시작되고 신체 상태가 달라질 수 있습니다.',act:'회복 루틴 설계',desc:'업무의 부담 요인 확인 → 회복 행동과 실행 시간 정하기 → 동료와 점검',q:'내가 회복을 위해 통제할 수 있는 조건은 무엇인가요?'},
bg:{n:'기저핵',en:'Basal ganglia',c:'#b5a1e8',v:'inner',t:['행동 선택','습관·절차 학습','강화 학습'],f:'피질과 연결된 회로를 통해 행동 선택과 운동, 보상에 기반한 학습 및 반복 행동의 자동화에 관여합니다.',case:'신입 직원이 반복적인 업무 절차를 점차 익숙하게 실행합니다.',act:'행동 습관 만들기',desc:'구체적인 행동과 시작 신호 설정 → 실제 실행 → 즉시 피드백 → 일정한 맥락에서 반복',q:'행동을 시작하는 단서와 반복을 유지하는 조건은 무엇인가요?'},
acc:{n:'전대상피질',en:'Anterior cingulate cortex',c:'#efbb92',v:'inner',t:['인지적 갈등 모니터링','오류 감지','동기'],f:'인지적 갈등, 오류, 행동 조절 필요성 및 동기 관련 처리에 관여하는 피질 네트워크의 일부입니다.',case:'두 가지 업무 지시가 충돌할 때 갈등을 알아차리고 우선순위 조정을 시도합니다.',act:'오류 분석 회고',desc:'실수 사례 선택 → 예상과 실제 비교 → 개선 행동 한 가지 결정',q:'언제 오류를 알아차렸고 다음번에는 어떤 단서를 활용할까요?'}
};
const P=[
{n:'리더십·의사결정',sub:'집행 기능 · 선택',ids:['pfc','acc','amyg','bg'],goal:'감정과 인지적 편향을 인식하고 명확한 판단 기준에 따라 책임 있는 의사결정을 내릴 수 있습니다.',case:'팀원의 성과 저하에 직면한 리더가 즉각 질책할지, 원인을 탐색할지 선택해야 합니다.',act:'딜레마 의사결정 워크숍',steps:'개별 판단 → 조별 근거 비교 → 대안 평가 → 실행 계획',metric:'판단 기준의 명확성, 대안 수, 실행 계획의 구체성',q:'어떤 정보가 처음의 판단을 바꾸었나요?'},
{n:'소통·갈등관리',sub:'이해 · 정서 조절',ids:['temporal','pfc','amyg','acc'],goal:'상대의 말과 자신의 해석을 구분하고 감정적으로 긴장된 상황에서도 확인 질문과 재진술을 활용할 수 있습니다.',case:'민원인 또는 동료의 강한 불만을 듣고 방어적으로 대응하기 쉽습니다.',act:'갈등 상황 역할 연기',steps:'역할 카드 배정 → 반응 관찰 → 감정·사실·요구 구분 → 다시 연기',metric:'재진술 및 확인 질문 사용 여부, 관찰 가능한 대응 행동',q:'상대의 실제 말과 나의 해석 사이에 어떤 차이가 있었나요?'},
{n:'감정지능·회복탄력성',sub:'정서 조절 · 스트레스 반응',ids:['amyg','pfc','hypo','acc'],goal:'자신의 감정과 신체 반응을 인식하고 상황을 재해석하여 유연한 대응 전략을 선택할 수 있습니다.',case:'예상치 못한 업무 변경 이후 긴장과 불쾌감이 남아 있습니다.',act:'감정 재평가 카드',steps:'상황 기술 → 감정과 신체 단서 이름 붙이기 → 다른 해석 생성 → 행동 선택',metric:'대안 해석 수, 상황에 맞는 대응 계획',q:'어떤 조건에서 더 유연하게 대응할 수 있었나요?'},
{n:'신입 구성원 온보딩',sub:'지식 · 습관',ids:['hippo','pfc','bg','cerebellum'],goal:'조직의 핵심 업무 절차를 설명하고 실제 업무 상황에서 정확하게 수행할 수 있습니다.',case:'신입이 교육에서는 절차를 이해했지만 현장에서 누락합니다.',act:'업무 절차 시뮬레이션',steps:'시범 → 직접 수행 → 오류 피드백 → 자료 없이 재현 → 현장 적용 점검',metric:'절차 정확도, 시간이 지난 후의 인출 정확도, 현장 수행 체크리스트',q:'어떤 단서를 업무에 남겨두면 배운 것을 실행할 수 있을까요?'},
{n:'안전보건교육',sub:'주의 · 위험 인식',ids:['occipital','parietal','pfc','amyg','cerebellum'],goal:'작업 현장의 위험요인을 식별하고 안전 작업 절차와 사고 예방 행동을 실천할 수 있습니다.',case:'익숙한 작업장에서도 변화된 위험요인을 놓칠 수 있습니다.',act:'KYT 위험예지훈련',steps:'현장 이미지 관찰 → 위험 요소 표시 → 원인·조치 논의 → 안전 행동 시연',metric:'발견한 유효 위험요인 수, 예방 행동 수행 정확도',q:'무엇이 익숙함 때문에 보이지 않았나요?'},
{n:'기억·학습 전이',sub:'인출 · 분산 학습',ids:['hippo','pfc','bg'],goal:'학습 내용을 단순히 알아보는 수준(재인)을 넘어 스스로 떠올리고(인출) 새로운 업무 상황에 적용할 수 있습니다.',case:'교육 직후에는 이해했지만 며칠 후 교육 내용을 떠올리기 어렵습니다.',act:'분산 인출 연습',steps:'핵심 개념 회상 → 즉시 교정 → 1일·7일 후 회상 → 적용 사례 작성',metric:'지연 인출 정확도와 적용 사례의 적절성',q:'어떤 맥락에서 배운 지식이 다시 떠올랐나요?'},
{n:'팀빌딩·협업',sub:'사회적 이해 · 조정',ids:['pfc','temporal','parietal','acc'],goal:'공동 목표를 중심으로 정보와 관점을 공유하고 구성원의 역할을 유연하게 조정할 수 있습니다.',case:'각자 다른 단서를 가진 팀이 제한된 시간에 문제를 해결해야 합니다.',act:'분산 정보 미션',steps:'개별 단서 확인 → 정보 공유 → 공동 전략 수립 → 실행 및 회고',metric:'정보 공유율, 발언 분포, 공동 산출물 정확도',q:'팀원 각각의 정보가 어떻게 공동 성과에 기여했나요?'},
{n:'변화관리·셀프리더십',sub:'계획 · 행동 전환',ids:['pfc','bg','acc','amyg'],goal:'변화에 대한 자신의 반응을 인식하고 구체적인 행동 실험과 지속 가능한 실천 습관을 설계할 수 있습니다.',case:'새로운 시스템을 도입했지만 구성원은 익숙한 방식으로 돌아갑니다.',act:'작은 변화 실험',steps:'현재 습관과 장벽 파악 → 실행 신호 설정 → 1주 행동 실험 → 회고',metric:'실행 빈도, 장벽 해결 여부, 지속 계획',q:'기존 습관을 바꾸기 위해 어떤 환경을 바꿔야 하나요?'}
];
const outer={
pfc:['M 236 89 C 200 73 150 79 117 103 C 78 113 57 153 61 185 C 36 218 48 248 70 264 C 60 290 88 318 126 316 C 149 331 179 323 195 303 L 205 269 C 189 241 212 225 201 198 C 227 172 211 148 235 126 Z',140,205],
frontal:['M 236 89 C 283 64 326 70 357 84 C 344 115 360 137 330 157 C 338 184 312 199 319 220 L 298 245 C 267 239 235 260 205 269 C 189 241 212 225 201 198 C 227 172 211 148 235 126 Z',275,157],
parietal:['M 357 84 C 403 62 459 72 490 92 C 532 92 555 115 574 148 C 554 168 542 190 544 220 C 518 234 494 242 467 252 C 417 229 360 237 319 220 C 312 199 338 184 330 157 C 360 137 344 115 357 84 Z',433,155],
occipital:['M 574 148 C 618 151 656 183 659 220 C 688 245 676 284 652 302 C 636 326 602 335 569 325 L 526 287 C 545 272 537 242 544 220 C 542 190 554 168 574 148 Z',606,242],
temporal:['M 205 269 C 235 260 267 239 298 245 L 319 220 C 360 237 417 229 467 252 C 494 242 518 234 544 220 C 537 242 545 272 526 287 L 569 325 C 546 348 509 353 485 344 C 457 377 410 369 384 360 C 350 385 301 379 275 360 C 235 371 197 342 195 303 Z',359,308],
cerebellum:['M 488 351 C 522 333 552 327 577 333 C 606 329 634 347 638 370 C 654 393 636 421 602 429 C 571 444 534 433 510 418 C 488 410 475 380 488 351 Z',565,386],
stem:['M 463 340 C 477 348 494 349 506 361 C 518 385 499 399 502 415 L 515 441 L 485 449 C 467 426 475 399 457 383 C 448 369 450 351 463 340 Z',478,424]
};
const inner={
acc:['M 219 199 C 221 142 277 118 344 125 C 407 133 454 151 474 184 L 451 204 C 423 166 377 156 332 157 C 283 151 253 168 250 201 Z',354,143],
bg:['M 290 200 C 291 173 326 165 359 176 C 385 181 410 198 411 225 C 398 241 369 245 345 235 C 316 244 286 231 290 200 Z',348,201],
thalamus:['M 367 246 C 378 218 430 214 448 235 C 468 261 440 284 410 282 C 382 282 360 269 367 246 Z',421,251],
hypo:['M 368 280 C 377 269 400 273 411 286 C 412 300 399 313 381 311 C 364 307 357 292 368 280 Z',382,295],
hippo:['M 342 320 C 364 325 388 310 410 301 C 446 287 468 296 477 315 C 463 337 422 348 389 351 C 367 356 345 341 342 320 Z',423,330],
amyg:['M 304 319 C 295 302 308 284 328 285 C 349 289 354 306 345 321 C 331 336 311 335 304 319 Z',324,309],
cerebellum:outer.cerebellum,stem:outer.stem};
    return { R: R, P: P, outer: outer, inner: inner };
  })();
  var R = D.R, P = D.P, outer = D.outer, inner = D.inner;

  /* ---------- 홈 섹션 (#brain-lab) ---------- */
  function initHome() {
    const root = document.getElementById('brain-lab');
    if (!root) return;
const cvs=root.querySelector('#blabCanvas'); if(!cvs) return; const ctx=cvs.getContext('2d');
const el=id=>root.querySelector('#'+id)||document.getElementById(id);
const paths={}; for(const [k,v] of Object.entries({...outer,...inner})) paths[k]=new Path2D(v[0]);
let view='outer', mode='program', program=0, selected='pfc';

function sulci(path,key){
  ctx.save();ctx.clip(path);
  let seed=key.split('').reduce((a,b)=>a+b.charCodeAt(0),0);
  const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  ctx.strokeStyle='rgba(15,34,39,.20)';ctx.lineWidth=2.2;ctx.lineCap='round';
  if(key==='cerebellum'){
    for(let y=347;y<440;y+=7){ctx.beginPath();ctx.moveTo(478,y);ctx.bezierCurveTo(530,y-19,580,y+21,649,y-6);ctx.stroke()}
  }else if(key!=='stem'){
    for(let i=0;i<175;i++){let x=55+rand()*610,y=75+rand()*310;ctx.beginPath();ctx.moveTo(x,y);
      ctx.bezierCurveTo(x+10,y-16,x+24,y+14,x+31,y+4);ctx.bezierCurveTo(x+42,y-5,x+31,y-19,x+49,y-21);ctx.stroke()}
  }
  ctx.restore();
}

function draw(){
  ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,720,490);
  ctx.strokeStyle='rgba(117,157,164,.13)';ctx.lineWidth=1;
  for(let x=30;x<720;x+=35){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,490);ctx.stroke()}
  for(let y=15;y<490;y+=35){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(720,y);ctx.stroke()}
  const active=mode==='region'?[selected]:P[program].ids;
  const map=view==='outer'?outer:inner;
  if(view==='inner'){
    for(const k of ['pfc','frontal','parietal','occipital','temporal']){
      ctx.fillStyle=active.includes(k)?'#c8d9d8':'#e9efef';ctx.strokeStyle='#b3c2c4';ctx.lineWidth=1.1;
      ctx.fill(paths[k]);ctx.stroke(paths[k]);sulci(paths[k],k);
    }
    ctx.fillStyle='#fbfdfd';ctx.strokeStyle='rgba(140,170,172,.28)';ctx.lineWidth=1;
    ctx.beginPath();ctx.ellipse(351,254,150,107,-.12,0,Math.PI*2);ctx.fill();ctx.stroke();
  }
  const order=view==='outer'
    ?['stem','cerebellum','pfc','frontal','parietal','occipital','temporal']
    :['stem','cerebellum','acc','bg','thalamus','hypo','hippo','amyg'];
  for(let k of order){
    const [_,x,y]=map[k], on=active.includes(k);
    ctx.save();ctx.globalAlpha=mode==='region'?(on?1:.82):(on?1:.50);
    ctx.shadowBlur=on?16:0;ctx.shadowColor='rgba(31,80,76,.16)';
    let g=ctx.createLinearGradient(x-80,y-70,x+60,y+60);
    g.addColorStop(0,R[k].c);g.addColorStop(1,R[k].c+'b0');
    ctx.fillStyle=g;ctx.fill(paths[k]);ctx.shadowBlur=0;
    ctx.strokeStyle=on?'#416b66':'#b6c4c8';ctx.lineWidth=on?2.6:1.2;
    ctx.stroke(paths[k]);ctx.restore();
    if(view==='outer'||k==='cerebellum') sulci(paths[k],k);
  }
  const LOFF={acc:[0,-30],bg:[0,-2],thalamus:[46,10],hypo:[-56,-26],hippo:[0,40],amyg:[-52,14]};
  for(let k of order){
    const [_,x,y]=map[k], on=active.includes(k);
    const o=(view==='inner'&&LOFF[k])||[0,0], lx=x+o[0], ly=y+o[1];
    ctx.save();ctx.globalAlpha=mode==='program'&&!on?.68:1;
    ctx.font='bold '+(view==='inner'?13:16)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    let label=k==='frontal'?'전두엽':R[k].n;
    let w=ctx.measureText(label).width+14;
    if(o[0]||o[1]){
      ctx.strokeStyle='rgba(49,92,94,.42)';ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(lx,ly);ctx.stroke();
      ctx.beginPath();ctx.arc(x,y,2.2,0,Math.PI*2);ctx.fillStyle='rgba(49,92,94,.55)';ctx.fill();
    }
    ctx.fillStyle=on?'#ffffff':'#ffffffe0';
    ctx.beginPath();ctx.roundRect(lx-w/2,ly-13,w,26,5);ctx.fill();
    ctx.strokeStyle=on?'rgba(65,107,102,.55)':'rgba(150,175,178,.55)';ctx.lineWidth=1;ctx.stroke();
    ctx.fillStyle=on?'#203139':'#33505a';ctx.fillText(label,lx,ly);ctx.restore();
  }
  ctx.fillStyle='#7c969b';ctx.font='13px sans-serif';ctx.textAlign='left';ctx.fillText('앞쪽',30,43);
  ctx.textAlign='right';ctx.fillText('뒤쪽',687,43);
}

function regionBtn(k){
  return '<button type="button" class="blab-chip" data-region="'+k+'"><span class="blab-dot" style="--c:'+R[k].c+'"></span>'+R[k].n+'</button>';
}
function legendBtn(k){
  return '<button type="button" data-region="'+k+'" style="--c:'+R[k].c+'" aria-pressed="'+
    (mode==='region'?selected===k:P[program].ids.includes(k))+'"><span class="blab-dot" style="--c:'+R[k].c+'"></span>'+R[k].n+'</button>';
}

function render(){
  root.querySelectorAll('.blab-views button').forEach(b=>b.setAttribute('aria-pressed', b.dataset.view===view));
  el('blab-map-title').textContent = mode==='region' ? '뇌 구조 지도' : '관련 뇌 영역 · 개념적 연결';
  el('blabLegend').innerHTML = Object.keys(view==='outer'?outer:inner).map(legendBtn).join('');
  el('blabPrograms').innerHTML = P.map((p,i)=>'<button type="button" data-program="'+i+'" aria-pressed="'+
    (mode==='program'&&program===i)+'"><strong><span class="blab-no">'+(i<9?'0':'')+(i+1)+'</span>'+p.n+'</strong><small>'+p.sub+'</small></button>').join('');

  let d=el('blabDetail');
  if(mode==='region'){
    const r=R[selected];
    d.innerHTML='<p class="blab-kicker">BRAIN REGION</p>'+
      '<h3 style="color:color-mix(in srgb,'+r.c+' 34%,#1c3e43)">'+r.n+'</h3>'+
      '<p class="blab-sub">'+r.en+'</p>'+
      '<div class="blab-chips">'+r.t.map(t=>'<span class="blab-chip">'+t+'</span>').join('')+'</div>'+
      '<div class="blab-block"><h4>기능</h4><p>'+r.f+'</p></div>'+
      '<div class="blab-block"><h4>조직 현장 사례</h4><p>'+r.case+'</p></div>'+
      '<div class="blab-block"><h4>교육 적용 예시</h4><p>'+r.act+'</p><p class="blab-muted">'+r.desc+'</p></div>';
  }else{
    const p=P[program];
    d.innerHTML='<p class="blab-kicker">HRD PROGRAM</p><h3>'+p.n+'</h3><p class="blab-sub">'+p.sub+'</p>'+
      '<div class="blab-chips">'+p.ids.map(regionBtn).join('')+'</div>'+
      '<div class="blab-block"><h4>학습 목표</h4><p>'+p.goal+'</p></div>'+
      '<div class="blab-block"><h4>현장 사례</h4><p>'+p.case+'</p></div>'+
      '<div class="blab-block"><h4>참여형 실습</h4><p>'+p.act+'</p><p class="blab-muted">'+p.steps+'</p></div>';
  }
  draw();
}

function choose(k){selected=k;mode='region';if(R[k].v!=='both')view=R[k].v;render()}
function chooseProgram(i){
  program=i;mode='program';
  const p=P[i];
  const out=p.ids.filter(k=>R[k].v==='outer').length;
  const inn=p.ids.filter(k=>R[k].v==='inner').length;
  view = inn>out?'inner':'outer';
  render();
}

root.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.region) choose(b.dataset.region);
  else if(b.dataset.program!==undefined) chooseProgram(Number(b.dataset.program));
  else if(b.dataset.view){ view=b.dataset.view;
    if(mode==='region'&&R[selected].v!=='both'&&R[selected].v!==view) selected=view==='outer'?'pfc':'hippo';
    render();
  }
});
cvs.addEventListener('click',e=>{
  const rect=cvs.getBoundingClientRect();
  const x=(e.clientX-rect.left)*1440/rect.width, y=(e.clientY-rect.top)*980/rect.height;
  const keys=view==='outer'
    ?['temporal','occipital','parietal','frontal','pfc','cerebellum','stem']
    :['amyg','hippo','hypo','thalamus','bg','acc','cerebellum','stem'];
  for(const k of keys) if(ctx.isPointInPath(paths[k],x,y)){ choose(k); break; }
});
render();
  }

  /* ---------- 전용 페이지 (.blab-page) ---------- */
  function initPage() {
    const root = document.querySelector('.blab-page');
    if (!root) return;
    const byId = id => root.querySelector('#' + id);
let mode='region',view='outer',selected='pfc',program=0;
const cvs=byId('brain');if(!cvs)return;const ctx=cvs.getContext('2d');
const paths={};for(const [k,v] of Object.entries({...outer,...inner}))paths[k]=new Path2D(v[0]);
function sulci(path,key){ctx.save();ctx.clip(path);let seed=key.split('').reduce((a,b)=>a+b.charCodeAt(0),0);const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};ctx.strokeStyle='rgba(15,34,39,.23)';ctx.lineWidth=2.5;ctx.lineCap='round';if(key==='cerebellum'){for(let y=347;y<440;y+=7){ctx.beginPath();ctx.moveTo(478,y);ctx.bezierCurveTo(530,y-19,580,y+21,649,y-6);ctx.stroke()}}else if(key!=='stem'){for(let i=0;i<175;i++){let x=55+rand()*610,y=75+rand()*310;ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+10,y-16,x+24,y+14,x+31,y+4);ctx.bezierCurveTo(x+42,y-5,x+31,y-19,x+49,y-21);ctx.stroke()}}ctx.restore()}
function draw(){ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,720,490);ctx.strokeStyle='rgba(117,157,164,.13)';ctx.lineWidth=1;for(let x=30;x<720;x+=35){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,490);ctx.stroke()}for(let y=15;y<490;y+=35){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(720,y);ctx.stroke()}const active=mode==='region'?[selected]:P[program].ids;let map=view==='outer'?outer:inner; if(view==='inner'){for(const k of ['pfc','frontal','parietal','occipital','temporal']){ctx.fillStyle=active.includes(k)?'#c8d9d8':'#e5ebeb';ctx.strokeStyle='#aabbbb';ctx.lineWidth=1.2;ctx.fill(paths[k]);ctx.stroke(paths[k]);sulci(paths[k],k)}ctx.fillStyle='#f0f4f4';ctx.beginPath();ctx.ellipse(351,254,150,107,-.12,0,Math.PI*2);ctx.fill()}
const order=view==='outer'?['stem','cerebellum','pfc','frontal','parietal','occipital','temporal']:['stem','cerebellum','acc','bg','thalamus','hypo','hippo','amyg'];
for(let k of order){let [_,x,y]=map[k],on=active.includes(k);ctx.save();ctx.globalAlpha=mode==='region'?(on?1:.78):(on?1:.30);ctx.shadowBlur=on?14:0;ctx.shadowColor=R[k].c;let g=ctx.createLinearGradient(x-80,y-70,x+60,y+60);g.addColorStop(0,R[k].c);g.addColorStop(1,R[k].c+'a0');ctx.fillStyle=g;ctx.fill(paths[k]);ctx.shadowBlur=0;ctx.strokeStyle=on?'#466b67':'#a0b3bd';ctx.lineWidth=on?3:1.5;ctx.stroke(paths[k]);ctx.restore();if(view==='outer'||k==='cerebellum')sulci(paths[k],k)}
const LOFF={acc:[0,-30],bg:[0,-2],thalamus:[46,10],hypo:[-56,-26],hippo:[0,40],amyg:[-52,14]};for(let k of order){const [_,x,y]=map[k],on=active.includes(k);const o=(view==='inner'&&LOFF[k])||[0,0],lx=x+o[0],ly=y+o[1];ctx.save();ctx.globalAlpha=mode==='program'&&!on?.65:1;ctx.font='bold '+(view==='inner'?13:16)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';let label=k==='frontal'?'전두엽':R[k].n;let w=ctx.measureText(label).width+14;if(o[0]||o[1]){ctx.strokeStyle='rgba(49,92,94,.42)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(lx,ly);ctx.stroke();ctx.beginPath();ctx.arc(x,y,2.2,0,Math.PI*2);ctx.fillStyle='rgba(49,92,94,.55)';ctx.fill()}ctx.fillStyle=on?'#ffffff':'#ffffffdf';ctx.beginPath();ctx.roundRect(lx-w/2,ly-13,w,26,5);ctx.fill();ctx.strokeStyle=on?'rgba(65,107,102,.55)':'rgba(150,175,178,.55)';ctx.lineWidth=1;ctx.stroke();ctx.fillStyle=on?'#203139':'#2d454f';ctx.fillText(label,lx,ly);ctx.restore()}ctx.fillStyle='#627c83';ctx.font='13px sans-serif';ctx.textAlign='left';ctx.fillText('앞쪽',30,43);ctx.textAlign='right';ctx.fillText('뒤쪽',687,43)}
function dot(k){return '<span class="swatch" style="--c:'+R[k].c+'"></span>'}
function btn(k){return '<button data-region="'+k+'" style="--c:'+R[k].c+'" aria-pressed="'+(mode==='region'?selected===k:P[program].ids.includes(k))+'">'+dot(k)+R[k].n+'</button>'}
function render(){byId('regionMode').setAttribute('aria-pressed',mode==='region');byId('programMode').setAttribute('aria-pressed',mode==='program');byId('outer').setAttribute('aria-pressed',view==='outer');byId('inner').setAttribute('aria-pressed',view==='inner');byId('mapTitle').textContent=mode==='region'?'뇌 구조 지도':'관련 뇌 영역 · 개념적 연결';byId('legend').innerHTML=Object.keys(view==='outer'?outer:inner).map(btn).join('');byId('programs').innerHTML=P.map((p,i)=>'<button data-program="'+i+'" aria-pressed="'+(mode==='program'&&program===i)+'"><strong>'+p.n+'</strong><small>'+p.sub+'</small></button>').join('');
let d=byId('detail');if(mode==='region'){let r=R[selected];d.innerHTML='<div class="eyebrow">BRAIN REGION</div><h2 style="color:color-mix(in srgb,'+r.c+' 32%,#1c3e43)">'+r.n+'</h2><div class="english">'+r.en+'</div><div class="taglist">'+r.t.map(t=>'<span class="tag">'+t+'</span>').join('')+'</div><p>'+r.f+'</p><div class="block"><h3>조직 현장 사례</h3><p>'+r.case+'</p></div><div class="block"><h3>교육 적용 예시</h3><div class="activity"><strong>'+r.act+'</strong><small>'+r.desc+'</small></div><p><b>디브리핑(성찰 질문)</b> · '+r.q+'</p></div><div class="block"><h3>연결되는 교육 프로그램</h3><div class="network">'+P.map((p,i)=>p.ids.includes(selected)?'<button data-program="'+i+'">'+p.n+'</button>':'').join('')+'</div></div>'}else{let p=P[program];d.innerHTML='<div class="eyebrow">HRD PROGRAM</div><h2>'+p.n+'</h2><div class="english">'+p.sub+'</div><div class="block"><h3>관련 뇌 영역과 기능</h3><div class="network">'+p.ids.map(btn).join('')+'</div></div><div class="block"><h3>학습 목표</h3><p>'+p.goal+'</p><h3>조직 사례</h3><p>'+p.case+'</p></div><div class="block"><h3>참여형 실습</h3><div class="activity"><strong>'+p.act+'</strong><small>'+p.steps+'</small></div><p><b>디브리핑(성찰 질문)</b> · '+p.q+'</p></div><div class="block"><h3>학습 및 행동 성과 지표</h3><p>'+p.metric+'</p></div>'}draw()}
function choose(k){selected=k;mode='region';if(R[k].v!=='both')view=R[k].v;render()}function chooseProgram(i){program=i;mode='program';view=P[i].ids.filter(k=>R[k].v==='inner').length>P[i].ids.filter(k=>R[k].v==='outer').length?'inner':'outer';render()}
root.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;if(b.dataset.region)choose(b.dataset.region);else if(b.dataset.program!==undefined)chooseProgram(Number(b.dataset.program));else if(b.id==='regionMode')choose(selected);else if(b.id==='programMode')chooseProgram(program);else if(b.id==='outer'||b.id==='inner'){view=b.id;if(mode==='region'&&R[selected].v!=='both'&&R[selected].v!==view)selected=view==='outer'?'pfc':'hippo';render()}});
cvs.addEventListener('click',e=>{let rect=cvs.getBoundingClientRect(),x=(e.clientX-rect.left)*1440/rect.width,y=(e.clientY-rect.top)*980/rect.height;let keys=view==='outer'?['temporal','occipital','parietal','frontal','pfc','cerebellum','stem']:['amyg','hippo','hypo','thalamus','bg','acc','cerebellum','stem'];for(let k of keys)if(ctx.isPointInPath(paths[k],x,y)){choose(k);break}});
render();
  }

  function boot() { initHome(); initPage(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
