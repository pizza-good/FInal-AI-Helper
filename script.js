/* ===================================
PROMPTPILOT V2
SCRIPT.JS
=================================== */

/* ==========================
LOADER
========================== */

window.addEventListener("load",()=>{

    const loader =
    document.getElementById("loader");

    setTimeout(()=>{

        loader.style.opacity="0";

        setTimeout(()=>{

            loader.style.display="none";

        },500);

    },1200);

});

/* ==========================
SPA PAGE SYSTEM
========================== */

function showPage(pageId){

    document
    .querySelectorAll(".page")
    .forEach(page=>{

        page.classList.remove(
        "active-page"
        );

    });

    document
    .getElementById(pageId)
    .classList.add(
    "active-page"
    );

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

}

/* ==========================
ACTIVITY SELECT
========================== */

let selectedActivity =
"수행평가";

document
.querySelectorAll(".activity-btn")
.forEach(btn=>{

    btn.addEventListener("click",()=>{

        document
        .querySelectorAll(".activity-btn")
        .forEach(item=>{

            item.classList.remove(
            "active"
            );

        });

        btn.classList.add(
        "active"
        );

        selectedActivity =
        btn.dataset.activity;

    });

});

document
.querySelector(".activity-btn")
?.classList.add("active");

/* ==========================
QUESTION SUGGESTION
========================== */

document
.querySelectorAll(".suggestion-btn")
.forEach(btn=>{

    btn.addEventListener("click",()=>{

        document
        .getElementById(
        "questionInput"
        )
        .value =
        btn.innerText;

        updateLiveScore();

    });

});

/* ==========================
LIVE SCORE
========================== */

const questionInput =
document.getElementById(
"questionInput"
);

if(questionInput){

    questionInput.addEventListener(
    "input",
    updateLiveScore
    );

}

document
.querySelectorAll(
".option-grid input"
)
.forEach(box=>{

    box.addEventListener(
    "change",
    updateLiveScore
    );

});

function updateLiveScore(){

    let score = 40;

    const question =
    document
    .getElementById(
    "questionInput"
    )
    .value;

    const checked =
    document.querySelectorAll(
    ".option-grid input:checked"
    );

    score +=
    checked.length * 10;

    if(question.length > 20){

        score += 15;

    }

    if(question.length > 50){

        score += 10;

    }

    if(score > 100){

        score = 100;

    }

    document
    .getElementById(
    "liveScore"
    )
    .innerText = score;

}

/* ==========================
PROMPT GENERATOR
========================== */

const generateBtn =
document.getElementById(
"generateBtn"
);

if(generateBtn){

generateBtn.addEventListener(
"click",
generatePrompt
);

}

function generatePrompt(){

    const question =
    document
    .getElementById(
    "questionInput"
    )
    .value
    .trim();

    if(question===""){

        alert(
        "질문을 입력하세요."
        );

        return;

    }

    const checked =
    document.querySelectorAll(
    ".option-grid input:checked"
    );

    let options=[];

    checked.forEach(item=>{

        options.push(
        item.value
        );

    });

    let prompt = question;

    prompt +=
    "\n\n다음 조건에 맞춰 응답해줘.\n";

    let reason = "";

    if(options.includes("표정리")){

        prompt +=
        "\n1. 표로 정리해줘.";

        reason +=
        "✅ 표 정리 → 가독성 향상<br>";

    }

    if(options.includes("단계별설명")){

        prompt +=
        "\n2. 단계별로 설명해줘.";

        reason +=
        "✅ 단계별 설명 → 실용성 향상<br>";

    }

    if(options.includes("출처")){

        prompt +=
        "\n3. 신뢰 가능한 출처를 포함해줘.";

        reason +=
        "✅ 출처 → 정확성 향상<br>";

    }

    if(options.includes("예시")){

        prompt +=
        "\n4. 실제 사례를 포함해줘.";

        reason +=
        "✅ 예시 → 내용의 질 향상<br>";

    }

    if(options.includes("쉬운설명")){

        prompt +=
        "\n5. 고등학생 수준으로 쉽게 설명해줘.";

        reason +=
        "✅ 쉬운 설명 → 이해도 향상<br>";

    }

    prompt +=
    `\n\n현재 활동 : ${selectedActivity}`;

    document
    .getElementById(
    "generatedPrompt"
    )
    .textContent =
    prompt;

    document
    .getElementById(
    "recommendReason"
    )
    .innerHTML =
    reason;

}

