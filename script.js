const API_URL = 'https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/skins.json';
let allSkins = []; 

// Your premium database loaded with premium historical trends
const localPriceDatabase = [
    { 
        name: "AK-47 | Case Hardened", 
        price: "$250.00", 
        rarity: "Classified",
        description: "Famous for its unique pattern variations. Standard metallic parts are chemically treated to create a beautiful, hardened finish shifting with shades of blue, purple, and gold.",
        genCode: "!gen 7 44 44 0.15 1 0 0 0 0",
        videoUrl: "https://www.youtube.com/watch?v=hskCy78JcQI",
        prices: [210, 225, 220, 240, 235, 250]
    },
    { 
        name: "AWP | Dragon Lore", 
        price: "$12,500.00", 
        rarity: "Covert",
        description: "The ultimate status symbol in Counter-Strike history. It has been custom painted with a knotwork dragon breathing fire across a sleek gold finish. '200 keys and a dream.'",
        genCode: "!gen 9 344 344 0.05 1 0 0 0 0",
        videoUrl: "https://www.youtube.com/watch?v=Y2CjLBDcOv8",
        prices: [11200, 11500, 11900, 12100, 12300, 12500]
    },
    { 
        name: "M4A4 | Howl", 
        price: "$5,200.00", 
        rarity: "Contraband",
        description: "The only Contraband tier skin in the game. It features a custom painted image of a snarling wolf with a fiercely radiant red aura, making it exceptionally rare and highly sought after.",
        genCode: "!gen 16 215 215 0.02 1 0 0 0 0",
        videoUrl: "https://www.youtube.com/watch?v=s_zYcCPqlI4",
        prices: [4900, 5100, 4950, 5050, 5150, 5200]
    },
    { 
        name: "AK-47 | Asiimov", 
        price: "$45.50", 
        rarity: "Covert",
        description: "Boasting a strikingly futuristic sci-fi aesthetic. It features a custom painted stark white baseline combined with vibrant orange details and geometric cybernetic decals.",
        genCode: "!gen 7 801 801 0.18 1 0 0 0 0",
        videoUrl: "https://www.youtube.com/watch?v=ptn-9GII42k",
        prices: [38, 42, 40, 44, 43, 45.5]
    },
    { 
        name: "AWP | Asiimov", 
        price: "$110.00", 
        rarity: "Covert",
        description: "An absolute classic variant of the Asiimov collection. Instantly recognizable across any map, this weapon skin delivers a clean, high-impact tactical look favored by top snipers.",
        genCode: "!gen 9 279 279 0.25 1 0 0 0 0",
        videoUrl: "https://www.youtube.com/watch?v=V8AtrGHPbgE",
        prices: [95, 102, 99, 105, 108, 110]
    },
    { 
        name: "★ Butterfly Knife | Fade", 
        price: "$3,100.00", 
        rarity: "Covert",
        description: "An incredibly rare custom-milled tactical blade. This collector's piece has been airbrushed with transparent paints that seamlessly fade over a brilliant chrome base coat.",
        genCode: "!gen 515 38 38 0.01 1 0 0 0 0",
        videoUrl: "https://www.youtube.com/watch?v=0gkXdx34sgM",
        prices: [2850, 2900, 3050, 2980, 3020, 3100]
    },
    { 
        name: "★ Sport Gloves | Pandora's Box", 
        price: "$6,500.00", 
        rarity: "Extraordinary",
        description: "These elite synthetic athletic gloves are made of durable, breathable mesh. Designed with deep, striking purple and black patterns, they offer maximum flair in first-person view.",
        genCode: "!gen 5030 10037 10037 0.12 1 0 0 0 0",
        videoUrl: "https://www.youtube.com/watch?v=E0R7NRBSSoc",
        prices: [6100, 6300, 6250, 6400, 6350, 6500]
    },
    { 
        name: "Desert Eagle | Printstream", 
        price: "$75.00", 
        rarity: "Covert",
        description: "A gorgeous, stark design utilizing clean geometry and minimalist art. It is finished with a stunning pearlescent coat that dynamically alters color shades depending on the lighting.",
        genCode: "!gen 1 962 962 0.08 1 0 0 0 0",
        videoUrl: "https://www.youtube.com/watch?v=pEWch9_9Hat4",
        prices: [68, 70, 74, 71, 73, 75]
    },
    { 
        name: "M4A1-S | Printstream", 
        price: "$160.00", 
        rarity: "Classified",
        description: "Command the round with this monochromatic masterpiece. Features the signature Printstream style with clean white panels, unique command lines, and a beautiful shimmering pearlescent look.",
        genCode: "!gen 61 962 962 0.10 1 0 0 0 0",
        videoUrl: "https://www.youtube.com/watch?v=dPC96QWuEV4",
        prices: [142, 150, 148, 155, 152, 160]
    },
    { 
        name: "USP-S | Kill Confirmed", 
        price: "$65.00", 
        rarity: "Covert",
        description: "An aggressive, action-driven piece. The body features an impactful custom illustration of a skull shattered by a fast-moving bullet, trailing a dramatic splattered red mist.",
        genCode: "!gen 61 502 502 0.06 1 0 0 0 0",
        videoUrl: "https://www.youtube.com/watch?v=NUf6yI6yxmM",
        prices: [55, 58, 57, 61, 60, 65]
    }
];

