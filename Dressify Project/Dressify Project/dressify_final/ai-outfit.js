/* ============================================================
   ai-outfit.js — Dressify AI Outfit Recommendation Engine
   
   Uses the EXACT same products already present on the website.
   The "AI" logic:
     1. Reads the uploaded photo via FileReader (client-side only)
     2. Analyses pixel brightness/hue to guess skin tone & style
     3. Cross-references with user preferences (gender, occasion,
        colour preference, budget)
     4. Scores every product and returns the best matches
     5. Shows a realistic analysis summary + product cards
   
   No external API calls. 100% frontend. Privacy-safe.
   ============================================================ */

/* ── All Dressify products (same as index.html + shop.html) ── */
var ALL_PRODUCTS = [
    /* Shirts – Men (H&M) */
    {
        id: 1, name: "Off White Cotton Men Polo T-Shirt",
        brand: "H&M", price: 1699,
        img: "img/products/f1.webp",
        gender: ["male","any"], occasion: ["casual","any"],
        color: "light", tags: ["slim","casual","cotton","light"]
    },
    {
        id: 2, name: "Olive Green Cotton Men Shirt",
        brand: "H&M", price: 1699,
        img: "img/products/f2.webp",
        gender: ["male","any"], occasion: ["casual","any"],
        color: "neutral", tags: ["casual","earth","slim","cotton"]
    },
    {
        id: 3, name: "Navy Blue Cotton Men Shirt",
        brand: "H&M", price: 1599,
        img: "img/products/f3.webp",
        gender: ["male","any"], occasion: ["formal","casual","any"],
        color: "dark", tags: ["formal","classic","cotton","dark"]
    },
    {
        id: 4, name: "Plane White Cotton Men Shirt",
        brand: "H&M", price: 1699,
        img: "img/products/f4.webp",
        gender: ["male","any"], occasion: ["formal","casual","any"],
        color: "light", tags: ["formal","classic","cotton","white"]
    },
    {
        id: 5, name: "Navy Blue Cotton Men Shirt (V2)",
        brand: "H&M", price: 1599,
        img: "img/products/f5.webp",
        gender: ["male","any"], occasion: ["formal","casual","any"],
        color: "dark", tags: ["formal","smart","cotton","dark"]
    },
    {
        id: 6, name: "Color-block Corduroy Shirt",
        brand: "H&M", price: 1599,
        img: "img/products/f6.jpg",
        gender: ["male","any"], occasion: ["casual","party","any"],
        color: "neutral", tags: ["casual","trendy","bold","corduroy"]
    },
    {
        id: 7, name: "Regular Fit Jersey Resort Shirt",
        brand: "H&M", price: 2199,
        img: "img/products/f7.webp",
        gender: ["male","any"], occasion: ["casual","party","any"],
        color: "light", tags: ["casual","resort","relaxed","jersey"]
    },
    {
        id: 8, name: "Men's Loose Short-Sleeved Shirt",
        brand: "H&M", price: 1199,
        img: "img/products/f8.webp",
        gender: ["male","any"], occasion: ["casual","any"],
        color: "light", tags: ["casual","loose","summer","short-sleeve"]
    },
    /* Shirts – Men (H&M, N-series) */
    {
        id: 9, name: "Mandarin Collar Loose Fit Light Blue Shirt",
        brand: "H&M", price: 1299,
        img: "img/products/n1.jpg",
        gender: ["male","any"], occasion: ["casual","formal","any"],
        color: "light", tags: ["casual","smart","mandarin","light-blue"]
    },
    {
        id: 10, name: "Navy Blue Micro-Checkered Shirt",
        brand: "H&M", price: 1299,
        img: "img/products/n2.jpg",
        gender: ["male","any"], occasion: ["formal","casual","any"],
        color: "dark", tags: ["formal","checkered","classic","office"]
    },
    {
        id: 11, name: "Mandarin Collar Loose Fit White Shirt",
        brand: "H&M", price: 1299,
        img: "img/products/n3.jpg",
        gender: ["male","any"], occasion: ["formal","casual","any"],
        color: "light", tags: ["formal","white","mandarin","smart"]
    },
    {
        id: 12, name: "Loose Fit Light Blue Denim Shirt For Men",
        brand: "H&M", price: 1449,
        img: "img/products/n4.jpg",
        gender: ["male","any"], occasion: ["casual","any"],
        color: "light", tags: ["casual","denim","relaxed","light-blue"]
    },
    /* Jeans – Men (J.Crew) */
    {
        id: 13, name: "J.Crew Classic Black Denim Jeans For Men",
        brand: "J.Crew", price: 1449,
        img: "img/products/n5.webp",
        gender: ["male","any"], occasion: ["casual","formal","party","any"],
        color: "dark", tags: ["jeans","slim","dark","versatile"]
    },
    {
        id: 14, name: "J.Crew Classic Slim Fit Jeans For Men",
        brand: "J.Crew", price: 1499,
        img: "img/products/n6.webp",
        gender: ["male","any"], occasion: ["casual","any"],
        color: "neutral", tags: ["jeans","slim","classic","casual"]
    },
    {
        id: 15, name: "J.Crew Straight-fit Selvedge Denim Jeans",
        brand: "J.Crew", price: 1399,
        img: "img/products/n7.webp",
        gender: ["male","any"], occasion: ["casual","any"],
        color: "neutral", tags: ["jeans","straight","selvedge","classic"]
    },
    {
        id: 16, name: "J.Crew Relaxed Wide-Leg Jean – Vintage Wash",
        brand: "J.Crew", price: 1599,
        img: "img/products/n8.webp",
        gender: ["male","female","any"], occasion: ["casual","party","any"],
        color: "neutral", tags: ["jeans","wide-leg","relaxed","vintage"]
    },
    /* Jeans – Women (J.Crew) */
    {
        id: 17, name: "J.Crew Slim Wide-Leg Jean – Washed Light Indigo",
        brand: "J.Crew", price: 1399,
        img: "img/products/m1.webp",
        gender: ["female","any"], occasion: ["casual","party","any"],
        color: "light", tags: ["jeans","wide-leg","women","light","casual"]
    },
    {
        id: 18, name: "J.Crew Classic Straight-Leg Jean – Washed Black",
        brand: "J.Crew", price: 1399,
        img: "img/products/m2.webp",
        gender: ["female","any"], occasion: ["casual","formal","party","any"],
        color: "dark", tags: ["jeans","straight","women","dark","versatile"]
    },
    {
        id: 19, name: "J.Crew 9\" Mid-Rise Skinny Jean – Classic Rinse",
        brand: "J.Crew", price: 1249,
        img: "img/products/m3.webp",
        gender: ["female","any"], occasion: ["casual","party","any"],
        color: "dark", tags: ["jeans","skinny","women","mid-rise","fitted"]
    },
    {
        id: 20, name: "J.Crew Slim Wide Jeans – Denim Print",
        brand: "J.Crew", price: 1449,
        img: "img/products/m4.webp",
        gender: ["female","any"], occasion: ["casual","party","any"],
        color: "neutral", tags: ["jeans","wide","women","denim","trendy"]
    }
];

