/* ============================================================
   Compressed Air Selection Tool — CATE Aftermarket
   script.js
   (مع إضافة عمود m³/min في جدول Lookup)
   ============================================================ */

/* ===== Password / lock screen logic ===== */
        // ===== كلمة المرور المطلوبة =====
        const SECRET_PASSWORD = "cate3-2026";

        function verifyPassword() {
            const input = document.getElementById('passwordInput');
            const error = document.getElementById('lockError');
            if (input.value === SECRET_PASSWORD) {
                document.getElementById('lockScreen').classList.add('hidden');
                document.getElementById('appContent').classList.add('visible');
                sessionStorage.setItem('unlocked', 'true');
            } else {
                error.innerText = '❌ Incorrect password, please try again.';
                input.value = '';
                input.focus();
            }
        }
        /* ===== Password Visibility Toggle ===== */
function togglePasswordVisibility() {
    const input = document.getElementById('passwordInput');
    const eyeIcon = document.getElementById('eyeIcon');
    
    if (input.type === 'password') {
        input.type = 'text';
        eyeIcon.innerHTML = `
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
            <line x1="1" y1="1" x2="23" y2="23"></line>
        `;
    } else {
        input.type = 'password';
        eyeIcon.innerHTML = `
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
        `;
    }
    input.focus();
}

        window.addEventListener('load', function() {
            if (sessionStorage.getItem('unlocked') === 'true') {
                document.getElementById('lockScreen').classList.add('hidden');
                document.getElementById('appContent').classList.add('visible');
            }
            document.getElementById('passwordInput').addEventListener('keypress', function(e) {
                if (e.key === 'Enter') verifyPassword();
            });
        });

