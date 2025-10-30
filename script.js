document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('gradeForm');
    const bfInput = document.getElementById('BfExscore');
    const exInput = document.getElementById('Exscore');
    const resultEl = document.getElementById('result');
    const gradeEl = document.getElementById('grade');
    const subjectSelect = document.getElementById('subjectSelect');
    const subjectResult = document.getElementById('subjectResult');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const bfScore = parseFloat(bfInput.value);
        const exScore = parseFloat(exInput.value);

        if (isNaN(bfScore) || isNaN(exScore)) {
            resultEl.textContent = '점수를 올바르게 입력해주세요.';
            return;
        }
        if (bfScore < 0 || bfScore >60 || exScore < 0 || exScore >100) {
            resultEl.textContent = '수행평가 점수는 0부터 60, 지필평가 점수는 0부터 100 사이여야 합니다. '
            return;
        }

    const result = bfScore + exScore * 0.4;
    let grade;
    if (result >= 90 && result <= 100) grade = 'A';
    else if (result >= 80 && result <90) grade = 'B';
    else if (result >= 70 && result <80) grade = 'C';
    else if (result >= 60 && result <70) grade = 'D';
    else grade = 'E';
    
    subjectResult.textContent = `선택한 과목: ${subjectSelect.value}`;
    resultEl.innerHTML = `변환 점수: ${result.toFixed(2)}점<br>등급: ${grade}`;
    });
});

 
