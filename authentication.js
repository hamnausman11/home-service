// Global State: Track mode (false = Sign In, true = Sign Up)
let isSignUpMode = false;

// ----------------------------------------------------
// 1. Modal Toggle & View Logic
// ----------------------------------------------------

// Open Modal Window
function openAuthModal() {
  const modal = document.getElementById('authModal');
  if (modal) {
    modal.classList.remove('hidden');
  }
}

// Close Modal Window & Reset Inputs
function closeAuthModal() {
  const modal = document.getElementById('authModal');
  if (modal) {
    modal.classList.add('hidden');
  }
  const form = document.getElementById('authForm');
  if (form) form.reset();
}

// Switch View Between Sign-In and Register
function toggleAuthMode() {
  isSignUpMode = !isSignUpMode;

  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const authSubmitBtn = document.getElementById('authSubmitBtn');
  const toggleAuthBtn = document.getElementById('toggleAuthBtn');
  const nameGroup = document.getElementById('nameGroup');
  const roleGroup = document.getElementById('roleGroup');

  if (isSignUpMode) {
    if (modalTitle) modalTitle.innerText = "Create Account";
    if (modalSubtitle) modalSubtitle.innerText = "Sign up to access services and manage bookings.";
    if (authSubmitBtn) authSubmitBtn.innerText = "Sign Up";
    if (toggleAuthBtn) toggleAuthBtn.innerText = "Already have an account? Sign In";
    if (nameGroup) nameGroup.classList.remove('hidden');
    if (roleGroup) roleGroup.classList.remove('hidden');
  } else {
    if (modalTitle) modalTitle.innerText = "Welcome Back";
    if (modalSubtitle) modalSubtitle.innerText = "Sign in to book and manage your services.";
    if (authSubmitBtn) authSubmitBtn.innerText = "Sign In";
    if (toggleAuthBtn) toggleAuthBtn.innerText = "Don't have an account? Sign Up";
    if (nameGroup) nameGroup.classList.add('hidden');
    if (roleGroup) roleGroup.classList.add('hidden');
  }
}

// ----------------------------------------------------
// 2. Form Submission (Sign-In & Sign-Up Logic)
// ----------------------------------------------------

function submitAuthForm(event) {
  event.preventDefault();

  const emailInput = document.getElementById('authEmail');
  const passwordInput = document.getElementById('authPassword');
  const nameInput = document.getElementById('authName');
  const submitBtn = document.getElementById('authSubmitBtn');

  if (!emailInput || !passwordInput) return;

  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const fullName = nameInput ? nameInput.value.trim() : '';

  // Check Firebase SDK Availability
  if (typeof firebase === "undefined" || !firebase.auth) {
    alert("Firebase Auth is not properly initialized! Please check your Firebase config.");
    return;
  }

  // Show Loading state on submit button
  const originalBtnText = submitBtn.innerText;
  submitBtn.disabled = true;
  submitBtn.innerText = "Processing...";

  if (isSignUpMode) {
    // --- CREATE NEW USER (SIGN-UP) ---
    firebase.auth().createUserWithEmailAndPassword(email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        
        // Update Display Name if provided
        if (fullName && user) {
          return user.updateProfile({
            displayName: fullName
          });
        }
      })
      .then(() => {
        alert("Account created successfully!");
        closeAuthModal();
      })
      .catch((error) => {
        alert("Sign Up Error: " + error.message);
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.innerText = originalBtnText;
      });

  } else {
    // --- EXISTING USER LOGIN (SIGN-IN) ---
    firebase.auth().signInWithEmailAndPassword(email, password)
      .then((userCredential) => {
        alert("Signed in successfully!");
        closeAuthModal();
      })
      .catch((error) => {
        alert("Sign In Error: " + error.message);
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.innerText = originalBtnText;
      });
  }
}

// ----------------------------------------------------
// 3. User Logout Logic
// ----------------------------------------------------

function handleLogout() {
  if (typeof firebase !== "undefined" && firebase.auth) {
    firebase.auth().signOut()
      .then(() => {
        alert("Logged out successfully!");
      })
      .catch((error) => {
        alert("Logout Error: " + error.message);
      });
  }
}

// ----------------------------------------------------
// 4. Firebase Auth State Observer (UI Realtime Sync)
// ----------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
  if (typeof firebase !== "undefined" && firebase.auth) {
    firebase.auth().onAuthStateChanged((user) => {
      const authContainer = document.getElementById('authNavContainer');
      if (!authContainer) return;

      if (user) {
        // User is Logged In - Render User Info & Logout Button
        const displayName = user.displayName || user.email.split('@')[0];
        
        authContainer.innerHTML = `
          <div class="flex items-center gap-3">
            <span class="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <i class="fa-solid fa-circle-user text-blue-600 text-sm"></i>
              Hi, ${displayName}
            </span>
            <button onclick="handleLogout()" class="bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 text-[11px] font-bold px-3 py-1.5 rounded-lg transition">
              Log Out
            </button>
          </div>
        `;
      } else {
        // User is Logged Out - Render Login/Register Trigger Button
        authContainer.innerHTML = `
          <button onclick="openAuthModal()" class="bg-[#0A2540] hover:bg-blue-900 text-white text-xs font-semibold px-4 py-2 rounded-lg transition">
            Sign In / Register
          </button>
        `;
      }
    });
  }
});

// ----------------------------------------------------
// 5. Explicit Window Scope Binding (Fixes 'not defined' errors)
// ----------------------------------------------------
window.openAuthModal = openAuthModal;
window.closeAuthModal = closeAuthModal;
window.toggleAuthMode = toggleAuthMode;
window.submitAuthForm = submitAuthForm;
window.handleLogout = handleLogout;