/* ===== Main application script ===== */
        // ============================================================
        // 1. COMPRESSOR DATA
        // ============================================================
        const FIXED_DATA = [
            { "type": "GA11+", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 35.8, "kw": 11.0, "weight_kg": 410,
                "family": "oil-injected" },
            { "type": "GA11+", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 33.8, "kw": 11.0, "weight_kg": 410,
                "family": "oil-injected" },
            { "type": "GA11+", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 30.3, "kw": 11.0, "weight_kg": 410,
                "family": "oil-injected" },
            { "type": "GA11+", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 25.2, "kw": 11.0, "weight_kg": 410,
                "family": "oil-injected" },
            { "type": "GA15+", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 46.9, "kw": 15.0, "weight_kg": 420,
                "family": "oil-injected" },
            { "type": "GA15+", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 43.8, "kw": 15.0, "weight_kg": 420,
                "family": "oil-injected" },
            { "type": "GA15+", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 39.8, "kw": 15.0, "weight_kg": 420,
                "family": "oil-injected" },
            { "type": "GA15+", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 32.8, "kw": 15.0, "weight_kg": 420,
                "family": "oil-injected" },
            { "type": "GA18+", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 58.1, "kw": 18.5, "weight_kg": 440,
                "family": "oil-injected" },
            { "type": "GA18+", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 54.3, "kw": 18.5, "weight_kg": 440,
                "family": "oil-injected" },
            { "type": "GA18+", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 48.7, "kw": 18.5, "weight_kg": 440,
                "family": "oil-injected" },
            { "type": "GA18+", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 41.1, "kw": 18.5, "weight_kg": 440,
                "family": "oil-injected" },
            { "type": "GA22+", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 68.2, "kw": 22.0, "weight_kg": 455,
                "family": "oil-injected" },
            { "type": "GA22+", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 64.5, "kw": 22.0, "weight_kg": 455,
                "family": "oil-injected" },
            { "type": "GA22+", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 58.1, "kw": 22.0, "weight_kg": 455,
                "family": "oil-injected" },
            { "type": "GA22+", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 50.7, "kw": 22.0, "weight_kg": 455,
                "family": "oil-injected" },
            { "type": "GA26+", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 79.8, "kw": 26.0, "weight_kg": 525,
                "family": "oil-injected" },
            { "type": "GA26+", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 76.2, "kw": 26.0, "weight_kg": 525,
                "family": "oil-injected" },
            { "type": "GA26+", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 69.3, "kw": 26.0, "weight_kg": 525,
                "family": "oil-injected" },
            { "type": "GA26+", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 60.1, "kw": 26.0, "weight_kg": 525,
                "family": "oil-injected" },
            { "type": "GA30", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 90.0, "kw": 30.0, "weight_kg": 540,
                "family": "oil-injected" },
            { "type": "GA30", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 86.4, "kw": 30.0, "weight_kg": 540,
                "family": "oil-injected" },
            { "type": "GA30", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 79.8, "kw": 30.0, "weight_kg": 540,
                "family": "oil-injected" },
            { "type": "GA30", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 68.7, "kw": 30.0, "weight_kg": 540,
                "family": "oil-injected" },
            { "type": "GA30+", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 99.0, "kw": 30.0, "weight_kg": 817,
                "family": "oil-injected" },
            { "type": "GA30+", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 90.5, "kw": 30.0, "weight_kg": 817,
                "family": "oil-injected" },
            { "type": "GA30+", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 82.0, "kw": 30.0, "weight_kg": 817,
                "family": "oil-injected" },
            { "type": "GA30+", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 71.0, "kw": 30.0, "weight_kg": 817,
                "family": "oil-injected" },
            { "type": "GA37", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 115.0, "kw": 37.0, "weight_kg": 905,
                "family": "oil-injected" },
            { "type": "GA37", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 106.0, "kw": 37.0, "weight_kg": 905,
                "family": "oil-injected" },
            { "type": "GA37", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 100.0, "kw": 37.0, "weight_kg": 905,
                "family": "oil-injected" },
            { "type": "GA37", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 81.0, "kw": 37.0, "weight_kg": 905,
                "family": "oil-injected" },
            { "type": "GA37+", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 122.0, "kw": 37.0, "weight_kg": 902,
                "family": "oil-injected" },
            { "type": "GA37+", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 118.0, "kw": 37.0, "weight_kg": 902,
                "family": "oil-injected" },
            { "type": "GA37+", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 102.0, "kw": 37.0, "weight_kg": 902,
                "family": "oil-injected" },
            { "type": "GA37+", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 85.0, "kw": 37.0, "weight_kg": 902,
                "family": "oil-injected" },
            { "type": "GA45", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 137.0, "kw": 45.0, "weight_kg": 894,
                "family": "oil-injected" },
            { "type": "GA45", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 127.0, "kw": 45.0, "weight_kg": 894,
                "family": "oil-injected" },
            { "type": "GA45", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 117.0, "kw": 45.0, "weight_kg": 894,
                "family": "oil-injected" },
            { "type": "GA45", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 102.0, "kw": 45.0, "weight_kg": 894,
                "family": "oil-injected" },
            { "type": "GA45+", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 149.0, "kw": 45.0, "weight_kg": 970,
                "family": "oil-injected" },
            { "type": "GA45+", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 139.0, "kw": 45.0, "weight_kg": 970,
                "family": "oil-injected" },
            { "type": "GA45+", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 128.0, "kw": 45.0, "weight_kg": 970,
                "family": "oil-injected" },
            { "type": "GA45+", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 106.0, "kw": 45.0, "weight_kg": 970,
                "family": "oil-injected" },
            { "type": "GA55", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 169.0, "kw": 55.0, "weight_kg": 1229,
                "family": "oil-injected" },
            { "type": "GA55", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 159.0, "kw": 55.0, "weight_kg": 1229,
                "family": "oil-injected" },
            { "type": "GA55", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 148.0, "kw": 55.0, "weight_kg": 1229,
                "family": "oil-injected" },
            { "type": "GA55", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 126.0, "kw": 55.0, "weight_kg": 1229,
                "family": "oil-injected" },
            { "type": "GA55+", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 184.0, "kw": 55.0, "weight_kg": 1358,
                "family": "oil-injected" },
            { "type": "GA55+", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 174.0, "kw": 55.0, "weight_kg": 1358,
                "family": "oil-injected" },
            { "type": "GA55+", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 156.0, "kw": 55.0, "weight_kg": 1358,
                "family": "oil-injected" },
            { "type": "GA75", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 226.0, "kw": 75.0, "weight_kg": 1259,
                "family": "oil-injected" },
            { "type": "GA75", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 209.0, "kw": 75.0, "weight_kg": 1259,
                "family": "oil-injected" },
            { "type": "GA75", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 189.0, "kw": 75.0, "weight_kg": 1259,
                "family": "oil-injected" },
            { "type": "GA75", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 162.0, "kw": 75.0, "weight_kg": 1259,
                "family": "oil-injected" },
            { "type": "GA75+", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 248.0, "kw": 75.0, "weight_kg": 1413,
                "family": "oil-injected" },
            { "type": "GA75+", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 235.0, "kw": 75.0, "weight_kg": 1413,
                "family": "oil-injected" },
            { "type": "GA75+", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 210.0, "kw": 75.0, "weight_kg": 1413,
                "family": "oil-injected" },
            { "type": "GA75+", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 177.0, "kw": 75.0, "weight_kg": 1413,
                "family": "oil-injected" },
            { "type": "GA90", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 281.0, "kw": 90.0, "weight_kg": 1425,
                "family": "oil-injected" },
            { "type": "GA90", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 275.0, "kw": 90.0, "weight_kg": 1425,
                "family": "oil-injected" },
            { "type": "GA90", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 250.0, "kw": 90.0, "weight_kg": 1425,
                "family": "oil-injected" },
            { "type": "GA90", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 216.0, "kw": 90.0, "weight_kg": 1425,
                "family": "oil-injected" },
            { "type": "GA90+ (Plus)", "category": "fixed", "pressure_bar": 5.5, "fad_ls": 330.0, "kw": 90.0,
                "weight_kg": 2917, "family": "oil-injected" },
            { "type": "GA90+ (Plus)", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 292.0, "kw": 90.0,
                "weight_kg": 2917, "family": "oil-injected" },
            { "type": "GA90+ (Plus)", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 274.0, "kw": 90.0,
                "weight_kg": 2897, "family": "oil-injected" },
            { "type": "GA90+ (Plus)", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 244.0, "kw": 90.0,
                "weight_kg": 2709, "family": "oil-injected" },
            { "type": "GA90+ (Plus)", "category": "fixed", "pressure_bar": 14.0, "fad_ls": 196.0, "kw": 90.0,
                "weight_kg": 2709, "family": "oil-injected" },
            { "type": "GA110", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 342.0, "kw": 110.0, "weight_kg": 2779,
                "family": "oil-injected" },
            { "type": "GA110", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 324.0, "kw": 110.0, "weight_kg": 2779,
                "family": "oil-injected" },
            { "type": "GA110", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 297.0, "kw": 110.0, "weight_kg": 2759,
                "family": "oil-injected" },
            { "type": "GA110+ (Plus)", "category": "fixed", "pressure_bar": 5.5, "fad_ls": 401.0, "kw": 110.0,
                "weight_kg": 2967, "family": "oil-injected" },
            { "type": "GA110+ (Plus)", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 356.0, "kw": 110.0,
                "weight_kg": 2967, "family": "oil-injected" },
            { "type": "GA110+ (Plus)", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 337.0, "kw": 110.0,
                "weight_kg": 2967, "family": "oil-injected" },
            { "type": "GA110+ (Plus)", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 306.0, "kw": 110.0,
                "weight_kg": 2947, "family": "oil-injected" },
            { "type": "GA110+ (Plus)", "category": "fixed", "pressure_bar": 14.0, "fad_ls": 245.0, "kw": 110.0,
                "weight_kg": 2759, "family": "oil-injected" },
            { "type": "GA132", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 405.0, "kw": 132.0, "weight_kg": 3134,
                "family": "oil-injected" },
            { "type": "GA132", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 385.0, "kw": 132.0, "weight_kg": 3134,
                "family": "oil-injected" },
            { "type": "GA132", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 356.0, "kw": 132.0, "weight_kg": 3114,
                "family": "oil-injected" },
            { "type": "GA132+ (Plus)", "category": "fixed", "pressure_bar": 5.5, "fad_ls": 471.0, "kw": 132.0,
                "weight_kg": 3271, "family": "oil-injected" },
            { "type": "GA132+ (Plus)", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 424.0, "kw": 132.0,
                "weight_kg": 3251, "family": "oil-injected" },
            { "type": "GA132+ (Plus)", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 401.0, "kw": 132.0,
                "weight_kg": 3237, "family": "oil-injected" },
            { "type": "GA132+ (Plus)", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 368.0, "kw": 132.0,
                "weight_kg": 3237, "family": "oil-injected" },
            { "type": "GA132+ (Plus)", "category": "fixed", "pressure_bar": 14.0, "fad_ls": 295.0, "kw": 132.0,
                "weight_kg": 3049, "family": "oil-injected" },
            { "type": "GA160", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 505.0, "kw": 160.0, "weight_kg": 3361,
                "family": "oil-injected" },
            { "type": "GA160", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 480.0, "kw": 160.0, "weight_kg": 3341,
                "family": "oil-injected" },
            { "type": "GA160", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 443.0, "kw": 160.0, "weight_kg": 3341,
                "family": "oil-injected" },
            { "type": "GA160+ (Plus)", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 443.0, "kw": 160.0,
                "weight_kg": 3327, "family": "oil-injected" },
            { "type": "GA160+ (Plus)", "category": "fixed", "pressure_bar": 14.0, "fad_ls": 362.0, "kw": 160.0,
                "weight_kg": 3327, "family": "oil-injected" },
            { "type": "GA160plus", "category": "fixed", "pressure_bar": 5.5, "fad_ls": 621.0, "kw": 160.0,
                "weight_kg": 4213, "family": "oil-injected" },
            { "type": "GA160plus", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 538.0, "kw": 160.0,
                "weight_kg": 4213, "family": "oil-injected" },
            { "type": "GA160plus", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 498.0, "kw": 160.0,
                "weight_kg": 4213, "family": "oil-injected" },
            { "type": "GA160plus", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 448.0, "kw": 160.0,
                "weight_kg": 4213, "family": "oil-injected" },
            { "type": "GA200", "category": "fixed", "pressure_bar": 5.5, "fad_ls": 748.0, "kw": 200.0, "weight_kg": 4662,
                "family": "oil-injected" },
            { "type": "GA200", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 674.0, "kw": 200.0, "weight_kg": 4478,
                "family": "oil-injected" },
            { "type": "GA200", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 632.0, "kw": 200.0, "weight_kg": 4500,
                "family": "oil-injected" },
            { "type": "GA200", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 572.0, "kw": 200.0, "weight_kg": 4465,
                "family": "oil-injected" },
            { "type": "GA200", "category": "fixed", "pressure_bar": 14.0, "fad_ls": 440.0, "kw": 200.0, "weight_kg": 4450,
                "family": "oil-injected" },
            { "type": "GA250", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 833.0, "kw": 250.0, "weight_kg": 5145,
                "family": "oil-injected" },
            { "type": "GA250", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 773.0, "kw": 250.0, "weight_kg": 5145,
                "family": "oil-injected" },
            { "type": "GA250", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 709.0, "kw": 250.0, "weight_kg": 4682,
                "family": "oil-injected" },
            { "type": "GA250", "category": "fixed", "pressure_bar": 14.0, "fad_ls": 575.0, "kw": 250.0, "weight_kg": 5133,
                "family": "oil-injected" },
            { "type": "GA315", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 1000.0, "kw": 315.0, "weight_kg": 5560,
                "family": "oil-injected" },
            { "type": "GA315", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 955.0, "kw": 315.0, "weight_kg": 5560,
                "family": "oil-injected" },
            { "type": "GA315", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 891.0, "kw": 315.0, "weight_kg": 5133,
                "family": "oil-injected" },
            { "type": "GA315", "category": "fixed", "pressure_bar": 14.0, "fad_ls": 745.0, "kw": 315.0, "weight_kg": 5133,
                "family": "oil-injected" },
            { "type": "GA355", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 1050.0, "kw": 355.0, "weight_kg": 7760,
                "family": "oil-injected" },
            { "type": "GA355", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 969.0, "kw": 355.0, "weight_kg": 7760,
                "family": "oil-injected" },
            { "type": "GA355", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 890.0, "kw": 355.0, "weight_kg": 7760,
                "family": "oil-injected" },
            { "type": "GA355", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 731.0, "kw": 355.0, "weight_kg": 7760,
                "family": "oil-injected" },
            { "type": "GA400", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 1175.0, "kw": 400.0, "weight_kg": 8360,
                "family": "oil-injected" },
            { "type": "GA400", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 1109.0, "kw": 400.0, "weight_kg": 8360,
                "family": "oil-injected" },
            { "type": "GA400", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 1011.0, "kw": 400.0, "weight_kg": 8360,
                "family": "oil-injected" },
            { "type": "GA400", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 844.0, "kw": 400.0, "weight_kg": 8360,
                "family": "oil-injected" },
            { "type": "GA450", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 1298.0, "kw": 450.0, "weight_kg": 8360,
                "family": "oil-injected" },
            { "type": "GA450", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 1240.0, "kw": 450.0, "weight_kg": 8360,
                "family": "oil-injected" },
            { "type": "GA450", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 1144.0, "kw": 450.0, "weight_kg": 8360,
                "family": "oil-injected" },
            { "type": "GA450", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 960.0, "kw": 450.0, "weight_kg": 8360,
                "family": "oil-injected" },
            { "type": "GA500", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 1410.0, "kw": 500.0, "weight_kg": 7960,
                "family": "oil-injected" },
            { "type": "GA500", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 1347.0, "kw": 500.0, "weight_kg": 7960,
                "family": "oil-injected" },
            { "type": "GA500", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 1257.0, "kw": 500.0, "weight_kg": 7960,
                "family": "oil-injected" },
            { "type": "GA500", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 1068.0, "kw": 500.0, "weight_kg": 7960,
                "family": "oil-injected" },
            { "type": "GX2 EP", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 4.0, "kw": 2.2, "weight_kg": 165,
                "family": "oil-injected" },
            { "type": "GX3 EP", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 5.3, "kw": 3.0, "weight_kg": 165,
                "family": "oil-injected" },
            { "type": "GX4 EP", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 7.8, "kw": 4.0, "weight_kg": 165,
                "family": "oil-injected" },
            { "type": "GX5 EP", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 10.0, "kw": 5.5, "weight_kg": 214,
                "family": "oil-injected" },
            { "type": "GX7 EP", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 14.0, "kw": 7.5, "weight_kg": 245,
                "family": "oil-injected" },
            { "type": "GX7 EL", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 19.6, "kw": 7.5, "weight_kg": 245,
                "family": "oil-injected" },
            { "type": "GX7 EL", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 16.1, "kw": 7.5, "weight_kg": 245,
                "family": "oil-injected" },
            { "type": "GX7 EL", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 12.9, "kw": 7.5, "weight_kg": 245,
                "family": "oil-injected" },
            { "type": "GX11 EL", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 27.0, "kw": 11.0, "weight_kg": 257,
                "family": "oil-injected" },
            { "type": "GX11 EL", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 23.3, "kw": 11.0, "weight_kg": 257,
                "family": "oil-injected" },
            { "type": "GX11 EL", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 19.0, "kw": 11.0, "weight_kg": 257,
                "family": "oil-injected" },
            { "type": "GA5", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 15.0, "kw": 5.5, "weight_kg": 257,
                "family": "oil-injected" },
            { "type": "GA5", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 13.2, "kw": 5.5, "weight_kg": 257,
                "family": "oil-injected" },
            { "type": "GA5", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 11.7, "kw": 5.5, "weight_kg": 257,
                "family": "oil-injected" },
            { "type": "GA5", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 8.4, "kw": 5.5, "weight_kg": 257,
                "family": "oil-injected" },
            { "type": "GA7", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 21.0, "kw": 7.5, "weight_kg": 270,
                "family": "oil-injected" },
            { "type": "GA7", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 21.8, "kw": 7.5, "weight_kg": 270,
                "family": "oil-injected" },
            { "type": "GA7", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 17.2, "kw": 7.5, "weight_kg": 270,
                "family": "oil-injected" },
            { "type": "GA7", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 14.2, "kw": 7.5, "weight_kg": 270,
                "family": "oil-injected" },
            { "type": "GA11", "category": "fixed", "pressure_bar": 7.5, "fad_ls": 30.7, "kw": 11.0, "weight_kg": 293,
                "family": "oil-injected" },
            { "type": "GA11", "category": "fixed", "pressure_bar": 8.5, "fad_ls": 28.3, "kw": 11.0, "weight_kg": 293,
                "family": "oil-injected" },
            { "type": "GA11", "category": "fixed", "pressure_bar": 10.0, "fad_ls": 26.0, "kw": 11.0, "weight_kg": 293,
                "family": "oil-injected" },
            { "type": "GA11", "category": "fixed", "pressure_bar": 13.0, "fad_ls": 22.0, "kw": 11.0, "weight_kg": 293,
                "family": "oil-injected" },
            { "type": "ZT15", "category": "oilfree", "pressure_bar": 7.5, "fad_ls": 37.6, "kw": 15.0, "weight_kg": 1060,
                "family": "oil-free" },
            { "type": "ZT15", "category": "oilfree", "pressure_bar": 8.6, "fad_ls": 34.9, "kw": 15.0, "weight_kg": 1060,
                "family": "oil-free" },
            { "type": "ZT15", "category": "oilfree", "pressure_bar": 10.0, "fad_ls": 29.9, "kw": 15.0, "weight_kg": 1060,
                "family": "oil-free" },
            { "type": "ZT18", "category": "oilfree", "pressure_bar": 7.5, "fad_ls": 48.0, "kw": 18.0, "weight_kg": 1080,
                "family": "oil-free" },
            { "type": "ZT18", "category": "oilfree", "pressure_bar": 8.6, "fad_ls": 45.7, "kw": 18.0, "weight_kg": 1080,
                "family": "oil-free" },
            { "type": "ZT18", "category": "oilfree", "pressure_bar": 10.0, "fad_ls": 37.2, "kw": 18.0, "weight_kg": 1080,
                "family": "oil-free" },
            { "type": "ZT22", "category": "oilfree", "pressure_bar": 7.5, "fad_ls": 59.0, "kw": 22.0, "weight_kg": 1086,
                "family": "oil-free" },
            { "type": "ZT22", "category": "oilfree", "pressure_bar": 8.6, "fad_ls": 53.2, "kw": 22.0, "weight_kg": 1086,
                "family": "oil-free" },
            { "type": "ZT22", "category": "oilfree", "pressure_bar": 10.0, "fad_ls": 45.0, "kw": 22.0, "weight_kg": 1086,
                "family": "oil-free" },
            { "type": "ZR30", "category": "oilfree", "pressure_bar": 7.5, "fad_ls": 78.7, "kw": 30.0, "weight_kg": 1432,
                "family": "oil-free" },
            { "type": "ZR30", "category": "oilfree", "pressure_bar": 8.6, "fad_ls": 73.7, "kw": 30.0, "weight_kg": 1432,
                "family": "oil-free" },
            { "type": "ZR37", "category": "oilfree", "pressure_bar": 7.5, "fad_ls": 96.5, "kw": 37.0, "weight_kg": 1432,
                "family": "oil-free" },
            { "type": "ZR37", "category": "oilfree", "pressure_bar": 8.6, "fad_ls": 92.1, "kw": 37.0, "weight_kg": 1432,
                "family": "oil-free" },
            { "type": "ZR45", "category": "oilfree", "pressure_bar": 7.5, "fad_ls": 114.4, "kw": 45.0, "weight_kg": 1432,
                "family": "oil-free" },
            { "type": "ZR45", "category": "oilfree", "pressure_bar": 8.6, "fad_ls": 108.9, "kw": 45.0, "weight_kg": 1432,
                "family": "oil-free" },
            { "type": "AQ30", "category": "oilfree", "pressure_bar": 7.5, "fad_ls": 84.9, "kw": 30.0, "weight_kg": 1226,
                "family": "oil-free" },
            { "type": "AQ30", "category": "oilfree", "pressure_bar": 10.0, "fad_ls": 68.3, "kw": 30.0, "weight_kg": 1226,
                "family": "oil-free" },
            { "type": "AQ30", "category": "oilfree", "pressure_bar": 13.0, "fad_ls": 53.0, "kw": 30.0, "weight_kg": 1226,
                "family": "oil-free" },
            { "type": "AQ37", "category": "oilfree", "pressure_bar": 7.5, "fad_ls": 102.0, "kw": 37.0, "weight_kg": 1298,
                "family": "oil-free" },
            { "type": "AQ37", "category": "oilfree", "pressure_bar": 10.0, "fad_ls": 86.4, "kw": 37.0, "weight_kg": 1298,
                "family": "oil-free" },
            { "type": "AQ37", "category": "oilfree", "pressure_bar": 13.0, "fad_ls": 69.2, "kw": 37.0, "weight_kg": 1298,
                "family": "oil-free" },
            { "type": "AQ45", "category": "oilfree", "pressure_bar": 7.5, "fad_ls": 121.4, "kw": 45.0, "weight_kg": 1321,
                "family": "oil-free" },
            { "type": "AQ45", "category": "oilfree", "pressure_bar": 10.0, "fad_ls": 98.1, "kw": 45.0, "weight_kg": 1321,
                "family": "oil-free" },
            { "type": "AQ45", "category": "oilfree", "pressure_bar": 13.0, "fad_ls": 82.2, "kw": 45.0, "weight_kg": 1321,
                "family": "oil-free" },
            { "type": "AQ55", "category": "oilfree", "pressure_bar": 7.5, "fad_ls": 139.1, "kw": 55.0, "weight_kg": 1378,
                "family": "oil-free" },
            { "type": "AQ55", "category": "oilfree", "pressure_bar": 10.0, "fad_ls": 118.1, "kw": 55.0, "weight_kg": 1378,
                "family": "oil-free" },
            { "type": "AQ55", "category": "oilfree", "pressure_bar": 13.0, "fad_ls": 98.4, "kw": 55.0, "weight_kg": 1378,
                "family": "oil-free" },
            { "type": "SF1", "category": "oilfree", "pressure_bar": 8.0, "fad_ls": 2.7, "kw": 1.5, "weight_kg": 97,
                "family": "oil-free" },
            { "type": "SF2", "category": "oilfree", "pressure_bar": 8.0, "fad_ls": 4.0, "kw": 2.2, "weight_kg": 102,
                "family": "oil-free" },
            { "type": "SF4", "category": "oilfree", "pressure_bar": 8.0, "fad_ls": 6.6, "kw": 3.7, "weight_kg": 120,
                "family": "oil-free" },
            { "type": "SF6", "category": "oilfree", "pressure_bar": 8.0, "fad_ls": 10.4, "kw": 5.9, "weight_kg": 340,
                "family": "oil-free" },
            { "type": "SF8", "category": "oilfree", "pressure_bar": 8.0, "fad_ls": 13.4, "kw": 7.4, "weight_kg": 345,
                "family": "oil-free" },
            { "type": "SF11", "category": "oilfree", "pressure_bar": 8.0, "fad_ls": 20.2, "kw": 11.0, "weight_kg": 480,
                "family": "oil-free" },
            { "type": "SF15", "category": "oilfree", "pressure_bar": 8.0, "fad_ls": 26.4, "kw": 15.0, "weight_kg": 560,
                "family": "oil-free" },
            { "type": "LF10-10", "category": "oilfree", "pressure_bar": 10.0, "fad_ls": 15.5, "kw": 7.5, "weight_kg": 80,
                "family": "oil-free" },
            { "type": "LFx0.7", "category": "oilfree", "pressure_bar": 10.0, "fad_ls": 1.02, "kw": 0.55, "weight_kg": 25,
                "family": "oil-free" },
            { "type": "LFx1.0", "category": "oilfree", "pressure_bar": 10.0, "fad_ls": 1.38, "kw": 0.75, "weight_kg": 29,
                "family": "oil-free" },
            { "type": "LFx1.5", "category": "oilfree", "pressure_bar": 10.0, "fad_ls": 2.07, "kw": 1.1, "weight_kg": 48,
                "family": "oil-free" },
            { "type": "LFx2.0", "category": "oilfree", "pressure_bar": 10.0, "fad_ls": 2.53, "kw": 1.5, "weight_kg": 53,
                "family": "oil-free" }
        ];
        const VSD_DATA = [
            { "type": "GA15 VSD", "pressure_bar": 4.0, "min_ls": 16.0, "max_ls": 48.7, "kw": 15, "weight_kg": 480,
                "family": "oil-injected" },
            { "type": "GA15 VSD", "pressure_bar": 7.0, "min_ls": 15.9, "max_ls": 48.5, "kw": 15, "weight_kg": 480,
                "family": "oil-injected" },
            { "type": "GA15 VSD", "pressure_bar": 10.0, "min_ls": 18.0, "max_ls": 41.6, "kw": 15, "weight_kg": 480,
                "family": "oil-injected" },
            { "type": "GA15 VSD", "pressure_bar": 13.0, "min_ls": 20.4, "max_ls": 32.8, "kw": 15, "weight_kg": 480,
                "family": "oil-injected" },
            { "type": "GA18 VSD", "pressure_bar": 4.0, "min_ls": 16.0, "max_ls": 60.1, "kw": 18, "weight_kg": 490,
                "family": "oil-injected" },
            { "type": "GA18 VSD", "pressure_bar": 7.0, "min_ls": 15.9, "max_ls": 60.0, "kw": 18, "weight_kg": 490,
                "family": "oil-injected" },
            { "type": "GA18 VSD", "pressure_bar": 10.0, "min_ls": 18.0, "max_ls": 52.0, "kw": 18, "weight_kg": 490,
                "family": "oil-injected" },
            { "type": "GA18 VSD", "pressure_bar": 13.0, "min_ls": 20.4, "max_ls": 42.0, "kw": 18, "weight_kg": 490,
                "family": "oil-injected" },
            { "type": "GA22 VSD", "pressure_bar": 4.0, "min_ls": 16.0, "max_ls": 70.5, "kw": 22, "weight_kg": 500,
                "family": "oil-injected" },
            { "type": "GA22 VSD", "pressure_bar": 7.0, "min_ls": 15.9, "max_ls": 70.3, "kw": 22, "weight_kg": 500,
                "family": "oil-injected" },
            { "type": "GA22 VSD", "pressure_bar": 10.0, "min_ls": 18.0, "max_ls": 61.4, "kw": 22, "weight_kg": 500,
                "family": "oil-injected" },
            { "type": "GA22 VSD", "pressure_bar": 13.0, "min_ls": 20.4, "max_ls": 50.2, "kw": 22, "weight_kg": 500,
                "family": "oil-injected" },
            { "type": "GA26 VSD", "pressure_bar": 4.0, "min_ls": 16.0, "max_ls": 81.5, "kw": 26, "weight_kg": 520,
                "family": "oil-injected" },
            { "type": "GA26 VSD", "pressure_bar": 7.0, "min_ls": 15.9, "max_ls": 81.2, "kw": 26, "weight_kg": 520,
                "family": "oil-injected" },
            { "type": "GA26 VSD", "pressure_bar": 10.0, "min_ls": 18.0, "max_ls": 72.4, "kw": 26, "weight_kg": 520,
                "family": "oil-injected" },
            { "type": "GA26 VSD", "pressure_bar": 13.0, "min_ls": 20.4, "max_ls": 59.7, "kw": 26, "weight_kg": 520,
                "family": "oil-injected" },
            { "type": "GA30 VSD", "pressure_bar": 4.0, "min_ls": 16.0, "max_ls": 93.3, "kw": 30, "weight_kg": 530,
                "family": "oil-injected" },
            { "type": "GA30 VSD", "pressure_bar": 7.0, "min_ls": 15.9, "max_ls": 93.0, "kw": 30, "weight_kg": 530,
                "family": "oil-injected" },
            { "type": "GA30 VSD", "pressure_bar": 10.0, "min_ls": 18.0, "max_ls": 82.7, "kw": 30, "weight_kg": 530,
                "family": "oil-injected" },
            { "type": "GA30 VSD", "pressure_bar": 13.0, "min_ls": 20.4, "max_ls": 70.8, "kw": 30, "weight_kg": 530,
                "family": "oil-injected" },
            { "type": "GA37 VSD", "pressure_bar": 4.0, "min_ls": 26.0, "max_ls": 124.0, "kw": 37, "weight_kg": 1042,
                "family": "oil-injected" },
            { "type": "GA37 VSD", "pressure_bar": 7.0, "min_ls": 26.0, "max_ls": 123.0, "kw": 37, "weight_kg": 1042,
                "family": "oil-injected" },
            { "type": "GA37 VSD", "pressure_bar": 10.0, "min_ls": 25.8, "max_ls": 107.0, "kw": 37, "weight_kg": 1042,
                "family": "oil-injected" },
            { "type": "GA37 VSD", "pressure_bar": 13.0, "min_ls": 40.3, "max_ls": 87.0, "kw": 37, "weight_kg": 1042,
                "family": "oil-injected" },
            { "type": "GA45 VSD", "pressure_bar": 4.0, "min_ls": 26.0, "max_ls": 146.0, "kw": 45, "weight_kg": 1100,
                "family": "oil-injected" },
            { "type": "GA45 VSD", "pressure_bar": 7.0, "min_ls": 26.0, "max_ls": 145.0, "kw": 45, "weight_kg": 1100,
                "family": "oil-injected" },
            { "type": "GA45 VSD", "pressure_bar": 10.0, "min_ls": 25.8, "max_ls": 128.0, "kw": 45, "weight_kg": 1100,
                "family": "oil-injected" },
            { "type": "GA45 VSD", "pressure_bar": 13.0, "min_ls": 40.3, "max_ls": 107.0, "kw": 45, "weight_kg": 1100,
                "family": "oil-injected" },
            { "type": "GA55 VSD", "pressure_bar": 4.0, "min_ls": 32.4, "max_ls": 197.0, "kw": 55, "weight_kg": 1380,
                "family": "oil-injected" },
            { "type": "GA55 VSD", "pressure_bar": 7.0, "min_ls": 26.0, "max_ls": 175.0, "kw": 55, "weight_kg": 1380,
                "family": "oil-injected" },
            { "type": "GA55 VSD", "pressure_bar": 10.0, "min_ls": 25.4, "max_ls": 155.0, "kw": 55, "weight_kg": 1380,
                "family": "oil-injected" },
            { "type": "GA55 VSD", "pressure_bar": 13.0, "min_ls": 37.0, "max_ls": 129.0, "kw": 55, "weight_kg": 1380,
                "family": "oil-injected" },
            { "type": "GA75 VSD", "pressure_bar": 4.0, "min_ls": 37.8, "max_ls": 250.0, "kw": 75, "weight_kg": 1534,
                "family": "oil-injected" },
            { "type": "GA75 VSD", "pressure_bar": 7.0, "min_ls": 37.4, "max_ls": 250.0, "kw": 75, "weight_kg": 1534,
                "family": "oil-injected" },
            { "type": "GA75 VSD", "pressure_bar": 10.0, "min_ls": 48.1, "max_ls": 219.0, "kw": 75, "weight_kg": 1534,
                "family": "oil-injected" },
            { "type": "GA75 VSD", "pressure_bar": 13.0, "min_ls": 58.3, "max_ls": 182.0, "kw": 75, "weight_kg": 1534,
                "family": "oil-injected" },
            { "type": "GA90 VSD", "pressure_bar": 4.0, "min_ls": 37.0, "max_ls": 182.0, "kw": 90, "weight_kg": 1534,
                "family": "oil-injected" },
            { "type": "GA90 VSD", "pressure_bar": 7.0, "min_ls": 39.4, "max_ls": 292.0, "kw": 90, "weight_kg": 1534,
                "family": "oil-injected" },
            { "type": "GA90 VSD", "pressure_bar": 10.0, "min_ls": 48.3, "max_ls": 257.0, "kw": 90, "weight_kg": 1534,
                "family": "oil-injected" },
            { "type": "GA90 VSD", "pressure_bar": 13.0, "min_ls": 59.4, "max_ls": 214.0, "kw": 90, "weight_kg": 1534,
                "family": "oil-injected" },
            { "type": "GA110 VSD", "pressure_bar": 3.5, "min_ls": 96.0, "max_ls": 412.0, "kw": 110, "weight_kg": 3894,
                "family": "oil-injected" },
            { "type": "GA110 VSD", "pressure_bar": 7.0, "min_ls": 93.0, "max_ls": 369.0, "kw": 110, "weight_kg": 3894,
                "family": "oil-injected" },
            { "type": "GA110 VSD", "pressure_bar": 10.0, "min_ls": 92.0, "max_ls": 348.0, "kw": 110, "weight_kg": 3894,
                "family": "oil-injected" },
            { "type": "GA110 VSD", "pressure_bar": 14.0, "min_ls": 87.0, "max_ls": 314.0, "kw": 110, "weight_kg": 3894,
                "family": "oil-injected" },
            { "type": "GA132 VSD", "pressure_bar": 3.5, "min_ls": 97.0, "max_ls": 539.0, "kw": 132, "weight_kg": 3930,
                "family": "oil-injected" },
            { "type": "GA132 VSD", "pressure_bar": 7.0, "min_ls": 93.0, "max_ls": 457.0, "kw": 132, "weight_kg": 3930,
                "family": "oil-injected" },
            { "type": "GA132 VSD", "pressure_bar": 10.0, "min_ls": 91.0, "max_ls": 435.0, "kw": 132, "weight_kg": 3930,
                "family": "oil-injected" },
            { "type": "GA132 VSD", "pressure_bar": 14.0, "min_ls": 82.0, "max_ls": 394.0, "kw": 132, "weight_kg": 3930,
                "family": "oil-injected" },
            { "type": "GA160 VSD", "pressure_bar": 3.5, "min_ls": 97.0, "max_ls": 572.0, "kw": 160, "weight_kg": 3930,
                "family": "oil-injected" },
            { "type": "GA160 VSD", "pressure_bar": 7.0, "min_ls": 92.0, "max_ls": 540.0, "kw": 160, "weight_kg": 3930,
                "family": "oil-injected" },
            { "type": "GA160 VSD", "pressure_bar": 10.0, "min_ls": 91.0, "max_ls": 515.0, "kw": 160, "weight_kg": 3930,
                "family": "oil-injected" },
            { "type": "GA160 VSD", "pressure_bar": 14.0, "min_ls": 82.0, "max_ls": 394.0, "kw": 160, "weight_kg": 3930,
                "family": "oil-injected" },
            { "type": "ZT22 VSD", "pressure_bar": 7.5, "min_ls": 20.6, "max_ls": 55.3, "kw": 22, "weight_kg": 1120,
                "family": "oil-free" },
            { "type": "ZT22 VSD", "pressure_bar": 8.6, "min_ls": 20.1, "max_ls": 51.0, "kw": 22, "weight_kg": 1120,
                "family": "oil-free" },
            { "type": "ZT22 VSD", "pressure_bar": 10.0, "min_ls": 19.7, "max_ls": 47.0, "kw": 22, "weight_kg": 1120,
                "family": "oil-free" },
            { "type": "ZR37 VSD", "pressure_bar": 7.5, "min_ls": 25.6, "max_ls": 101.2, "kw": 37, "weight_kg": 1432,
                "family": "oil-free" },
            { "type": "ZR37 VSD", "pressure_bar": 8.6, "min_ls": 25.9, "max_ls": 97.3, "kw": 37, "weight_kg": 1432,
                "family": "oil-free" },
            { "type": "ZR55 VSD", "pressure_bar": 7.5, "min_ls": 41.3, "max_ls": 142.5, "kw": 55, "weight_kg": 1432,
                "family": "oil-free" },
            { "type": "ZR55 VSD", "pressure_bar": 8.6, "min_ls": 41.2, "max_ls": 138.8, "kw": 55, "weight_kg": 1432,
                "family": "oil-free" }
        ];

        // ============================================================
        // 2. DRYER DATA
        // ============================================================
        const DRYER_DATA = [
            { "type": "FX 5", "dryer_type": "refrigerant", "max_pressure_bar": 16, "fad_ls": 6, "power_kw": 0.13,
                "weight_kg": 19 },
            { "type": "FX 10", "dryer_type": "refrigerant", "max_pressure_bar": 16, "fad_ls": 10, "power_kw": 0.16,
                "weight_kg": 19 },
            { "type": "FX 15", "dryer_type": "refrigerant", "max_pressure_bar": 16, "fad_ls": 14, "power_kw": 0.19,
                "weight_kg": 20 },
            { "type": "FX 20", "dryer_type": "refrigerant", "max_pressure_bar": 16, "fad_ls": 20, "power_kw": 0.27,
                "weight_kg": 25 },
            { "type": "FX 30", "dryer_type": "refrigerant", "max_pressure_bar": 16, "fad_ls": 30, "power_kw": 0.28,
                "weight_kg": 21 },
            { "type": "FX 40", "dryer_type": "refrigerant", "max_pressure_bar": 14, "fad_ls": 39, "power_kw": 0.61,
                "weight_kg": 51 },
            { "type": "FX 50", "dryer_type": "refrigerant", "max_pressure_bar": 14, "fad_ls": 50, "power_kw": 0.67,
                "weight_kg": 51 },
            { "type": "FX 60", "dryer_type": "refrigerant", "max_pressure_bar": 14, "fad_ls": 60, "power_kw": 0.79,
                "weight_kg": 62 },
            { "type": "FX 70", "dryer_type": "refrigerant", "max_pressure_bar": 14, "fad_ls": 68, "power_kw": 0.87,
                "weight_kg": 62 },
            { "type": "FX 90", "dryer_type": "refrigerant", "max_pressure_bar": 14, "fad_ls": 87, "power_kw": 1.07,
                "weight_kg": 62 },
            { "type": "FX 110", "dryer_type": "refrigerant", "max_pressure_bar": 14, "fad_ls": 108, "power_kw": 1.19,
                "weight_kg": 82 },
            { "type": "FX 130", "dryer_type": "refrigerant", "max_pressure_bar": 14, "fad_ls": 128, "power_kw": 1.45,
                "weight_kg": 82 },
            { "type": "FX 170", "dryer_type": "refrigerant", "max_pressure_bar": 14, "fad_ls": 167, "power_kw": 1.8,
                "weight_kg": 145 },
            { "type": "FX 200", "dryer_type": "refrigerant", "max_pressure_bar": 14, "fad_ls": 200, "power_kw": 2.1,
                "weight_kg": 158 },
            { "type": "FX 250", "dryer_type": "refrigerant", "max_pressure_bar": 14, "fad_ls": 250, "power_kw": 2.65,
                "weight_kg": 165 },
            { "type": "FX 300", "dryer_type": "refrigerant", "max_pressure_bar": 14, "fad_ls": 300, "power_kw": 3.5,
                "weight_kg": 164 },
            { "type": "FD 5", "dryer_type": "refrigerant", "max_pressure_bar": 16, "fad_ls": 6, "power_kw": 0.2,
                "weight_kg": 27 },
            { "type": "FD 10", "dryer_type": "refrigerant", "max_pressure_bar": 16, "fad_ls": 10, "power_kw": 0.2,
                "weight_kg": 27 },
            { "type": "FD 15", "dryer_type": "refrigerant", "max_pressure_bar": 16, "fad_ls": 15, "power_kw": 0.33,
                "weight_kg": 32 },
            { "type": "FD 20", "dryer_type": "refrigerant", "max_pressure_bar": 16, "fad_ls": 20, "power_kw": 0.41,
                "weight_kg": 34 },
            { "type": "FD 25", "dryer_type": "refrigerant", "max_pressure_bar": 16, "fad_ls": 25, "power_kw": 0.41,
                "weight_kg": 34 },
            { "type": "FD 30", "dryer_type": "refrigerant", "max_pressure_bar": 16, "fad_ls": 30, "power_kw": 0.41,
                "weight_kg": 34 },
            { "type": "FD 40", "dryer_type": "refrigerant", "max_pressure_bar": 16, "fad_ls": 40, "power_kw": 0.57,
                "weight_kg": 57 },
            { "type": "FD 50", "dryer_type": "refrigerant", "max_pressure_bar": 16, "fad_ls": 50, "power_kw": 0.54,
                "weight_kg": 58 },
            { "type": "FD 60", "dryer_type": "refrigerant", "max_pressure_bar": 13, "fad_ls": 60, "power_kw": 0.63,
                "weight_kg": 80 },
            { "type": "FD 70", "dryer_type": "refrigerant", "max_pressure_bar": 13, "fad_ls": 70, "power_kw": 0.87,
                "weight_kg": 81 },
            { "type": "FD 95", "dryer_type": "refrigerant", "max_pressure_bar": 13, "fad_ls": 95, "power_kw": 1.18,
                "weight_kg": 87 },
            { "type": "FD 100 VSD", "dryer_type": "refrigerant", "max_pressure_bar": 14.5, "fad_ls": 100, "power_kw": 0.66,
                "weight_kg": 130 },
            { "type": "FD 140 VSD", "dryer_type": "refrigerant", "max_pressure_bar": 14.5, "fad_ls": 140, "power_kw": 1.04,
                "weight_kg": 130 },
            { "type": "FD 180 VSD", "dryer_type": "refrigerant", "max_pressure_bar": 14.5, "fad_ls": 180, "power_kw": 1.54,
                "weight_kg": 130 },
            { "type": "FD 220 VSD", "dryer_type": "refrigerant", "max_pressure_bar": 14.5, "fad_ls": 220, "power_kw": 2.0,
                "weight_kg": 143 },
            { "type": "FD 260 VSD", "dryer_type": "refrigerant", "max_pressure_bar": 14.5, "fad_ls": 260, "power_kw": 2.58,
                "weight_kg": 150 },
            { "type": "FD 300 VSD", "dryer_type": "refrigerant", "max_pressure_bar": 14.5, "fad_ls": 300, "power_kw": 2.64,
                "weight_kg": 165 },
            { "type": "FD 1250", "dryer_type": "refrigerant", "max_pressure_bar": 14, "fad_ls": 1250, "power_kw": 6.8,
                "weight_kg": 835 },
            { "type": "FD 1500", "dryer_type": "refrigerant", "max_pressure_bar": 14, "fad_ls": 1500, "power_kw": 8.9,
                "weight_kg": 865 },
            { "type": "FD 1750", "dryer_type": "refrigerant", "max_pressure_bar": 14, "fad_ls": 1750, "power_kw": 10.2,
                "weight_kg": 945 },
            { "type": "FD 2000", "dryer_type": "refrigerant", "max_pressure_bar": 14, "fad_ls": 2000, "power_kw": 12.2,
                "weight_kg": 950 },
            { "type": "FD 1250 VSD", "dryer_type": "refrigerant", "max_pressure_bar": 14, "fad_ls": 1250, "power_kw": 5.5,
                "weight_kg": 850 },
            { "type": "FD 1500 VSD", "dryer_type": "refrigerant", "max_pressure_bar": 14, "fad_ls": 1500, "power_kw": 7.4,
                "weight_kg": 880 },
            { "type": "FD 1750 VSD", "dryer_type": "refrigerant", "max_pressure_bar": 14, "fad_ls": 1750, "power_kw": 8.4,
                "weight_kg": 920 },
            { "type": "FD 2000 VSD", "dryer_type": "refrigerant", "max_pressure_bar": 14, "fad_ls": 2000, "power_kw": 8.8,
                "weight_kg": 965 },
            { "type": "FD 2400 VSD", "dryer_type": "refrigerant", "max_pressure_bar": 14, "fad_ls": 2400, "power_kw": 11.0,
                "weight_kg": 990 },
            { "type": "CD1+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 1.0, "power_kw": 0.0,
                "weight_kg": 7 },
            { "type": "CD1.5+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 1.5, "power_kw": 0.0,
                "weight_kg": 8 },
            { "type": "CD2+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 2.0, "power_kw": 0.0,
                "weight_kg": 9 },
            { "type": "CD2.5+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 2.5, "power_kw": 0.0,
                "weight_kg": 10 },
            { "type": "CD3+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 3.0, "power_kw": 0.0,
                "weight_kg": 11 },
            { "type": "CD5+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 5.0, "power_kw": 0.0,
                "weight_kg": 19 },
            { "type": "CD7+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 7.0, "power_kw": 0.0,
                "weight_kg": 22 },
            { "type": "CD10+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 10.0, "power_kw": 0.0,
                "weight_kg": 25 },
            { "type": "CD12+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 12.0, "power_kw": 0.0,
                "weight_kg": 29 },
            { "type": "CD17+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 17.0, "power_kw": 0.0,
                "weight_kg": 35 },
            { "type": "CD22+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 22.0, "power_kw": 0.0,
                "weight_kg": 44 },
            { "type": "CD25+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 25.0, "power_kw": 0.0,
                "weight_kg": 50 },
            { "type": "CD30+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 30.0, "power_kw": 0.0,
                "weight_kg": 50 },
            { "type": "CD35+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 35.0, "power_kw": 0.0,
                "weight_kg": 60 },
            { "type": "CD50+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 50.0, "power_kw": 0.0,
                "weight_kg": 80 },
            { "type": "CD60+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 60.0, "power_kw": 0.0,
                "weight_kg": 100 },
            { "type": "CD70+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 70.0, "power_kw": 0.0,
                "weight_kg": 120 },
            { "type": "CD80+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 80.0, "power_kw": 0.0,
                "weight_kg": 160 },
            { "type": "CD100+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 100.0, "power_kw": 0.0,
                "weight_kg": 160 },
            { "type": "CD110+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 107.0, "power_kw": 0.0,
                "weight_kg": 240 },
            { "type": "CD145+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 145.0, "power_kw": 0.0,
                "weight_kg": 240 },
            { "type": "CD150+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 150.0, "power_kw": 0.0,
                "weight_kg": 415 },
            { "type": "CD185+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 185.0, "power_kw": 0.0,
                "weight_kg": 445 },
            { "type": "CD250+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 250.0, "power_kw": 0.0,
                "weight_kg": 600 },
            { "type": "CD300+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 300.0, "power_kw": 0.0,
                "weight_kg": 650 },
            { "type": "CD330+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 330.0, "power_kw": 0.0,
                "weight_kg": 950 },
            { "type": "CD400+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 400.0, "power_kw": 0.0,
                "weight_kg": 1030 },
            { "type": "CD550+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 550.0, "power_kw": 0.0,
                "weight_kg": 1310 },
            { "type": "CD850+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 850.0, "power_kw": 0.0,
                "weight_kg": 2120 },
            { "type": "CD1100+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 1100.0,
                "power_kw": 0.0, "weight_kg": 2600 },
            { "type": "CD1400+", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 1400.0,
                "power_kw": 0.0, "weight_kg": 3700 },
            { "type": "CD360", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 360.0, "power_kw": 8.4,
                "weight_kg": 1160 },
            { "type": "CD480", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 480.0, "power_kw": 10.4,
                "weight_kg": 1275 },
            { "type": "CD630", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 630.0, "power_kw": 14.8,
                "weight_kg": 1560 },
            { "type": "CD970", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 970.0, "power_kw": 21.8,
                "weight_kg": 2540 },
            { "type": "CD1260", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 1260.0,
                "power_kw": 27.7, "weight_kg": 3035 },
            { "type": "CD1600", "dryer_type": "desiccant_heatless", "max_pressure_bar": 7, "fad_ls": 1600.0,
                "power_kw": 35.3, "weight_kg": 4100 },
            { "type": "BD100+", "dryer_type": "desiccant_blower", "max_pressure_bar": 7, "fad_ls": 100.0, "power_kw": 3.0,
                "weight_kg": 640 },
            { "type": "BD150+", "dryer_type": "desiccant_blower", "max_pressure_bar": 7, "fad_ls": 150.0, "power_kw": 3.0,
                "weight_kg": 680 },
            { "type": "BD185+", "dryer_type": "desiccant_blower", "max_pressure_bar": 7, "fad_ls": 185.0, "power_kw": 5.0,
                "weight_kg": 710 },
            { "type": "BD250+", "dryer_type": "desiccant_blower", "max_pressure_bar": 7, "fad_ls": 250.0, "power_kw": 5.5,
                "weight_kg": 775 },
            { "type": "BD300+", "dryer_type": "desiccant_blower", "max_pressure_bar": 7, "fad_ls": 300.0, "power_kw": 5.5,
                "weight_kg": 820 },
            { "type": "BD330+", "dryer_type": "desiccant_blower", "max_pressure_bar": 7, "fad_ls": 330.0, "power_kw": 9.3,
                "weight_kg": 1190 },
            { "type": "BD400+", "dryer_type": "desiccant_blower", "max_pressure_bar": 7, "fad_ls": 400.0, "power_kw": 10.2,
                "weight_kg": 1300 },
            { "type": "BD550+", "dryer_type": "desiccant_blower", "max_pressure_bar": 7, "fad_ls": 550.0, "power_kw": 12.0,
                "weight_kg": 1620 },
            { "type": "BD850+", "dryer_type": "desiccant_blower", "max_pressure_bar": 7, "fad_ls": 850.0, "power_kw": 17.1,
                "weight_kg": 2600 },
            { "type": "BD1100+", "dryer_type": "desiccant_blower", "max_pressure_bar": 7, "fad_ls": 1100.0,
                "power_kw": 24.2, "weight_kg": 3040 },
            { "type": "BD1400+", "dryer_type": "desiccant_blower", "max_pressure_bar": 7, "fad_ls": 1400.0,
                "power_kw": 33.0, "weight_kg": 4100 },
            { "type": "BD1800+", "dryer_type": "desiccant_blower", "max_pressure_bar": 7, "fad_ls": 1800.0,
                "power_kw": 39.0, "weight_kg": 4700 },
            { "type": "BD2200+", "dryer_type": "desiccant_blower", "max_pressure_bar": 7, "fad_ls": 2200.0,
                "power_kw": 55.0, "weight_kg": 5600 },
            { "type": "BD3000+", "dryer_type": "desiccant_blower", "max_pressure_bar": 7, "fad_ls": 3000.0,
                "power_kw": 69.0, "weight_kg": 7600 }
        ];

        // ============================================================
        // 3. FILTER DATA — MERGED
        // ============================================================
        const FILTER_FAMILIES = [
            { "key": "DD", "label": "DD — Coalescing, Rough",
                "group": "Standard filters", "contaminant": "Oil aerosol / wet dust", "grade": "Rough",
                "sizing": "standard", "correction": "std", "badge": "dd" },
            { "key": "PD", "label": "PD — Coalescing, Fine",
                "group": "Standard filters", "contaminant": "Oil aerosol / wet dust", "grade": "Fine",
                "sizing": "standard", "correction": "std", "badge": "pd" },
            { "key": "DDp", "label": "DDp — Particulate, Rough",
                "group": "Standard filters", "contaminant": "Dry dust", "grade": "Rough",
                "sizing": "standard", "correction": "std", "badge": "dd" },
            { "key": "PDp", "label": "PDp — Particulate, Fine",
                "group": "Standard filters", "contaminant": "Dry dust", "grade": "Fine",
                "sizing": "standard", "correction": "std", "badge": "pd" },
            { "key": "QD", "label": "QD — Activated Carbon, Basic",
                "group": "Standard filters", "contaminant": "Oil vapor", "grade": "Basic",
                "sizing": "standard", "correction": "std", "badge": "qd" },
            { "key": "DD+", "label": "DD+ — Coalescing, Rough (High-eff)",
                "group": "High-efficiency (+) filters", "contaminant": "Oil aerosol / wet dust", "grade": "Rough",
                "sizing": "plus", "correction": "std", "badge": "dd" },
            { "key": "PD+", "label": "PD+ — Coalescing, Fine (High-eff)",
                "group": "High-efficiency (+) filters", "contaminant": "Oil aerosol / wet dust", "grade": "Fine",
                "sizing": "plus", "correction": "std", "badge": "pd" },
            { "key": "DDp+", "label": "DDp+ — Particulate, Rough (High-eff)",
                "group": "High-efficiency (+) filters", "contaminant": "Dry dust", "grade": "Rough",
                "sizing": "plus", "correction": "std", "badge": "dd" },
            { "key": "PDp+", "label": "PDp+ — Particulate, Fine (High-eff)",
                "group": "High-efficiency (+) filters", "contaminant": "Dry dust", "grade": "Fine",
                "sizing": "plus", "correction": "std", "badge": "pd" },
            { "key": "QD+", "label": "QD+ — Activated Carbon, Basic (High-eff)",
                "group": "High-efficiency (+) filters", "contaminant": "Oil vapor", "grade": "Basic",
                "sizing": "plus", "correction": "std", "badge": "qd" },
            { "key": "UD+", "label": "UD+ — Ultimate Coalescing",
                "group": "Ultimate & carbon tower", "contaminant": "Oil aerosol / wet dust", "grade": "Ultimate",
                "sizing": "ud_plus", "correction": "std", "badge": "ud" },
            { "key": "QDT", "label": "QDT — Activated Carbon Tower (Optimal)",
                "group": "Ultimate & carbon tower", "contaminant": "Oil vapor", "grade": "Optimal",
                "sizing": "qdt", "correction": "qdt", "badge": "qd" },
            { "key": "DDH+", "label": "DDH+ — Coalescing Rough, 20 bar (Al)",
                "group": "High-pressure line (H-series)", "contaminant": "Oil aerosol / wet dust", "grade": "Rough",
                "sizing": "h20al", "correction": "h20al", "badge": "hp" },
            { "key": "PDH+", "label": "PDH+ — Coalescing Fine, 20 bar (Al)",
                "group": "High-pressure line (H-series)", "contaminant": "Oil aerosol / wet dust", "grade": "Fine",
                "sizing": "h20al", "correction": "h20al", "badge": "hp" },
            { "key": "QDH+", "label": "QDH+ — Activated Carbon, 20 bar (Al)",
                "group": "High-pressure line (H-series)", "contaminant": "Oil vapor", "grade": "Basic",
                "sizing": "h20al", "correction": "h20al", "badge": "hp" },
            { "key": "DDH+50AL", "label": "DDH+ — Coalescing Rough, 50 bar (Al)",
                "group": "High-pressure line (H-series)", "contaminant": "Oil aerosol / wet dust", "grade": "Rough",
                "sizing": "h50al", "correction": "h50", "badge": "hp" },
            { "key": "PDH+50AL", "label": "PDH+ — Coalescing Fine, 50 bar (Al)",
                "group": "High-pressure line (H-series)", "contaminant": "Oil aerosol / wet dust", "grade": "Fine",
                "sizing": "h50al", "correction": "h50", "badge": "hp" },
            { "key": "QDH+50AL", "label": "QDH+ — Activated Carbon, 50 bar (Al)",
                "group": "High-pressure line (H-series)", "contaminant": "Oil vapor", "grade": "Basic",
                "sizing": "h50al", "correction": "h50", "badge": "hp" },
            { "key": "DDH+50SS", "label": "DDH+ — Coalescing Rough, 50 bar (SS)",
                "group": "High-pressure line (H-series)", "contaminant": "Oil aerosol / wet dust", "grade": "Rough",
                "sizing": "h50ss", "correction": "h50", "badge": "hp" },
            { "key": "PDH+50SS", "label": "PDH+ — Coalescing Fine, 50 bar (SS)",
                "group": "High-pressure line (H-series)", "contaminant": "Oil aerosol / wet dust", "grade": "Fine",
                "sizing": "h50ss", "correction": "h50", "badge": "hp" },
            { "key": "QDH+50SS", "label": "QDH+ — Activated Carbon, 50 bar (SS)",
                "group": "High-pressure line (H-series)", "contaminant": "Oil vapor", "grade": "Basic",
                "sizing": "h50ss", "correction": "h50", "badge": "hp" },
            { "key": "DDH+100SS", "label": "DDH+ — Coalescing Rough, 100 bar (SS)",
                "group": "High-pressure line (H-series)", "contaminant": "Oil aerosol / wet dust", "grade": "Rough",
                "sizing": "h100ss", "correction": "h100", "badge": "hp" },
            { "key": "PDH+100SS", "label": "PDH+ — Coalescing Fine, 100 bar (SS)",
                "group": "High-pressure line (H-series)", "contaminant": "Oil aerosol / wet dust", "grade": "Fine",
                "sizing": "h100ss", "correction": "h100", "badge": "hp" },
            { "key": "QDH+100SS", "label": "QDH+ — Activated Carbon, 100 bar (SS)",
                "group": "High-pressure line (H-series)", "contaminant": "Oil vapor", "grade": "Basic",
                "sizing": "h100ss", "correction": "h100", "badge": "hp" },
            { "key": "MV", "label": "MV — Medical Vacuum, Fine (Dry dust)",
                "group": "Medical vacuum", "contaminant": "Dry dust", "grade": "Fine",
                "sizing": "mv", "correction": "mv", "badge": "mv", "vacuumBased": true }
        ];

        const FILTER_SIZING = {
            "standard": [
                { "size": "9", "fad_ls": 9, "connection": "3/8\"" },
                { "size": "17", "fad_ls": 17, "connection": "1/2\"" },
                { "size": "32", "fad_ls": 32, "connection": "1/2\"" },
                { "size": "44", "fad_ls": 44, "connection": "3/4\" & 1\"" },
                { "size": "60", "fad_ls": 60, "connection": "1\"" },
                { "size": "120", "fad_ls": 120, "connection": "1-1/2\"" },
                { "size": "150", "fad_ls": 150, "connection": "1-1/2\"" },
                { "size": "175", "fad_ls": 175, "connection": "1-1/2\"" },
                { "size": "280", "fad_ls": 280, "connection": "2\" & 2-1/2\"" },
                { "size": "390", "fad_ls": 390, "connection": "3\"" },
                { "size": "520", "fad_ls": 520, "connection": "3\"" }
            ],
            "plus": [
                { "size": "10+", "fad_ls": 10, "connection": "3/8\"" },
                { "size": "20+", "fad_ls": 20, "connection": "1/2\"" },
                { "size": "35+", "fad_ls": 35, "connection": "1/2\"" },
                { "size": "50+", "fad_ls": 50, "connection": "3/4\" & 1\"" },
                { "size": "70+", "fad_ls": 70, "connection": "1\"" },
                { "size": "130+", "fad_ls": 130, "connection": "1-1/2\"" },
                { "size": "170+", "fad_ls": 170, "connection": "1-1/2\"" },
                { "size": "210+", "fad_ls": 210, "connection": "1-1/2\"" },
                { "size": "310+", "fad_ls": 310, "connection": "2\" & 2-1/2\"" },
                { "size": "425+", "fad_ls": 425, "connection": "3\"" },
                { "size": "550+", "fad_ls": 550, "connection": "3\"" },
                { "size": "550+F", "fad_ls": 550, "connection": "DN80" },
                { "size": "850+F", "fad_ls": 850, "connection": "DN100" },
                { "size": "1100+F", "fad_ls": 1100, "connection": "DN100" },
                { "size": "1400+F", "fad_ls": 1400, "connection": "DN150" },
                { "size": "1800+F", "fad_ls": 1800, "connection": "DN150" },
                { "size": "2200+F", "fad_ls": 2200, "connection": "DN150" },
                { "size": "3000+F", "fad_ls": 3000, "connection": "DN200" },
                { "size": "4000+F", "fad_ls": 4000, "connection": "DN200" },
                { "size": "5000+F", "fad_ls": 5000, "connection": "DN250" },
                { "size": "6000+F", "fad_ls": 6000, "connection": "DN250" },
                { "size": "7000+F", "fad_ls": 7000, "connection": "DN250" },
                { "size": "8000+F", "fad_ls": 8000, "connection": "DN300" }
            ],
            "ud_plus": [
                { "size": "9+", "fad_ls": 9, "connection": "3/8\"" },
                { "size": "15+", "fad_ls": 15, "connection": "1/2\"" },
                { "size": "25+", "fad_ls": 25, "connection": "1/2\"" },
                { "size": "45+", "fad_ls": 45, "connection": "3/4\" & 1\"" },
                { "size": "60+", "fad_ls": 60, "connection": "1\"" },
                { "size": "100+", "fad_ls": 100, "connection": "1\"" },
                { "size": "140+", "fad_ls": 140, "connection": "1-1/2\"" },
                { "size": "180+", "fad_ls": 180, "connection": "1-1/2\"" },
                { "size": "220+", "fad_ls": 220, "connection": "1-1/2\"" },
                { "size": "310+", "fad_ls": 310, "connection": "2\" & 2-1/2\"" },
                { "size": "425+", "fad_ls": 425, "connection": "3\"" },
                { "size": "550+", "fad_ls": 550, "connection": "3\"" },
                { "size": "550+F", "fad_ls": 550, "connection": "DN80" },
                { "size": "850+F", "fad_ls": 850, "connection": "DN100" },
                { "size": "1100+F", "fad_ls": 1100, "connection": "DN100" },
                { "size": "1400+F", "fad_ls": 1400, "connection": "DN150" },
                { "size": "1800+F", "fad_ls": 1800, "connection": "DN150" },
                { "size": "2200+F", "fad_ls": 2200, "connection": "DN150" },
                { "size": "3000+F", "fad_ls": 3000, "connection": "DN200" },
                { "size": "4000+F", "fad_ls": 4000, "connection": "DN200" },
                { "size": "5000+F", "fad_ls": 5000, "connection": "DN250" },
                { "size": "6000+F", "fad_ls": 6000, "connection": "DN250" },
                { "size": "7000+F", "fad_ls": 7000, "connection": "DN250" },
                { "size": "8000+F", "fad_ls": 8000, "connection": "DN300" }
            ],
            "qdt": [
                { "size": "20", "fad_ls": 20, "connection": "1/2\"" },
                { "size": "45", "fad_ls": 45, "connection": "3/4\" & 1\"" },
                { "size": "60", "fad_ls": 60, "connection": "1\"" },
                { "size": "95", "fad_ls": 95, "connection": "1\"" },
                { "size": "125", "fad_ls": 125, "connection": "1-1/2\"" },
                { "size": "150", "fad_ls": 150, "connection": "1-1/2\"" },
                { "size": "195", "fad_ls": 195, "connection": "1-1/2\"" },
                { "size": "245", "fad_ls": 245, "connection": "2\" & 2-1/2\"" },
                { "size": "310", "fad_ls": 310, "connection": "2\" & 2-1/2\"" }
            ],
            "h20al": [
                { "size": "15+", "fad_ls": 15, "connection": "1/2\"" },
                { "size": "32+", "fad_ls": 32, "connection": "1/2\"" },
                { "size": "55+", "fad_ls": 55, "connection": "1/2\"" },
                { "size": "80+", "fad_ls": 80, "connection": "3/4\" & 1\"" },
                { "size": "110+", "fad_ls": 110, "connection": "1\"" },
                { "size": "200+", "fad_ls": 200, "connection": "1-1/2\"" },
                { "size": "270+", "fad_ls": 270, "connection": "1-1/2\"" },
                { "size": "330+", "fad_ls": 330, "connection": "1-1/2\"" },
                { "size": "490+", "fad_ls": 490, "connection": "2\" & 2-1/2\"" }
            ],
            "h50al": [
                { "size": "160+", "fad_ls": 44, "connection": "1\"" },
                { "size": "250+", "fad_ls": 69, "connection": "1-1/2\"" },
                { "size": "450+", "fad_ls": 125, "connection": "2\"" },
                { "size": "550+", "fad_ls": 153, "connection": "2\"" },
                { "size": "835+", "fad_ls": 232, "connection": "2-1/2\"" },
                { "size": "1250+", "fad_ls": 347, "connection": "3\"" },
                { "size": "1725+", "fad_ls": 479, "connection": "3\"" },
                { "size": "1925+", "fad_ls": 535, "connection": "3\"" },
                { "size": "3200+", "fad_ls": 889, "connection": "4\"" }
            ],
            "h50ss": [
                { "size": "100+", "fad_ls": 28, "connection": "1/2\"" },
                { "size": "200+", "fad_ls": 56, "connection": "1/2\"" },
                { "size": "340+", "fad_ls": 94, "connection": "1\"" },
                { "size": "500+", "fad_ls": 139, "connection": "1-1/2\"" },
                { "size": "1000+", "fad_ls": 278, "connection": "2\"" },
                { "size": "1700+", "fad_ls": 472, "connection": "2-1/2\"" },
                { "size": "2040+", "fad_ls": 567, "connection": "3\"" },
                { "size": "3400+", "fad_ls": 944, "connection": "3\"" }
            ],
            "h100ss": [
                { "size": "100+", "fad_ls": 28, "connection": "1/2\"" },
                { "size": "315+", "fad_ls": 88, "connection": "1\"" },
                { "size": "460+", "fad_ls": 128, "connection": "1-1/2\"" },
                { "size": "680+", "fad_ls": 189, "connection": "1-1/2\"" },
                { "size": "1200+", "fad_ls": 333, "connection": "2\"" },
                { "size": "1700+", "fad_ls": 472, "connection": "2-1/2\"" },
                { "size": "3400+", "fad_ls": 944, "connection": "3\"" }
            ],
            "mv": [
                { "size": "10", "fad_ls": 6.67, "connection": "1/2\"" },
                { "size": "20", "fad_ls": 13.33, "connection": "1/2\"" },
                { "size": "60", "fad_ls": 40.0, "connection": "3/4\"" },
                { "size": "80", "fad_ls": 56.67, "connection": "1\"" },
                { "size": "120", "fad_ls": 81.67, "connection": "1-1/2\"" },
                { "size": "160", "fad_ls": 111.67, "connection": "1-1/2\"" }
            ]
        };

        const FILTER_CORRECTIONS = {
            "std": [
                [1, 0.38],
                [2, 0.53],
                [3, 0.65],
                [4, 0.75],
                [5, 0.83],
                [6, 0.92],
                [7, 1.0],
                [8, 1.06],
                [10, 1.2],
                [12, 1.31],
                [14, 1.41],
                [16, 1.5]
            ],
            "qdt_kt": [
                [20, 1.67],
                [25, 1.43],
                [30, 1.25],
                [35, 1.0],
                [40, 0.71],
                [45, 0.56],
                [50, 0.37],
                [55, 0.25],
                [60, 0.19]
            ],
            "qdt_kp": [
                [3, 0.57],
                [4, 0.77],
                [5, 0.83],
                [6, 1.0],
                [7, 1.0],
                [8, 1.0],
                [9, 1.0],
                [10, 1.05],
                [11, 1.05],
                [12, 1.11],
                [13, 1.18]
            ],
            "h20al": [
                [14, 0.9],
                [16, 0.95],
                [18, 1.0],
                [20, 1.05]
            ],
            "h50": [
                [4, 0.14],
                [6, 0.22],
                [8, 0.28],
                [10, 0.34],
                [15, 0.47],
                [20, 0.56],
                [30, 0.7],
                [40, 0.85],
                [50, 1.0]
            ],
            "h100": [
                [20, 0.45],
                [30, 0.57],
                [40, 0.68],
                [50, 0.8],
                [60, 0.84],
                [70, 0.88],
                [80, 0.92],
                [90, 0.96],
                [100, 1.0]
            ],
            "mv": [
                [0.1, 0.1],
                [0.2, 0.2],
                [0.3, 0.3],
                [0.4, 0.4],
                [0.5, 0.5],
                [0.6, 0.6],
                [0.7, 0.7],
                [0.8, 0.8],
                [0.9, 0.9],
                [1.0, 1.0]
            ]
        };

        const ALL_FILTER_ENTRIES = [];
        FILTER_FAMILIES.forEach(fam => {
            const rows = FILTER_SIZING[fam.sizing] || [];
            rows.forEach(row => {
                ALL_FILTER_ENTRIES.push({
                    key: fam.key,
                    label: fam.label,
                    group: fam.group,
                    contaminant: fam.contaminant,
                    grade: fam.grade,
                    sizing: fam.sizing,
                    correction: fam.correction,
                    badge: fam.badge || 'dd',
                    vacuumBased: fam.vacuumBased || false,
                    size: row.size,
                    fad_ls: row.fad_ls,
                    connection: row.connection || '—'
                });
            });
        });

        // ============================================================
        // 4. UNIT HELPERS
        // ============================================================
        const M3MIN_TO_LS = 1000 / 60;
        const toLs = (v, unit) => unit === 'ls' ? v : unit === 'm3min' ? v * M3MIN_TO_LS : unit === 'm3h' ? v / 3.6 : v /
            2.1189;
        const fromLs = (v, unit) => unit === 'ls' ? v : unit === 'm3min' ? v / M3MIN_TO_LS : unit === 'm3h' ? v * 3.6 : v *
            2.1189;
        const BAR_TO_PSI = 14.5038,
            KW_TO_HP = 1.34102,
            KG_TO_LB = 2.20462;
        const barToUnit = (v, unit) => unit === 'bar' ? v : v * BAR_TO_PSI;
        const unitToBar = (v, unit) => unit === 'bar' ? v : v / BAR_TO_PSI;
        const kwToUnit = (v, unit) => unit === 'kw' ? v : v * KW_TO_HP;
        const kgToUnit = (v, unit) => unit === 'kg' ? v : v * KG_TO_LB;

        let units = { fad: 'ls', pressure: 'bar', power: 'kw', weight: 'kg' };

        function fadUnitLabel() { return units.fad === 'ls' ? 'l/s' : units.fad === 'm3min' ? 'm³/min' : units.fad ===
                'm3h' ? 'm³/h' : 'cfm'; }

        function fmtNum(v) { return Number.isInteger(v) ? v : v.toFixed(1); }

        // ============================================================
        // 5. COMPRESSOR FUNCTIONS
        // ============================================================
        function groupByType(data) { const m = {}; data.forEach(r => { (m[r.type] = m[r.type] || []).push(r); }); return m; }
        const fixedByType = groupByType(FIXED_DATA);
        const vsdByType = groupByType(VSD_DATA);
        const allTypes = [...Object.keys(fixedByType).map(t => ({ t, cat: 'fixed' })), ...Object.keys(vsdByType).map(t =>
            ({ t, cat: 'vsd' }))];

        let currentType = 'all';
        let currentFamily = 'all';
        let searchMode = 'fad';
        const state = { fadLs: 150, pressureBar: 7.5, maxWeightKg: 1000, kwBase: 30 };

        function pressureBounds(unit) { return unit === 'bar' ? { min: 3, max: 16, step: 0.1 } : { min: 44, max: 232,
                step: 1 }; }

        function interp(pairs, x) {
            const pts = pairs.slice().sort((a, b) => a.x - b.x);
            if (x <= pts[0].x) return { y: pts[0].y, extrapolated: x < pts[0].x };
            if (x >= pts[pts.length - 1].x) return { y: pts[pts.length - 1].y, extrapolated: x > pts[pts.length - 1].x };
            for (let i = 0; i < pts.length - 1; i++) {
                if (x >= pts[i].x && x <= pts[i + 1].x) {
                    const t = (x - pts[i].x) / (pts[i + 1].x - pts[i].x);
                    return { y: pts[i].y + t * (pts[i + 1].y - pts[i].y), extrapolated: false };
                }
            }
            return { y: pts[pts.length - 1].y, extrapolated: true };
        }

        function pressureZone(p) {
            if (p <= 7.5) return { key: 'safe', label: 'Low / standard pressure' };
            if (p <= 10.5) return { key: 'mid', label: 'Medium pressure' };
            return { key: 'high', label: 'High pressure' };
        }

        function renderGauge(pressure) {
            const min = 3,
                max = 16;
            const clamped = Math.min(max, Math.max(min, pressure));
            const angle = -90 + (clamped - min) / (max - min) * 180;
            const rad = angle * Math.PI / 180;
            const cx = 110,
                cy = 110,
                r = 82;
            const nx = cx + r * Math.sin(rad) * 0.78;
            const ny = cy - r * Math.cos(rad) * 0.78;

            function arcPath(a0, a1, rr) {
                const p0 = [cx + rr * Math.sin(a0 * Math.PI / 180), cy - rr * Math.cos(a0 * Math.PI / 180)];
                const p1 = [cx + rr * Math.sin(a1 * Math.PI / 180), cy - rr * Math.cos(a1 * Math.PI / 180)];
                return `M ${p0[0]} ${p0[1]} A ${rr} ${rr} 0 0 1 ${p1[0]} ${p1[1]}`;
            }
            const zoneStops = [
                { a0: -90, a1: -90 + ((7.5 - min) / (max - min)) * 180, color: 'var(--safe)' },
                { a0: -90 + ((7.5 - min) / (max - min)) * 180, a1: -90 + ((10.5 - min) / (max - min)) * 180,
                    color: 'var(--mid)' },
                { a0: -90 + ((10.5 - min) / (max - min)) * 180, a1: 90, color: 'var(--high)' }
            ];
            const zones = zoneStops.map(z =>
                `<path d="${arcPath(z.a0,z.a1,82)}" stroke="${z.color}" stroke-width="10" fill="none" opacity="0.85"/>`
                ).join('');
            const ticks = [];
            for (let v = min; v <= max; v += 1) {
                const a = -90 + (v - min) / (max - min) * 180,
                    ar = a * Math.PI / 180;
                const x1 = cx + 68 * Math.sin(ar),
                    y1 = cy - 68 * Math.cos(ar);
                const x2 = cx + 78 * Math.sin(ar),
                    y2 = cy - 78 * Math.cos(ar);
                ticks.push(
                    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(30,41,59,0.15)" stroke-width="1.5"/>`
                    );
            }
            const svg =
                `<svg width="220" height="140" viewBox="0 0 220 140">${zones}${ticks.join('')}
            <circle cx="${cx}" cy="${cy}" r="6" fill="#1e293b"/>
            <line x1="${cx}" y1="${cy}" x2="${nx}" y2="${ny}" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
            <text x="${cx-70}" y="${cy+20}" fill="var(--text-dimmer)" font-size="10" font-family="JetBrains Mono">${fmtNum(pressureBounds(units.pressure).min)}</text>
            <text x="${cx+62}" y="${cy+20}" fill="var(--text-dimmer)" font-size="10" font-family="JetBrains Mono">${fmtNum(pressureBounds(units.pressure).max)}</text>
          </svg>`;
            const zone = pressureZone(clamped);
            const zc = zone.key === 'safe' ? 'var(--safe)' : zone.key === 'mid' ? 'var(--mid)' : 'var(--high)';
            const zs = zone.key === 'safe' ? 'var(--safe-soft)' : zone.key === 'mid' ? 'var(--mid-soft)' :
            'var(--high-soft)';
            const dispVal = barToUnit(pressure, units.pressure);
            document.getElementById('gaugeWrap').innerHTML = `${svg}
            <div class="gauge-read"><span class="val">${dispVal.toFixed(units.pressure==='bar'?1:0)}</span><span class="unit"> ${units.pressure}</span></div>
            <div class="gauge-zone-label" style="color:${zc}; background:${zs};">${zone.label}</div>`;
        }

        function computeFormulaEstimate(fadLs, pressure) {
            const kw = -9.0674 + 0.17251 * fadLs + 0.3564 * pressure + 0.021984 * fadLs * pressure;
            const weight = kw > 0 ? 31.318 * Math.pow(kw, 0.9229) : null;
            return { kw: Math.max(kw, 0), weight };
        }

        function computeFormulaEstimateFromKw(kw, pressure) {
            const denom = 0.17251 + 0.021984 * pressure;
            const fad = (kw + 9.0674 - 0.3564 * pressure) / denom;
            const weight = kw > 0 ? 31.318 * Math.pow(kw, 0.9229) : null;
            return { fad: Math.max(fad, 0), weight };
        }

        function evaluateFixed(type, rows, reqFad, pressure) {
            const pairs = rows.map(r => ({ x: r.pressure_bar, y: r.fad_ls }));
            const kwPairs = rows.map(r => ({ x: r.pressure_bar, y: r.kw }));
            const { y: fadAt, extrapolated } = interp(pairs, pressure);
            const { y: kwAt } = interp(kwPairs, pressure);
            const weight = rows[0].weight_kg;
            const family = rows[0].family || 'oil-injected';
            if (fadAt < reqFad * 0.98) return null;
            const oversizeRatio = fadAt / reqFad;
            const score = Math.max(0, 100 - (oversizeRatio - 1) * 70 - (extrapolated ? 15 : 0));
            return { type, category: 'fixed', family, fad: fadAt, kw: kwAt, weight, score, extrapolated };
        }

        function evaluateVSD(type, rows, reqFad, pressure) {
            const minPairs = rows.map(r => ({ x: r.pressure_bar, y: r.min_ls }));
            const maxPairs = rows.map(r => ({ x: r.pressure_bar, y: r.max_ls }));
            const kwPairs = rows.map(r => ({ x: r.pressure_bar, y: r.kw }));
            const { y: minAt, extrapolated: e1 } = interp(minPairs, pressure);
            const { y: maxAt, extrapolated: e2 } = interp(maxPairs, pressure);
            const { y: kwAt } = interp(kwPairs, pressure);
            const weight = rows[0].weight_kg;
            const family = rows[0].family || 'oil-injected';
            const extrapolated = e1 || e2;
            if (reqFad > maxAt * 1.02) return null;
            let score;
            if (reqFad >= minAt) { const util = reqFad / maxAt;
                score = 92 + util * 8; } else { const ratio = minAt / reqFad;
                score = Math.max(0, 80 - (ratio - 1) * 60); }
            if (extrapolated) score -= 15;
            return { type, category: 'vsd', family, fad: maxAt, fadMin: minAt, fadMax: maxAt, kw: kwAt, weight, score: Math
                    .min(100, score), extrapolated };
        }

        function evaluatePowerFixed(type, rows, reqKw, pressure) {
            const pairs = rows.map(r => ({ x: r.pressure_bar, y: r.fad_ls }));
            const kwPairs = rows.map(r => ({ x: r.pressure_bar, y: r.kw }));
            const { y: fadAt, extrapolated } = interp(pairs, pressure);
            const { y: kwAt } = interp(kwPairs, pressure);
            const weight = rows[0].weight_kg;
            const family = rows[0].family || 'oil-injected';
            const score = Math.max(0, 100 - Math.abs(kwAt - reqKw) / reqKw * 100 - (extrapolated ? 15 : 0));
            return { type, category: 'fixed', family, fad: fadAt, kw: kwAt, weight, score, extrapolated };
        }

        function evaluatePowerVSD(type, rows, reqKw, pressure) {
            const minPairs = rows.map(r => ({ x: r.pressure_bar, y: r.min_ls }));
            const maxPairs = rows.map(r => ({ x: r.pressure_bar, y: r.max_ls }));
            const kwPairs = rows.map(r => ({ x: r.pressure_bar, y: r.kw }));
            const { y: minAt } = interp(minPairs, pressure);
            const { y: maxAt, extrapolated } = interp(maxPairs, pressure);
            const { y: kwAt } = interp(kwPairs, pressure);
            const weight = rows[0].weight_kg;
            const family = rows[0].family || 'oil-injected';
            const score = Math.max(0, 100 - Math.abs(kwAt - reqKw) / reqKw * 100 - (extrapolated ? 15 : 0));
            return { type, category: 'vsd', family, fad: maxAt, fadMin: minAt, fadMax: maxAt, kw: kwAt, weight, score,
                extrapolated };
        }

        let lastCandidates = [];

        function runFinder() {
            const pressure = state.pressureBar;
            renderGauge(pressure);
            let candidates = [];

            if (searchMode === 'fad') {
                const fadLs = state.fadLs;
                const estimate = computeFormulaEstimate(fadLs, pressure);
                document.getElementById('estBox1Label').innerHTML =
                    `Estimated required power (<span>${units.power}</span>)`;
                const estKwDisp = kwToUnit(estimate.kw, units.power);
                document.getElementById('estKw').innerHTML =
                    `${estKwDisp.toFixed(1)}<span class="funit">${units.power}</span>`;
                const estWDisp = estimate.weight != null ? kgToUnit(estimate.weight, units.weight) : null;
                document.getElementById('estWeight').innerHTML = estWDisp != null ?
                    `${Math.round(estWDisp)}<span class="funit">${units.weight}</span>` : '—';

                if (currentType === 'all' || currentType === 'fixed') {
                    Object.entries(fixedByType).forEach(([type, rows]) => { const r = evaluateFixed(type, rows, fadLs,
                        pressure); if (r) candidates.push(r); });
                }
                if (currentType === 'all' || currentType === 'vsd') {
                    Object.entries(vsdByType).forEach(([type, rows]) => { const r = evaluateVSD(type, rows, fadLs,
                        pressure); if (r) candidates.push(r); });
                }
            } else {
                const kwReq = state.kwBase;
                const estimate = computeFormulaEstimateFromKw(kwReq, pressure);
                document.getElementById('estBox1Label').innerHTML =
                    `Estimated available flow (<span>${fadUnitLabel()}</span>)`;
                const estFadDisp = fromLs(estimate.fad, units.fad);
                document.getElementById('estKw').innerHTML =
                    `${estFadDisp.toFixed(1)}<span class="funit">${fadUnitLabel()}</span>`;
                const estWDisp = estimate.weight != null ? kgToUnit(estimate.weight, units.weight) : null;
                document.getElementById('estWeight').innerHTML = estWDisp != null ?
                    `${Math.round(estWDisp)}<span class="funit">${units.weight}</span>` : '—';

                if (currentType === 'all' || currentType === 'fixed') {
                    Object.entries(fixedByType).forEach(([type, rows]) => { const r = evaluatePowerFixed(type, rows,
                        kwReq, pressure); if (r) candidates.push(r); });
                }
                if (currentType === 'all' || currentType === 'vsd') {
                    Object.entries(vsdByType).forEach(([type, rows]) => { const r = evaluatePowerVSD(type, rows, kwReq,
                        pressure); if (r) candidates.push(r); });
                }
            }

            if (currentFamily !== 'all') { candidates = candidates.filter(c => c.family === currentFamily); }
            if (document.getElementById('chkWeight').checked) { candidates = candidates.filter(c => c.weight <= state
                    .maxWeightKg); }
            candidates.sort((a, b) => b.score - a.score);
            candidates = candidates.slice(0, 6);

            const list = document.getElementById('resultsList');
            document.getElementById('resultsCount').textContent = candidates.length ? `${candidates.length} matches` : '';
            if (!candidates.length) {
                list.innerHTML =
                    `<div class="empty-note">No model in the database covers this flow/power and pressure with the current filters — try loosening the filters or adjusting the values.</div>`;
                return;
            }
            lastCandidates = candidates;
            list.innerHTML = candidates.map((c, i) => {
                const fadMinDisp = fromLs(c.fadMin ?? c.fad, units.fad);
                const fadMaxDisp = fromLs(c.fadMax ?? c.fad, units.fad);
                const fadDisp = c.category === 'vsd' ? `${fadMinDisp.toFixed(0)}–${fadMaxDisp.toFixed(0)}` :
                    fadMaxDisp.toFixed(1);
                const kwDisp = kwToUnit(c.kw, units.power);
                const wDisp = kgToUnit(c.weight, units.weight);
                return `<div class="card ${i===0?'top':''}">
              <div class="rank">${i+1}</div>
              <div class="card-main">
                <span class="name">${c.type}</span>
                <span class="badge ${c.category}">${c.category==='vsd'?'VSD':'Fixed'}</span>
                <span class="badge oilfree">${c.family==='oil-free'?'Oil-free':'Oil-injected'}</span>
                <div class="specs">
                  <span class="spec">FAD: <b>${fadDisp} ${fadUnitLabel()}</b></span>
                  <span class="spec">Power: <b>${kwDisp.toFixed(1)} ${units.power}</b></span>
                  <span class="spec">Weight: <b>${Math.round(wDisp)} ${units.weight}</b></span>
                  ${c.extrapolated?'<span class="spec" style="color:var(--mid)">⚠ outside catalog data range</span>':''}
                </div>
                <button class="add-to-pkg-btn" onclick="addToPackage(${i}, this)">+ Add to package (choose dryer &amp; filters)</button>
              </div>
              <div class="match-score">
                <div class="pct" style="color:${c.score>=85?'var(--safe)':c.score>=60?'var(--mid)':'var(--high)'}">${Math.round(c.score)}%</div>
                <div class="lbl">match</div>
              </div>
            </div>`;
            }).join('');
        }

        // ============================================================
        // 6. COMPRESSOR LOOKUP
        // ============================================================
        const modelSelect = document.getElementById('modelSelect');
        modelSelect.innerHTML = allTypes.map(o =>
            `<option value="${o.cat}::${o.t}">${o.t}${o.cat==='vsd'?' (VSD)':''}</option>`).join('');
        modelSelect.addEventListener('change', renderLookup);

        function renderLookup() {
            const [cat, type] = modelSelect.value.split('::');
            const rows = (cat === 'fixed' ? fixedByType[type] : vsdByType[type]).slice().sort((a, b) => a.pressure_bar - b
                .pressure_bar);
            const weight = rows[0].weight_kg,
                kw = rows[0].kw,
                family = rows[0].family || 'oil-injected';
            const pUnit = units.pressure;
            const tableRows = rows.map(r => {
                const pDisp = barToUnit(r.pressure_bar, pUnit).toFixed(pUnit === 'bar' ? 1 : 0);
                if (cat === 'fixed') {
                    // حساب m³/min = l/s * 0.06
                    const m3min = (r.fad_ls * 0.06).toFixed(2);
                    return `<tr><td>${pDisp}</td><td>${r.fad_ls.toFixed(1)}</td><td>${m3min}</td><td>${(r.fad_ls*3.6).toFixed(0)}</td><td>${(r.fad_ls*2.1189).toFixed(0)}</td></tr>`;
                }
                const m3minMin = (r.min_ls * 0.06).toFixed(2);
                const m3minMax = (r.max_ls * 0.06).toFixed(2);
                return `<tr><td>${pDisp}</td><td>${r.min_ls.toFixed(0)} – ${r.max_ls.toFixed(0)}</td><td>${m3minMin} – ${m3minMax}</td><td>${(r.min_ls*3.6).toFixed(0)} – ${(r.max_ls*3.6).toFixed(0)}</td><td>${(r.min_ls*2.1189).toFixed(0)} – ${(r.max_ls*2.1189).toFixed(0)}</td></tr>`;
            }).join('');
            const validation = rows.map(r => {
                const fadForFormula = cat === 'fixed' ? r.fad_ls : (r.min_ls + r.max_ls) / 2;
                const est = computeFormulaEstimate(fadForFormula, r.pressure_bar);
                const errPct = Math.abs(est.kw - kw) / kw * 100;
                return { p: barToUnit(r.pressure_bar, pUnit), est: kwToUnit(est.kw, units.power), actual: kwToUnit(
                        kw, units.power), err: errPct };
            });
            const kwDisp = kwToUnit(kw, units.power),
                wDisp = kgToUnit(weight, units.weight);
            document.getElementById('lookupContent').innerHTML = `
            <div class="stat-row">
              <div class="stat"><div class="n">${kwDisp.toFixed(1)}</div><div class="l">${units.power} (${units.power==='kw'?Math.round(kw*1.341)+' hp':kw+' kW'})</div></div>
              <div class="stat"><div class="n">${Math.round(wDisp)}</div><div class="l">${units.weight} (unit weight)</div></div>
              <div class="stat"><div class="n">${rows.length}</div><div class="l">Pressure variants</div></div>
              <div class="stat"><div class="n">${cat==='vsd'?'VSD':'Fixed'}</div><div class="l">Drive type</div></div>
              <div class="stat"><div class="n">${family==='oil-free'?'Oil-free':'Oil-inj.'}</div><div class="l">Oil system</div></div>
            </div>
            <div class="lookup-grid">
              <div class="panel">
                <p class="panel-title">Performance table by pressure</p>
                <table><thead><tr><th>${pUnit}</th><th>l/s</th><th>m³/min</th><th>m³/h</th><th>cfm</th></tr></thead><tbody>${tableRows}</tbody></table>
              </div>
              <div class="panel">
                <p class="panel-title">Catalog vs. general equation</p>
                ${validation.map(v=>`<div class="validation-row">
                  <span>at ${v.p.toFixed(pUnit==='bar'?1:0)} ${pUnit}</span>
                  <span>Catalog: <b style="color:var(--text)">${v.actual.toFixed(1)} ${units.power}</b> — Equation: <b style="color:var(--brass)">${v.est.toFixed(1)} ${units.power}</b></span>
                  <span class="${v.err<10?'err-ok':'err-bad'}">${v.err.toFixed(1)}%±</span>
                </div>`).join('')}
                <p class="formula-note">Error between the general equation's estimate and this model's actual catalog figures — lower is more accurate.</p>
              </div>
            </div>`;
        }

        // ============================================================
        // 7. DRYER FUNCTIONS
        // ============================================================
        const dryerByType = groupByType(DRYER_DATA);
        let dryerTypeFilter = 'all';
        let dryerMargin = 20;

        function calcK1(tempC) {
            const pts = [{ x: 20, y: 1.1 }, { x: 30, y: 1.0 }, { x: 35, y: 1.0 }, { x: 45, y: 0.8 }, { x: 50, y: 0.7 },
            { x: 60, y: 0.55 }];
            return interp(pts.map(p => ({ x: p.x, y: p.y })), tempC).y;
        }

        function calcK2(tempC) {
            const pts = [{ x: 15, y: 1.05 }, { x: 25, y: 1.0 }, { x: 40, y: 0.85 }, { x: 50, y: 0.72 }];
            return interp(pts, tempC).y;
        }

        function calcK3(pressureBar) {
            const pts = [{ x: 4, y: 0.85 }, { x: 7, y: 1.0 }, { x: 10, y: 1.1 }, { x: 13, y: 1.18 }, { x: 16, y: 1.25 }];
            return interp(pts, pressureBar).y;
        }

        function calcK4(dewC) {
            const pts = [{ x: 3, y: 1.0 }, { x: -10, y: 0.92 }, { x: -20, y: 0.84 }, { x: -40, y: 0.7 }];
            return interp(pts, dewC).y;
        }

        function runDryerFinder() {
            document.getElementById('dryerFadUnitTag').textContent = fadUnitLabel();
            document.getElementById('dryerPressureUnitTag').textContent = units.pressure;

            const reqFadDisplay = parseFloat(document.getElementById('dryerInFad').value) || 0;
            const reqFadRaw = toLs(reqFadDisplay, units.fad);
            const reqPressureDisplay = parseFloat(document.getElementById('dryerInPressure').value) || 7.5;
            const reqPressure = unitToBar(reqPressureDisplay, units.pressure);
            const inletTemp = parseFloat(document.getElementById('dryerInletTemp').value) || 35;
            const ambientTemp = parseFloat(document.getElementById('dryerAmbientTemp').value) || 25;
            const dewPoint = parseFloat(document.getElementById('dryerDewPoint').value) || 3;

            const K1 = calcK1(inletTemp),
                K2 = calcK2(ambientTemp),
                K3 = calcK3(reqPressure),
                K4 = calcK4(dewPoint);
            const combined = K1 * K2 * K3 * K4;
            const adjustedFad = reqFadRaw / combined;
            const finalFad = adjustedFad * (1 + dryerMargin / 100);

            const suggestedTech = dewPoint <= -5 ? 'Desiccant' : 'Refrigerant';

            document.getElementById('dryerFactorBreakdown').innerHTML = `
            <div class="formula-grid" style="grid-template-columns:repeat(4,1fr);">
              <div class="formula-box"><div class="flabel">K1 · inlet temp</div><div class="fval" style="font-size:19px;">${K1.toFixed(2)}</div></div>
              <div class="formula-box"><div class="flabel">K2 · ambient</div><div class="fval" style="font-size:19px;">${K2.toFixed(2)}</div></div>
              <div class="formula-box"><div class="flabel">K3 · pressure</div><div class="fval" style="font-size:19px;">${K3.toFixed(2)}</div></div>
              <div class="formula-box"><div class="flabel">K4 · dew point</div><div class="fval" style="font-size:19px;">${K4.toFixed(2)}</div></div>
            </div>
            <div class="formula-grid" style="margin-top:10px;">
              <div class="formula-box">
                <div class="flabel">Combined factor (K1×K2×K3×K4)</div>
                <div class="fval">${combined.toFixed(3)}</div>
              </div>
              <div class="formula-box">
                <div class="flabel">Required dryer capacity (+${dryerMargin}% safety) — ${fadUnitLabel()}</div>
                <div class="fval">${fromLs(finalFad, units.fad).toFixed(1)}</div>
              </div>
            </div>
            <p class="formula-note">
              Dryer Capacity = FAD ÷ (K1 × K2 × K3 × K4) = ${fromLs(reqFadRaw,units.fad).toFixed(1)} ÷ ${combined.toFixed(3)} = <b style="color:var(--brass)">${fromLs(adjustedFad,units.fad).toFixed(1)} ${fadUnitLabel()}</b>,
              then +${dryerMargin}% safety margin → <b style="color:var(--brass)">${fromLs(finalFad,units.fad).toFixed(1)} ${fadUnitLabel()}</b>.
              Suggested technology for a ${dewPoint}°C dew point: <b style="color:var(--text)">${suggestedTech}</b>.
            </p>`;

            let candidates = [];
            Object.entries(dryerByType).forEach(([type, rows]) => {
                const r = rows[0];
                if (dryerTypeFilter !== 'all' && r.dryer_type !== dryerTypeFilter) return;
                if (r.max_pressure_bar < reqPressure * 0.98) return;
                if (r.fad_ls < finalFad * 0.98) return;
                const oversize = r.fad_ls / finalFad;
                const score = Math.max(0, 100 - (oversize - 1) * 60);
                candidates.push({ type, dryer_type: r.dryer_type, fad_ls: r.fad_ls, power: r.power_kw, weight: r
                        .weight_kg, max_p: r.max_pressure_bar, score });
            });
            candidates.sort((a, b) => b.score - a.score);
            candidates = candidates.slice(0, 6);
            const list = document.getElementById('dryerResultsList');
            document.getElementById('dryerResultsCount').textContent = candidates.length ? `${candidates.length} matches` :
                '';
            if (!candidates.length) {
                list.innerHTML =
                    `<div class="empty-note">No dryer model covers the corrected required capacity (${fromLs(finalFad,units.fad).toFixed(1)} ${fadUnitLabel()}) with the current filter.</div>`;
                return;
            }
            const typeLabel = { refrigerant: 'Refrigerant', desiccant_heatless: 'Desiccant (heatless)',
                desiccant_blower: 'Desiccant (blower)' };
            list.innerHTML = candidates.map((c, i) => {
                const fadDisp = fromLs(c.fad_ls, units.fad);
                const kwDisp = kwToUnit(c.power, units.power);
                const wDisp = kgToUnit(c.weight, units.weight);
                return `<div class="card ${i===0?'top':''}">
              <div class="rank">${i+1}</div>
              <div class="card-main">
                <span class="name">${c.type}</span>
                <span class="badge fixed">${typeLabel[c.dryer_type]||c.dryer_type}</span>
                <div class="specs">
                  <span class="spec">Capacity: <b>${fadDisp.toFixed(1)} ${fadUnitLabel()}</b></span>
                  <span class="spec">Max pressure: <b>${barToUnit(c.max_p,units.pressure).toFixed(1)} ${units.pressure}</b></span>
                  <span class="spec">Power: <b>${kwDisp.toFixed(2)} ${units.power}</b></span>
                  <span class="spec">Weight: <b>${Math.round(wDisp)} ${units.weight}</b></span>
                </div>
              </div>
              <div class="match-score"><div class="pct" style="color:${c.score>=85?'var(--safe)':c.score>=60?'var(--mid)':'var(--high)'}">${Math.round(c.score)}%</div><div class="lbl">match</div></div>
            </div>`;
            }).join('');
        }

        const dryerModelSelect = document.getElementById('dryerModelSelect');
        dryerModelSelect.innerHTML = Object.keys(dryerByType).map(t => `<option value="${t}">${t}</option>`).join('');
        dryerModelSelect.addEventListener('change', renderDryerLookup);

        function renderDryerLookup() {
            const type = dryerModelSelect.value;
            const r = dryerByType[type][0];
            const typeLabel = { refrigerant: 'Refrigerant', desiccant_heatless: 'Desiccant (heatless)',
                desiccant_blower: 'Desiccant (blower purge)' };
            document.getElementById('dryerLookupContent').innerHTML = `
            <div class="panel" style="margin-top:14px;">
              <div class="stat-row">
                <div class="stat"><div class="n">${fromLs(r.fad_ls,units.fad).toFixed(1)}</div><div class="l">${fadUnitLabel()} capacity</div></div>
                <div class="stat"><div class="n">${barToUnit(r.max_pressure_bar,units.pressure).toFixed(1)}</div><div class="l">${units.pressure} max pressure</div></div>
                <div class="stat"><div class="n">${kwToUnit(r.power_kw,units.power).toFixed(2)}</div><div class="l">${units.power} power</div></div>
                <div class="stat"><div class="n">${Math.round(kgToUnit(r.weight_kg,units.weight))}</div><div class="l">${units.weight} weight</div></div>
                <div class="stat"><div class="n">${typeLabel[r.dryer_type]||r.dryer_type}</div><div class="l">Technology</div></div>
              </div>
            </div>`;
        }

        // ============================================================
        // 8. FILTER FINDER
        // ============================================================
        let filterSeriesFilter = 'all';

        function correctionFactor(key, x) {
            const pts = FILTER_CORRECTIONS[key];
            if (!pts) return 1;
            if (x <= pts[0][0]) return pts[0][1];
            if (x >= pts[pts.length - 1][0]) return pts[pts.length - 1][1];
            for (let i = 0; i < pts.length - 1; i++) {
                if (x >= pts[i][0] && x <= pts[i + 1][0]) {
                    const t = (x - pts[i][0]) / (pts[i + 1][0] - pts[i][0]);
                    return pts[i][1] + t * (pts[i + 1][1] - pts[i][1]);
                }
            }
            return 1;
        }

        function initFilterUI() {
            const container = document.getElementById('segFilterSeries');
            const groups = {};
            FILTER_FAMILIES.forEach(f => {
                if (!groups[f.group]) groups[f.group] = [];
                groups[f.group].push(f);
            });
            let html = `<button class="active" data-val="all">All</button>`;
            Object.keys(groups).forEach(g => {
                groups[g].forEach(f => {
                    html +=
                        `<button data-val="${f.key}">${f.key}</button>`;
                });
            });
            container.innerHTML = html;

            container.addEventListener('click', e => {
                const btn = e.target.closest('button');
                if (!btn) return;
                [...container.children].forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                filterSeriesFilter = btn.dataset.val;
                runFilterFinder();
            });

            const legend = document.getElementById('filterLegend');
            const badgeMap = { dd: 'dd', pd: 'pd', ud: 'ud', qd: 'qd', mv: 'mv', hp: 'hp' };
            const labelMap = { dd: 'DD · Coalescing', pd: 'PD · Fine', ud: 'UD · Ultimate', qd: 'QD · Oil vapor',
                mv: 'MV · Vacuum', hp: 'High pressure' };
            const seen = {};
            FILTER_FAMILIES.forEach(f => {
                const b = badgeMap[f.badge] || 'dd';
                if (!seen[b]) {
                    seen[b] = true;
                    legend.innerHTML += `<span class="${b}">${labelMap[b]||b.toUpperCase()}</span>`;
                }
            });

            const seriesLookup = document.getElementById('filterSeriesLookup');
            seriesLookup.innerHTML = FILTER_FAMILIES.map(f =>
                `<option value="${f.key}">${f.key} — ${f.label.split('—')[1]?f.label.split('—')[1].trim():f.label}</option>`
                ).join('');
            seriesLookup.addEventListener('change', populateFilterSizes);
            populateFilterSizes();

            document.getElementById('filterInFad').addEventListener('input', runFilterFinder);
            document.getElementById('filterInPressure').addEventListener('input', runFilterFinder);
            document.getElementById('filterInTemp').addEventListener('input', runFilterFinder);
            document.getElementById('filterInVacuum').addEventListener('input', runFilterFinder);
        }

        function populateFilterSizes() {
            const key = document.getElementById('filterSeriesLookup').value;
            const fam = FILTER_FAMILIES.find(f => f.key === key);
            if (!fam) return;
            const rows = FILTER_SIZING[fam.sizing] || [];
            const sizeLookup = document.getElementById('filterSizeLookup');
            sizeLookup.innerHTML = rows.map(r =>
                `<option value="${r.size}">${r.size} — ${fromLs(r.fad_ls,units.fad).toFixed(1)} ${fadUnitLabel()} (${r.connection||'—'})</option>`
                ).join('');
            sizeLookup.addEventListener('change', renderFilterLookup);
            renderFilterLookup();
        }

        function runFilterFinder() {
            document.getElementById('filterFadUnitTag').textContent = fadUnitLabel();
            const reqFadDisplay = parseFloat(document.getElementById('filterInFad').value) || 0;
            const reqFad = toLs(reqFadDisplay, units.fad);
            const pressure = parseFloat(document.getElementById('filterInPressure').value) || 7;
            const temp = parseFloat(document.getElementById('filterInTemp').value) || 20;
            const vacuum = parseFloat(document.getElementById('filterInVacuum').value) || 0.5;

            const selectedFam = FILTER_FAMILIES.find(f => f.key === filterSeriesFilter) || FILTER_FAMILIES[0];
            const isVacuum = selectedFam.vacuumBased || false;
            const isQDT = selectedFam.correction === 'qdt';
            document.getElementById('filterTempField').style.display = isQDT ? 'block' : 'none';
            document.getElementById('filterVacuumField').style.display = isVacuum ? 'block' : 'none';
            document.getElementById('filterInfoBox').innerHTML = isVacuum ?
                `<b>MV:</b> Medical vacuum filters — capacity corrected linearly for actual vacuum level.` :
                isQDT ?
                `<b>QDT:</b> Activated carbon tower — uses Kt (inlet temp) and Kp (inlet pressure) correction.` :
                `<b>Filter correction:</b> Capacity corrected for actual inlet pressure using Atlas Copco tables — nameplate capacity at 7 bar(a), 25°C.`;

            let candidates = [];
            ALL_FILTER_ENTRIES.forEach(entry => {
                if (filterSeriesFilter !== 'all' && entry.key !== filterSeriesFilter) return;

                let factor = 1;
                const corrKey = entry.correction;
                if (entry.vacuumBased) {
                    factor = correctionFactor('mv', vacuum);
                } else if (corrKey === 'qdt') {
                    const Kt = correctionFactor('qdt_kt', temp);
                    const Kp = correctionFactor('qdt_kp', pressure);
                    factor = Kt * Kp;
                } else if (corrKey === 'std' || corrKey === 'h20al' || corrKey === 'h50' || corrKey === 'h100') {
                    factor = correctionFactor(corrKey, pressure);
                } else {
                    factor = correctionFactor('std', pressure);
                }

                const correctedFad = entry.fad_ls * factor;
                if (correctedFad < reqFad * 0.95) return;
                const oversize = correctedFad / reqFad;
                const score = Math.max(0, 100 - (oversize - 1) * 70);
                candidates.push({ ...entry, correctedFad, factor, score, oversize });
            });

            candidates.sort((a, b) => b.score - a.score);
            candidates = candidates.slice(0, 8);

            const list = document.getElementById('filterResultsList');
            document.getElementById('filterResultsCount').textContent = candidates.length ? `${candidates.length} matches` :
                '';
            if (!candidates.length) {
                list.innerHTML =
                    `<div class="empty-note">No filter covers the required flow (${fromLs(reqFad,units.fad).toFixed(1)} ${fadUnitLabel()}) with the current series. Try adjusting flow, pressure, or choose a different series.</div>`;
                return;
            }

            list.innerHTML = candidates.map((c, i) => {
                const fadDisp = fromLs(c.correctedFad, units.fad);
                const baseDisp = fromLs(c.fad_ls, units.fad);
                const badgeClass = c.badge || 'dd';
                return `<div class="card ${i===0?'top':''}">
              <div class="rank">${i+1}</div>
              <div class="card-main">
                <span class="name">${c.key} ${c.size}</span>
                <span class="filter-result-badge ${badgeClass}">${c.key}</span>
                <span class="badge fixed">${c.grade}</span>
                <div class="specs">
                  <span class="spec">Nameplate: <b>${baseDisp.toFixed(1)} ${fadUnitLabel()}</b></span>
                  <span class="spec">Corrected: <b>${fadDisp.toFixed(1)} ${fadUnitLabel()}</b></span>
                  <span class="spec">Connection: <b>${c.connection||'—'}</b></span>
                  <span class="spec">Factor: <b>${c.factor.toFixed(2)}</b></span>
                </div>
              </div>
              <div class="match-score"><div class="pct" style="color:${c.score>=85?'var(--safe)':c.score>=60?'var(--mid)':'var(--high)'}">${Math.round(c.score)}%</div><div class="lbl">match</div></div>
            </div>`;
            }).join('');

            const corrKey = selectedFam.correction || 'std';
            let pts = FILTER_CORRECTIONS[corrKey] || FILTER_CORRECTIONS['std'];
            let unitLbl = selectedFam.vacuumBased ? 'bar(a) vacuum' : 'bar(a)';
            let tableHtml =
                `<table><thead><tr>${pts.map(p=>`<th>${p[0]} ${unitLbl}</th>`).join('')}</tr></thead><tbody><tr>${pts.map(p=>`<td>${p[1]}</td>`).join('')}</tr></tbody></table>`;
            let currentFactor = candidates.length ? candidates[0].factor : 1;
            document.getElementById('filterCorrectionTable').innerHTML = `${tableHtml}
            <p class="formula-note">Current condition: ${selectedFam.vacuumBased?`vacuum ${vacuum} bar(a)`:isQDT?`${temp}°C, ${pressure} bar(a) (Kt×Kp)`:`${pressure} bar(a)`} → correction factor <b style="color:var(--brass)">${currentFactor.toFixed(2)}</b>. Actual capacity = nameplate × factor.</p>`;
        }

        function renderFilterLookup() {
            const key = document.getElementById('filterSeriesLookup').value;
            const size = document.getElementById('filterSizeLookup').value;
            const fam = FILTER_FAMILIES.find(f => f.key === key);
            if (!fam) return;
            const rows = FILTER_SIZING[fam.sizing] || [];
            const row = rows.find(r => r.size === size);
            if (!row) {
                document.getElementById('filterLookupContent').innerHTML =
                    `<div class="panel" style="margin-top:14px;"><div class="empty-note">Filter not found.</div></div>`;
                return;
            }
            const fadDisp = fromLs(row.fad_ls, units.fad);
            const badgeClass = fam.badge || 'dd';
            document.getElementById('filterLookupContent').innerHTML = `
            <div class="panel" style="margin-top:14px;">
              <div class="stat-row">
                <div class="stat"><div class="n">${fam.key} ${row.size}</div><div class="l"><span class="filter-result-badge ${badgeClass}">${fam.key}</span> ${fam.contaminant}</div></div>
                <div class="stat"><div class="n">${fadDisp.toFixed(1)}</div><div class="l">${fadUnitLabel()} capacity</div></div>
                <div class="stat"><div class="n">${row.connection||'—'}</div><div class="l">Connection</div></div>
                <div class="stat"><div class="n">${fam.grade}</div><div class="l">Grade</div></div>
                <div class="stat"><div class="n">${fam.group}</div><div class="l">Series group</div></div>
              </div>
            </div>`;
        }

        // ============================================================
        // 9. RECEIVER / TANK
        // ============================================================
        let tankControl = 'fixed';

        document.getElementById('segTankControl').addEventListener('click', e => {
            const btn = e.target.closest('button');
            if (!btn) return;
            [...e.currentTarget.children].forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            tankControl = btn.dataset.val;
            runTankCalc();
        });
        document.getElementById('tankInFad').addEventListener('input', runTankCalc);

        function runTankCalc() {
            document.getElementById('tankFadUnitTag').textContent = fadUnitLabel();
            const fadDisplay = parseFloat(document.getElementById('tankInFad').value) || 0;
            const fadLs = toLs(fadDisplay, units.fad);
            const minFactor = tankControl === 'fixed' ? 6 : 2;
            const recFactor = tankControl === 'fixed' ? 10 : 3;
            document.getElementById('tankMin').innerHTML = `${Math.round(fadLs*minFactor)}<span class="funit">L</span>`;
            document.getElementById('tankRec').innerHTML = `${Math.round(fadLs*recFactor)}<span class="funit">L</span>`;
        }

        // ============================================================
        // 10. SYSTEM PACKAGE BUILDER
        // ============================================================
        let packages = [];
        let builder = null;

        function loadPackages() {
            try {
                const raw = localStorage.getItem('cate_air_packages_v2');
                packages = raw ? JSON.parse(raw) : [];
            } catch (e) { packages = []; }
        }

        function savePackages() {
            try { localStorage.setItem('cate_air_packages_v2', JSON.stringify(packages)); } catch (e) {}
        }

        function addToPackage(i, btnEl) {
            const c = lastCandidates[i];
            if (!c) return;
            builder = {
                compressor: { ...c },
                pressure: state.pressureBar,
                dryerOptions: [],
                selectedDryer: null,
                filterOptions: [],
                selectedFilters: [],
                tankOptions: [],
                selectedTank: null,
                sourceBtn: btnEl,
                step: 0
            };
            document.querySelector('.maintab[data-main="packages"]').click();
            document.getElementById('builderPanel').style.display = 'block';
            document.getElementById('builderTankStep').style.display = 'none';
            document.getElementById('builderFilterStep').style.display = 'none';
            document.getElementById('btnConfirmPackage').style.display = 'none';
            renderBuilderCompressorSummary();
            renderBuilderDryerOptions();
        }

        function renderBuilderCompressorSummary() {
            const c = builder.compressor;
            const reqFad = c.fadMax ?? c.fad;
            const fadDisp = fromLs(reqFad, units.fad);
            const kwDisp = kwToUnit(c.kw, units.power);
            const wDisp = kgToUnit(c.weight, units.weight);
            const pDisp = barToUnit(builder.pressure, units.pressure);
            document.getElementById('builderCompressorSummary').innerHTML = `
            <div class="opt-card selected" style="cursor:default;">
              <div>
                <span class="opt-name">${c.type}</span>
                <span class="badge ${c.category}">${c.category==='vsd'?'VSD':'Fixed'}</span>
                <span class="badge oilfree">${c.family==='oil-free'?'Oil-free':'Oil-injected'}</span>
                <div class="opt-specs">FAD <b>${fadDisp.toFixed(1)} ${fadUnitLabel()}</b> · Power <b>${kwDisp.toFixed(1)} ${units.power}</b> · Weight <b>${Math.round(wDisp)} ${units.weight}</b> · Pressure <b>${pDisp.toFixed(pDisp<50?1:0)} ${units.pressure}</b></div>
              </div>
            </div>`;
        }

        function renderBuilderDryerOptions() {
            const c = builder.compressor;
            const reqFad = c.fadMax ?? c.fad;
            const reqPressure = builder.pressure;
            let options = [];
            Object.entries(dryerByType).forEach(([type, rows]) => {
                const r = rows[0];
                if (r.max_pressure_bar < reqPressure * 0.98) return;
                if (r.fad_ls < reqFad * 0.98) return;
                const oversize = r.fad_ls / reqFad;
                const score = Math.max(0, 100 - (oversize - 1) * 60);
                options.push({ type, dryer_type: r.dryer_type, fad_ls: r.fad_ls, power_kw: r.power_kw, weight_kg: r
                        .weight_kg, max_pressure_bar: r.max_pressure_bar, score });
            });
            options.sort((a, b) => b.score - a.score);
            options = options.slice(0, 8);
            builder.dryerOptions = options;
            const typeLabel = { refrigerant: 'Refrigerant', desiccant_heatless: 'Desiccant (heatless)',
                desiccant_blower: 'Desiccant (blower)' };
            const list = document.getElementById('builderDryerList');
            if (!options.length) {
                list.innerHTML =
                    `<div class="empty-note">No dryer in the database covers this compressor's flow/pressure.</div>`;
                return;
            }
            list.innerHTML = options.map((o, idx) => {
                const fadDisp = fromLs(o.fad_ls, units.fad);
                const kwDisp = kwToUnit(o.power_kw, units.power);
                return `<div class="opt-card" id="dryerOpt${idx}" onclick="selectBuilderDryer(${idx})">
              <div>
                <span class="opt-name">${o.type}</span>
                <div class="opt-specs">${typeLabel[o.dryer_type]||o.dryer_type} · Capacity <b>${fadDisp.toFixed(1)} ${fadUnitLabel()}</b> · Max <b>${barToUnit(o.max_pressure_bar,units.pressure).toFixed(1)} ${units.pressure}</b> · Power <b>${kwDisp.toFixed(2)} ${units.power}</b></div>
              </div>
              ${idx===0?'<span class="opt-badge">best match</span>':''}
            </div>`;
            }).join('');
        }

        function selectBuilderDryer(idx) {
            builder.selectedDryer = builder.dryerOptions[idx];
            document.querySelectorAll('#builderDryerList .opt-card').forEach((el, i) => el.classList.toggle('selected', i ===
                idx));
            document.getElementById('builderFilterStep').style.display = 'block';
            renderBuilderFilterOptions();
        }

        function renderBuilderFilterOptions() {
            const c = builder.compressor;
            const reqFad = c.fadMax ?? c.fad;
            const reqPressure = builder.pressure;

            let options = [];
            ALL_FILTER_ENTRIES.forEach(entry => {
                let factor = 1;
                const corrKey = entry.correction;
                if (entry.vacuumBased) {
                    factor = correctionFactor('mv', 0.5);
                } else if (corrKey === 'qdt') {
                    const Kt = correctionFactor('qdt_kt', 20);
                    const Kp = correctionFactor('qdt_kp', reqPressure);
                    factor = Kt * Kp;
                } else if (corrKey === 'std' || corrKey === 'h20al' || corrKey === 'h50' || corrKey === 'h100') {
                    factor = correctionFactor(corrKey, reqPressure);
                } else {
                    factor = correctionFactor('std', reqPressure);
                }
                const corrected = entry.fad_ls * factor;
                if (corrected < reqFad * 0.9) return;
                const oversize = corrected / reqFad;
                const score = Math.max(0, 100 - (oversize - 1) * 50);
                options.push({ ...entry, correctedFad: corrected, factor, score, oversize });
            });
            options.sort((a, b) => b.score - a.score);
            options = options.slice(0, 10);
            builder.filterOptions = options;

            const list = document.getElementById('builderFilterList');
            if (!options.length) {
                list.innerHTML =
                    `<div class="empty-note">No filters match this compressor's flow/pressure. Try adjusting filters.</div>`;
                return;
            }
            const badgeMap = { dd: 'dd', pd: 'pd', ud: 'ud', qd: 'qd', mv: 'mv', hp: 'hp' };
            list.innerHTML = options.map((o, idx) => {
                const fadDisp = fromLs(o.correctedFad, units.fad);
                const bc = badgeMap[o.badge] || 'dd';
                const sel = builder.selectedFilters.some(f => f.size === o.size && f.key === o.key);
                return `<div class="opt-card ${sel?'selected':''}" id="filterOpt${idx}" onclick="toggleBuilderFilter(${idx})">
              <div>
                <span class="opt-name">${o.key} ${o.size}</span>
                <span class="filter-result-badge ${bc}">${o.key}</span>
                <div class="opt-specs">${o.contaminant} · Capacity <b>${fadDisp.toFixed(1)} ${fadUnitLabel()}</b> · ${o.connection||'—'}</div>
              </div>
              ${sel?'<span class="opt-badge">selected</span>':''}
            </div>`;
            }).join('');
            updateBuilderFilterSummary();
        }

        function toggleBuilderFilter(idx) {
            const o = builder.filterOptions[idx];
            const existing = builder.selectedFilters.findIndex(f => f.size === o.size && f.key === o.key);
            if (existing >= 0) {
                builder.selectedFilters.splice(existing, 1);
            } else {
                builder.selectedFilters.push({ ...o });
            }
            renderBuilderFilterOptions();
            if (builder.selectedFilters.length > 0) {
                document.getElementById('builderTankStep').style.display = 'block';
                renderBuilderTankOptions();
                document.getElementById('btnConfirmPackage').style.display = 'inline-block';
            } else {
                document.getElementById('builderTankStep').style.display = 'none';
                document.getElementById('btnConfirmPackage').style.display = 'none';
            }
        }

        function updateBuilderFilterSummary() {
            const el = document.getElementById('builderFilterSelectionSummary');
            if (!builder.selectedFilters.length) {
                el.innerHTML = '';
                return;
            }
            el.innerHTML =
                `<div class="info-box" style="margin-top:0;"><b>Selected filters:</b> ${builder.selectedFilters.map(f=>`${f.key} ${f.size}`).join(' → ')}</div>`;
        }

        function renderBuilderTankOptions() {
            const c = builder.compressor;
            const reqFad = c.fadMax ?? c.fad;
            const minFactor = c.category === 'fixed' ? 6 : 2;
            const recFactor = c.category === 'fixed' ? 10 : 3;
            const minL = Math.round(reqFad * minFactor);
            const recL = Math.round(reqFad * recFactor);
            const standardSizes = [90, 200, 250, 270, 500, 900, 1000];
            const list = document.getElementById('builderTankList');
            list.innerHTML = `
            <div class="info-box" style="margin-top:0; margin-bottom:10px;">Recommended range for this compressor: <b>${minL} – ${recL} L</b> (rule of thumb, ${c.category==='vsd'?'VSD':'fixed-speed'} control).</div>
            ${standardSizes.map((v,idx)=>{
              const isRec = v>=minL && v<=recL*1.5;
              return `<div class="opt-card" id="tankOpt${idx}" onclick="selectBuilderTank(${v}, ${idx})">
                <div><span class="opt-name">${v} L</span></div>
                ${isRec?'<span class="opt-badge">recommended range</span>':''}
              </div>`;
            }).join('')}
            <div class="opt-custom-row">
              <input type="number" id="customTankVal" placeholder="Custom size">
              <button class="pkg-btn" onclick="selectBuilderTank(parseFloat(document.getElementById('customTankVal').value)||0, -1)">Use custom size (L)</button>
            </div>`;
        }

        function selectBuilderTank(volume, idx) {
            if (!volume) return;
            builder.selectedTank = volume;
            document.querySelectorAll('#builderTankList .opt-card').forEach((el, i) => el.classList.toggle('selected', i ===
                idx));
            document.getElementById('btnConfirmPackage').style.display = 'inline-block';
        }

        document.getElementById('btnCancelBuilder').addEventListener('click', () => {
            builder = null;
            document.getElementById('builderPanel').style.display = 'none';
        });

        document.getElementById('btnConfirmPackage').addEventListener('click', () => {
            if (!builder || !builder.selectedDryer || builder.selectedFilters.length === 0 || !builder.selectedTank)
                return;
            const c = builder.compressor;
            packages.push({
                id: Date.now(),
                compressor: {
                    type: c.type,
                    category: c.category,
                    family: c.family,
                    fad_ls: c.fadMax ?? c.fad,
                    fadMin_ls: c.fadMin ?? null,
                    kw: c.kw,
                    weight_kg: c.weight,
                    pressure_bar: builder.pressure
                },
                dryer: {
                    type: builder.selectedDryer.type,
                    dryer_type: builder.selectedDryer.dryer_type,
                    fad_ls: builder.selectedDryer.fad_ls,
                    power_kw: builder.selectedDryer.power_kw,
                    weight_kg: builder.selectedDryer.weight_kg,
                    max_pressure_bar: builder.selectedDryer.max_pressure_bar
                },
                filters: builder.selectedFilters.map(f => ({
                    key: f.key,
                    size: f.size,
                    fad_ls: f.fad_ls,
                    connection: f.connection || '—',
                    contaminant: f.contaminant || ''
                })),
                tank_liters: builder.selectedTank
            });
            savePackages();
            renderPackages();
            if (builder.sourceBtn) {
                builder.sourceBtn.classList.add('added');
                builder.sourceBtn.textContent = '✓ Added to package';
            }
            builder = null;
            document.getElementById('builderPanel').style.display = 'none';
        });

        function removePackage(id) {
            packages = packages.filter(p => p.id !== id);
            savePackages();
            renderPackages();
        }

        document.getElementById('btnClearPackages').addEventListener('click', () => {
            if (!packages.length) return;
            if (!confirm('Remove all saved packages? This cannot be undone.')) return;
            packages = [];
            savePackages();
            renderPackages();
        });

        document.getElementById('btnDownloadPackages').addEventListener('click', downloadPackagesCSV);

        function downloadPackagesCSV() {
            if (!packages.length) { alert('No saved packages to download yet.'); return; }
            const typeLabel = { refrigerant: 'Refrigerant', desiccant_heatless: 'Desiccant heatless',
                desiccant_blower: 'Desiccant blower-purge' };
            const headers = ['Compressor Model', 'Drive Type', 'Oil System', 'Operating Pressure (bar)',
                'Compressor FAD (l/s)', 'Compressor Power (kW)', 'Compressor Weight (kg)',
                'Dryer Model', 'Dryer Technology', 'Dryer Capacity (l/s)', 'Dryer Max Pressure (bar)',
                'Dryer Power (kW)', 'Dryer Weight (kg)',
                'Filters (key/size)',
                'Receiver Volume (L)'
            ];
            const rows = packages.map(p => {
                const filterStr = p.filters.map(f => `${f.key} ${f.size}`).join(' → ');
                return [
                    p.compressor.type, p.compressor.category === 'vsd' ? 'VSD' : 'Fixed', p.compressor.family ===
                    'oil-free' ? 'Oil-free' : 'Oil-injected',
                    p.compressor.pressure_bar.toFixed(1), p.compressor.fad_ls.toFixed(1), p.compressor.kw
                    .toFixed(1), p.compressor.weight_kg,
                    p.dryer.type, typeLabel[p.dryer.dryer_type] || p.dryer.dryer_type, p.dryer.fad_ls.toFixed(
                        1), p.dryer.max_pressure_bar.toFixed(1), p.dryer.power_kw.toFixed(2), p.dryer
                    .weight_kg,
                    filterStr,
                    p.tank_liters
                ];
            });
            const csv = [headers, ...rows].map(r => r.map(v => `"${String(v).replace(/"/g,'""')}"`).join(',')).join(
                '\r\n');
            const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'cate_system_packages.csv';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }

        function renderPackages() {
            const badge = document.getElementById('packageCountBadge');
            badge.style.display = packages.length ? 'inline-block' : 'none';
            badge.textContent = packages.length;
            const list = document.getElementById('packagesList');
            if (!packages.length) {
                list.innerHTML =
                    `<div class="empty-note">No saved packages yet — add one from the Compressors → Find by demand tab.</div>`;
                return;
            }
            const typeLabel = { refrigerant: 'Refrigerant', desiccant_heatless: 'Desiccant (heatless)',
                desiccant_blower: 'Desiccant (blower-purge)' };
            list.innerHTML = packages.slice().reverse().map(p => {
                const compFad = fromLs(p.compressor.fad_ls, units.fad);
                const compKw = kwToUnit(p.compressor.kw, units.power);
                const compW = kgToUnit(p.compressor.weight_kg, units.weight);
                const dryFad = fromLs(p.dryer.fad_ls, units.fad);
                const dryKw = kwToUnit(p.dryer.power_kw, units.power);
                const dryW = kgToUnit(p.dryer.weight_kg, units.weight);
                const filterStr = p.filters.map(f => `${f.key} ${f.size}`).join(' → ');
                return `<div class="pkg-card">
              <div class="pkg-card-head">
                <span class="pkg-title">${p.compressor.type} + ${p.dryer.type} + ${filterStr} + ${p.tank_liters}L</span>
                <button class="pkg-remove" onclick="removePackage(${p.id})">✕ remove</button>
              </div>
              <div class="pkg-cols">
                <div class="pkg-col">
                  <div class="pkg-role">Compressor</div>
                  <div class="pkg-name">${p.compressor.type} <span class="badge ${p.compressor.category}">${p.compressor.category==='vsd'?'VSD':'Fixed'}</span></div>
                  <div class="pkg-spec">FAD: <b>${compFad.toFixed(1)} ${fadUnitLabel()}</b></div>
                  <div class="pkg-spec">Power: <b>${compKw.toFixed(1)} ${units.power}</b></div>
                  <div class="pkg-spec">Weight: <b>${Math.round(compW)} ${units.weight}</b></div>
                  <div class="pkg-spec">Pressure: <b>${barToUnit(p.compressor.pressure_bar,units.pressure).toFixed(1)} ${units.pressure}</b></div>
                </div>
                <div class="pkg-col">
                  <div class="pkg-role">Dryer</div>
                  <div class="pkg-name">${p.dryer.type}</div>
                  <div class="pkg-spec">Technology: <b>${typeLabel[p.dryer.dryer_type]||p.dryer.dryer_type}</b></div>
                  <div class="pkg-spec">Capacity: <b>${dryFad.toFixed(1)} ${fadUnitLabel()}</b></div>
                  <div class="pkg-spec">Max pressure: <b>${barToUnit(p.dryer.max_pressure_bar,units.pressure).toFixed(1)} ${units.pressure}</b></div>
                  <div class="pkg-spec">Power: <b>${dryKw.toFixed(2)} ${units.power}</b></div>
                  <div class="pkg-spec">Weight: <b>${Math.round(dryW)} ${units.weight}</b></div>
                </div>
                <div class="pkg-col">
                  <div class="pkg-role">Filters</div>
                  <div class="pkg-name" style="font-size:12px;">${filterStr}</div>
                  ${p.filters.map(f=>`<div class="pkg-spec">${f.key} ${f.size} · ${fromLs(f.fad_ls,units.fad).toFixed(1)} ${fadUnitLabel()} · ${f.connection}</div>`).join('')}
                </div>
                <div class="pkg-col">
                  <div class="pkg-role">Receiver</div>
                  <div class="pkg-name">${p.tank_liters} L</div>
                  <div class="pkg-spec">Selected receiver volume.</div>
                </div>
              </div>
            </div>`;
            }).join('');
        }

        // ============================================================
        // 11. INIT
        // ============================================================
        function bindUnitGroup(id, onChange) {
            const group = document.getElementById(id);
            group.addEventListener('click', e => {
                const btn = e.target.closest('button');
                if (!btn) return;
                [...group.children].forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                onChange(btn.dataset.val);
            });
        }

        bindUnitGroup('unitFad', val => {
            units.fad = val;
            ['fadUnitTag', 'dryerFadUnitTag', 'filterFadUnitTag', 'tankFadUnitTag'].forEach(id => { const el = document
                    .getElementById(id); if (el) el.textContent = fadUnitLabel(); });
            document.getElementById('inFad').value = Math.round(fromLs(state.fadLs, val) * 10) / 10;
            runFinder();
            renderLookup();
            runDryerFinder();
            runFilterFinder();
            runTankCalc();
            populateFilterSizes();
        });

        bindUnitGroup('unitPressure', val => {
            units.pressure = val;
            document.getElementById('pressureUnitTag').textContent = val;
            const b = pressureBounds(val);
            document.getElementById('inPressure').min = document.getElementById('inPressureRange').min = b.min;
            document.getElementById('inPressure').max = document.getElementById('inPressureRange').max = b.max;
            document.getElementById('inPressure').step = document.getElementById('inPressureRange').step = b.step;
            const dv = barToUnit(state.pressureBar, val);
            document.getElementById('inPressure').value = document.getElementById('inPressureRange').value = dv
                .toFixed(val === 'bar' ? 1 : 0);
            runFinder();
            renderLookup();
            runDryerFinder();
            runFilterFinder();
        });

        bindUnitGroup('unitPower', val => {
            units.power = val;
            runFinder();
            renderLookup();
        });

        bindUnitGroup('unitWeight', val => {
            units.weight = val;
            document.getElementById('weightUnitTag').textContent = val;
            document.getElementById('estWeightUnitTag').textContent = val;
            document.getElementById('inMaxWeight').value = Math.round(kgToUnit(state.maxWeightKg, val));
            runFinder();
            renderLookup();
        });

        // Main tabs
        document.querySelectorAll('.maintab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.maintab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                document.querySelectorAll('.maincontent').forEach(v => v.classList.remove('active'));
                document.getElementById('main-' + tab.dataset.main).classList.add('active');
            });
        });

        // Compressor sub-tabs
        document.querySelectorAll('.tab[data-view]').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.tab[data-view]').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                document.querySelectorAll('#main-compressors .view').forEach(v => v.classList.remove('active'));
                document.getElementById('view-' + tab.dataset.view).classList.add('active');
            });
        });

        // Compressor mode switching
        document.getElementById('segMode').addEventListener('click', e => {
            const btn = e.target.closest('button');
            if (!btn) return;
            [...e.currentTarget.children].forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            searchMode = btn.dataset.val;
            document.getElementById('fadField').style.display = searchMode === 'fad' ? 'block' : 'none';
            document.getElementById('kwField').style.display = searchMode === 'power' ? 'block' : 'none';
            runFinder();
        });

        document.getElementById('inKw').addEventListener('input', () => {
            const v = parseFloat(document.getElementById('inKw').value) || 0;
            state.kwBase = units.power === 'kw' ? v : v / KW_TO_HP;
            runFinder();
        });

        document.getElementById('segType').addEventListener('click', e => {
            const btn = e.target.closest('button');
            if (!btn) return;
            [...e.currentTarget.children].forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentType = btn.dataset.val;
            runFinder();
        });

        document.getElementById('segFamily').addEventListener('click', e => {
            const btn = e.target.closest('button');
            if (!btn) return;
            [...e.currentTarget.children].forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFamily = btn.dataset.val;
            runFinder();
        });

        document.getElementById('chkWeight').addEventListener('change', () => {
            document.getElementById('inMaxWeight').style.display = document.getElementById('chkWeight').checked ?
                'block' : 'none';
            runFinder();
        });

        document.getElementById('inFad').addEventListener('input', () => {
            state.fadLs = toLs(parseFloat(document.getElementById('inFad').value) || 0, units.fad);
            runFinder();
        });

        document.getElementById('inMaxWeight').addEventListener('input', () => {
            const v = parseFloat(document.getElementById('inMaxWeight').value) || 0;
            state.maxWeightKg = units.weight === 'kg' ? v : v / KG_TO_LB;
            runFinder();
        });

        document.getElementById('inPressure').addEventListener('input', () => {
            document.getElementById('inPressureRange').value = document.getElementById('inPressure').value;
            state.pressureBar = unitToBar(parseFloat(document.getElementById('inPressure').value) || 0, units
                .pressure);
            runFinder();
            runDryerFinder();
        });

        document.getElementById('inPressureRange').addEventListener('input', () => {
            document.getElementById('inPressure').value = document.getElementById('inPressureRange').value;
            state.pressureBar = unitToBar(parseFloat(document.getElementById('inPressureRange').value) || 0, units
                .pressure);
            runFinder();
            runDryerFinder();
        });

        // Dryer events
        document.getElementById('segDryerType').addEventListener('click', e => {
            const btn = e.target.closest('button');
            if (!btn) return;
            [...e.currentTarget.children].forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            dryerTypeFilter = btn.dataset.val;
            runDryerFinder();
        });

        document.getElementById('segDryerMargin').addEventListener('click', e => {
            const btn = e.target.closest('button');
            if (!btn) return;
            [...e.currentTarget.children].forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            dryerMargin = parseFloat(btn.dataset.val);
            runDryerFinder();
        });

        ['dryerInFad', 'dryerInPressure', 'dryerInletTemp', 'dryerAmbientTemp', 'dryerDewPoint'].forEach(id => {
            document.getElementById(id).addEventListener('input', runDryerFinder);
        });

        // Init filter UI
        initFilterUI();

        // Load and render
        loadPackages();
        renderPackages();
        renderGauge(7.5);
        runFinder();
        renderLookup();
        runDryerFinder();
        renderDryerLookup();
        runFilterFinder();
        runTankCalc();

        // Expose functions to global scope for inline onclick
        window.addToPackage = addToPackage;
        window.selectBuilderDryer = selectBuilderDryer;
        window.toggleBuilderFilter = toggleBuilderFilter;
        window.selectBuilderTank = selectBuilderTank;
        window.removePackage = removePackage;
        window.populateFilterSizes = populateFilterSizes;
        window.renderFilterLookup = renderFilterLookup;
        


        // ============================================================
