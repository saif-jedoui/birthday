        function revealSurprise() {
            const entranceScreen = document.getElementById('entranceScreen');
            const mainContent = document.getElementById('mainContent');
            
            // Fade out entrance screen
            entranceScreen.style.animation = 'fadeOut 1s ease-out forwards';
            
            setTimeout(() => {
                entranceScreen.style.display = 'none';
                mainContent.style.display = 'block';
                mainContent.style.animation = 'fadeIn 1.5s ease-out';
            }, 1000);
        }

        // Album functions
        function openAlbum() {
            const albumModal = document.getElementById('albumModal');
            albumModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }

        function closeAlbum() {
            const albumModal = document.getElementById('albumModal');
            albumModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }

        // Close album when clicking outside
        document.getElementById('albumModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeAlbum();
            }
        });

        // Close album with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeAlbum();
            }
        });

        // Falling hearts animation
        function createHeart() {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.innerHTML = '❤️';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = Math.random() * 3 + 2 + 's';
            heart.style.opacity = Math.random() * 0.5 + 0.3;
            
            document.getElementById('hearts').appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 5000);
        }

        // Create hearts every 500ms
        setInterval(createHeart, 500);

        // Open Spotify link
        function openSpotify() {
            window.open('https://open.spotify.com/track/2grjqo0Frpf2okIBiifQKs', '_blank');
        }

        // Open YouTube link
        function openYouTube() {
            window.open('https://www.youtube.com/watch?v=uJ_1HMAGb4k', '_blank');
        }

        // Music functionality (placeholder)
        let isPlaying = false;
        function toggleMusic() {
            const button = document.querySelector('.play-button');
            if (!isPlaying) {
                button.innerHTML = '⏸️ Pause la musique';
                button.style.background = 'linear-gradient(45deg, #28a745, #20c997)';
                isPlaying = true;
                
                // Here you would add actual audio functionality
                console.log('Playing Riptide...');
            } else {
                button.innerHTML = '▶️ Écouter notre chanson';
                button.style.background = 'linear-gradient(45deg, #ff6b9d, #e91e63)';
                isPlaying = false;
                
                console.log('Paused music...');
            }
        }

        // Add some interactive sparkle effects
        document.addEventListener('click', function(e) {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.position = 'fixed';
            sparkle.style.left = e.clientX + 'px';
            sparkle.style.top = e.clientY + 'px';
            sparkle.style.color = '#ffd700';
            sparkle.style.fontSize = '20px';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '1000';
            sparkle.style.animation = 'fadeOut 1s ease-out forwards';
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 1000);
        });

        // CSS for sparkle fadeOut animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeOut {
                0% { opacity: 1; transform: scale(1) translateY(0); }
                100% { opacity: 0; transform: scale(1.5) translateY(-30px); }
            }
        `;
        document.head.appendChild(style);