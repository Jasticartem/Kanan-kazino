let currentBalance = 1000.00; 
const symbols = ['🍒', '🍋', '🔔', '💎', '7️⃣'];

function updateBalanceDisplay() {
    // Turkcha formatlash: 1.000,00 ₺
    const formattedBalance = currentBalance.toLocaleString('tr-TR', { 
        minimumFractionDigits: 2, 
        maximumFractionDigits: 2 
    });
    document.getElementById('balance').innerText = `${formattedBalance} ₺`;
}

function getRandomSymbol() {
    return symbols[Math.floor(Math.random() * symbols.length)];
}

function spin() {
    const betInput = document.getElementById('bet-amount');
    const betAmount = parseFloat(betInput.value);
    const messageEl = document.getElementById('message');
    const spinBtn = document.getElementById('spin-btn');

    // To'lovni tekshirish
    if (isNaN(betAmount) || betAmount <= 0) {
        showMessage("⚠️ Geçerli bir bahis girin!", "#ff00de");
        return;
    }

    if (betAmount > currentBalance) {
        showMessage("❌ Bakiye yetersiz!", "#ff5555");
        return;
    }

    // Balansni kamaytirish
    currentBalance -= betAmount;
    updateBalanceDisplay();

    // Boshqaruvlarni bloklash va animatsiyani boshlash
    spinBtn.disabled = true;
    showMessage("Çevriliyor...", "#00f2fe");
    
    const reels = [
        document.getElementById('reel1'),
        document.getElementById('reel2'),
        document.getElementById('reel3')
    ];

    // Animatsiya (Aylanish effekti)
    reels.forEach(reel => reel.classList.add('spinning'));

    let spins = 0;
    const interval = setInterval(() => {
        reels.forEach(reel => reel.innerText = getRandomSymbol());
        spins++;

        if (spins > 20) {
            clearInterval(interval);
            // Animatsiyani to'xtatish va natijani hisoblash
            reels.forEach(reel => reel.classList.remove('spinning'));
            finishSpin(betAmount);
        }
    }, 50); // Tezroq aylanish
}

function finishSpin(betAmount) {
    const res = [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()];

    document.getElementById('reel1').innerText = res[0];
    document.getElementById('reel2').innerText = res[1];
    document.getElementById('reel3').innerText = res[2];

    // Yutuq shartlari
    if (res[0] === res[1] && res[1] === res[2]) {
        // JACKPOT: 3 ta bir xil symbol -> 10 baravar yutuq
        const winAmount = betAmount * 10;
        currentBalance += winAmount;
        showMessage(`🎉 JACKPOT! ${winAmount.toFixed(2)} ₺ kazandınız!`, "#00ff88");
        triggerWinEffect("#00ff88");
    } else if (res[0] === res[1] || res[1] === res[2] || res[0] === res[2]) {
        // ODD WIN: 2 ta bir xil symbol -> 3 baravar yutuq
        const winAmount = betAmount * 3;
        currentBalance += winAmount;
        showMessage(`👏 Tebrikler! ${winAmount.toFixed(2)} ₺ kazandınız!`, "#00ff88");
        triggerWinEffect("#ffd700");
    } else {
        // LOSE
        showMessage("❌ Kaybettiniz. Tekrar deneyin!", "#ff5555");
    }

    updateBalanceDisplay();
    document.getElementById('spin-btn').disabled = false;
}

function showMessage(text, color) {
    const messageEl = document.getElementById('message');
    messageEl.innerText = text;
    messageEl.style.color = color;
    messageEl.style.textShadow = `0 0 5px ${color}`;
}

// Yutganda qisqa neon chaqnash effekti
function triggerWinEffect(color) {
    const panel = document.querySelector('.main-casino-panel');
    panel.style.boxShadow = `0 0 50px ${color}`;
    setTimeout(() => {
        panel.style.boxShadow = "0 20px 50px rgba(0, 0, 0, 0.8), inset 0 0 20px rgba(255, 215, 0, 0.1)";
    }, 500);
}

// Dastlabki balans
updateBalanceDisplay();
