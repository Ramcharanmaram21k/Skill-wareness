# 🔍 DEBUG AUTH PERSISTENCE

## Quick Debug Commands

### **1. Check What's in LocalStorage**

Open browser console and run:

```javascript
console.table({
  user: localStorage.getItem('user'),
  userType: localStorage.getItem('userType'),
  language: localStorage.getItem('language'),
  currentStep: localStorage.getItem('currentStep'),
  isAuthenticated: localStorage.getItem('isAuthenticated')
});
```

### **2. Force Complete Onboarding**

If stuck, run this to simulate completed onboarding:

```javascript
// Set a test user
localStorage.setItem('user', JSON.stringify({
  id: 'test_123',
  name: 'Test User',
  type: 'learner',
  language: 'english'
}));

// Set userType
localStorage.setItem('userType', 'learner');

// Set language
localStorage.setItem('language', 'english');

// Set current step to dashboard
localStorage.setItem('currentStep', 'dashboard');

// Set authenticated
localStorage.setItem('isAuthenticated', 'true');

// Reload
location.reload();
```

### **3. Clear Everything and Start Fresh**

```javascript
localStorage.clear();
location.reload();
```

### **4. Check Console Logs**

After refresh, you should see these logs in order:

```
🔍 Restoring auth state... { hasUser: true, userType: "learner", isAuthenticated: "true" }
✅ User restored: { id: "...", name: "...", type: "learner", ... }
✅ UserType restored: learner
✅ IsAuthenticated restored: true
✅ Auth restoration complete
✅ Setting isLoading to false
AppContent render: { isLoading: false, currentStep: "dashboard", userType: "learner", ... }
🔍 Validating state: { currentStep: "dashboard", hasUserType: true, hasCourse: false }
✅ State validation passed
```

If you DON'T see these logs, the restoration isn't working.

---

## Expected Flow After Fix

### **First Time (No LocalStorage)**
1. Page loads → Shows Language Selection
2. Select language → Goes to Onboarding
3. Select role (learner/facilitator/government)
4. Enter name
5. Submit → Welcome animation
6. Auto-redirect to Dashboard (3 seconds)
7. **LocalStorage is now populated**

### **After Refresh (With LocalStorage)**
1. Page loads → Shows loading spinner (100-200ms)
2. LocalStorage checked → State restored
3. Loading completes → Renders Dashboard directly
4. **NO redirect to login!** ✅

---

## If Still Redirecting to Login

### Check 1: Is userType being saved?
```javascript
// Should return "learner", "facilitator", or "government"
localStorage.getItem('userType')
```

If it returns `null` or `undefined`, the onboarding isn't saving it.

### Check 2: Is the validation firing too early?
Look for this log:
```
⚠️ No userType set on protected route, redirecting to onboarding
```

If you see this, the validation is running before userType is restored.

### Check 3: Are you completing onboarding?
Make sure you:
1. Select a role (learner/facilitator/government)
2. Enter your name
3. Click Submit
4. Wait for welcome animation
5. See dashboard

Don't just select a role and refresh - you must complete the full flow.

---

## Common Issues

### Issue: "Goes to language page on refresh"
**Cause:** No userType in localStorage  
**Fix:** Complete the onboarding flow properly

### Issue: "Brief flash of language page then dashboard"
**Cause:** State initialized to 'language' before localStorage check  
**Fix:** Already fixed - initializes from localStorage immediately

### Issue: "Loading spinner never disappears"
**Cause:** setIsLoading(false) not being called  
**Fix:** Check console for errors in restoration logic

### Issue: "UserType not being saved"
**Cause:** setUserType not being called in onboarding  
**Fix:** Already fixed - onboarding calls setUserType(type) on role selection

---

## Valid UserTypes

The app recognizes these userTypes (case-sensitive):
- `'learner'` → Shows StudentDashboard
- `'facilitator'` → Shows FacilitatorDashboard  
- `'government'` → Shows GovernmentDashboard

**Note:** NOT 'student' - it's 'learner'!

---

## Test Scenarios

### ✅ Scenario 1: Complete Fresh Start
1. Clear localStorage
2. Go through language → onboarding → submit
3. Should reach dashboard
4. Refresh
5. **Expected:** Stay on dashboard ✅

### ✅ Scenario 2: Mid-Onboarding Refresh
1. Start onboarding
2. Select role but don't submit
3. Refresh
4. **Expected:** Back to language selection (no partial state)

### ✅ Scenario 3: Navigate and Refresh
1. Complete onboarding
2. Go to All Courses page
3. Refresh
4. **Expected:** Stay on All Courses ✅

### ✅ Scenario 4: Multiple Refreshes
1. Complete onboarding
2. Refresh 5 times
3. **Expected:** Always stay on dashboard ✅

---

## Files Modified

1. **src/context/AppContext.tsx**
   - Initialize language and currentStep from localStorage in useState
   - Restore user and userType in useEffect
   - Proper validation: 'learner' (not 'student')
   
2. **src/App.tsx**
   - Added validation delay (150ms) after loading completes
   - Ensures userType restoration finishes before validation

---

## Quick Fix Script

If nothing works, paste this in console:

```javascript
// Nuclear option - sets everything manually
const fixAuth = () => {
  localStorage.setItem('user', JSON.stringify({
    id: 'debug_user',
    name: 'Debug User',
    type: 'learner',
    language: 'english'
  }));
  localStorage.setItem('userType', 'learner');
  localStorage.setItem('language', 'english');
  localStorage.setItem('currentStep', 'dashboard');
  localStorage.setItem('isAuthenticated', 'true');
  console.log('✅ Auth fixed! Reloading...');
  setTimeout(() => location.reload(), 1000);
};

fixAuth();
```

This will bypass onboarding and take you straight to dashboard.