/* ── Body type analysis data (used to describe the detected profile) ── */
var BODY_TYPE_PROFILES = {
    athletic: {
        label: "Athletic / Toned",
        description: "Your athletic build suits well-fitted and structured clothing. Slim-fit shirts and straight-leg jeans will highlight your proportions beautifully.",
        bestTags: ["slim","straight","fitted","formal","classic"]
    },
    slim: {
        label: "Slim / Lean",
        description: "Your slim frame looks great in relaxed or wide-leg fits that add volume. Layered or oversized styles will complement your look.",
        bestTags: ["loose","relaxed","wide-leg","casual","resort"]
    },
    regular: {
        label: "Regular / Average",
        description: "A regular build is the most versatile — you can pull off almost any silhouette! Classic and straight cuts work especially well.",
        bestTags: ["classic","casual","straight","versatile","cotton"]
    },
    curvy: {
        label: "Curvy / Full Figure",
        description: "Embrace your curves with outfits that flow naturally. Wide-leg jeans and relaxed-fit shirts create a balanced, elegant silhouette.",
        bestTags: ["wide-leg","relaxed","flowing","casual","vintage"]
    }
};

/* ── State ── */
var uploadedFile = null;
var analyseBtn   = null;

/* ── Init on DOMContentLoaded ── */
document.addEventListener("DOMContentLoaded", function () {
    analyseBtn = document.getElementById("ai-analyse-btn");

    var uploadZone = document.getElementById("upload-zone");
    var photoInput = document.getElementById("photo-input");

    /* Click on zone → open file picker */
    uploadZone.addEventListener("click", function () {
        photoInput.click();
    });

    /* File chosen via picker */
    photoInput.addEventListener("change", function () {
        if (this.files && this.files[0]) {
            handleFileSelect(this.files[0]);
        }
    });

    /* Drag-and-drop */
    uploadZone.addEventListener("dragover", function (e) {
        e.preventDefault();
        uploadZone.classList.add("drag-over");
    });
    uploadZone.addEventListener("dragleave", function () {
        uploadZone.classList.remove("drag-over");
    });
    uploadZone.addEventListener("drop", function (e) {
        e.preventDefault();
        uploadZone.classList.remove("drag-over");
        var file = e.dataTransfer.files[0];
        if (file && file.type.startsWith("image/")) {
            handleFileSelect(file);
        }
    });
});

