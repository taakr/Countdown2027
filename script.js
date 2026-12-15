
const buttons = document.querySelectorAll(".event-btn");
const cards = document.querySelectorAll(".card");
const revealButtons = document.querySelectorAll(".reveal-btn");


// 自由に設定する日付の要素を取得

const customDate = document.getElementById("custom-date");
const customReveal = document.getElementById("custom-reveal");


// カウントダウンを計算する関数

function countdown(id, year, month, day) {

    // 現在の日付を取得

    const now = new Date();

    const today = Date.UTC(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
    );


    // イベントの日付

    const target = new Date(0);

    target.setUTCFullYear(year, month - 1, day);


    // 残り日数を計算

    const difference = target.getTime() - today;

    const days = Math.ceil(
        difference / (1000 * 60 * 60 * 24)
    );


    // 表示する要素を取得

    const element = document.getElementById(id);
    const card = element.closest(".card");
    const unit = card.querySelector(".unit");

    element.classList.remove("status");


    // シークレット状態の場合

    if (!card.classList.contains("revealed")) {

        element.textContent = "???";
        unit.textContent = "DAYS LEFT";

    }


    // イベントまで日数がある場合

    else if (days > 0) {

        element.textContent = days;
        unit.textContent = "DAYS LEFT";

    }


    // イベント当日の場合

    else if (days === 0) {

        element.textContent = "Today!";
        element.classList.add("status");
        unit.textContent = "";

    }


    // イベントが終了した場合

    else {

        element.textContent = "Finished!";
        element.classList.add("status");
        unit.textContent = "";

    }

}


// 自由に設定した日付のカウントダウン

function updateCustomCountdown() {

    // 入力された日付を取得

    const selectedDate = customDate.value;


    // 日付が入力されている場合

    if (selectedDate !== "" && customDate.validity.valid) {

        // 日付を年・月・日に分ける

        const dateParts = selectedDate.split("-");

        const year = Number(dateParts[0]);
        const month = Number(dateParts[1]);
        const day = Number(dateParts[2]);


        // ボタンを押せるようにする

        customReveal.disabled = false;


        // カウントダウンを計算

        countdown("custom", year, month, day);

    }


    // 日付が入力されていない場合

    else {

        document.getElementById("custom").textContent = "???";

        document.getElementById("custom")
            .classList.remove("status");

        document.querySelector(".custom .unit")
            .textContent = "DAYS LEFT";

        document.querySelector(".custom")
            .classList.remove("revealed");

        customReveal.textContent = "Reveal Countdown";


        // ボタンを押せないようにする

        customReveal.disabled = true;

    }

}


// カウントダウンの表示を更新

function updateCountdown() {

    countdown("valentine", 2027, 2, 14);

    countdown("christmas", 2027, 12, 25);

    countdown("lastday", 2027, 12, 31);


    // 自由に設定した日付も更新

    updateCustomCountdown();


    // 現在の日付を表示

    const now = new Date();

    document.getElementById("today").textContent =
        now.toLocaleDateString("ja-JP", {
            year: "numeric",
            month: "long",
            day: "numeric",
            weekday: "long"
        });

}


// イベントメニューの切り替え

buttons.forEach(button => {

    button.addEventListener("click", () => {

        // ボタンの選択状態を解除

        buttons.forEach(btn => {
            btn.classList.remove("active");
        });


        // カードを非表示にして
        // シークレット状態に戻す

        cards.forEach(card => {
            card.classList.remove("active");
            card.classList.remove("revealed");
        });


        // ボタンの文字を元に戻す

        revealButtons.forEach(btn => {
            btn.textContent = "Reveal Countdown";
        });


        // 選択したボタンを有効にする

        button.classList.add("active");


        // 選択したイベントを取得

        const event = button.dataset.event;


        // 対応するカードを表示

        document.querySelector("." + event)
            .classList.add("active");


        // 表示を更新

        updateCountdown();

    });

});


// シークレットボタン

revealButtons.forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".card");


        // 表示・非表示を切り替える

        card.classList.toggle("revealed");


        // ボタンの文字を変更

        if (card.classList.contains("revealed")) {

            button.textContent = "Hide Countdown";

        } else {

            button.textContent = "Reveal Countdown";

        }


        // 残り日数を更新

        updateCountdown();

    });

});


// 自由に設定する日付が変更されたとき

customDate.addEventListener("input", () => {

    // シークレット状態に戻す

    document.querySelector(".custom")
        .classList.remove("revealed");


    // ボタンの文字を元に戻す

    customReveal.textContent = "Reveal Countdown";


    // カウントダウンを更新

    updateCountdown();

});


// ページ読み込み時に実行

updateCountdown();


// 1秒ごとに自動更新

setInterval(updateCountdown, 1000);
