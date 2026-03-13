document.addEventListener('DOMContentLoaded', () => {
    console.log("TripFlow App Initialized");
    
    // Simple Navigation Logic for static prototype
    const navItems = document.querySelectorAll('.bottom-nav__item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const screen = item.dataset.screen;
            if (screen) {
                window.location.href = `${screen}.html`;
            }
        });
        
        // Update Dashboard tab text/icon globally
        if (item.dataset.screen === 'dashboard') {
            const icon = item.querySelector('.material-icons-round');
            const label = item.querySelector('span:not(.material-icons-round)');
            if (icon) icon.innerText = 'event_note';
            if (label) label.innerText = '일정';
        }
    });

    // Integrated Popup System
    const createPopup = (options) => {
        const popup = document.createElement('div');
        popup.className = `popup-overlay ${options.type || 'bottom-sheet'}`;
        popup.innerHTML = `
            <div class="popup-content">
                ${options.title ? `<h3 class="popup-title">${options.title}</h3>` : ''}
                ${options.body ? `<div class="popup-body">${options.body}</div>` : ''}
                <div class="popup-actions">
                    ${options.actions.map(action => `
                        <button class="popup-button ${action.primary ? 'button--primary' : 'button--ghost'}" id="${action.id}">
                            ${action.text}
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
        document.body.appendChild(popup);
        
        // Event Listeners
        options.actions.forEach(action => {
            document.getElementById(action.id).addEventListener('click', () => {
                if (action.onClick) action.onClick();
                popup.classList.add('fade-out');
                setTimeout(() => popup.remove(), 300);
            });
        });

        // Close on overlay click
        popup.addEventListener('click', (e) => {
            if (e.target === popup) {
                popup.classList.add('fade-out');
                setTimeout(() => popup.remove(), 300);
            }
        });
    };

    // Active Screen Highlighting
    const currentPath = window.location.pathname;
    const filename = currentPath.split('/').pop() || 'index.html';
    
    navItems.forEach(item => {
        const screenName = item.dataset.screen || 'index';
        if (filename.includes(screenName) || (filename === 'index.html' && screenName === 'index')) {
            item.classList.add('bottom-nav__item--active');
        } else {
            item.classList.remove('bottom-nav__item--active');
        }
    });

    // Checkbox and Radio Button Toggling
    document.addEventListener('click', (e) => {
        const target = e.target;
        if (target.classList.contains('material-icons-round')) {
            const iconText = target.innerText;
            
            // Toggle Checkbox
            if (iconText === 'check_box_outline_blank') {
                target.innerText = 'check_box';
                target.style.color = 'var(--color-primary)';
                if (target.parentElement.tagName === 'LI') {
                    // Strikethrough removed as per Round 3 request
                    target.parentElement.style.color = 'var(--color-text-tertiary)';
                }
            } else if (iconText === 'check_box') {
                target.innerText = 'check_box_outline_blank';
                target.style.color = 'var(--color-text-tertiary)';
                if (target.parentElement.tagName === 'LI') {
                    // Strikethrough removed as per Round 3 request
                    target.parentElement.style.color = 'inherit';
                }
            }
            
            // Toggle Radio Button (Circle Check)
            if (iconText === 'radio_button_unchecked') {
                target.innerText = 'check_circle';
                target.style.color = 'var(--color-primary)'; // Changed to blue (primary)
            } else if (iconText === 'check_circle') {
                target.innerText = 'radio_button_unchecked';
                target.style.color = 'var(--color-text-tertiary)';
            }
        }
    });

    // Page Specific Event Handlers
    // Camera Icon in Record Page
    const cameraIcon = document.querySelector('.camera-trigger');
    if (cameraIcon) {
        cameraIcon.addEventListener('click', () => {
            createPopup({
                title: '사진 추가하기',
                actions: [
                    { id: 'btn-capture', text: '사진 찍기', onClick: () => alert('카메라를 실행합니다.') },
                    { id: 'btn-album', text: '앨범에서 선택', onClick: () => alert('앨범으로 이동합니다.') }
                ]
            });
        });
    }

    // Save Record Button
    const saveButton = document.querySelector('.btn-save-record');
    if (saveButton) {
        saveButton.addEventListener('click', () => {
            createPopup({
                type: 'center',
                body: `
                    <div style="text-align:center; padding: 20px 0;">
                        <span class="material-icons-round" style="font-size: 64px; color: var(--color-primary); margin-bottom: 16px;">stars</span>
                        <h3 style="font-size: 20px; margin-bottom: 8px;">여행 기록 완료!</h3>
                        <p style="color: var(--color-text-secondary);">소중한 추억이 안전하게 저장되었습니다.</p>
                    </div>
                `,
                actions: [
                    { id: 'btn-ok', text: '확인', primary: true, onClick: () => window.location.href = 'index.html' }
                ]
            });
        });
    }

    // Chip Interactivity & Filtering
    const chipGroups = document.querySelectorAll('.chip-group');
    chipGroups.forEach(group => {
        group.addEventListener('click', (e) => {
            const chip = e.target.closest('.chip');
            if (chip) {
                group.querySelectorAll('.chip').forEach(c => c.classList.remove('chip--active'));
                chip.classList.add('chip--active');

                // Filtering logic for trip list/grid
                const filter = chip.innerText.trim();
                const container = group.nextElementSibling;
                if (container && (container.classList.contains('trip-list') || container.classList.contains('trip-grid'))) {
                    const selector = container.classList.contains('trip-list') ? '.card--place' : '.card--full-image';
                    const items = container.querySelectorAll(selector);
                    items.forEach(item => {
                        const category = item.dataset.category;
                        if (filter === '전체' || category === filter) {
                            item.style.display = container.classList.contains('trip-list') ? 'flex' : 'block';
                        } else {
                            item.style.display = 'none';
                        }
                    });
                }
            }
        });
    });

    // Country Autocomplete Logic
    const initAutocomplete = () => {
        const searchInputs = document.querySelectorAll('.search-bar__input');
        searchInputs.forEach(input => {
            const container = input.parentElement;
            const suggestionsList = document.createElement('ul');
            suggestionsList.className = 'autocomplete-list';
            container.appendChild(suggestionsList);

            input.addEventListener('input', (e) => {
                const value = e.target.value.trim();
                suggestionsList.innerHTML = '';
                
                if (value.length > 0 && mockData && mockData.countries) {
                    const filtered = mockData.countries.filter(c => c.includes(value));
                    if (filtered.length > 0) {
                        suggestionsList.style.display = 'block';
                        filtered.forEach(country => {
                            const li = document.createElement('li');
                            li.innerText = country;
                            li.addEventListener('click', () => {
                                input.value = country;
                                suggestionsList.style.display = 'none';
                            });
                            suggestionsList.appendChild(li);
                        });
                    } else {
                        suggestionsList.style.display = 'none';
                    }
                } else {
                    suggestionsList.style.display = 'none';
                }
            });

            // Close when clicking outside
            document.addEventListener('click', (e) => {
                if (!container.contains(e.target)) {
                    suggestionsList.style.display = 'none';
                }
            });
        });
    };

    initAutocomplete();
});