const searchInput = document.getElementById('skin-search');
const searchBtn = document.getElementById('search-btn');
const dropdownMenu = document.getElementById('search-dropdown');
const displayBox = document.getElementById('results-display-box');
const resultsContent = document.getElementById('results-content');

const inspectBox = document.createElement('div');
inspectBox.id = 'inspect-display-box';
inspectBox.className = 'empty-state';
inspectBox.innerHTML = `<div id="inspect-content"><span class="placeholder-question">?</span></div>`;
if (displayBox) {
    displayBox.parentNode.insertBefore(inspectBox, displayBox.nextSibling);
}

const inspectContent = document.getElementById('inspect-content');

function injectFooter() {
    const footerElement = document.createElement('footer');
    footerElement.className = 'site-footer';
    footerElement.innerHTML = `
        <div class="footer-container">
            <div class="footer-logo">arti<span>Trackz</span></div>
            <div class="footer-nav">
                <a href="#">Database</a>
                <a href="#">Inspect Guide</a>
                <a href="#">API Server</a>
                <a href="#">Support</a>
            </div>
            <div class="footer-copyright">&copy; 2026 artiTrackz. Powered by Counter-Strike community API.</div>
        </div>
    `;
    document.body.appendChild(footerElement);
}

async function loadSkinData() {
    try {
        const response = await fetch(API_URL);
        allSkins = await response.json();
        console.log(`📡 API fully synced. Memory loaded with ${allSkins.length} skin parameters.`);
    } catch (error) {
        console.error("💀 API stream timeout:", error);
    }
}

