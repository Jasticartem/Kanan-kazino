let currentBalance = 1000.00; // Başlangıç bakiyesi (Türk Lirası)
const symbols = ['🍒', '🍋', '🔔', '💎', '7️⃣'];

function updateBalanceDisplay() {
    document.getElementById('balance').innerText = `${currentBalance.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺`;
}

function getRandomSymbol() {
    return symbols[Math.floor(Math.random() * symbols.length)];
}

function spin() {
    const betInput = document.getElementById('bet-amount');
    const betAmount = parseFloat(betInput.value);
    const messageEl = document.getElementById('message');
    const spinBtn = document.getElementById('spin-btn');

    // Doğrulama (Validation)
    if (isNaN(betAmount) || betAmount <= 0) {
        messageEl.innerText = "⚠️ Lütfen geçerli bir bahis tutarı girin!";
        messageEl.style.color = "#e74c3c";
        return;
    }

    if (betAmount > currentBalance) {
        messageEl.innerText = "❌ Bakiyeniz yetersiz!";
        messageEl.style.color = "#e74c3c";
        return;
    }

    // Bahis tutarını bakiyeden düşme
    currentBalance -= betAmount;
    updateBalanceDisplay();

    spinBtn.disabled = true;
    messageEl.innerText = "Dönüyor...";
    messageEl.style.color = "#f39c12";

    // Dönme animasyonu
    let spins = 0;
    const interval = setInterval(() => {
        document.getElementById('reel1').innerText = getRandomSymbol();
        document.getElementById('reel2').innerText = getRandomSymbol();
        document.getElementById('reel3').innerText = getRandomSymbol();
        spins++;

        if (spins > 15) {
            clearInterval(interval);
            finishSpin(betAmount);
        }
    }, 100);
}

function finishSpin(betAmount) {
    const res1 = getRandomSymbol();
    const res2 = getRandomSymbol();
    const res3 = getRandomSymbol();

    document.getElementById('reel1').innerText = res1;
    document.getElementById('reel2').innerText = res2;
    document.getElementById('reel3').innerText = res3;

    const messageEl = document.getElementById('message');

    // Kazanç Durumları
    if (res1 === res2 && res2 === res3) {
        // 3 aynı sembol -> 5 kat kazanma
        const winAmount = betAmount * 5;
        currentBalance += winAmount;
        messageEl.innerText = `🎉 TEBRİKLER! ${winAmount.toFixed(2)} ₺ kazandınız!`;
        messageEl.style.color = "#2ecc71";
    } else if (res1 === res2 || res2 === res3 || res1 === res3) {
        // 2 aynı sembol -> 2 kat kazanma
        const winAmount = betAmount * 2;
        currentBalance += winAmount;
        messageEl.innerText = `👏 Harika! ${winAmount.toFixed(2)} ₺ kazandınız!`;
        messageEl.style.color = "#2ecc71";
    } else {
        messageEl.innerText = "❌ Maalesef kaybettiniz. Tekrar deneyin!";
        messageEl.style.color = "#e74c3c";
    }

    updateBalanceDisplay();
    document.getElementById('spin-btn').disabled = false;
}
