let newCompound = document.querySelector('#new-compound');
let addCompoundBtn = document.querySelector('#add-compound-btn');
let compoundList = document.querySelector('#compound-list');

let newPrimary = document.querySelector('#new-primary');
let addPrimaryBtn = document.querySelector('#add-primary-btn');
let primaryList = document.querySelector('#primary-list');

addCompoundBtn.addEventListener('click', function() {
    // Create a new compound item
    let li = document.createElement('li');
    li.textContent = newCompound.value;

    let btn = document.createElement('button');
    btn.textContent = '[X]';
    btn.className = 'remove-btn';
    btn.addEventListener('click', function() {
        compoundList.removeChild(li);
    });
    li.appendChild(btn);
    // Append the new compound item to the list 
    compoundList.appendChild(li);
    newCompound.value = ''; // Clear the input field after adding
    newCompound.focus(); // Focus back on the input field 
});

addPrimaryBtn.addEventListener('click', function() {
    let li = document.createElement('li');
    li.textContent = newPrimary.value;
    
    let btn = document.createElement('button');
    btn.textContent = '[X]';
    btn.className = 'remove-btn';
    btn.addEventListener('click', function(){
        primaryList.removeChild(li);
    });
    li.appendChild(btn);
    primaryList.appendChild(li);

    newPrimary.value ='';
    newPrimary.focus();
})

// 기호명제 관련 요소
let newSymbolic = document.querySelector('#new-symbolic');
let ns1 = document.querySelector('#ns1');
let ns2 = document.querySelector('#ns2');
let ns3 = document.querySelector('#ns3');
let ruleSelect = document.querySelector('#natual-deduction-rule');
let addSymbolicBtn = document.querySelector('#add-symbolic-btn');
let symbolicList = document.querySelector('#symbolic-list');

// 기호 버튼 관련 요소
let notBtn = document.querySelector('#not-btn');
let andBtn = document.querySelector('#and-btn');
let orBtn = document.querySelector('#or-btn');
let impBtn = document.querySelector('#imp-btn');
let biImpBtn = document.querySelector('#bi-imp-btn');
let openAssumptionBtn = document.querySelector('#open-assumption-btn');
let closeAssumptionBtn = document.querySelector('#close-assumption-btn');

// 기호명제 추가
addSymbolicBtn.addEventListener('click', function() {
    if (!newSymbolic.value.trim()) return; // 빈 입력 무시

    let li = document.createElement('li');

    // 기호명제 텍스트
    let symbolicSpan = document.createElement('span');
    symbolicSpan.textContent = newSymbolic.value;
    symbolicSpan.className = 'symbolic-formula';

    // 근거 번호: ns1, ns2, ns3을 쉼표로 연결
    let refSpan = document.createElement('span');
    let refs = [ns1.value, ns2.value, ns3.value].join(',');
    refSpan.textContent = ' ' + refs;
    refSpan.className = 'symbolic-ref';

    // 추론 규칙
    let ruleSpan = document.createElement('span');
    ruleSpan.textContent = ' ' + ruleSelect.value;
    ruleSpan.className = 'symbolic-rule';

    // 삭제 버튼
    let btn = document.createElement('button');
    btn.textContent = '[X]';
    btn.className = 'remove-btn';
    btn.addEventListener('click', function() {
        symbolicList.removeChild(li);
    });

    li.appendChild(symbolicSpan);
    li.appendChild(refSpan);
    li.appendChild(ruleSpan);
    li.appendChild(btn);
    symbolicList.appendChild(li);

    // 입력 필드 초기화
    newSymbolic.value = '';
    ns1.value = '';
    ns2.value = '';
    ns3.value = '';
    newSymbolic.focus();
});

// 기호 버튼 클릭 시 입력창 커서 위치에 기호 삽입
function insertAtCursor(input, symbol) {
    let start = input.selectionStart;
    let end = input.selectionEnd;
    input.value = input.value.slice(0, start) + symbol + input.value.slice(end);
    // 커서를 삽입된 기호 뒤로 이동
    input.selectionStart = input.selectionEnd = start + symbol.length;
    input.focus();
}

notBtn.addEventListener('click', function() { insertAtCursor(newSymbolic, '∼'); });
andBtn.addEventListener('click', function() { insertAtCursor(newSymbolic, '∧'); });
orBtn.addEventListener('click', function() { insertAtCursor(newSymbolic, '∨'); });
impBtn.addEventListener('click', function() { insertAtCursor(newSymbolic, '→'); });
biImpBtn.addEventListener('click', function() { insertAtCursor(newSymbolic, '↔'); });

// 가정 블록 시작/끝 삽입
openAssumptionBtn.addEventListener('click', function() {
    let li = document.createElement('li');
    li.textContent = '── 가정 시작 ──────────────────';
    li.className = 'assumption-open';
    let btn = document.createElement('button');
    btn.textContent = '[X]';
    btn.className = 'remove-btn';
    btn.addEventListener('click', function() { symbolicList.removeChild(li); });
    li.appendChild(btn);
    symbolicList.appendChild(li);
});

closeAssumptionBtn.addEventListener('click', function() {
    let li = document.createElement('li');
    li.textContent = '── 가정 끝 ────────────────────';
    li.className = 'assumption-close';
    let btn = document.createElement('button');
    btn.textContent = '[X]';
    btn.className = 'remove-btn';
    btn.addEventListener('click', function() { symbolicList.removeChild(li); });
    li.appendChild(btn);
    symbolicList.appendChild(li);
});