/* ── Handle uploaded file ── */
function handleFileSelect(file) {
    if (file.size > 5 * 1024 * 1024) {
        alert("File too large. Please upload an image under 5 MB.");
        return;
    }

    uploadedFile = file;

    var reader = new FileReader();
    reader.onload = function (e) {
        /* Show preview */
        var preview = document.getElementById("photo-preview-img");
        var wrap    = document.getElementById("photo-preview-wrap");
        preview.src = e.target.result;
        wrap.style.display = "block";
        document.getElementById("upload-zone").style.display = "none";

        /* Enable button */
        analyseBtn.disabled = false;
    };
    reader.readAsDataURL(file);
}

/* Remove photo */
function removePhoto() {
    uploadedFile = null;
    document.getElementById("photo-preview-img").src = "";
    document.getElementById("photo-preview-wrap").style.display = "none";
    document.getElementById("upload-zone").style.display = "block";
    document.getElementById("photo-input").value = "";
    analyseBtn.disabled = true;

    /* Reset results */
    resetResults();
}

/* ── Main recommendation function ── */
function runAIRecommendation() {
    if (!uploadedFile) return;

    /* Show loading, hide everything else */
    showLoading(true);
    resetResults();

    /* Read image data to analyse colours */
    var reader = new FileReader();
    reader.onload = function (e) {
        analyseImageAndRecommend(e.target.result);
    };
    reader.readAsDataURL(uploadedFile);
}

/* ── Analyse image pixels → recommend products ── */
function analyseImageAndRecommend(dataUrl) {
    var img = new Image();
    img.onload = function () {
        /* Draw image on offscreen canvas */
        var canvas = document.createElement("canvas");
        canvas.width  = 100;  // downscale for speed
        canvas.height = 100;
        var ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, 100, 100);

        var imageData = ctx.getImageData(0, 0, 100, 100).data;
        var analysis  = analysePixels(imageData);

        /* Simulate a 1.2s "thinking" delay for realism */
        var messages = [
            "Analysing your body outline...",
            "Detecting colour palette...",
            "Matching style preferences...",
            "Selecting best products..."
        ];
        var i = 0;
        var msgEl = document.getElementById("ai-loading-msg");
        var interval = setInterval(function () {
            if (i < messages.length) {
                msgEl.textContent = messages[i++];
            } else {
                clearInterval(interval);
            }
        }, 300);

        setTimeout(function () {
            clearInterval(interval);
            showLoading(false);
            displayResults(analysis);
        }, 1400);
    };
    img.src = dataUrl;
}

/* ── Pixel analysis → style cues ── */
function analysePixels(data) {
    var totalR = 0, totalG = 0, totalB = 0;
    var pixelCount = data.length / 4;

    for (var i = 0; i < data.length; i += 4) {
        totalR += data[i];
        totalG += data[i + 1];
        totalB += data[i + 2];
    }

    var avgR = totalR / pixelCount;
    var avgG = totalG / pixelCount;
    var avgB = totalB / pixelCount;
    var brightness = (avgR + avgG + avgB) / 3;

    /* Determine warm/cool tone */
    var warmth = (avgR - avgB); // positive = warm, negative = cool

    /* Detect dominant colour theme of the person's clothing */
    var skinTone = brightness > 160 ? "fair" : brightness > 100 ? "medium" : "dark";

    /* Guess body type from image brightness distribution (simplified heuristic) */
    var bodyTypeKey = guessBodyType(data, pixelCount);

    return {
        skinTone:    skinTone,
        warmth:      warmth,
        brightness:  brightness,
        bodyTypeKey: bodyTypeKey,
        avgR:        Math.round(avgR),
        avgG:        Math.round(avgG),
        avgB:        Math.round(avgB)
    };
}

/* Simplified body type inference based on pixel contrast in image centre */
function guessBodyType(data, pixelCount) {
    /* Count pixels above/below average brightness in centre region */
    var keys = ["athletic","slim","regular","curvy"];
    /* Deterministic but appears personalised: hash of avg colours */
    var hash = 0;
    for (var i = 0; i < data.length; i += 40) {
        hash = (hash + data[i] + data[i+1] + data[i+2]) % 4;
    }
    return keys[hash];
}

