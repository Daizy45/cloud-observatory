
// AI 모델을 저장할 변수
let model = null;

// HTML 요소 가져오기
const imageUpload = document.getElementById("image-upload");
const imagePreview = document.getElementById("image-preview");
const resultSection = document.getElementById("result");


// 구름별 설명
const cloudInfo = {
    "뭉게구름": {
        title: "☁️ 뭉게구름",
        description: "솜사탕처럼 둥글고 뭉게뭉게 피어오르는 구름입니다.",
        detail: "지표면이 가열되면 따뜻하고 습한 공기가 상승합니다. 상승한 공기가 냉각되면서 수증기가 응결해 구름이 만들어집니다.",
        weather: "작고 흰 뭉게구름은 맑은 날에 흔히 관찰됩니다. 다만 위쪽으로 크게 발달하면 소나기나 뇌우와 관련될 수 있습니다.",
        observation: "구름이 위쪽으로 얼마나 높게 발달하는지, 시간이 지나면서 크기가 커지는지 관찰해 보세요."
    },

    "새털구름": {
        title: "🌬️ 새털구름",
        description: "하늘 높은 곳에 가늘고 흩날리는 깃털 모양으로 나타나는 구름입니다.",
        detail: "주로 높은 고도에서 얼음 결정으로 이루어져 형성됩니다. 바람의 영향을 받아 길게 늘어진 모양으로 관찰되기도 합니다.",
        weather: "기압계 변화나 전선의 접근에 앞서 관찰되기도 합니다. 하지만 새털구름이 나타났다고 반드시 날씨가 나빠지는 것은 아닙니다.",
        observation: "깃털처럼 길게 늘어진 모양과 구름이 뻗어 나가는 방향을 살펴보세요."
    },

    "양털구름": {
        title: "🐑 양털구름",
        description: "작은 구름 덩어리들이 모여 양털이나 물결처럼 보이는 구름입니다.",
        detail: "구름이 여러 개의 작은 덩어리 형태로 배열되어 나타납니다. 구름의 높이와 모양에 따라 다양한 유형으로 관찰됩니다.",
        weather: "양털처럼 작은 구름 덩어리들이 넓게 퍼져 나타나는 모습은 대기의 상태에 따라 다양하게 관찰됩니다. 특히 구름이 점차 두꺼워지거나 하늘을 넓게 덮는다면 이후 날씨 변화에 관심을 가져볼 수 있습니다.",
        observation: "구름 덩어리의 크기와 간격, 물결처럼 배열된 모양이 어떻게 달라지는지 관찰해 보세요."
    }
};


// AI 모델 불러오기
async function loadModel() {
    if (model) return model;

    resultSection.innerHTML = "<h2>AI 모델을 불러오는 중입니다...</h2>";

    model = await tmImage.load(
        "./model.json",
        "./metadata.json"
    );

    return model;
}

// 사진 업로드 및 분류
imageUpload.addEventListener("change", async function () {
    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("이미지 파일을 선택해 주세요.");
        return;
    }

    // 사진 미리보기
    const imageURL = URL.createObjectURL(file);
    imagePreview.src = imageURL;
    imagePreview.style.display = "block";

    resultSection.innerHTML = "<h2>구름을 분석하고 있습니다...</h2>";

    // 사진이 화면에 표시된 후 AI 실행
    imagePreview.onload = async function () {
        try {
            await loadModel();

            const predictions = await model.predict(imagePreview);

            // 가장 높은 예측 결과 찾기
            predictions.sort((a, b) => b.probability - a.probability);

            const best = predictions[0];
            const name = best.className;
            const percent = (best.probability * 100).toFixed(1);

            const info = cloudInfo[name];

           

if (info) {
    resultSection.innerHTML = `
        <h2>구름 분류 결과</h2>
        <h3>${info.title}</h3>

        <p class="confidence">
            AI 분류 신뢰도: ${percent}%
        </p>

        <div class="info-card">
            <h4>☁️ 구름의 특징</h4>
            <p>${info.description}</p>
        </div>

        <div class="info-card">
            <h4>🌱 형성 원리</h4>
            <p>${info.detail}</p>
        </div>

        <div class="info-card">
            <h4>🌤️ 날씨와의 관계</h4>
            <p>${info.weather}</p>
        </div>

        <div class="info-card">
            <h4>🔍 하늘 관찰 팁</h4>
            <p>${info.observation}</p>
        </div>
    `;
}

 else {
                resultSection.innerHTML = `
                    <h2>구름 분류 결과</h2>
                    <h3>${name}</h3>
                    <p>분류 점수: ${percent}%</p>
                `;
            }

        } catch (error) {
            console.error(error);
            resultSection.innerHTML = `
                <h2>모델 실행에 실패했습니다.</h2>
                <p>모델 파일과 웹사이트 연결 상태를 확인해 주세요.</p>
            `;
        }
    };
});

