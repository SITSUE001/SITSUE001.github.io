// ========================================
// Brittany Chiang 스타일 - JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    initCursorGradient();
    initNavigation();
    initSmoothScroll();
});

// ========================================
// 마우스 따라다니는 그라데이션 효과
// ========================================
function initCursorGradient() {
    const cursorGradient = document.getElementById('cursorGradient');
    
    if (!cursorGradient) return;
    
    // 마우스 위치 추적
    document.addEventListener('mousemove', (e) => {
        // CSS 변수로 마우스 위치 전달
        cursorGradient.style.setProperty('--mouse-x', e.clientX + 'px');
        cursorGradient.style.setProperty('--mouse-y', e.clientY + 'px');
    });
    
    // 터치 디바이스에서는 그라데이션 숨기기
    if ('ontouchstart' in window) {
        cursorGradient.style.display = 'none';
    }
}

// ========================================
// 네비게이션 하이라이트
// ========================================
function initNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (sections.length === 0 || navLinks.length === 0) return;
    
    // Intersection Observer 설정
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                updateActiveNav(id);
            }
        });
    }, observerOptions);
    
    // 각 섹션 관찰
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // 활성 네비게이션 업데이트
    function updateActiveNav(activeId) {
        navLinks.forEach(link => {
            const href = link.getAttribute('href').slice(1);
            
            if (href === activeId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
    
    // 초기 활성 상태 설정
    const firstSection = sections[0];
    if (firstSection) {
        updateActiveNav(firstSection.getAttribute('id'));
    }
}

// ========================================
// 부드러운 스크롤
// ========================================
function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // 스크롤 위치 계산 (여백 고려)
                const offset = 100;
                const targetPosition = targetElement.offsetTop - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// 카드 호버 효과 (마우스 위치 기반)
// ========================================
function initCardHoverEffect() {
    const cards = document.querySelectorAll('.strength-item, .experience-item, .goal-item');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--card-mouse-x', x + 'px');
            card.style.setProperty('--card-mouse-y', y + 'px');
        });
    });
}

// 카드 호버 효과 초기화
initCardHoverEffect();

// ========================================
// 스크롤 애니메이션
// ========================================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.strength-item, .experience-item, .goal-item'
    );
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        observer.observe(el);
    });
}

// 스크롤 애니메이션 초기화
initScrollAnimations();

// ========================================
// 현재 시간 기반 인사말 (옵션)
// ========================================
function getGreeting() {
    const hour = new Date().getHours();
    
    if (hour >= 5 && hour < 12) {
        return '좋은 아침이에요! ☀️';
    } else if (hour >= 12 && hour < 18) {
        return '좋은 오후에요! 🌤️';
    } else if (hour >= 18 && hour < 22) {
        return '좋은 저녁이에요! 🌙';
    } else {
        return '늦은 시간이네요! 🌟';
    }
}

// 콘솔에 인사말 출력
console.log('%c' + getGreeting(), 'font-size: 16px; font-weight: bold; color: #5eead4;');
console.log('%c소프트웨어 개발자 김민수의 자기소개 페이지입니다.', 'font-size: 12px; color: #94a3b8;');
console.log('%c기술은 사람을 위해 존재한다.', 'font-size: 11px; font-style: italic; color: #64748b;');

// ========================================
// 페이지 로드 시 초기화
// ========================================
window.addEventListener('load', () => {
    // 페이지 로드 완료 후 추가 초기화
    document.body.classList.add('loaded');
});

// ========================================
// 리사이즈 이벤트 처리
// ========================================
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // 리사이즈 완료 후 필요한 재계산
    }, 250);
});

// ========================================
// 키보드 접근성
// ========================================
document.addEventListener('keydown', (e) => {
    // Tab 키로 포커스 이동 시 아웃라인 표시
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// 키보드 네비게이션용 스타일 추가
const keyboardStyle = document.createElement('style');
keyboardStyle.textContent = `
    body.keyboard-nav *:focus {
        outline: 2px solid #5eead4;
        outline-offset: 2px;
    }
`;
document.head.appendChild(keyboardStyle);