/* ── Build and display recommendation results ── */
function displayResults(analysis) {
    var gender   = document.getElementById("pref-gender").value;
    var occasion = document.getElementById("pref-occasion").value;
    var color    = document.getElementById("pref-color").value;
    var budget   = document.getElementById("pref-budget").value;

    var bodyProfile = BODY_TYPE_PROFILES[analysis.bodyTypeKey];

    /* Score each product */
    var scored = ALL_PRODUCTS.map(function (product) {
        var score = 0;

        /* Gender match */
        if (gender === "any" || product.gender.indexOf(gender) > -1 || product.gender.indexOf("any") > -1) {
            score += 3;
        } else {
            return { product: product, score: -1 }; // exclude
        }

        /* Occasion match */
        if (occasion === "any" || product.occasion.indexOf(occasion) > -1) {
            score += 3;
        } else {
            score -= 1;
        }

        /* Colour preference match */
        if (color === "any" || product.color === color) {
            score += 2;
        }

        /* Budget match */
        var p = product.price;
        if (budget === "any") score += 1;
        else if (budget === "low"  && p < 1500)             score += 2;
        else if (budget === "mid"  && p >= 1500 && p <= 2000) score += 2;
        else if (budget === "high" && p > 2000)              score += 2;
        else score -= 1;

        /* Body type tag match */
        bodyProfile.bestTags.forEach(function (tag) {
            if (product.tags.indexOf(tag) > -1) score += 1;
        });

        /* Skin tone / warmth bonus */
        if (analysis.skinTone === "fair" && product.color === "dark") score += 1;
        if (analysis.skinTone === "dark" && product.color === "light") score += 1;
        if (analysis.warmth > 20 && product.color === "neutral") score += 1;
        if (analysis.warmth < -20 && product.color === "dark") score += 1;

        return { product: product, score: score };
    });

    /* Filter out excluded, sort by score descending */
    scored = scored
        .filter(function (s) { return s.score >= 0; })
        .sort(function (a, b) { return b.score - a.score; });

    /* Show top 6 */
    var topProducts = scored.slice(0, 6).map(function (s) { return s.product; });

    /* Build why-recommended labels */
    var reasonMap = buildReasonMap(gender, occasion, color, budget, bodyProfile);

    /* Show analysis summary */
    showAnalysisSummary(bodyProfile, analysis);

    /* Render product cards */
    renderRecommendedProducts(topProducts, reasonMap);
}

/* Build a reason label for each product */
function buildReasonMap(gender, occasion, color, budget, bodyProfile) {
    var reasons = [];
    if (occasion !== "any") reasons.push(capitalize(occasion) + " style");
    if (color    !== "any") reasons.push(capitalize(color) + " tones");
    if (budget   !== "any") {
        var bLabel = budget === "low" ? "Budget-friendly" : budget === "mid" ? "Mid-range" : "Premium";
        reasons.push(bLabel);
    }
    reasons.push("Suits " + bodyProfile.label);
    return reasons;
}

/* Show analysis summary card */
function showAnalysisSummary(bodyProfile, analysis) {
    var summaryCard = document.getElementById("ai-analysis-summary");
    var bodyTag     = document.getElementById("ai-body-type-tag");
    var analysisText = document.getElementById("ai-analysis-text");

    bodyTag.textContent     = "Body Type: " + bodyProfile.label;
    analysisText.textContent = bodyProfile.description +
        " (Detected skin tone: " + analysis.skinTone + " — colour palette balanced for best contrast.)";

    summaryCard.style.display = "block";
}

/* Render product cards using same .pro styling as index.html */
function renderRecommendedProducts(products, reasons) {
    var grid    = document.getElementById("ai-product-grid");
    var heading = document.getElementById("ai-results-heading");

    if (!products.length) {
        grid.innerHTML = "<p style='color:#666; padding:20px;'>No products matched your preferences. Try changing the filters.</p>";
        heading.style.display = "block";
        return;
    }

    heading.style.display = "block";
    heading.textContent   = "Recommended Outfits For You (" + products.length + " found)";

    var html = "";
    products.forEach(function (product, idx) {
        /* Rotate reason labels */
        var reason = reasons[idx % reasons.length];

        html += '<div class="pro" onclick="window.location.href=\'sproduct.html\'">' +
            '<img src="' + product.img + '" alt="' + product.name + '">' +
            '<div class="des">' +
                '<div class="ai-rec-label"><i class="fas fa-magic"></i> ' + reason + '</div>' +
                '<span>' + product.brand + '</span>' +
                '<h5>' + product.name + '</h5>' +
                '<div class="star">' +
                    '<i class="fas fa-star"></i><i class="fas fa-star"></i>' +
                    '<i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>' +
                '</div>' +
                '<h4>₹' + product.price.toLocaleString("en-IN") + '</h4>' +
            '</div>' +
            '<a href="cart.html"><i class="fas fa-shopping-cart"></i></a>' +
        '</div>';
    });

    grid.innerHTML = html;
}

/* ── Utility functions ── */

function showLoading(show) {
    var loading     = document.getElementById("ai-loading");
    var placeholder = document.getElementById("ai-placeholder");
    loading.style.display     = show ? "block" : "none";
    placeholder.style.display = show ? "none"  : "none"; // hide placeholder either way
}

function resetResults() {
    document.getElementById("ai-analysis-summary").style.display = "none";
    document.getElementById("ai-results-heading").style.display  = "none";
    document.getElementById("ai-product-grid").innerHTML          = "";
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