// 12. PREMIUM CUSTOM DROPDOWN ENGINE
// ============================================================
function initPremiumDropdowns() {
    document.querySelectorAll('select').forEach(select => {
        // تجنب تكرار إنشاء القائمة إذا تم إنشاؤها مسبقاً
        if (select.classList.contains('premium-hidden')) return;

        select.classList.add('premium-hidden');

        // إنشاء الحاوية الأساسية
        const container = document.createElement('div');
        container.className = 'premium-dropdown-container';
        select.parentNode.insertBefore(container, select.nextSibling);

        // إنشاء الزر الظاهر
        const trigger = document.createElement('div');
        trigger.className = 'premium-dropdown-trigger';
        container.appendChild(trigger);

        // إنشاء لوحة الخيارات المنسدلة
        const optionsPanel = document.createElement('div');
        optionsPanel.className = 'premium-dropdown-options';
        container.appendChild(optionsPanel);

        // وظيفة بناء الخيارات (تعمل ديناميكياً)
        const buildOptions = () => {
            optionsPanel.innerHTML = '';
            const options = Array.from(select.options);
            
            if (options.length === 0) {
                trigger.textContent = 'No options available';
                return;
            }

            // تحديد النص الافتراضي
            trigger.textContent = options[select.selectedIndex]?.text || options[0]?.text;

            options.forEach((opt, index) => {
                const optionDiv = document.createElement('div');
                optionDiv.className = 'premium-dropdown-option';
                if (index === select.selectedIndex) optionDiv.classList.add('selected');
                optionDiv.textContent = opt.text;
                
                optionDiv.addEventListener('click', (e) => {
                    e.stopPropagation();
                    // تحديث القائمة الأصلية
                    select.selectedIndex = index;
                    trigger.textContent = opt.text;
                    
                    // تحديث الشكل المرئي للاختيار
                    optionsPanel.querySelectorAll('.premium-dropdown-option').forEach(el => el.classList.remove('selected'));
                    optionDiv.classList.add('selected');
                    
                    // إغلاق القائمة
                    container.classList.remove('open');
                    
                    // إطلاق حدث التغيير لكي تعمل الدوال الأصلية في موقعك
                    select.dispatchEvent(new Event('change'));
                });
                optionsPanel.appendChild(optionDiv);
            });
        };

        buildOptions();

        // مراقبة القائمة الأصلية بحيث إذا تغيرت (مثلاً قائمة الفلاتر) يتم تحديث القائمة الجديدة فوراً
        const observer = new MutationObserver(() => {
            buildOptions();
        });
        observer.observe(select, { childList: true });

        // فتح وإغلاق القائمة عند الضغط
        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            // إغلاق أي قائمة أخرى مفتوحة
            document.querySelectorAll('.premium-dropdown-container').forEach(c => {
                if (c !== container) c.classList.remove('open');
            });
            container.classList.toggle('open');
        });
    });

    // إغلاق القائمة عند الضغط في أي مكان آخر بالشاشة
    document.addEventListener('click', () => {
        document.querySelectorAll('.premium-dropdown-container').forEach(c => c.classList.remove('open'));
    });
}

// تشغيل المحرك بعد تحميل الصفحة
window.addEventListener('load', () => {
    setTimeout(initPremiumDropdowns, 100);
});


// ============================================================
// 13. HOME BUTTON (CATE LOGO)
// ============================================================
document.querySelector('.cate-logo').addEventListener('click', function() {
    // 1. عمل تمرير ناعم لأعلى الصفحة
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // 2. تفعيل التبويب الرئيسي "Compressors"
    document.querySelectorAll('.maintab').forEach(t => t.classList.remove('active'));
    document.querySelector('.maintab[data-main="compressors"]').classList.add('active');
    
    document.querySelectorAll('.maincontent').forEach(v => v.classList.remove('active'));
    document.getElementById('main-compressors').classList.add('active');

    // 3. تفعيل التبويب الفرعي "Find by demand"
    document.querySelectorAll('.tab[data-view]').forEach(t => t.classList.remove('active'));
    document.querySelector('.tab[data-view="finder"]').classList.add('active');
    
    document.querySelectorAll('#main-compressors .view').forEach(v => v.classList.remove('active'));
    document.getElementById('view-finder').classList.add('active');
});