/* ==========================
COPY
========================== */

const copyBtn =
document.getElementById(
"copyBtn"
);

if(copyBtn){

copyBtn.addEventListener(
"click",
()=>{

    const text =
    document
    .getElementById(
    "generatedPrompt"
    )
    .textContent;

    navigator
    .clipboard
    .writeText(text);

    copyBtn.innerText =
    "복사 완료 ✓";

    setTimeout(()=>{

        copyBtn.innerText =
        "복사";

    },2000);

});

}

/* ==========================
ANALYZER
========================== */

const analyzeBtn =
document.getElementById(
"analyzeBtn"
);

if(analyzeBtn){

analyzeBtn.addEventListener(
"click",
analyzePrompt
);

}

function analyzePrompt(){

    const input =
    document
    .getElementById(
    "analyzeInput"
    )
    .value;

    if(input.trim()===""){

        alert(
        "프롬프트를 입력하세요."
        );

        return;

    }

    let accuracy = 50;
    let condition = 50;
    let quality = 50;
    let utility = 50;
    let readability = 50;

    let strengths=[];
    let weakness=[];

    if(
    input.includes("출처")
    ){

        accuracy += 35;

        strengths.push(
        "✓ 출처 요구 포함"
        );

    }else{

        weakness.push(
        "✗ 출처 요구 없음"
        );

    }

    if(
    input.includes("표")
    ){

        readability += 40;

        strengths.push(
        "✓ 표 정리 포함"
        );

    }else{

        weakness.push(
        "✗ 표 정리 없음"
        );

    }

    if(
    input.includes("단계")
    ){

        utility += 35;

        strengths.push(
        "✓ 단계별 설명 포함"
        );

    }

    if(
    input.includes("예시")
    ){

        quality += 30;

        strengths.push(
        "✓ 예시 포함"
        );

    }

    if(
    input.length > 50
    ){

        condition += 25;

    }else{

        weakness.push(
        "✗ 질문이 너무 짧음"
        );

    }

    const total =
    Math.round(
    (
    accuracy+
    condition+
    quality+
    utility+
    readability
    ) / 5
    );

    document
    .getElementById(
    "promptScore"
    )
    .innerText =
    total;

    let grade="C";

    if(total>=90){

        grade="🏆 S";

    }

    else if(total>=80){

        grade="⭐ A";

    }

    else if(total>=70){

        grade="👍 B";

    }

    document
    .getElementById(
    "promptGrade"
    )
    .innerText =
    grade;

    updateBar(
    "accuracyBar",
    accuracy
    );

    updateBar(
    "conditionBar",
    condition
    );

    updateBar(
    "qualityBar",
    quality
    );

    updateBar(
    "utilityBar",
    utility
    );

    updateBar(
    "readabilityBar",
    readability
    );

    document
    .getElementById(
    "accuracyScore"
    )
    .innerText =
    accuracy;

    document
    .getElementById(
    "conditionScore"
    )
    .innerText =
    condition;

    document
    .getElementById(
    "qualityScore"
    )
    .innerText =
    quality;

    document
    .getElementById(
    "utilityScore"
    )
    .innerText =
    utility;

    document
    .getElementById(
    "readabilityScore"
    )
    .innerText =
    readability;

    document
    .getElementById(
    "strengthList"
    )
    .innerHTML =
    strengths.join("<br>");

    document
    .getElementById(
    "weaknessList"
    )
    .innerHTML =
    weakness.join("<br>");

    document
    .getElementById(
    "beforeAfterResult"
    )
    .innerHTML =

    `
    <strong>수정 전</strong>
    <br><br>
    ${input}
    <br><br>
    ↓
    <br><br>
    <strong>수정 후</strong>
    <br><br>
    ${input}
    <br>
    1. 표로 정리해줘.
    <br>
    2. 예시를 포함해줘.
    <br>
    3. 출처를 제시해줘.
    `;

    document
    .getElementById(
    "expectedEffect"
    )
    .innerHTML =

    `
    정확성 +12%
    <br>
    가독성 +20%
    <br>
    조건 완수도 +15%
    `;

}

