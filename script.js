document.addEventListener('DOMContentLoaded', function() {
    const userName = prompt("Введіть ваше ім'я:", "Гравець") || "Гравець";
    
    // Елементи DOM
    const userNumberElement = document.getElementById('user-number');
    const computerNumberElement = document.getElementById('computer-number');
    const userScoreElement = document.getElementById('user-score');
    const computerScoreElement = document.getElementById('computer-score');
    const resultTextElement = document.getElementById('result-text');
    const generateButton = document.getElementById('generate-btn');
    
    // Змінні гри
    let userScore = 0;
    let computerScore = 0;
    const winningScore = 3;
    
    // Оновлюємо заголовок User з іменем
    document.querySelector('.user-section .player-label').textContent = userName;
    
    // Функція генерації випадкового числа
    function generateRandomNumber() {
        return Math.floor(Math.random() * 9) + 1;
    }
    
    // Функція визначення переможця раунду
    function determineRoundWinner(userNum, computerNum) {
        if (userNum > computerNum) {
            userScore++;
            return { winner: 'user', message: `${userName} переміг! ${userNum} > ${computerNum}` };
        } else if (computerNum > userNum) {
            computerScore++;
            return { winner: 'computer', message: `Комп'ютер переміг! ${computerNum} > ${userNum}` };
        } else {
            return { winner: 'draw', message: `Нічия! Обидва числа: ${userNum}` };
        }
    }
    
    // Функція оновлення інтерфейсу
    function updateUI(userNum, computerNum, result) {
        userNumberElement.textContent = userNum;
        computerNumberElement.textContent = computerNum;
        
        userScoreElement.textContent = userScore;
        computerScoreElement.textContent = computerScore;
        
        resultTextElement.textContent = result.message;
        resultTextElement.className = `result-text ${result.winner}-win`;
    }
    
    // Функція завершення гри
    function endGame(finalMessage) {
        resultTextElement.textContent = finalMessage;
        resultTextElement.className = 'result-text game-over';
        generateButton.disabled = true;
        generateButton.textContent = 'Гра завершена';
        generateButton.style.background = '#ccc';
    }
    
    // Обробник кнопки генерації
    generateButton.addEventListener('click', function() {
        const userNumber = generateRandomNumber();
        const computerNumber = generateRandomNumber();
        const roundResult = determineRoundWinner(userNumber, computerNumber);
        
        updateUI(userNumber, computerNumber, roundResult);
        
        // Перевіряємо на перемогу в грі
        if (userScore >= winningScore) {
            setTimeout(() => endGame(`${userName} виграв гру!`), 1);
        } else if (computerScore >= winningScore) {
            setTimeout(() => endGame("Комп'ютер виграв гру!"), 1);
        }
    });
    
    // Ініціалізація гри
    resultTextElement.textContent = `Гравець: ${userName}. Гра до ${winningScore} перемог!`;
});