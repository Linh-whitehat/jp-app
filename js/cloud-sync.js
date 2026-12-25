/**
 * Cloud Sync Module - Firebase Authentication + Firestore Progress Sync
 * Exposes window.CloudSync for integration with app.js
 */
(function() {
    'use strict';

    // ===== Configuration =====
    var STORAGE_PREFIX = 'jpapp_v1_';
    var DEBOUNCE_MS = 800;

    // ===== Internal State =====
    var db = null;
    var auth = null;
    var currentUser = null;
    var saveTimerId = null;
    var isAvailable = false;

    // ===== DOM Elements =====
    var authAreaEl = null;
    var modalRootEl = null;
    var modalEl = null;

    // ===== Helpers =====
    function $(selector) {
        return document.querySelector(selector);
    }

    function $$(selector) {
        return document.querySelectorAll(selector);
    }

    function T(s, vars) {
        return (window.t ? window.t(s, vars) : s);
    }

    function parseDateDDMMYYYY(dateStr) {
        if (!dateStr || typeof dateStr !== 'string') return null;
        var parts = dateStr.split('/');
        if (parts.length !== 3) return null;
        var day = parseInt(parts[0], 10);
        var month = parseInt(parts[1], 10);
        var year = parseInt(parts[2], 10);
        if (isNaN(day) || isNaN(month) || isNaN(year)) return null;
        if (day < 1 || day > 31 || month < 1 || month > 12 || year < 1900) return null;
        return new Date(year, month - 1, day);
    }

    function deepClone(val) {
        try {
            return JSON.parse(JSON.stringify(val));
        } catch (e) {
            return val;
        }
    }

    // ===== Merge Logic =====
    function merge(localVal, remoteVal) {
        if (localVal === undefined || localVal === null) {
            return deepClone(remoteVal);
        }
        if (remoteVal === undefined || remoteVal === null) {
            return deepClone(localVal);
        }

        var localIsArr = Array.isArray(localVal);
        var remoteIsArr = Array.isArray(remoteVal);
        var localIsObj = typeof localVal === 'object' && localVal !== null && !localIsArr;
        var remoteIsObj = typeof remoteVal === 'object' && remoteVal !== null && !remoteIsArr;

        if (localIsObj && remoteIsObj &&
            ('scores' in localVal) && ('date' in localVal) &&
            ('scores' in remoteVal) && ('date' in remoteVal)) {
            var lPD = parseDateDDMMYYYY(localVal.date);
            var rPD = parseDateDDMMYYYY(remoteVal.date);
            if (lPD && rPD) return deepClone(lPD >= rPD ? localVal : remoteVal);
            if (lPD) return deepClone(localVal);
            if (rPD) return deepClone(remoteVal);
            return deepClone(localVal);
        }

        // Both arrays -> union (dedupe)
        if (localIsArr && remoteIsArr) {
            var union = {};
            localVal.forEach(function(item) {
                var key = typeof item === 'object' ? JSON.stringify(item) : String(item);
                union[key] = item;
            });
            remoteVal.forEach(function(item) {
                var key = typeof item === 'object' ? JSON.stringify(item) : String(item);
                union[key] = item;
            });
            var result = [];
            for (var k in union) {
                if (union.hasOwnProperty(k)) {
                    result.push(union[k]);
                }
            }
            return result;
        }

        // Both objects -> recursive merge
        if (localIsObj && remoteIsObj) {
            var merged = {};
            var allKeys = {};
            for (var lk in localVal) { allKeys[lk] = true; }
            for (var rk in remoteVal) { allKeys[rk] = true; }

            for (var key in allKeys) {
                if (!allKeys.hasOwnProperty(key)) continue;
                var l = localVal[key];
                var r = remoteVal[key];

                if (key === 'jpapp_v1_placement_result') {
                    // Special case: compare by date field (dd/mm/yyyy)
                    var lDate = parseDateDDMMYYYY(l && l.date);
                    var rDate = parseDateDDMMYYYY(r && r.date);
                    if (lDate && rDate) {
                        merged[key] = lDate >= rDate ? deepClone(l) : deepClone(r);
                    } else if (lDate) {
                        merged[key] = deepClone(l);
                    } else if (rDate) {
                        merged[key] = deepClone(r);
                    } else {
                        merged[key] = (l !== undefined && l !== null) ? deepClone(l) : deepClone(r);
                    }
                } else if (typeof l === 'number' && typeof r === 'number') {
                    merged[key] = Math.max(l, r);
                } else {
                    merged[key] = merge(l, r);
                }
            }
            return merged;
        }

        // Both numbers -> max
        if (typeof localVal === 'number' && typeof remoteVal === 'number') {
            return Math.max(localVal, remoteVal);
        }

        // Primitives: prefer local if defined, else remote
        return deepClone(localVal);
    }

    // ===== Firestore Operations =====
    function collectProgressObj() {
        var obj = {};
        for (var i = 0; i < localStorage.length; i++) {
            var key = localStorage.key(i);
            if (key && key.indexOf(STORAGE_PREFIX) === 0) {
                try {
                    var val = localStorage.getItem(key);
                    obj[key] = JSON.parse(val);
                } catch (e) {
                    obj[key] = val;
                }
            }
        }
        // Also include jpapp_lang if present
        try {
            var lang = localStorage.getItem('jpapp_lang');
            if (lang) {
                obj['jpapp_lang'] = JSON.parse(lang);
            }
        } catch (e) {}
        return obj;
    }

    function saveToFirestore(progressObj) {
        if (!db || !currentUser) return;
        try {
            db.collection('users').doc(currentUser.uid).set({
                data: progressObj,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            }, { merge: true });
        } catch (e) {
            console.warn('CloudSync: Firestore save error:', e);
        }
    }

    function loadFromFirestore() {
        if (!db || !currentUser) return Promise.resolve(null);
        try {
            return db.collection('users').doc(currentUser.uid).get().then(function(doc) {
                if (doc.exists) {
                    return doc.data().data || null;
                }
                return null;
            }).catch(function(e) {
                console.warn('CloudSync: Firestore load error:', e);
                return null;
            });
        } catch (e) {
            console.warn('CloudSync: Firestore load error:', e);
            return Promise.resolve(null);
        }
    }

    function syncAfterLogin() {
        if (!currentUser) return;
        var localProgress = collectProgressObj();
        loadFromFirestore().then(function(remoteData) {
            if (!remoteData) {
                // No remote data -> push local
                saveToFirestore(localProgress);
                if (window.rerenderApp) window.rerenderApp();
                return;
            }
            // Merge remote with local
            var merged = {};
            var allKeys = {};
            for (var k in localProgress) { allKeys[k] = true; }
            for (var rk in remoteData) { allKeys[rk] = true; }
            for (var key in allKeys) {
                if (!allKeys.hasOwnProperty(key)) continue;
                merged[key] = merge(localProgress[key], remoteData[key]);
            }
            // Write merged to localStorage
            for (var mk in merged) {
                if (!merged.hasOwnProperty(mk)) continue;
                try {
                    localStorage.setItem(mk, JSON.stringify(merged[mk]));
                } catch (e) {
                    console.warn('CloudSync: localStorage write error:', e);
                }
            }
            // Push merged to Firestore
            saveToFirestore(merged);
            // Refresh UI
            if (window.rerenderApp) window.rerenderApp();
        });
    }

    // ===== UI Rendering =====
    function renderAuthArea() {
        if (!authAreaEl) return;
        authAreaEl.innerHTML = '';

        if (!isAvailable) {
            // Firebase not configured
            var btn = document.createElement('button');
            btn.className = 'auth-btn';
            btn.textContent = T('Đăng nhập');
            btn.onclick = openModal;
            authAreaEl.appendChild(btn);
            return;
        }

        if (currentUser) {
            // Signed in
            var container = document.createElement('div');
            container.className = 'auth-user';
            var email = document.createElement('span');
            email.className = 'auth-email';
            email.textContent = currentUser.email || currentUser.displayName || 'User';
            var logoutBtn = document.createElement('button');
            logoutBtn.className = 'auth-btn';
            logoutBtn.textContent = T('Đăng xuất');
            logoutBtn.onclick = function() {
                auth.signOut().catch(function(e) {
                    console.warn('CloudSync: Sign out error:', e);
                });
            };
            container.appendChild(email);
            container.appendChild(logoutBtn);
            authAreaEl.appendChild(container);
        } else {
            // Signed out
            var signInBtn = document.createElement('button');
            signInBtn.className = 'auth-btn';
            signInBtn.textContent = T('Đăng nhập');
            signInBtn.onclick = openModal;
            authAreaEl.appendChild(signInBtn);
        }
    }

    function createModal() {
        if (!modalRootEl) return;
        modalRootEl.innerHTML = '';

        var overlay = document.createElement('div');
        overlay.className = 'auth-modal';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-labelledby', 'auth-modal-title');

        var card = document.createElement('div');
        card.className = 'auth-modal-card';

        // Title
        var title = document.createElement('h3');
        title.id = 'auth-modal-title';
        title.className = 'auth-modal-title';
        title.textContent = T('Đăng nhập để đồng bộ tiến độ');
        card.appendChild(title);

        // Close button
        var closeBtn = document.createElement('button');
        closeBtn.className = 'auth-close';
        closeBtn.innerHTML = '&times;';
        closeBtn.setAttribute('aria-label', T('Đóng'));
        closeBtn.onclick = closeModal;
        card.appendChild(closeBtn);

        if (!isAvailable) {
            var cfgMsg = document.createElement('p');
            cfgMsg.className = 'auth-error';
            cfgMsg.textContent = T('Chưa cấu hình Firebase. Hãy dán config vào js/firebase-config.js.');
            card.appendChild(cfgMsg);
            overlay.appendChild(card);
            modalRootEl.appendChild(overlay);
            modalEl = overlay;
            overlay.addEventListener('click', function(e) {
                if (e.target === overlay) closeModal();
            });
            return;
        }

        // Tabs (Google vs Email)
        var tabs = document.createElement('div');
        tabs.className = 'auth-tabs';
        
        var googleBtn = document.createElement('button');
        googleBtn.className = 'auth-tab-btn active';
        googleBtn.textContent = T('Google');
        googleBtn.onclick = function() {
            tabs.querySelectorAll('.auth-tab-btn').forEach(function(b) { b.classList.remove('active'); });
            googleBtn.classList.add('active');
            $('#auth-google-panel').style.display = 'block';
            $('#auth-email-panel').style.display = 'none';
            showError('');
        };
        
        var emailBtn = document.createElement('button');
        emailBtn.className = 'auth-tab-btn';
        emailBtn.textContent = T('Email');
        emailBtn.onclick = function() {
            tabs.querySelectorAll('.auth-tab-btn').forEach(function(b) { b.classList.remove('active'); });
            emailBtn.classList.add('active');
            $('#auth-google-panel').style.display = 'none';
            $('#auth-email-panel').style.display = 'block';
            showError('');
        };

        tabs.appendChild(googleBtn);
        tabs.appendChild(emailBtn);
        card.appendChild(tabs);

        // Google panel
        var googlePanel = document.createElement('div');
        googlePanel.id = 'auth-google-panel';
        googlePanel.className = 'auth-panel';
        var googleActionBtn = document.createElement('button');
        googleActionBtn.className = 'auth-action-btn';
        googleActionBtn.textContent = T('Đăng nhập bằng Google');
        googleActionBtn.onclick = handleGoogleSignIn;
        googlePanel.appendChild(googleActionBtn);
        card.appendChild(googlePanel);

        // Divider
        var divider = document.createElement('div');
        divider.className = 'auth-divider';
        divider.textContent = T('hoặc');
        card.appendChild(divider);

        // Email panel
        var emailPanel = document.createElement('div');
        emailPanel.id = 'auth-email-panel';
        emailPanel.className = 'auth-panel';
        emailPanel.style.display = 'none';

        var emailField = document.createElement('div');
        emailField.className = 'auth-field';
        var emailLabel = document.createElement('label');
        emailLabel.setAttribute('for', 'auth-email-input');
        emailLabel.textContent = T('Email');
        var emailInput = document.createElement('input');
        emailInput.id = 'auth-email-input';
        emailInput.type = 'email';
        emailInput.placeholder = 'your@email.com';
        emailInput.required = true;
        emailField.appendChild(emailLabel);
        emailField.appendChild(emailInput);
        emailPanel.appendChild(emailField);

        var passField = document.createElement('div');
        passField.className = 'auth-field';
        var passLabel = document.createElement('label');
        passLabel.setAttribute('for', 'auth-pass-input');
        passLabel.textContent = T('Mật khẩu');
        var passInput = document.createElement('input');
        passInput.id = 'auth-pass-input';
        passInput.type = 'password';
        passInput.placeholder = T('Nhập mật khẩu');
        passInput.required = true;
        passInput.minLength = 6;
        passField.appendChild(passLabel);
        passField.appendChild(passInput);
        emailPanel.appendChild(passField);

        var emailError = document.createElement('div');
        emailError.id = 'auth-error';
        emailError.className = 'auth-error';

        var emailActions = document.createElement('div');
        emailActions.className = 'auth-actions';
        
        var signInBtn = document.createElement('button');
        signInBtn.className = 'auth-action-btn';
        signInBtn.textContent = T('Đăng nhập');
        signInBtn.onclick = handleEmailSignIn;
        
        var signUpBtn = document.createElement('button');
        signUpBtn.className = 'auth-action-btn auth-action-btn-secondary';
        signUpBtn.textContent = T('Đăng ký');
        signUpBtn.onclick = handleEmailSignUp;
        
        emailActions.appendChild(signInBtn);
        emailActions.appendChild(signUpBtn);
        emailPanel.appendChild(emailActions);
        card.appendChild(emailPanel);
        card.appendChild(emailError);

        overlay.appendChild(card);
        modalRootEl.appendChild(overlay);
        modalEl = overlay;

        // Backdrop click to close
        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) {
                closeModal();
            }
        });

        // Esc to close
        document.addEventListener('keydown', function escHandler(e) {
            if (e.key === 'Escape' && modalEl && modalEl.parentNode) {
                closeModal();
                document.removeEventListener('keydown', escHandler);
            }
        });
    }

    function openModal() {
        if (!modalEl) createModal();
        if (modalEl) {
            modalEl.style.display = 'flex';
            setTimeout(function() {
                modalEl.classList.add('auth-modal-visible');
            }, 10);
        }
    }

    function closeModal() {
        if (!modalEl) return;
        modalEl.classList.remove('auth-modal-visible');
        setTimeout(function() {
            modalEl.style.display = 'none';
        }, 200);
        // Clear errors
        var err = $('#auth-error') || $('#auth-email-error');
        if (err) err.textContent = '';
    }

    function showError(msg) {
        var err = $('#auth-error') || $('#auth-email-error');
        if (err) err.textContent = msg;
    }

    function mapFirebaseError(code) {
        var messages = {
            'auth/email-already-in-use': T('Email này đã được đăng ký.'),
            'auth/invalid-email': T('Email không hợp lệ.'),
            'auth/operation-not-allowed': T('Đăng nhập bằng email/mật khẩu chưa được bật.'),
            'auth/weak-password': T('Mật khẩu quá yếu. Tối thiểu 6 ký tự.'),
            'auth/user-disabled': T('Tài khoản này đã bị vô hiệu hóa.'),
            'auth/user-not-found': T('Không tìm thấy tài khoản với email này.'),
            'auth/wrong-password': T('Mật khẩu không đúng.'),
            'auth/popup-closed-by-user': T('Cửa sổ đăng nhập đã bị đóng.'),
            'auth/network-request-failed': T('Lỗi kết nối mạng. Vui lòng kiểm tra lại.'),
            'auth/too-many-requests': T('Quá nhiều lần thử. Vui lòng chờ một chút.'),
            'auth/unauthorized-domain': T('Tên miền này chưa được phép đăng nhập. Hãy thêm linh-whitehat.github.io vào Authorized domains trong Firebase.'),
            'auth/popup-blocked': T('Trình duyệt đã chặn cửa sổ đăng nhập. Hãy cho phép popup hoặc thử lại.'),
            'auth/operation-not-supported-in-this-environment': T('Trình duyệt không hỗ trợ đăng nhập kiểu này. Hãy mở web bằng HTTPS (GitHub Pages).'),
            'auth/account-exists-with-different-credential': T('Email này đã đăng ký bằng phương thức khác. Hãy dùng phương thức đó để đăng nhập.')
        };
        return messages[code] || T('Có lỗi xảy ra. Vui lòng thử lại.');
    }

    // ===== Auth Handlers =====
    function handleGoogleSignIn() {
        if (!auth) return;
        showError('');
        var provider = new firebase.auth.GoogleAuthProvider();
        auth.signInWithPopup(provider).then(function(result) {
            currentUser = result.user;
            closeModal();
            syncAfterLogin();
        }).catch(function(error) {
            var code = error && error.code;
            if (code === 'auth/popup-blocked') {
                try {
                    auth.signInWithRedirect(provider);
                    return;
                } catch (e) {
                }
            }
            showError(mapFirebaseError(code));
        });
    }

    function handleEmailSignIn() {
        if (!auth) return;
        showError('');
        var email = $('#auth-email-input').value.trim();
        var password = $('#auth-pass-input').value;
        if (!email || !password) {
            showError(T('Vui lòng nhập email và mật khẩu.'));
            return;
        }
        auth.signInWithEmailAndPassword(email, password).then(function(result) {
            currentUser = result.user;
            closeModal();
            syncAfterLogin();
        }).catch(function(error) {
            showError(mapFirebaseError(error.code));
        });
    }

    function handleEmailSignUp() {
        if (!auth) return;
        showError('');
        var email = $('#auth-email-input').value.trim();
        var password = $('#auth-pass-input').value;
        if (!email || !password) {
            showError(T('Vui lòng nhập email và mật khẩu.'));
            return;
        }
        if (password.length < 6) {
            showError(T('Mật khẩu phải có ít nhất 6 ký tự.'));
            return;
        }
        auth.createUserWithEmailAndPassword(email, password).then(function(result) {
            currentUser = result.user;
            closeModal();
            syncAfterLogin();
        }).catch(function(error) {
            showError(mapFirebaseError(error.code));
        });
    }

    // ===== Public API =====
    function refresh() {
        authAreaEl = $('#auth-area');
        modalRootEl = $('#auth-modal-root');
        modalEl = null;
        if (modalRootEl) modalRootEl.innerHTML = '';
        renderAuthArea();
    }

    function onLocalSave(key) {
        if (!isAvailable || !currentUser) return;
        if (saveTimerId) clearTimeout(saveTimerId);
        saveTimerId = setTimeout(function() {
            var progressObj = collectProgressObj();
            saveToFirestore(progressObj);
        }, DEBOUNCE_MS);
    }

    function getUser() {
        return currentUser;
    }

    // ===== Initialization =====
    function init() {
        authAreaEl = $('#auth-area');
        modalRootEl = $('#auth-modal-root');

        // Check Firebase SDK availability
        var hasSDK = typeof firebase !== 'undefined' && firebase.initializeApp;
        var hasCfg = window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey && window.FIREBASE_CONFIG.projectId;

        if (!hasSDK || !hasCfg) {
            isAvailable = false;
            renderAuthArea();
            return;
        }

        // Initialize Firebase
        try {
            if (!firebase.apps.length) {
                firebase.initializeApp(window.FIREBASE_CONFIG);
            }
            auth = firebase.auth();
            db = firebase.firestore();
            isAvailable = true;

            // Auth state listener
            auth.onAuthStateChanged(function(user) {
                currentUser = user;
                renderAuthArea();
                if (user) {
                    syncAfterLogin();
                }
            });
        } catch (e) {
            console.warn('CloudSync: Firebase init error:', e);
            isAvailable = false;
        }

        renderAuthArea();
    }

    // Expose global API
    window.CloudSync = {
        get available() { return isAvailable; },
        onLocalSave: onLocalSave,
        merge: merge,
        getUser: getUser,
        refresh: refresh
    };

    // Auto-init on DOMContentLoaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