function updateBar(
id,
value
){

    const percent =
    Math.min(
    value,
    100
    );

    document
    .getElementById(id)
    .style.width =
    percent + "%";

}

/* ==========================
GUIDE DATA
========================== */

const guideData = {

total:{
title:"종합 성능",
image:"graphs/total.png",
winner:"🏆 1위 : 표 정리",
score:"평균 점수 : 4.64",
reason:"정보 구조화와 가독성 향상",
effect:"조건 완수도와 이해도 증가",
prompt:"표로 정리해줘"
},

accuracy:{
title:"정확성",
image:"graphs/accuracy.png",
winner:"🏆 1위 : 출처 제시",
score:"정확성 최고",
reason:"근거 기반 답변 생성",
effect:"할루시네이션 감소",
prompt:"출처를 포함해 설명해줘"
},

condition:{
title:"조건 완수도",
image:"graphs/completeness.png",
winner:"🏆 1위 : 구체적 조건 제시",
score:"조건 충족률 향상",
reason:"명확한 지시 전달",
effect:"원하는 결과 확보",
prompt:"조건을 모두 만족하도록 작성해줘"
},

quality:{
title:"내용의 질",
image:"graphs/quality.png",
winner:"🏆 1위 : 예시 포함",
score:"내용 품질 향상",
reason:"이해하기 쉬움",
effect:"설명력 증가",
prompt:"실제 사례를 포함해줘"
},

utility:{
title:"실용성",
image:"graphs/usability.png",
winner:"🏆 1위 : 단계별 설명",
score:"실행 가능성 증가",
reason:"행동으로 옮기기 쉬움",
effect:"실제 활용도 증가",
prompt:"단계별로 설명해줘"
},

readability:{
title:"구조·가독성",
image:"graphs/readability.png",
winner:"🏆 1위 : 표 정리",
score:"가독성 최고",
reason:"정보 구조화",
effect:"이해 속도 증가",
prompt:"표로 정리해줘"
}

};

document
.querySelectorAll(".guide-tab")
.forEach(tab=>{

    tab.addEventListener(
    "click",
    ()=>{

        document
        .querySelectorAll(
        ".guide-tab"
        )
        .forEach(item=>{

            item.classList.remove(
            "active-tab"
            );

        });

        tab.classList.add(
        "active-tab"
        );

        const key =
        tab.dataset.guide;

        const data =
        guideData[key];

        document
        .getElementById(
        "guideGraph"
        )
        .src =
        data.image;

        document
        .getElementById(
        "guideTitle"
        )
        .innerText =
        data.title;

        document
        .getElementById(
        "guideWinner"
        )
        .innerText =
        data.winner;

        document
        .getElementById(
        "guideScore"
        )
        .innerText =
        data.score;

        document
        .getElementById(
        "guideReason"
        )
        .innerText =
        "추천 이유 : " +
        data.reason;

        document
        .getElementById(
        "guideEffect"
        )
        .innerText =
        "예상 효과 : " +
        data.effect;

        document
        .getElementById(
        "guidePrompt"
        )
        .innerText =
        "추천 프롬프트 : " +
        data.prompt;

    });

});