document.addEventListener('DOMContentLoaded', function() {
    // تشغيل الصوت تلقائياً
    const audio = document.getElementById('backgroundMusic');
    
    function toggleAudio() {
        if (audio.paused) {
            audio.play();
            document.querySelector('#audio-control button').textContent = 'إيقاف الصوت';
            localStorage.setItem('audioPref', 'on');
        } else {
            audio.pause();
            document.querySelector('#audio-control button').textContent = 'تشغيل الصوت';
            localStorage.setItem('audioPref', 'off');
        }
    }
    
    // التحقق من تفضيلات الصوت عند التحميل
    const audioPref = localStorage.getItem('audioPref');
    if (audioPref === 'on') {
        audio.play().catch(e => console.log("Auto-play prevented"));
        document.querySelector('#audio-control button').textContent = 'إيقاف الصوت';
    }
    
    // إضافة حدث النقر لزر الصوت
    document.querySelector('#audio-control button').addEventListener('click', toggleAudio);
    
    // إذا كانت صفحة التايمر
    if (document.querySelector('.countdown-container')) {
// تاريخ الهدف: 11 أغسطس 2025
const targetDate = new Date().getTime() + 60000;
        const secondTimer = document.createElement('div');
        secondTimer.className = 'second-timer';
        document.body.appendChild(secondTimer);

        const daysElement = document.getElementById('days');
        const hoursElement = document.getElementById('hours');
        const minutesElement = document.getElementById('minutes');
        const secondsElement = document.getElementById('seconds');

        function updateCountdown() {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance <= 0) {
                clearInterval(countdownInterval);
                startSecondTimer();
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            daysElement.textContent = days.toString().padStart(2, '0');
            hoursElement.textContent = Math.floor(hours).toString().padStart(2, '0');
            minutesElement.textContent = Math.floor(minutes).toString().padStart(2, '0');
            secondsElement.textContent = Math.floor(seconds).toString().padStart(2, '0');
        }

        function startSecondTimer() {
            secondTimer.style.display = 'block';
            secondTimer.textContent = 'جاري التوجيه إلى صفحة التهنئة... 10';
            
            let secondsLeft = 10;
            const secondCountdown = setInterval(() => {
                secondsLeft--;
                secondTimer.textContent = `جاري التوجيه إلى صفحة التهنئة... ${secondsLeft}`;
                
                if (secondsLeft <= 0) {
                    clearInterval(secondCountdown);
                    window.location.href = 'birthday.html';
                }
            }, 1000);
        }

        updateCountdown();
        const countdownInterval = setInterval(updateCountdown, 1000);
    }

    // إذا كانت صفحة عيد الميلاد
    if (document.querySelector('.birthday-container')) {
        createDecorations();
        createFireworks();
        createCandles();
        
        // إنشاء معرض الصور
        const gallery = document.querySelector('.gallery');
        const imagePaths = [
            'images/person1.jpg',
            'images/person2.jpg',
            'images/person3.jpg',
            'images/person4.jpg',
            'images/person5.jpg',
            'images/person6.jpg',
            'images/person7.jpg',
            'images/person8.jpg',
            'images/person9.jpg',
            'images/person10.jpg'
        ];
        
        imagePaths.forEach((path, index) => {
            const imgContainer = document.createElement('div');
            imgContainer.className = 'img-container';
            
            const img = document.createElement('img');
            img.src = path;
            img.alt = `صورة عيد ميلاد ${index + 1}`;
            img.loading = 'lazy';
            img.className = 'fade-in';
            img.style.animationDelay = `${index * 0.2}s`;
            
            // تحديد كلاس خاص للصورتين المختلفتين
            if (index === 3 || index === 7) {
                img.style.objectFit = 'contain';
                img.style.backgroundColor = '#f0f0f0';
            }
            
            img.onerror = function() {
                this.src = 'images/placeholder.jpg';
            };
            
            imgContainer.appendChild(img);
            gallery.appendChild(imgContainer);
        });
        
        // تأثيرات إضافية للصور
        const images = document.querySelectorAll('.gallery img');
        images.forEach((img, index) => {
            img.style.transform = `rotate(${-5 + Math.random() * 10}deg)`;
            
            // تأثير عند المرور على الصور
            img.addEventListener('mouseover', () => {
                img.style.transform = `rotate(0deg) scale(1.1)`;
                img.style.transition = 'all 0.3s ease';
            });
            
            img.addEventListener('mouseout', () => {
                img.style.transform = `rotate(${-5 + Math.random() * 10}deg) scale(1)`;
            });
            
            // تأثير عند النقر على الصور
            img.addEventListener('click', function() {
                createMiniFirework(this);
                playSoundEffect();
            });
        });
        
        // رسالة تفاعلية
        const interactiveMessage = document.createElement('div');
        interactiveMessage.innerHTML = '🎉 اضغط على أي صورة للاحتفال! 🎉';
        interactiveMessage.style.position = 'fixed';
        interactiveMessage.style.bottom = '120px';
        interactiveMessage.style.left = '50%';
        interactiveMessage.style.transform = 'translateX(-50%)';
        interactiveMessage.style.backgroundColor = 'rgba(0,0,0,0.7)';
        interactiveMessage.style.color = 'white';
        interactiveMessage.style.padding = '10px 20px';
        interactiveMessage.style.borderRadius = '50px';
        interactiveMessage.style.zIndex = '100';
        interactiveMessage.style.animation = 'pulse 1.5s infinite alternate';
        document.body.appendChild(interactiveMessage);
    }
    
    // إنشاء الزينة (بالونات ونجوم)
    function createDecorations() {
        const decorationContainer = document.createElement('div');
        decorationContainer.className = 'page-decoration';
        
        // إضافة البالونات
        const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
        for (let i = 0; i < 15; i++) {
            const balloon = document.createElement('div');
            balloon.className = 'balloon';
            balloon.style.background = colors[Math.floor(Math.random() * colors.length)];
            balloon.style.left = `${Math.random() * 100}%`;
            balloon.style.animationDelay = `${Math.random() * 15}s`;
            balloon.style.transform = `scale(${0.5 + Math.random()})`;
            decorationContainer.appendChild(balloon);
            
            // ذيل البالون
            const tail = document.createElement('div');
            tail.style.position = 'absolute';
            tail.style.bottom = '-15px';
            tail.style.left = '50%';
            tail.style.width = '2px';
            tail.style.height = '15px';
            tail.style.background = 'rgba(255,255,255,0.5)';
            tail.style.transform = 'translateX(-50%)';
            balloon.appendChild(tail);
        }
        
        // إضافة النجوم
        for (let i = 0; i < 50; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;
            star.style.animationDelay = `${Math.random() * 2}s`;
            star.style.width = `${2 + Math.random() * 3}px`;
            star.style.height = star.style.width;
            decorationContainer.appendChild(star);
        }
        
        document.body.appendChild(decorationContainer);
    }
    
    
    // إنشاء الشموع
    function createCandles() {
        const candleContainer = document.createElement('div');
        candleContainer.className = 'candle-container';
        
        for (let i = 0; i < 5; i++) {
            const candle = document.createElement('div');
            candle.className = 'candle';
            
            const candleBody = document.createElement('div');
            candleBody.className = 'candle-body';
            
            const candleFlame = document.createElement('div');
            candleFlame.className = 'candle-flame';
            
            candle.appendChild(candleBody);
            candle.appendChild(candleFlame);
            candleContainer.appendChild(candle);
        }
        
        document.body.appendChild(candleContainer);
    }
    
    // تأثيرات الألعاب النارية
    function createFireworks() {
        const fireworksContainer = document.createElement('div');
        fireworksContainer.style.position = 'fixed';
        fireworksContainer.style.top = '0';
        fireworksContainer.style.left = '0';
        fireworksContainer.style.width = '100%';
        fireworksContainer.style.height = '100%';
        fireworksContainer.style.pointerEvents = 'none';
        fireworksContainer.style.zIndex = '5';
        document.body.appendChild(fireworksContainer);

        function launchFirework() {
            const firework = document.createElement('div');
            firework.style.position = 'absolute';
            firework.style.left = `${10 + Math.random() * 80}%`;
            firework.style.top = '100%';
            fireworksContainer.appendChild(firework);

            // جسيمات الألعاب النارية
            const particleCount = 50 + Math.floor(Math.random() * 50);
            const color = `hsl(${Math.random() * 360}, 100%, 50%)`;
            
            for (let i = 0; i < particleCount; i++) {
                setTimeout(() => {
                    const particle = document.createElement('div');
                    particle.className = 'firework-particle';
                    particle.style.backgroundColor = color;
                    particle.style.boxShadow = `0 0 5px 2px ${color}`;
                    
                    const angle = Math.random() * Math.PI * 2;
                    const velocity = 1 + Math.random() * 3;
                    const lifetime = 1000 + Math.random() * 1000;
                    
                    let posX = 0;
                    let posY = 0;
                    let opacity = 1;
                    
                    const animate = () => {
                        posX += Math.cos(angle) * velocity;
                        posY += Math.sin(angle) * velocity + 0.1; // الجاذبية
                        opacity -= 0.01;
                        
                        particle.style.transform = `translate(${posX}px, ${posY}px)`;
                        particle.style.opacity = opacity;
                        
                        if (opacity > 0) {
                            requestAnimationFrame(animate);
                        } else {
                            particle.remove();
                        }
                    };
                    
                    firework.appendChild(particle);
                    requestAnimationFrame(animate);
                }, Math.random() * 500);
            }
            
            setTimeout(() => {
                firework.remove();
            }, 2000);
        }
        
        // إطلاق الألعاب النارية كل 3 ثوان
        setInterval(launchFirework, 3000);
        launchFirework(); // إطلاق واحدة مباشرة
    }
    
    // تأثير مصغر للألعاب النارية عند النقر
    function createMiniFirework(element) {
        const rect = element.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        
        const particles = 15;
        const color = `hsl(${Math.random() * 360}, 100%, 50%)`;
        
        for (let i = 0; i < particles; i++) {
            const particle = document.createElement('div');
            particle.className = 'firework-particle';
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;
            particle.style.width = '8px';
            particle.style.height = '8px';
            particle.style.backgroundColor = color;
            particle.style.boxShadow = `0 0 8px 3px ${color}`;
            
            document.body.appendChild(particle);
            
            const angle = Math.random() * Math.PI * 2;
            const velocity = 1 + Math.random() * 2;
            let distance = 0;
            let opacity = 1;
            
            const animate = () => {
                distance += velocity;
                opacity -= 0.03;
                
                particle.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`;
                particle.style.opacity = opacity;
                
                if (opacity > 0) {
                    requestAnimationFrame(animate);
                } else {
                    particle.remove();
                }
            };
            
            requestAnimationFrame(animate);
        }
    }
    
    // مؤثرات صوتية
    function playSoundEffect() {
        const sound = new Audio('celebration.mp3');
        sound.volume = 0.3;
        sound.play().catch(e => console.log("لم يتم تشغيل الصوت: ", e));
    }
});