
        // User Management System
        class UserSystem {
            constructor() {
                this.users = JSON.parse(localStorage.getItem('netflixUsers')) || {};
                this.currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
            }

            register(email, password, name) {
                if (this.users[email]) {
                    return { success: false, message: 'Sorry, this email is already taken.' };
                }

                if (!this.validateEmail(email)) {
                    return { success: false, message: 'Please enter a valid email address.' };
                }

                if (!this.validatePassword(password)) {
                    return { success: false, message: 'Password must be between 4 and 60 characters.' };
                }

                this.users[email] = {
                    email: email,
                    password: password,
                    name: name || 'Netflix User',
                    createdAt: new Date().toISOString(),
                    profile: {
                        avatar: name ? name.charAt(0).toUpperCase() : 'N',
                        preferences: {},
                        watchlist: [],
                        watchHistory: []
                    }
                };

                localStorage.setItem('netflixUsers', JSON.stringify(this.users));
                return { success: true, message: 'Account created successfully!' };
            }

            login(email, password) {
                const user = this.users[email];
                
                if (!user) {
                    return { success: false, message: 'Sorry, we can\'t find an account with this email address. Please try again or create a new account.' };
                }

                if (user.password !== password) {
                    return { success: false, message: 'Incorrect password. Please try again.' };
                }

                this.currentUser = user;
                localStorage.setItem('currentUser', JSON.stringify(user));
                return { success: true, user: user };
            }

            logout() {
                this.currentUser = null;
                localStorage.removeItem('currentUser');
            }

            validateEmail(email) {
                const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return re.test(email);
            }

            validatePassword(password) {
                return password && password.length >= 4 && password.length <= 60;
            }

            getCurrentUser() {
                return this.currentUser;
            }
        }

        // Initialize user system
        const userSystem = new UserSystem();

        // Sample content data
        const contentData = {
            trending: [
                { title: "Wednesday", year: "2022", genre: "Comedy Horror" },
                { title: "Stranger Things", year: "2016", genre: "Sci-Fi Drama" },
                { title: "The Crown", year: "2016", genre: "Historical Drama" },
                { title: "Ozark", year: "2017", genre: "Crime Drama" },
                { title: "Squid Game", year: "2021", genre: "Thriller Drama" },
                { title: "Bridgerton", year: "2020", genre: "Period Romance" }
            ],
            originals: [
                { title: "House of Cards", year: "2013", genre: "Political Drama" },
                { title: "Orange Is the New Black", year: "2013", genre: "Comedy Drama" },
                { title: "The Witcher", year: "2019", genre: "Fantasy Adventure" },
                { title: "Money Heist", year: "2017", genre: "Crime Thriller" },
                { title: "Dark", year: "2017", genre: "Sci-Fi Mystery" },
                { title: "Narcos", year: "2015", genre: "Crime Biography" }
            ],
            popular: [
                { title: "Breaking Bad", year: "2008", genre: "Crime Drama" },
                { title: "Better Call Saul", year: "2015", genre: "Crime Drama" },
                { title: "The Office", year: "2005", genre: "Comedy" },
                { title: "Friends", year: "1994", genre: "Comedy" },
                { title: "Grey's Anatomy", year: "2005", genre: "Medical Drama" },
                { title: "Riverdale", year: "2017", genre: "Mystery Drama" }
            ],
            action: [
                { title: "John Wick", year: "2014", genre: "Action Thriller" },
                { title: "The Dark Knight", year: "2008", genre: "Action Crime" },
                { title: "Mad Max: Fury Road", year: "2015", genre: "Action Adventure" },
                { title: "Avengers: Endgame", year: "2019", genre: "Action Adventure" },
                { title: "Mission Impossible", year: "1996", genre: "Action Thriller" },
                { title: "Die Hard", year: "1988", genre: "Action Thriller" }
            ],
            comedy: [
                { title: "The Good Place", year: "2016", genre: "Comedy Fantasy" },
                { title: "Brooklyn Nine-Nine", year: "2013", genre: "Comedy Crime" },
                { title: "Parks and Recreation", year: "2009", genre: "Comedy" },
                { title: "Schitt's Creek", year: "2015", genre: "Comedy" },
                { title: "The Umbrella Academy", year: "2019", genre: "Comedy Drama" },
                { title: "Dead to Me", year: "2019", genre: "Dark Comedy" }
            ],
            horror: [
                { title: "The Haunting of Hill House", year: "2018", genre: "Horror Drama" },
                { title: "American Horror Story", year: "2011", genre: "Horror Anthology" },
                { title: "The Walking Dead", year: "2010", genre: "Horror Drama" },
                { title: "Supernatural", year: "2005", genre: "Horror Fantasy" },
                { title: "Black Mirror", year: "2011", genre: "Sci-Fi Horror" },
                { title: "The Conjuring", year: "2013", genre: "Supernatural Horror" }
            ],
            documentary: [
                { title: "Making a Murderer", year: "2015", genre: "True Crime" },
                { title: "Tiger King", year: "2020", genre: "True Crime" },
                { title: "Our Planet", year: "2019", genre: "Nature Documentary" },
                { title: "The Social Dilemma", year: "2020", genre: "Documentary" },
                { title: "Free Solo", year: "2018", genre: "Sports Documentary" },
                { title: "Won't You Be My Neighbor?", year: "2018", genre: "Biography" }
            ]
        };

        // Current auth mode
        let isSignUpMode = false;

        // Landing page email form handler
        document.getElementById('emailForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('landingEmail').value;
            openAuthModal('signup', email);
        });

        // Auth modal functions
        function openAuthModal(mode, email = '') {
            const modal = document.getElementById('authModal');
            const form = document.getElementById('signinForm');
            
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            
            if (mode === 'signup') {
                switchToSignUp();
                if (email) {
                    document.getElementById('authEmail').value = email;
                }
            } else {
                switchToSignIn();
            }
            
            // Focus on first empty field
            setTimeout(() => {
                const firstInput = form.querySelector('input:not([value])');
                if (firstInput) firstInput.focus();
            }, 100);
        }

        function closeAuthModal() {
            document.getElementById('authModal').style.display = 'none';
            document.body.style.overflow = 'auto';
            resetAuthForm();
        }

        function toggleAuthMode() {
            if (isSignUpMode) {
                switchToSignIn();
            } else {
                switchToSignUp();
            }
        }

        function switchToSignIn() {
            isSignUpMode = false;
            document.getElementById('authTitle').textContent = 'Sign In';
            document.getElementById('authBtnText').textContent = 'Sign In';
            document.getElementById('nameGroup').style.display = 'none';
            document.getElementById('rememberSection').style.display = 'flex';
            document.getElementById('helpSection').style.display = 'flex';
            document.getElementById('switchText').textContent = 'New to Netflix? ';
            document.getElementById('switchLink').textContent = 'Sign up now';
            
            // Clear name field
            document.getElementById('authName').value = '';
            clearErrors();
        }

        function switchToSignUp() {
            isSignUpMode = true;
            document.getElementById('authTitle').textContent = 'Sign Up';
            document.getElementById('authBtnText').textContent = 'Sign Up';
            document.getElementById('nameGroup').style.display = 'block';
            document.getElementById('rememberSection').style.display = 'none';
            document.getElementById('helpSection').style.display = 'none';
            document.getElementById('switchText').textContent = 'Already have an account? ';
            document.getElementById('switchLink').textContent = 'Sign in now';
            clearErrors();
        }

        function resetAuthForm() {
            document.getElementById('signinForm').reset();
            clearErrors();
            setLoadingState(false);
        }

        function clearErrors() {
            const errorElements = document.querySelectorAll('.error-message');
            const inputElements = document.querySelectorAll('.form-input');
            
            errorElements.forEach(el => el.style.display = 'none');
            inputElements.forEach(el => el.classList.remove('error'));
        }

        function showError(fieldId, message) {
            const field = document.getElementById(fieldId);
            const error = document.getElementById(fieldId.replace('auth', '').toLowerCase() + 'Error');
            
            if (field && error) {
                field.classList.add('error');
                error.textContent = message;
                error.style.display = 'block';
            }
        }

        function setLoadingState(loading) {
            const btn = document.getElementById('authSubmitBtn');
            const btnText = document.getElementById('authBtnText');
            const spinner = document.getElementById('authLoading');
            
            if (loading) {
                btn.disabled = true;
                btnText.style.display = 'none';
                spinner.style.display = 'block';
            } else {
                btn.disabled = false;
                btnText.style.display = 'block';
                spinner.style.display = 'none';
            }
        }

        // Auth form submission
        document.getElementById('signinForm').addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const email = document.getElementById('authEmail').value.trim();
            const password = document.getElementById('authPassword').value;
            const name = document.getElementById('authName').value.trim();
            
            clearErrors();
            
            // Validation
            let hasError = false;
            
            if (!email || !userSystem.validateEmail(email)) {
                showError('authEmail', 'Please enter a valid email address.');
                hasError = true;
            }
            
            if (!password || !userSystem.validatePassword(password)) {
                showError('authPassword', 'Password must be between 4 and 60 characters.');
                hasError = true;
            }
            
            if (isSignUpMode && !name) {
                showError('authName', 'Please enter your name.');
                hasError = true;
            }
            
            if (hasError) return;
            
            setLoadingState(true);
            
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            let result;
            
            if (isSignUpMode) {
                result = userSystem.register(email, password, name);
                if (result.success) {
                    // Auto sign in after successful registration
                    result = userSystem.login(email, password);
                }
            } else {
                result = userSystem.login(email, password);
            }
            
            setLoadingState(false);
            
            if (result.success) {
                closeAuthModal();
                showHomePage(result.user);
            } else {
                if (result.message.includes('email')) {
                    showError('authEmail', result.message);
                } else if (result.message.includes('password')) {
                    showError('authPassword', result.message);
                } else {
                    showError('authEmail', result.message);
                }
            }
        });

        function showHelp() {
            alert('For demo purposes, you can:\n\n1. Create a new account with any email and password (4+ characters)\n2. Or use demo account:\n   Email: demo@netflix.com\n   Password: demo123');
        }

        function showHomePage(user) {
            document.getElementById('landingPage').style.display = 'none';
            document.getElementById('homePage').style.display = 'block';
            
            // Update profile
            const profilePic = document.getElementById('profilePic');
            profilePic.textContent = user.profile.avatar;
            
            // Populate content
            populateContent();
            
            // Create demo user if not exists
            if (!userSystem.users['demo@netflix.com']) {
                userSystem.register('demo@netflix.com', 'demo123', 'Demo User');
            }
        }

        function populateContent() {
            populateRow('trendingRow', contentData.trending);
            populateRow('originalsRow', contentData.originals);
            populateRow('popularRow', contentData.popular);
            populateRow('actionRow', contentData.action);
            populateRow('comedyRow', contentData.comedy);
            populateRow('horrorRow', contentData.horror);
            populateRow('documentaryRow', contentData.documentary);
        }

        function populateRow(rowId, content) {
            const row = document.getElementById(rowId);
            row.innerHTML = '';
            
            content.forEach(item => {
                const sliderItem = document.createElement('div');
                sliderItem.className = 'slider-item';
                sliderItem.onclick = () => showInfo(item.title, `${item.title} (${item.year}) - ${item.genre}\n\nA compelling story that will keep you on the edge of your seat. This ${item.genre.toLowerCase()} delivers outstanding performances and unforgettable moments.`);
                
                sliderItem.innerHTML = `
                    <div class="item-placeholder">
                        <div style="padding: 8px;">
                            <div style="font-size: 16px; margin-bottom: 4px;">${item.title}</div>
                            <div style="font-size: 11px; opacity: 0.7;">${item.year}</div>
                            <div style="font-size: 10px; opacity: 0.5;">${item.genre}</div>
                        </div>
                    </div>
                `;
                
                row.appendChild(sliderItem);
            });
        }

        // Home page functions
        function toggleDropdown() {
            const dropdown = document.getElementById('profileDropdown');
            dropdown.classList.toggle('show');
        }

        function manageProfiles() {
            alert('Manage Profiles feature would be implemented here.');
            toggleDropdown();
        }

        function viewAccount() {
            const user = userSystem.getCurrentUser();
            alert(`Account Information:\n\nName: ${user.name}\nEmail: ${user.email}\nMember since: ${new Date(user.createdAt).toLocaleDateString()}`);
            toggleDropdown();
        }

        function helpCenter() {
            alert('Help Center would open here with FAQs and support options.');
            toggleDropdown();
        }

        function signOut() {
            if (confirm('Are you sure you want to sign out?')) {
                userSystem.logout();
                document.getElementById('homePage').style.display = 'none';
                document.getElementById('landingPage').style.display = 'block';
                document.getElementById('landingEmail').value = '';
            }
            toggleDropdown();
        }

        function playContent() {
            alert('🎬 Playing video...\n\nThis is a demo version. In a real Netflix app, this would start video playback in a full-screen player.');
        }

        function showInfo(title, description) {
            document.getElementById('modalTitle').textContent = title;
            document.getElementById('modalOverview').textContent = description;
            document.getElementById('movieModal').style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }

        function closeMovieModal() {
            document.getElementById('movieModal').style.display = 'none';
            document.body.style.overflow = 'auto';
        }

        function addToList() {
            const title = document.getElementById('modalTitle').textContent;
            const user = userSystem.getCurrentUser();
            
            if (user) {
                if (!user.profile.watchlist.includes(title)) {
                    user.profile.watchlist.push(title);
                    userSystem.users[user.email] = user;
                    localStorage.setItem('netflixUsers', JSON.stringify(userSystem.users));
                    alert(`✅ "${title}" has been added to your list!`);
                } else {
                    alert(`"${title}" is already in your list.`);
                }
            }
            closeMovieModal();
        }

        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.getElementById('homeHeader');
            if (header) {
                if (window.scrollY > 68) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            }
        });

        // Close dropdowns when clicking outside
        document.addEventListener('click', function(e) {
            const dropdown = document.getElementById('profileDropdown');
            const profilePic = document.getElementById('profilePic');
            
            if (dropdown && profilePic && !profilePic.contains(e.target) && !dropdown.contains(e.target)) {
                dropdown.classList.remove('show');
            }
        });

        // Close modals when clicking outside
        document.getElementById('authModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeAuthModal();
            }
        });

        document.getElementById('movieModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeMovieModal();
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeAuthModal();
                closeMovieModal();
                document.getElementById('profileDropdown').classList.remove('show');
            }
        });

        // Initialize the application
        document.addEventListener('DOMContentLoaded', function() {
            // Check if user is already logged in
            const currentUser = userSystem.getCurrentUser();
            
            if (currentUser) {
                showHomePage(currentUser);
            } else {
                document.getElementById('landingPage').style.display = 'block';
                document.getElementById('homePage').style.display = 'none';
            }
            
            // Create demo user
            if (!userSystem.users['demo@netflix.com']) {
                userSystem.register('demo@netflix.com', 'demo123', 'Demo User');
            }
        });

        // Prevent form submission on enter in landing email
        document.getElementById('landingEmail').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                document.getElementById('emailForm').dispatchEvent(new Event('submit'));
            }
        });

        // Add smooth scrolling for better UX
        function smoothScrollTo(element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        // Add touch/swipe support for mobile sliders
        let touchStartX = 0;
        let touchEndX = 0;

        document.querySelectorAll('.slider').forEach(slider => {
            slider.addEventListener('touchstart', e => {
                touchStartX = e.changedTouches[0].screenX;
            });

            slider.addEventListener('touchend', e => {
                touchEndX = e.changedTouches[0].screenX;
                handleSwipe(slider);
            });
        });

        function handleSwipe(slider) {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;
            
            if (Math.abs(diff) > swipeThreshold) {
                const scrollAmount = slider.clientWidth * 0.8;
                if (diff > 0) {
                    slider.scrollLeft += scrollAmount;
                } else {
                    slider.scrollLeft -= scrollAmount;
                }
            }
        }
        