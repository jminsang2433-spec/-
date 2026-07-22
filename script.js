let selectedPlace = "";
let selectedItem = "";
let selectedFood = "";


// 장소 선택
function selectPlace(place){

    selectedPlace = place;


    document.getElementById("screen").innerHTML = `

    <h2>${place}에 가기로 했어요! 😊</h2>

    <p>무엇을 준비할까요?</p>


    <div class="buttons">

        <button onclick="selectItem('🧴 선크림')">
        🧴 선크림
        </button>

        <button onclick="selectItem('🥤 물병')">
        🥤 물병
        </button>

        <button onclick="selectItem('🕶️ 선글라스')">
        🕶️ 선글라스
        </button>

        <button onclick="selectItem('🏖️ 돗자리')">
        🏖️ 돗자리
        </button>

        <button onclick="selectItem('👒 모자')">
        👒 모자
        </button>


    </div>

    `;

}



// 준비물 선택
function selectItem(item){

    selectedItem = item;


    document.getElementById("screen").innerHTML = `


    <h2>준비물 선택 완료 👍</h2>

    <p>${item}을 챙겼어요!</p>


    <p>먹고 싶은 음식을 골라보세요</p>


    <div class="buttons">


        <button onclick="finish('🍉 수박')">
        🍉 수박
        </button>


        <button onclick="finish('🍦 아이스크림')">
        🍦 아이스크림
        </button>


        <button onclick="finish('🍗 치킨')">
        🍗 치킨
        </button>


        <button onclick="finish('🍙 김밥')">
        🍙 김밥
        </button>


        <button onclick="finish('🍔 햄버거')">
        🍔 햄버거
        </button>


    </div>


    `;


}



// 마지막 계획서
function finish(food){


    selectedFood = food;


    document.getElementById("screen").innerHTML = `


    <h1>🎉 나의 여름 피서 계획서 🎉</h1>


    <div class="plan">


    <h2>📍 장소</h2>
    <p>${selectedPlace}</p>


    <h2>🎒 준비물</h2>
    <p>${selectedItem}</p>


    <h2>🍽️ 음식</h2>
    <p>${selectedFood}</p>


    <br>


    <h2>
    😊 즐거운 여름 여행을 떠나요!
    </h2>


    </div>


    <button onclick="location.reload()">
    다시 만들기
    </button>


    `;


}