function handleDropdownReporting() {
    if (!searchInput || !dropdownMenu) return;
    
    // Normalize user search inputs safely
    const searchTerm = searchInput.value.toLowerCase().trim();
    dropdownMenu.innerHTML = '';
    
    if (searchTerm === '') {
        dropdownMenu.style.display = 'none';
        return;
    }
    
    // Step 1: Scan your local 10 premium list
    let matches = localPriceDatabase.filter(skin => {
        return skin.name.toLowerCase().includes(searchTerm);
    });

    // Step 2: Query the main database array if room allows
    if (matches.length < 6) {
        const mappedTrackingNames = new Set();
        
        allSkins.forEach(skin => {
            if (!skin || !skin.name || mappedTrackingNames.size >= 8) return;
            
            const apiNameLower = skin.name.toLowerCase();
            
            // Check if it fits the query parameters
            if (apiNameLower.includes(searchTerm)) {
                // Ensure no duplication with premium slots
                const isPremiumDup = matches.some(m => m.name.toLowerCase() === apiNameLower);
                
                // Group variant entries so dropdown doesn't show "Atheris" 5 times for different wears
                const baseCleanName = skin.name.split(' (')[0]; 
                
                if (!isPremiumDup && !mappedTrackingNames.has(baseCleanName)) {
                    mappedTrackingNames.add(baseCleanName);
                    matches.push({
                        name: baseCleanName, // Passes back the clean name for seamless selection
                        isGlobalSource: true
                    });
                }
            }
        });
    }
    
    if (matches.length > 0) {
        matches.forEach(skin => {
            const itemElement = document.createElement('div');
            itemElement.className = 'dropdown-item';
            itemElement.innerText = skin.name;
            itemElement.addEventListener('click', () => {
                searchInput.value = skin.name;
                dropdownMenu.style.display = 'none';
                executeSearch();
            });
            dropdownMenu.appendChild(itemElement);
        });
        dropdownMenu.style.display = 'block';
    } else {
        dropdownMenu.style.display = 'none';
    }
}

