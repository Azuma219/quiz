const total = 10;

let count = 1;
let score = 0;
let correct;
let time = 10;
let timer;


// 問題を作る
function createQuestion() {

    clearInterval(timer);

    let a = Math.floor(Math.random() * 20) + 1;
    let b = Math.floor(Math.random() * 20) + 1;

    const operators = ["+", "-", "×", "÷"];

    const op =
        operators[Math.floor(Math.random() * 4)];


    // 引き算
    if (op === "-" && a < b) {
        [a, b] = [b, a];
    }


    // 答えを計算
    if (op === "+") {

        correct = a + b;

    } else if (op === "-") {

        correct = a - b;

    } else if (op === "×") {

        correct = a * b;

    } else {

        // 割り切れる割り算
        correct = Math.floor(Math.random() * 10) + 1;

        b = Math.floor(Math.random() * 10) + 1;

        a = b * correct;
    }


    // 問題を表示
    document.getElementById("question").textContent =
        `${a} ${op} ${b} = ?`;

    document.getElementById("question-number").textContent =
        `第${count}問 / ${total}問`;

    document.getElementById("answer").value = "";

    document.getElementById("message").textContent = "";

    document.getElementById("answer").disabled = false;

    document.getElementById("answer-button").disabled = false;

    document.getElementById("answer").focus();


    // タイマー開始
    startTimer();
}


// タイマー
function startTimer() {

    time = 10;

    document.getElementById("timer").textContent =
        `残り時間：${time}秒`;

    timer = setInterval(() => {

        time--;

        document.getElementById("timer").textContent =
            `残り時間：${time}秒`;


        if (time <= 0) {

            clearInterval(timer);

            timeUp();
        }

    }, 1000);
}


// 時間切れ
function timeUp() {

    document.getElementById("answer").disabled = true;

    document.getElementById("answer-button").disabled = true;

    document.getElementById("message").textContent =
        `⏰ 時間切れ！ 正解は ${correct} です`;

    setTimeout(nextQuestion, 800);
}


// 回答
function checkAnswer() {

    clearInterval(timer);

    const answer =
        document.getElementById("answer");

    const message =
        document.getElementById("message");


    // 空欄
    if (answer.value === "") {

        message.textContent =
            "答えを入力してください";

        startTimer();

        return;
    }


    // 正解
    if (Number(answer.value) === correct) {

        score++;

        message.textContent =
            "⭕ 正解！";

    } else {

        message.textContent =
            `❌ 不正解！ 正解は ${correct} です`;
    }


    // スコア
    document.getElementById("score").textContent =
        `スコア：${score}`;


    // 一時的にボタンを無効化
    answer.disabled = true;

    document.getElementById("answer-button").disabled = true;


    setTimeout(nextQuestion, 800);
}


// 次の問題
function nextQuestion() {

    if (count < total) {

        count++;

        createQuestion();

    } else {

        finishQuiz();
    }
}


// クイズ終了
function finishQuiz() {

    clearInterval(timer);

    document
        .getElementById("quiz")
        .classList.add("hidden");

    document
        .getElementById("result")
        .classList.remove("hidden");

    document
        .getElementById("result-score")
        .textContent =
        `${total}問中 ${score}問正解！`;
}


// ゲーム開始
function startGame() {

    count = 1;
    score = 0;

    document
        .getElementById("start")
        .classList.add("hidden");

    document
        .getElementById("quiz")
        .classList.remove("hidden");

    document.getElementById("score").textContent =
        "スコア：0";

    createQuestion();
}


// もう一度遊ぶ
function restart() {

    clearInterval(timer);

    count = 1;
    score = 0;

    document
        .getElementById("result")
        .classList.add("hidden");

    document
        .getElementById("quiz")
        .classList.remove("hidden");

    document.getElementById("score").textContent =
        "スコア：0";

    createQuestion();
}


// スタートボタン
document
    .getElementById("start-button")
    .addEventListener("click", startGame);


// 回答ボタン
document
    .getElementById("answer-button")
    .addEventListener("click", checkAnswer);


// もう一度遊ぶボタン
document
    .getElementById("retry-button")
    .addEventListener("click", restart);


// Enterキーでも回答
document
    .getElementById("answer")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            checkAnswer();
        }

    });
