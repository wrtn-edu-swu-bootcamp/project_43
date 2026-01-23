// ===== 넷플릭스 애니메이션 데이터 =====
const items = [
    // 명작 (5%) - 지브리 & 신카이 마코토 영화
    { icon: '🏰', name: '센과 치히로의 행방불명', rarity: 'legendary', probability: 0.05 },
    { icon: '✨', name: '하울의 움직이는 성', rarity: 'legendary', probability: 0.05 },
    { icon: '🌳', name: '모노노케 히메', rarity: 'legendary', probability: 0.05 },
    { icon: '🌧️', name: '날씨의 아이', rarity: 'legendary', probability: 0.05 },
    { icon: '⭐', name: '너의 이름은', rarity: 'legendary', probability: 0.05 },
    { icon: '🎣', name: '벼랑 위의 포뇨', rarity: 'legendary', probability: 0.05 },
    
    // 인기작 (15%) - 넷플릭스 인기 애니
    { icon: '🧙', name: '주술회전', rarity: 'epic', probability: 0.15 },
    { icon: '🏀', name: '슬램덩크', rarity: 'epic', probability: 0.15 },
    { icon: '🕵️', name: '스파이 패밀리', rarity: 'epic', probability: 0.15 },
    { icon: '🔥', name: '귀멸의 칼날', rarity: 'epic', probability: 0.15 },
    { icon: '🌊', name: '원피스', rarity: 'epic', probability: 0.15 },
    { icon: '⚡', name: '나루토', rarity: 'epic', probability: 0.15 },
    { icon: '🐱', name: '고양이의 보은', rarity: 'epic', probability: 0.15 },
    { icon: '🎭', name: '바이올렛 에버가든', rarity: 'epic', probability: 0.15 },
    
    // 추천작 (30%) - 넷플릭스 추천 애니
    { icon: '🏐', name: '하이큐!!', rarity: 'rare', probability: 0.30 },
    { icon: '⚔️', name: '강철의 연금술사', rarity: 'rare', probability: 0.30 },
    { icon: '👊', name: '원펀맨', rarity: 'rare', probability: 0.30 },
    { icon: '🦸', name: '나의 히어로 아카데미아', rarity: 'rare', probability: 0.30 },
    { icon: '💀', name: '데스노트', rarity: 'rare', probability: 0.30 },
    { icon: '🎯', name: '암살교실', rarity: 'rare', probability: 0.30 },
    { icon: '🌸', name: '바람계곡의 나우시카', rarity: 'rare', probability: 0.30 },
    { icon: '🎬', name: '천공의 성 라퓨타', rarity: 'rare', probability: 0.30 },
    { icon: '🐉', name: '드래곤볼', rarity: 'rare', probability: 0.30 },
    { icon: '🎮', name: '소드 아트 온라인', rarity: 'rare', probability: 0.30 },
    
    // 일반 (50%) - 넷플릭스 일반 애니
    { icon: '🔮', name: '리제로', rarity: 'common', probability: 0.50 },
    { icon: '🏫', name: '토라도라', rarity: 'common', probability: 0.50 },
    { icon: '🌈', name: '코노스바', rarity: 'common', probability: 0.50 },
    { icon: '🎵', name: '사랑은 전쟁', rarity: 'common', probability: 0.50 },
    { icon: '🍜', name: '식극의 소마', rarity: 'common', probability: 0.50 },
    { icon: '🎪', name: '흑집사', rarity: 'common', probability: 0.50 },
    { icon: '🎸', name: 'K-ON!', rarity: 'common', probability: 0.50 },
    { icon: '⚽', name: '블루락', rarity: 'common', probability: 0.50 },
    { icon: '🎭', name: '도쿄구울', rarity: 'common', probability: 0.50 },
    { icon: '🚀', name: '카우보이 비밥', rarity: 'common', probability: 0.50 },
    { icon: '🤖', name: '신세기 에반게리온', rarity: 'common', probability: 0.50 },
    { icon: '💫', name: '이세계 쿼텟', rarity: 'common', probability: 0.50 },
];

// ===== 등급별 메시지 =====
const rarityMessages = {
    legendary: '🎉 대박! 지브리 & 신카이 마코토 명작입니다! 🎉',
    epic: '✨ 와우! 넷플릭스 인기작이네요! ✨',
    rare: '🌟 좋아요! 추천 애니메이션입니다! 🌟',
    common: '👍 재미있게 볼 수 있는 애니메이션이에요!'
};

