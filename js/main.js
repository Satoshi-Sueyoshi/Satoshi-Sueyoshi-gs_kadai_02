var playerHP = 100;
var enemyHP = 100;
var winCount = 0;
var lossCount = 0;

function battle(playerHand) {
    if (playerHP <= 0 || enemyHP <= 0) return;

    // --- 1. まずは絵文字エフェクトを準備 ---
    var effectEmoji = "";
    var effectText = "";
    var effectClass = "";

    if (playerHand === 0) {
        effectEmoji = "✊";
        effectText = "ガンガンたたきぃぃぃ！！";
        effectClass = "effect-gu";
    } else if (playerHand === 1) {
        effectEmoji = "✌️";
        effectText = "チョキチョキはさみぃぃぃ！！";
        effectClass = "effect-choki";
    } else {
        effectEmoji = "🖐️";
        effectText = "グルグルなげぇぇぇ！！";
        effectClass = "effect-pa";
    }

    // エフェクト画面に絵文字とアニメーションをセット
    var effectBox = document.getElementById("effect_emoji");
    effectBox.innerHTML = effectEmoji;
    effectBox.className = "giant-emoji " + effectClass; 
    document.getElementById("effect_text").innerHTML = effectText;

    // --- 2. メイン画面を隠して、エフェクト画面をドカンと出す！ ---
    document.getElementById("main_zone").classList.add("hidden");
    document.getElementById("effect_zone").classList.remove("hidden");

    var mainImg = document.getElementById("main_battle_img");
    mainImg.className = "battle-image"; // 画像のエフェクトをリセット

    // --- 3. 1.2秒間エフェクトを見せた後、結果発表！ ---
    setTimeout(function() {
        
        // エフェクトを隠して、メイン画面を再び表示
        document.getElementById("effect_zone").classList.add("hidden");
        document.getElementById("main_zone").classList.remove("hidden");

        var enemyHand = Math.floor(Math.random() * 3); 
        var damageChance = Math.floor(Math.random() * 5);
        var isCritical = (damageChance === 0);
        var damage = isCritical ? 50 : 20; 

        var resultText = "";
        var imgSrc = ""; 
        var imgEffect = ""; 

        // 勝敗判定と画像の指定
        if (playerHand === enemyHand) {
            imgSrc = "img/draw.jpg";
            resultText = "🔥 あいこ！もう一撃だ！ 🔥";
        } else if (
            (playerHand === 0 && enemyHand === 1) || 
            (playerHand === 1 && enemyHand === 2) || 
            (playerHand === 2 && enemyHand === 0)    
        ) {
            enemyHP -= damage;
            winCount++;
            if (isCritical) {
                imgSrc = "img/critical_win.jpg";
                resultText = "<span style='color:#ff3333;'>🌟 会心の一撃！" + damage + "の大ダメージ！ 🌟</span>";
                imgEffect = "effect-critical"; 
            } else {
                imgSrc = "img/win.jpg";
                resultText = "🌟 君の勝利！" + damage + "のダメージ！ 🌟";
            }
        } else {
            playerHP -= damage;
            lossCount++;
            if (isCritical) {
                imgSrc = "img/critical_lose.jpg";
                resultText = "<span style='color:#ff3333;'>💀 痛恨の一撃！" + damage + "の大ダメージ！ 💀</span>";
                imgEffect = "effect-critical"; 
            } else {
                imgSrc = "img/lose.jpg";
                resultText = "💀 負けだ..." + damage + "のダメージ！ 💀";
            }
        }

        if (playerHP < 0) playerHP = 0;
        if (enemyHP < 0) enemyHP = 0;

        // ゲーム終了判定
        if (playerHP <= 0) {
            imgSrc = "img/defeat.jpg";
            resultText += "<br>💀 バトル終了...君は力尽きた 💀";
            imgEffect = "effect-defeat"; 
            showReset(); 
        } else if (enemyHP <= 0) {
            imgSrc = "img/victory.jpg";
            resultText += "<br>🏆 完全勝利！森の王者は君だ！ 🏆";
            imgEffect = "effect-victory"; 
            showReset(); 
        }

        // 画面を更新！
        mainImg.src = imgSrc; 
        if (imgEffect !== "") {
            mainImg.classList.add(imgEffect); 
        }
        document.getElementById("result").innerHTML = resultText;
        
        updateStatus();

    }, 1200); // 1.2秒（1200ミリ秒）後に結果が出る！
}

function updateStatus() {
    document.getElementById("player_hp").innerHTML = playerHP;
    document.getElementById("enemy_hp").innerHTML = enemyHP;
    document.getElementById("win_count").innerHTML = winCount;
    document.getElementById("loss_count").innerHTML = lossCount;

    document.getElementById("player_hp_bar").style.width = playerHP + "%";
    document.getElementById("enemy_hp_bar").style.width = enemyHP + "%";

    if (playerHP <= 30) {
        document.getElementById("player_hp_bar").style.backgroundColor = "#ff3333"; 
    } else {
        document.getElementById("player_hp_bar").style.backgroundColor = "#00ff00"; 
    }

    if (enemyHP <= 30) {
        document.getElementById("enemy_hp_bar").style.backgroundColor = "#ff3333"; 
    } else {
        document.getElementById("enemy_hp_bar").style.backgroundColor = "#00ff00"; 
    }
}

function resetGame() {
    playerHP = 100;
    enemyHP = 100;
    updateStatus();
    
    document.getElementById("reset_btn").classList.add("hidden");
    document.getElementById("result").innerHTML = "わざを選んでバトル開始だ！";
    
    var mainImg = document.getElementById("main_battle_img");
    mainImg.src = "img/start.jpg";
    mainImg.className = "battle-image";
}

function showReset() {
    document.getElementById("reset_btn").classList.remove("hidden");
}

updateStatus();