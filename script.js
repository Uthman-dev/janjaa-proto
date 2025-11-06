
        // List of all 47 counties
        const ALL_COUNTIES = [
            'Mombasa', 'Kwale', 'Kilifi', 'Tana River', 'Lamu', 'Taita/Taveta', 
            'Garissa', 'Wajir', 'Mandera', 'Marsabit', 'Isiolo', 'Meru', 
            'Tharaka-Nithi', 'Embu', 'Kitui', 'Machakos', 'Makueni', 'Nyandarua', 
            'Nyeri', 'Kirinyaga', 'Murang\'a', 'Kiambu', 'Turkana', 'West Pokot', 
            'Samburu', 'Trans Nzoia', 'Uasin Gishu', 'Elgeyo/Marakwet', 'Nandi', 
            'Baringo', 'Laikipia', 'Nakuru', 'Narok', 'Kajiado', 'Kericho', 
            'Bomet', 'Kakamega', 'Vihiga', 'Bungoma', 'Busia', 'Siaya', 
            'Kisumu', 'Homa Bay', 'Migori', 'Kisii', 'Nyamira', 'Nairobi'
        ];

        // Hardcoded example of 'Previous Locations'
        const PREVIOUS_LOCATIONS = ['Embu', 'Nairobi', 'Kiambu'];
        
        let selectedCounty = '';

        // Page navigation
        const PAGES = {
            LANDING: 'landing-page',
            SIGNIN: 'signin-page',
            INTRO: 'intro-page',
            LOCALE: 'locale-page',
            CATEGORIES: 'categories-page'
        };

        let currentPage = PAGES.LANDING;

        function navigateTo(pageId) {
            if (pageId === currentPage) return;

            const allPages = document.querySelectorAll('.page-container');
            allPages.forEach(page => {
                page.classList.remove('active');
            });
            
            const targetPage = document.getElementById(pageId);
            if (targetPage) {
                targetPage.classList.add('active');
                currentPage = pageId;
            }
        }

        // Categories page navigation
        const CATEGORY_VIEWS = {
            CATEGORIES: 'page-categories',
            DETAIL: 'page-detail',
            PROFILE: 'page-profile'
        };

        let currentCategoryView = CATEGORY_VIEWS.CATEGORIES;

        function navigateToCategoryView(viewId, categoryName = '') {
            if (viewId === currentCategoryView) return;

            const allViews = document.querySelectorAll('.page-view');
            allViews.forEach(view => {
                view.classList.remove('active');
            });
            
            const targetView = document.getElementById(viewId);
            if (targetView) {
                targetView.classList.add('active');
                currentCategoryView = viewId;
                
                if (viewId === CATEGORY_VIEWS.DETAIL) {
                    const titleElement = document.getElementById('detail-page-title');
                    if (titleElement) {
                         titleElement.textContent = categoryName.toUpperCase();
                    }
                }
            }
        }

        // Locale page functions
        function renderCounties(filterText = '') {
            const locationList = document.getElementById('locationList');
            const mapContainer = document.getElementById('mapContainer');
            const locationsTitle = document.getElementById('locationsTitle');
            
            const normalizedFilter = filterText.toLowerCase().trim();
            const isSearching = normalizedFilter.length > 0;
            
            let countiesToShow = isSearching 
                ? ALL_COUNTIES.filter(county => county.toLowerCase().includes(normalizedFilter))
                : PREVIOUS_LOCATIONS;

            if (isSearching) {
                mapContainer.classList.add('hidden');
                locationsTitle.textContent = 'Matching Counties';
            } else {
                mapContainer.classList.remove('hidden');
                locationsTitle.textContent = 'Previous Locations';
            }
            
            let html = '';
            
            if (countiesToShow.length === 0) {
                html = '<p style="text-align: center; color: #666; padding: 20px;">No matching counties found.</p>';
            } else {
                countiesToShow.forEach(county => {
                    const isSelected = county === selectedCounty ? ' selected' : '';
                    const iconClass = isSelected ? 'location-icon fas fa-map-marker-alt' : 'location-icon fas fa-map-marker-alt';

                    html += `
                        <div class="location-item${isSelected}" data-county="${county}" onclick="selectCounty('${county}')">
                            <i class="${iconClass}"></i>
                            <span>${county} County</span>
                        </div>
                    `;
                });
            }

            locationList.innerHTML = html;
        }

        function selectCounty(countyName) {
            const previouslySelected = document.querySelector('.location-item.selected');
            if (previouslySelected) {
                previouslySelected.classList.remove('selected');
            }

            const newSelectedItem = document.querySelector(`[data-county="${countyName}"]`);
            if (newSelectedItem) {
                newSelectedItem.classList.add('selected');
                selectedCounty = countyName;
            }
        }

        // Sign in/up form toggle
        function toggleForms(target) {
            const signUp = document.getElementById('signUpForm');
            const signIn = document.getElementById('signInForm');

            if (target === 'signIn') {
                signUp.classList.add('hidden');
                signIn.classList.remove('hidden');
            } else {
                signIn.classList.add('hidden');
                signUp.classList.remove('hidden');
            }
        }

        // Menu functionality
        function openMenu() {
            const overlay = document.getElementById('menu-overlay');
            overlay.classList.add('open');
        }

        function closeMenu() {
            const overlay = document.getElementById('menu-overlay');
            overlay.classList.remove('open');
        }

        // Initialize when DOM is loaded
        document.addEventListener('DOMContentLoaded', () => {
            // Landing page navigation
            document.getElementById('startBtn').addEventListener('click', () => {
                navigateTo(PAGES.SIGNIN);
            });

            // Sign in/up page navigation
            document.getElementById('showSignIn').addEventListener('click', () => {
                toggleForms('signIn');
            });
            document.getElementById('showSignUp').addEventListener('click', () => {
                toggleForms('signUp');
            });
            document.getElementById('signup-btn').addEventListener('click', () => {
                navigateTo(PAGES.INTRO);
            });
            document.getElementById('signin-btn').addEventListener('click', () => {
                navigateTo(PAGES.INTRO);
            });

            // Intro page navigation
            document.getElementById('intro-continue-btn').addEventListener('click', () => {
                navigateTo(PAGES.LOCALE);
            });

            // Locale page navigation
            document.getElementById('locale-select-btn').addEventListener('click', () => {
                if (selectedCounty) {
                    navigateTo(PAGES.CATEGORIES);
                } else {
                    alert('Please select a county first');
                }
            });

            // Locale page search functionality
            const searchInput = document.getElementById('searchInput');
            searchInput.addEventListener('input', (e) => {
                renderCounties(e.target.value);
            });

            // Initialize the locale list
            renderCounties();

            // Categories page navigation
            const categoryCards = document.querySelectorAll('.category-card');
            categoryCards.forEach(card => {
                card.addEventListener('click', () => {
                    const category = card.getAttribute('data-category');
                    navigateToCategoryView(CATEGORY_VIEWS.DETAIL, category);
                });
            });

            // Categories page back buttons
            document.getElementById('categories-back-btn').addEventListener('click', () => {
                navigateTo(PAGES.LOCALE);
            });
            document.getElementById('detail-back-btn').addEventListener('click', () => {
                navigateToCategoryView(CATEGORY_VIEWS.CATEGORIES);
            });
            document.getElementById('profile-back-btn').addEventListener('click', () => {
                navigateToCategoryView(CATEGORY_VIEWS.CATEGORIES);
            });

            // Menu functionality
            const openBtns = document.querySelectorAll('#menu-open-btn, #detail-menu-btn');
            const closeBtn = document.getElementById('menu-close-btn');
            const overlay = document.getElementById('menu-overlay');

            openBtns.forEach(btn => btn.addEventListener('click', openMenu));
            closeBtn.addEventListener('click', closeMenu);

            overlay.addEventListener('click', (event) => {
                if (event.target === overlay) {
                    closeMenu();
                }
            });

            // Handle menu link clicks for navigation
            const menuLinks = document.querySelectorAll('.menu-link-item');
            menuLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    const targetView = link.getAttribute('data-target');
                    if (targetView) {
                        navigateToCategoryView(targetView);
                        closeMenu();
                    }
                });
            });
        });
    