// ===== 전역 변수 =====
let isSpinning = false;
let history = [];
const maxHistory = 5;

// ===== DOM 요소 =====
const gachaBox = document.getElementById('gachaBox');
const drawButton = document.getElementById('drawButton');
const modalOverlay = document.getElementById('modalOverlay');
const resultModal = document.getElementById('resultModal');
const resultIcon = document.getElementById('resultIcon');
const resultRarity = document.getElementById('resultRarity');
const resultName = document.getElementById('resultName');
const resultMessage = document.getElementById('resultMessage');
const modalButton = document.getElementById('modalButton');
const historyList = document.getElementById('historyList');
const confetti = document.getElementById('confetti');
const particles = document.getElementById('particles');

// ===== 초기화 =====
function init() {
    createBackgroundParticles();
    attachEventListeners();
    createGachaCards();
}

// ===== 뽑기 카드 생성 =====
function createGachaCards() {
    gachaBox.innerHTML = '';
    
    // 5개의 카드 생성
    for (let i = 0; i < 5; i++) {
        const card = document.createElement('div');
        card.className = 'gacha-card';
        card.innerHTML = `
            <div class="card-front">
                <div class="card-question">?</div>
                <div class="card-shine"></div>
            </div>
        `;
        
        // 약간의 딜레이를 주어 순차적으로 나타나게
        card.style.animationDelay = `${i * 0.1}s`;
        
        gachaBox.appendChild(card);
    }
}