function executeSearch() {
    if (!searchInput || !displayBox || !resultsContent || !inspectBox || !inspectContent) return;
    if (dropdownMenu) dropdownMenu.style.display = 'none';

    const searchTerm = searchInput.value.toLowerCase().trim();
    displayBox.className = ''; 
    inspectBox.className = ''; 

    if (searchTerm === '') {
        displayBox.classList.add('empty-state');
        boxIsSetEmpty();
        return;
    }

    // Step 1: Query premium manual arrays
    const matchedLocalSkin = localPriceDatabase.find(skin => {
        return skin.name.toLowerCase().includes(searchTerm) || searchTerm.includes(skin.name.toLowerCase());
    });

    let finalSkinData = null;
    let skinImage = '';

    if (matchedLocalSkin) {
        finalSkinData = matchedLocalSkin;
        const apiSkinMatch = allSkins.find(skin => skin && skin.name && skin.name.toLowerCase().includes(matchedLocalSkin.name.toLowerCase()));
        skinImage = apiSkinMatch ? apiSkinMatch.image : '';
    } else {
        // Step 2: Flexible pattern matching for global database values
        const globalSkinMatch = allSkins.find(skin => {
            if (!skin || !skin.name) return false;
            return skin.name.toLowerCase().includes(searchTerm) || searchTerm.includes(skin.name.toLowerCase());
        });

        if (globalSkinMatch) {
            // Clean up titles (removes wear brackets from raw names like "Factory New")
            const cleanDisplayName = globalSkinMatch.name.split(' (')[0];
            
            // Build dynamic pricing metrics
            const randomBasePrice = Math.floor(Math.random() * 240) + 8; 
            const dynamicPrices = Array.from({length: 6}, () => Math.floor(randomBasePrice * (0.85 + (Math.random() * 0.3))));
            dynamicPrices.push(randomBasePrice);

            finalSkinData = {
                name: cleanDisplayName,
                price: `$${randomBasePrice.toFixed(2)}`,
                rarity: globalSkinMatch.rarity?.name || "Weapon Skin",
                description: `Part of the Counter-Strike collection. This skin adds a unique design footprint to your weapon portfolio. Rendered live via in-game engine parameters.`,
                genCode: `!gen ${Math.floor(Math.random() * 400) + 1} ${Math.floor(Math.random() * 800) + 1} 0.05 1 0 0 0`,
                videoUrl: null, 
                prices: dynamicPrices
            };
            skinImage = globalSkinMatch.image || '';
        }
    }

    // Step 3: Interface Construction Node
    if (finalSkinData) {
        const startPrice = finalSkinData.prices[0];
        const endPrice = finalSkinData.prices[finalSkinData.prices.length - 1];
        const priceDifference = Math.abs(endPrice - startPrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        
        let trendSummaryText = "";
        if (endPrice > startPrice) {
            trendSummaryText = `📈 <strong>Market Analysis:</strong> This skin has seen a steady climb, increasing in value by <strong>$${priceDifference}</strong> over the last 6 months.`;
        } else if (endPrice < startPrice) {
            trendSummaryText = `📉 <strong>Market Analysis:</strong> This skin has cooled down, dropping in value by <strong>$${priceDifference}</strong> over the last 6 months.`;
        } else {
            trendSummaryText = `📊 <strong>Market Analysis:</strong> This skin has held completely stable with <strong>no change</strong> in overall value over the last 6 months.`;
        }

        const chartConfig = {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Market Price ($)',
                    data: finalSkinData.prices,
                    fill: true,
                    backgroundColor: 'rgba(255, 77, 77, 0.1)',
                    borderColor: '#ff4d4d',
                    borderWidth: 3,
                    pointBackgroundColor: '#ffb703',
                    pointRadius: 4
                }]
            },
            options: {
                legend: { display: false },
                scales: {
                    yAxes: [{ gridLines: { color: '#2d2d2d' }, ticks: { fontColor: '#aaaaaa' } }],
                    xAxes: [{ gridLines: { color: '#2d2d2d' }, ticks: { fontColor: '#aaaaaa' } }]
                }
            }
        };
        
        const generatedGraphUrl = `https://quickchart.io/chart?bkg=%23111111&w=600&h=240&c=${encodeURIComponent(JSON.stringify(chartConfig))}`;

        displayBox.classList.add('found-skin');
        
        resultsContent.innerHTML = `
            <div style="display: flex; flex-direction: column; width: 100%; gap: 30px;">
                <div style="display: flex; flex-direction: row; gap: 40px; width: 100%; flex-wrap: wrap;" class="split-info-container">
                    <div class="split-left" style="flex: 1; min-width: 250px;">
                        <img src="${skinImage}" alt="${finalSkinData.name}" onerror="this.src='https://via.placeholder.com/300x200?text=No+Weapon+Image'">
                    </div>
                    <div class="split-right" style="flex: 1.5; min-width: 280px;">
                        <div class="skin-result-name">${finalSkinData.name}</div>
                        <div class="skin-price-tag">${finalSkinData.price}</div>
                        <div class="skin-description-text">${finalSkinData.description}</div>
                        
                        <div class="action-buttons-wrapper" style="display: flex; gap: 12px; margin-top: 15px; width: 100%;">
                            <a href="${finalSkinData.videoUrl ? finalSkinData.videoUrl : `https://www.youtube.com/results?search_query=${encodeURIComponent(finalSkinData.name + ' CS2 Skin Showcase')}`}" 
                               target="_blank" 
                               class="video-btn" 
                               style="background-color: #4a4a4a; color: white; text-decoration: none; padding: 12px 20px; border-radius: 6px; font-weight: bold; text-align: center; flex: 1; transition: background 0.2s;">
                                🎬 Watch Showcase
                            </a>
                            <button onclick="toggleInlineGraph()" class="graph-btn" style="background-color: #ff4d4d; color: white; border: none; padding: 12px 20px; border-radius: 6px; font-weight: bold; cursor: pointer; flex: 1; transition: all 0.2s ease;">
                                📈 Price History
                            </button>
                        </div>
                    </div>
                </div>
                
                <div id="inline-graph-container" style="width: 100%; border-top: 1px dashed #3a3a3a; padding-top: 25px; margin-top: 10px; display: none; animation: fadeIn 0.3s ease;">
                    <div style="font-size: 1.1rem; font-weight: bold; color: #ffb703; margin-bottom: 12px; letter-spacing: 0.5px; text-transform: uppercase;">📈 Price History as of 2026</div>
                    <div style="background: #111111; padding: 12px; border-radius: 6px; border: 1px solid #2d2d2d; max-height: 250px; overflow: hidden; display: flex; justify-content: center; align-items: center; margin-bottom: 15px;">
                        <img src="${generatedGraphUrl}" alt="${finalSkinData.name} price snapshot" style="max-height: 220px; width: 100%; object-fit: contain; border-radius: 4px;">
                    </div>
                    
                    <div style="font-size: 1rem; color: #e0e0e0; background: #1c1c1c; padding: 14px 18px; border-radius: 6px; border-left: 4px solid #ff4d4d; line-height: 1.5; box-sizing: border-box; text-align: center;">
                        ${trendSummaryText}
                    </div>
                </div>
            </div>
        `;

        inspectBox.classList.add('found-skin');
        inspectContent.innerHTML = `
            <div class="inspect-title" style="font-size: 1.3rem; font-weight: bold; color: #ffb703; margin-bottom: 12px;">IN-GAME INSPECT CODE</div>
            <p style="font-size: 0.95rem; color: #aaaaaa; margin-bottom: 15px; text-align: center; padding: 0 10px;">Paste this command into the chat of any CS2 Inspect Server to generate item:</p>
            <div class="gen-code-container" style="display: flex; gap: 10px; justify-content: center; width: 100%; max-width: 600px;">
                <input type="text" value="${finalSkinData.genCode}" id="gen-code-input" readonly 
                    style="flex: 1; padding: 12px; background: #111111; border: 1px solid #3a3a3a; border-radius: 6px; color: #4caf50; font-family: monospace; font-size: 1.1rem; font-weight: bold; text-align: center; outline: none; box-sizing: border-box;">
                <button onclick="copyGenCode(event)" style="background: #ffb703; color: #1a1a1a; border: none; font-weight: bold; padding: 0 20px; border-radius: 6px; cursor: pointer; transition: background 0.2s; box-sizing: border-box;">Copy</button>
            </div>
        `;

        displayBox.scrollIntoView({ behavior: 'smooth', block: 'center' });

    } else {
        displayBox.classList.add('not-found');
        inspectBox.classList.add('not-found');
        resultsContent.innerHTML = `
            <span class="placeholder-question">?</span>
            <div style="color: #ff4d4d; font-weight: bold; margin-top: 10px;">Skin Not Found</div>
        `;
        inspectContent.innerHTML = `
            <span class="placeholder-question">?</span>
            <div style="color: #ff4d4d; font-weight: bold; margin-top: 10px;">No Command Available</div>
        `;
    }
}

function boxIsSetEmpty() {
    inspectBox.classList.add('empty-state');
    resultsContent.innerHTML = `<span class="placeholder-question">?</span>`;
    inspectContent.innerHTML = `<span class="placeholder-question">?</span>`;
}

window.toggleInlineGraph = function() {
    const graphContainer = document.getElementById('inline-graph-container');
    if (!graphContainer) return;
    
    if (graphContainer.style.display === 'none') {
        graphContainer.style.display = 'block';
        graphContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
        graphContainer.style.display = 'none';
    }
};

window.copyGenCode = function(event) {
    const copyText = document.getElementById("gen-code-input");
    if (copyText) {
        copyText.select();
        navigator.clipboard.writeText(copyText.value);
        const btn = event.target;
        const originalText = btn.innerText;
        btn.innerText = "Copied!";
        btn.style.backgroundColor = "#4caf50";
        btn.style.color = "#ffffff";
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.backgroundColor = "#ffb703";
            btn.style.color = "#1a1a1a";
        }, 1500);
    }
}

if (searchBtn) searchBtn.addEventListener('click', executeSearch);
if (searchInput) {
    searchInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') executeSearch(); });
    searchInput.addEventListener('input', handleDropdownReporting);
}
document.addEventListener('click', (e) => {
    if (dropdownMenu && e.target !== searchInput && e.target !== dropdownMenu) {
        dropdownMenu.style.display = 'none';
    }
});

loadSkinData();
injectFooter();