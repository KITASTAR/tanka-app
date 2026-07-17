document.getElementById('calcBtn').addEventListener('click', function() {
    
    // 1. 入力された値を取得
    const priceA = Number(document.getElementById('priceA').value);
    const weightA = Number(document.getElementById('weightA').value);
    const priceB = Number(document.getElementById('priceB').value);
    const weightB = Number(document.getElementById('weightB').value);

    // 2. 100gあたりの単価を計算
    const unitA = (priceA / weightA) * 100;
    const unitB = (priceB / weightB) * 100;

    // 3. どっちがお得か判定
    let text = "";
    
    if (unitA < unitB) {
        const diff = ((unitB - unitA) / unitB) * 100;
        text = `商品Aの単価：${unitA.toFixed(1)}円 / 100g<br>
                商品Bの単価：${unitB.toFixed(1)}円 / 100g<br><br>
                <strong>★商品Aがお得！ （約${diff.toFixed(0)}% 安い）</strong>`;
    } else if (unitB < unitA) {
        const diff = ((unitA - unitB) / unitA) * 100;
        text = `商品Aの単価：${unitA.toFixed(1)}円 / 100g<br>
                商品Bの単価：${unitB.toFixed(1)}円 / 100g<br><br>
                <strong>★商品Bがお得！ （約${diff.toFixed(0)}% 安い）</strong>`;
    } else {
        text = `どちらも単価は ${unitA.toFixed(1)}円 / 100g で同じです！`;
    }

    // 4. 結果を表示
    document.getElementById('resultText').innerHTML = text;
});