// ===== 배경 파티클 생성 =====
function createBackgroundParticles() {
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = `${Math.random() * 4 + 2}px`;
        particle.style.height = particle.style.width;
        particle.style.background = `rgba(255, 255, 255, ${Math.random() * 0.5 + 0.3})`;
        particle.style.borderRadius = '50%';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animation = `float ${Math.random() * 10 + 5}s ease-in-out infinite`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        
        particles.appendChild(particle);
    }
    
    // Float 애니메이션 CSS 추가
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% { transform: translateY(0) translateX(0); }
            25% { transform: translateY(-20px) translateX(10px); }
            50% { transform: translateY(0) translateX(20px); }
            75% { transform: translateY(20px) translateX(10px); }
        }
    `;
    document.head.appendChild(style);
}

// ===== 이벤트 리스너 =====
function attachEventListeners() {
    drawButton.addEventListener('click', handleDraw);
    modalButton.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });
}

// ===== 확률 기반 아이템 선택 =====
function selectRandomItem() {
    const rand = Math.random();
    let cumulativeProbability = 0;
    
    // 확률 구간 설정
    const legendary = items.filter(item => item.rarity === 'legendary');
    const epic = items.filter(item => item.rarity === 'epic');
    const rare = items.filter(item => item.rarity === 'rare');
    const common = items.filter(item => item.rarity === 'common');
    
    if (rand < 0.05) {
        // 레전더리 (5%)
        return legendary[Math.floor(Math.random() * legendary.length)];
    } else if (rand < 0.20) {
        // 에픽 (15%)
        return epic[Math.floor(Math.random() * epic.length)];
    } else if (rand < 0.50) {
        // 레어 (30%)
        return rare[Math.floor(Math.random() * rare.length)];
    } else {
        // 일반 (50%)
        return common[Math.floor(Math.random() * common.length)];
    }
}

// ===== 뽑기 핸들러 =====
function handleDraw() {
    if (isSpinning) return;
    
    isSpinning = true;
    drawButton.disabled = true;
    drawButton.style.cursor = 'not-allowed';
    
    // 랜덤 아이템 선택
    const selectedItem = selectRandomItem();
    
    // 카드 셔플 애니메이션
    const cards = document.querySelectorAll('.gacha-card');
    cards.forEach((card, index) => {
        card.classList.add('shuffling');
        
        setTimeout(() => {
            card.classList.remove('shuffling');
            
            // 중앙 카드만 뒤집기
            if (index === 2) {
                setTimeout(() => {
                    card.classList.add('flipping');
                    
                    setTimeout(() => {
                        showResult(selectedItem);
                        isSpinning = false;
                        drawButton.disabled = false;
                        drawButton.style.cursor = 'pointer';
                        
                        // 카드 리셋
                        setTimeout(() => {
                            card.classList.remove('flipping');
                            createGachaCards();
                        }, 1000);
                    }, 800);
                }, 200);
            }
        }, 1500);
    });
    
    // 사운드 효과
    playDrawSound();
}

// ===== 사운드 효과 (Web Audio API 사용) =====
function playDrawSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // 셔플 사운드
        for (let i = 0; i < 5; i++) {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 300 + i * 50;
            oscillator.type = 'sine';
            
            const startTime = audioContext.currentTime + i * 0.1;
            gainNode.gain.setValueAtTime(0.2, startTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.2);
            
            oscillator.start(startTime);
            oscillator.stop(startTime + 0.2);
        }
    } catch (e) {
        console.log('Audio not supported');
    }
}

// ===== 결과 표시 =====
function showResult(item) {
    // 모달 내용 설정
    resultIcon.textContent = item.icon;
    resultRarity.textContent = item.rarity.toUpperCase();
    resultRarity.className = `result-rarity ${item.rarity}`;
    resultName.textContent = item.name;
    resultMessage.textContent = rarityMessages[item.rarity];
    
    // 모달 배경색 설정
    const gradients = {
        legendary: 'linear-gradient(135deg, #f39c12, #f1c40f)',
        epic: 'linear-gradient(135deg, #9b59b6, #8e44ad)',
        rare: 'linear-gradient(135deg, #3498db, #2980b9)',
        common: 'linear-gradient(135deg, #95a5a6, #7f8c8d)'
    };
    resultModal.style.background = gradients[item.rarity];
    
    // 컨페티 효과 (레전더리, 에픽)
    if (item.rarity === 'legendary' || item.rarity === 'epic') {
        createConfetti();
    }
    
    // 모달 표시
    modalOverlay.classList.add('active');
    
    // 히스토리 추가
    addToHistory(item);
    
    // 결과 사운드
    playResultSound(item.rarity);
}

// ===== 컨페티 생성 =====
function createConfetti() {
    confetti.innerHTML = '';
    
    const colors = ['#f39c12', '#e74c3c', '#9b59b6', '#3498db', '#2ecc71', '#f1c40f'];
    
    for (let i = 0; i < 50; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDelay = `${Math.random() * 0.5}s`;
        piece.style.animationDuration = `${Math.random() * 2 + 2}s`;
        
        confetti.appendChild(piece);
    }
}

// ===== 결과 사운드 =====
function playResultSound(rarity) {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const frequencies = {
            legendary: [523, 659, 784, 1047],
            epic: [392, 494, 587],
            rare: [349, 440],
            common: [262]
        };
        
        const notes = frequencies[rarity];
        
        notes.forEach((freq, index) => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = freq;
            oscillator.type = 'sine';
            
            const startTime = audioContext.currentTime + index * 0.15;
            gainNode.gain.setValueAtTime(0.2, startTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.3);
            
            oscillator.start(startTime);
            oscillator.stop(startTime + 0.3);
        });
    } catch (e) {
        console.log('Audio not supported');
    }
}

// ===== 모달 닫기 =====
function closeModal() {
    modalOverlay.classList.remove('active');
    confetti.innerHTML = '';
}

// ===== 히스토리 추가 =====
function addToHistory(item) {
    const now = new Date();
    const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
    
    history.unshift({
        ...item,
        time: timeString
    });
    
    if (history.length > maxHistory) {
        history.pop();
    }
    
    updateHistoryDisplay();
}

// ===== 히스토리 표시 업데이트 =====
function updateHistoryDisplay() {
    if (history.length === 0) {
        historyList.innerHTML = '<p class="history-empty">아직 뽑기 기록이 없습니다</p>';
        return;
    }
    
    historyList.innerHTML = history.map(item => `
        <div class="history-item">
            <div class="history-icon">${item.icon}</div>
            <div class="history-info">
                <div class="history-name">${item.name}</div>
                <div class="history-rarity ${item.rarity}">${item.rarity.toUpperCase()}</div>
            </div>
            <div class="history-time">${item.time}</div>
        </div>
    `).join('');
}

// ===== 페이지 로드 시 초기화 =====
document.addEventListener('DOMContentLoaded', init);

// ===== 키보드 단축키 (스페이스바로 뽑기) =====
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !isSpinning) {
        e.preventDefault();
        handleDraw();
    }
});
