/**
 * CalQuick — Shared Pricing Tariff Store, Trip State & Calculation Engine
 * Persists manual price changes across index.html, prices.html, and brochure.html via localStorage
 */

const CALQUICK_THEME_KEY = 'calquick_theme_v1';
const CALQUICK_PRICING_KEY = 'calquick_pricing_v1';
const CALQUICK_STATE_KEY = 'calquick_trip_state_v1';

// Static Itinerary & Sightseeing Descriptions per Destination
const DESTINATION_ITINERARY_INFO = {
    kochi: {
        id: 'kochi',
        name: 'Kochi',
        type: 'hotel',
        fullDayTitle: 'COCHIN LOCAL SIGHTSEEING',
        fullDayDesc: 'After breakfast at the hotel, proceed for full-day Cochin sightseeing covering Fort Kochi Beach, Chinese Fishing Nets, St. Francis Church, Mattancherry Dutch Palace, Jewish Synagogue, Marine Drive, and Lulu Mall Cochin. Overnight stay at Kochi hotel.',
        attractions: [
            { name: 'Fort Kochi & Chinese Fishing Nets', timing: '9:00 AM - 6:00 PM', fee: 'Free Entry', duration: '2 Hours' },
            { name: 'Mattancherry Dutch Palace', timing: '10:00 AM - 5:00 PM', fee: 'INR 5', duration: '1 Hour' }
        ]
    },
    munnar: {
        id: 'munnar',
        name: 'Munnar',
        type: 'hotel',
        fullDayTitle: 'MUNNAR FULL DAY SIGHTSEEING',
        fullDayDesc: 'At the hotel, you will be provided with your breakfast before heading out for full-day Munnar sightseeing. Visit the Blossom Flower Garden, Mattupetty Tea Factory & Tea Museum, Mattupetty Dam, Echo Point, Kundala Dam (optional speed boating), Pothamedu View Point, and Rajamalai Eravikulam National Park. Overnight stay at Munnar hotel enjoying the cool hill climate.',
        attractions: [
            { name: 'Eravikulam National Park (Rajamalai)', timing: '7:30 AM - 4:00 PM', fee: 'INR 200 (Adult)', duration: '2-3 Hours' },
            { name: 'Mattupetty Dam & Echo Point', timing: '9:00 AM - 5:00 PM', fee: 'INR 20', duration: '2 Hours' },
            { name: 'Munnar Tea Museum & Factory', timing: '9:00 AM - 4:00 PM', fee: 'INR 150', duration: '1-2 Hours' }
        ]
    },
    thekkady: {
        id: 'thekkady',
        name: 'Thekkady',
        type: 'hotel',
        fullDayTitle: 'THEKKADY WILDLIFE & SPICE PLANTATION TOUR',
        fullDayDesc: 'After breakfast, explore Periyar National Park and enjoy a scenic boat ride on Periyar Lake to spot wild elephants and forest wildlife. Later visit Green Park Ayurvedic & Spice Plantation, Kumily Elephant Camp, and enjoy an evening Kathakali / Kadathanadan Kalari martial arts show. Overnight stay at Thekkady.',
        attractions: [
            { name: 'Periyar National Park & Lake Boating', timing: '7:30 AM, 9:30 AM, 11:15 AM, 1:45 PM, 3:30 PM', fee: 'INR 225 (Adult), INR 75 (Child)', duration: '2-3 Hours' },
            { name: 'Green Park Ayurvedic & Spices', timing: '9:30 AM - 5:30 PM', fee: 'INR 100', duration: '2-3 Hours' },
            { name: 'Kadathanadan Kalari Centre', timing: '5:00 PM - 6:00 PM & 7:00 PM - 8:00 PM', fee: 'INR 200', duration: '1-2 Hours' },
            { name: 'Kumily Elephant Ride', timing: '9:00 AM - 6:00 PM', fee: 'INR 350 - 1500', duration: '2-3 Hours' }
        ]
    },
    alleppey: {
        id: 'alleppey',
        name: 'Alleppey',
        type: 'houseboat',
        fullDayTitle: 'ALLEPPEY BACKWATER CRUISE & SIGHTSEEING',
        fullDayDesc: 'Experience the serene backwaters of Alleppey aboard your private Kettuvallam houseboat with welcome drink, traditional Kerala lunch, evening tea/snacks, and dinner on board. Explore Alappuzha Beach, Coir Museum, Krishnappa Temple, Vijay Beach Park, or optional Shikara canal boat ride. Overnight stay in Alleppey.',
        attractions: [
            { name: 'Alleppey Backwater Houseboat Cruise', timing: '12:00 PM Check-in - 9:00 AM Check-out', fee: 'Included in Package', duration: 'Overnight' },
            { name: 'Alappuzha Beach & Coir Museum', timing: '9:30 AM - 6:00 PM', fee: 'INR 20', duration: '2 Hours' }
        ]
    },
    varkala: {
        id: 'varkala',
        name: 'Varkala',
        type: 'hotel',
        fullDayTitle: 'VARKALA CLIFF & BEACH EXPLORATION',
        fullDayDesc: 'After breakfast, relax and explore Varkala North Cliff, Papanasam Beach, ancient Janardanaswamy Temple, Sivagiri Mutt, and Kappil Beach & Backwater estuary. Enjoy coastal sunset views along the cliffside cafes. Overnight stay at Varkala.',
        attractions: [
            { name: 'Varkala Cliff & Papanasam Beach', timing: 'All Day', fee: 'Free Entry', duration: '3-4 Hours' },
            { name: 'Jatayu Earth\'s Center (En-route)', timing: '10:00 AM - 5:00 PM', fee: 'INR 450+', duration: '2-3 Hours' }
        ]
    },
    kollam: {
        id: 'kollam',
        name: 'Kollam',
        type: 'hotel',
        fullDayTitle: 'KOLLAM ASHTAMUDI & MUNROE ISLAND',
        fullDayDesc: 'After breakfast, visit Jatayu Earth\'s Center at Chadayamangalam, Munroe Island backwater canoe tour, Ashtamudi Lake, and Thangassery Lighthouse. Overnight stay at Kollam.',
        attractions: [
            { name: 'Jatayu Earth\'s Center', timing: '10:00 AM - 5:00 PM', fee: 'INR 450+', duration: '2-3 Hours' },
            { name: 'Munroe Island Backwaters', timing: '8:00 AM - 5:00 PM', fee: 'INR 500 (Canoe)', duration: '2 Hours' }
        ]
    },
    trivandrum: {
        id: 'trivandrum',
        name: 'Trivandrum',
        type: 'hotel',
        fullDayTitle: 'TRIVANDRUM & KOVALAM SIGHTSEEING',
        fullDayDesc: 'After breakfast, visit Sree Padmanabhaswamy Temple, Napier Museum, Poovar Backwaters, and Kovalam Lighthouse Beach. Overnight stay at Trivandrum / Kovalam.',
        attractions: [
            { name: 'Kovalam Lighthouse Beach', timing: 'All Day', fee: 'Free Entry', duration: '3 Hours' },
            { name: 'Sree Padmanabhaswamy Temple', timing: '3:30 AM - 12:00 PM, 5:00 PM - 7:20 PM', fee: 'Free Entry', duration: '1-2 Hours' }
        ]
    }
};

// Factory Default Master Price Sheet (Editable manually on prices.html)
function getDefaultPricingConfig() {
    return {
        globalRates: {
            hotelBase: 2400,
            houseboatBase: 5500,
            extraPerson: 750
        },
        destinations: {
            kochi: {
                id: 'kochi',
                image: 'images/kochi.jpg',
                name: 'Kochi',
                type: 'hotel',
                ratePerNight: 2400,
                defaultHotel: 'COCHIN HERITAGE INN',
                category: '3-STAR',
                roomType: 'DELUXE'
            },
            munnar: {
                id: 'munnar',
                image: 'images/munnar.jpg',
                name: 'Munnar',
                type: 'hotel',
                ratePerNight: 2400,
                defaultHotel: 'GREEN COVE',
                category: '3-STAR',
                roomType: 'DELUXE'
            },
            thekkady: {
                id: 'thekkady',
                image: 'images/thekkady.jpg',
                name: 'Thekkady',
                type: 'hotel',
                ratePerNight: 2400,
                defaultHotel: 'SPICE RESIDENCY',
                category: '3-STAR',
                roomType: 'DELUXE'
            },
            alleppey: {
                id: 'alleppey',
                image: 'images/alleppey.jpg',
                name: 'Alleppey',
                type: 'houseboat',
                ratePerNight: 5500,
                defaultHotel: 'WOODCASTLE HOUSEBOATS',
                category: '3-STAR',
                roomType: 'DELUXE'
            },
            varkala: {
                id: 'varkala',
                image: 'images/varkala.jpg',
                name: 'Varkala',
                type: 'hotel',
                ratePerNight: 2400,
                defaultHotel: 'DAHLIYA BEACH RESORT',
                category: '3 STAR',
                roomType: 'STANDARD'
            },
            kollam: {
                id: 'kollam',
                image: 'images/kollam.jpg',
                name: 'Kollam',
                type: 'hotel',
                ratePerNight: 2400,
                defaultHotel: 'ASHTAMUDI LAKE RESORT',
                category: '3-STAR',
                roomType: 'DELUXE'
            },
            trivandrum: {
                id: 'trivandrum',
                image: 'images/trivandrum.jpg',
                name: 'Trivandrum',
                type: 'hotel',
                ratePerNight: 2400,
                defaultHotel: 'KOVALAM BAY RESORT',
                category: '3-STAR',
                roomType: 'DELUXE'
            }
        },
        cabTiers: {
            1: {
                id: 1,
                title: 'Kochi – Munnar – Thekkady – Alleppey',
                subtitle: 'Pickup Kochi · Hills & Backwaters',
                swiftPrice: 10000,
                ertigaPrice: 13000
            },
            2: {
                id: 2,
                title: 'Continue to Varkala',
                subtitle: 'Includes Varkala Cliff & Beach extension',
                swiftPrice: 13000,
                ertigaPrice: 16000
            },
            3: {
                id: 3,
                title: 'Continue to Kollam / Trivandrum',
                subtitle: 'Full South Kerala / Jatayu / Kovalam loop',
                swiftPrice: 17000,
                ertigaPrice: 20000
            }
        },
        defaults: {
            cabPerDayRate: 0,
            addonsCost: 0,
            marginType: 'fixed', // 'fixed' | 'percent'
            marginValue: 0,
            agencyName: 'SPTL INDIA HOLIDAYS',
            defaultCoverBanner: 'images/kerala-banner.jpg',
            supportPhone: '9266851237',
            validityText: 'The deal is valid for travel till 12 Dec 2026.'
        }
    };
}

function loadPricingConfig() {
    const fallback = getDefaultPricingConfig();
    try {
        const raw = localStorage.getItem(CALQUICK_PRICING_KEY);
        if (!raw) return fallback;
        const parsed = JSON.parse(raw);
        return {
            globalRates: { ...fallback.globalRates, ...(parsed.globalRates || {}) },
            destinations: Object.keys(fallback.destinations).reduce((acc, key) => {
                acc[key] = { ...fallback.destinations[key], ...((parsed.destinations && parsed.destinations[key]) || {}), image: fallback.destinations[key].image };
                return acc;
            }, {}),
            cabTiers: {
                1: { ...fallback.cabTiers[1], ...((parsed.cabTiers && parsed.cabTiers[1]) || {}) },
                2: { ...fallback.cabTiers[2], ...((parsed.cabTiers && parsed.cabTiers[2]) || {}) },
                3: { ...fallback.cabTiers[3], ...((parsed.cabTiers && parsed.cabTiers[3]) || {}) }
            },
            defaults: { ...fallback.defaults, ...(parsed.defaults || {}) }
        };
    } catch (e) {
        return fallback;
    }
}

function savePricingConfig(config) {
    localStorage.setItem(CALQUICK_PRICING_KEY, JSON.stringify(config));
}

function getDefaultTripState(pricingConfig) {
    const cfg = pricingConfig || loadPricingConfig();
    return {
        routeStops: [
            { uid: 'stop-1', destId: 'varkala', nights: 1 },
            { uid: 'stop-2', destId: 'alleppey', nights: 1 },
            { uid: 'stop-3', destId: 'thekkady', nights: 1 },
            { uid: 'stop-4', destId: 'munnar', nights: 2 }
        ],
        tripMeta: {
            tripId: '212603',
            agencyName: cfg.defaults.agencyName || 'SPTL INDIA HOLIDAYS',
            startDate: '2026-12-15',
            pickupInfo: 'Cochin Airport · 6:30 AM',
            dropInfo: 'Cochin Airport / Railway Station · 7:30 PM'
        },
        rooms: 1,
        extraPersons: 0,
        totalPax: 2,
        paxManuallyOverridden: false,
        useDestinationRates: true,
        rates: {
            hotelBase: cfg.globalRates.hotelBase,
            houseboatBase: cfg.globalRates.houseboatBase,
            extraPerson: cfg.globalRates.extraPerson
        },
        cabMode: 'route', // 'route' | 'total' | 'perDay'
        cabVehicle: 'swift', // 'swift' | 'ertiga'
        cabRouteTier: 2, // 1 | 2 | 3
        cabRouteManualOverride: false,
        cabTotalCost: 0,
        cabPerDayRate: cfg.defaults.cabPerDayRate || 0,
        vehicleNotes: '',
        addonsCost: cfg.defaults.addonsCost || 0,
        marginType: cfg.defaults.marginType || 'fixed',
        marginValue: cfg.defaults.marginValue || 0,
        customImages: {
            cover: null,
            footer: null,
            days: {}
        }
    };
}

function loadTripState(pricingConfig) {
    const cfg = pricingConfig || loadPricingConfig();
    const fallback = getDefaultTripState(cfg);
    try {
        const raw = localStorage.getItem(CALQUICK_STATE_KEY);
        if (!raw) return fallback;
        const parsed = JSON.parse(raw);
        return {
            ...fallback,
            ...parsed,
            tripMeta: { ...fallback.tripMeta, ...(parsed.tripMeta || {}) },
            rates: { ...fallback.rates, ...(parsed.rates || {}) },
            customImages: {
                cover: (parsed.customImages && parsed.customImages.cover) || null,
                footer: (parsed.customImages && parsed.customImages.footer) || null,
                days: (parsed.customImages && parsed.customImages.days) || {}
            }
        };
    } catch (e) {
        return fallback;
    }
}

function saveTripState(state) {
    try {
        localStorage.setItem(CALQUICK_STATE_KEY, JSON.stringify(state));
    } catch (e) {
        // Ignore quota exceeded if large base64 images are embedded
    }
}

// Format number as Indian Rupees (e.g. ₹14,500)
function formatINR(amount) {
    const rounded = Math.round(Number(amount) || 0);
    return '₹' + rounded.toLocaleString('en-IN');
}

// Core Pricing Calculation Engine (Supports both per-destination rates from prices.html and quick overrides)
function calculatePackageTotals(state, pricingConfig) {
    const cfg = pricingConfig || loadPricingConfig();
    const rooms = Math.max(1, Number(state.rooms) || 1);
    const extraPersons = Math.max(0, Number(state.extraPersons) || 0);
    const extraRate = Math.max(0, Number(state.rates.extraPerson) || 0);

    let hotelNights = 0;
    let houseboatNights = 0;
    let totalHotelCost = 0;
    let totalHouseboatCost = 0;
    const stopBreakdowns = [];

    (state.routeStops || []).forEach(stop => {
        const nights = Math.max(0, Number(stop.nights) || 0);
        const destCfg = cfg.destinations[stop.destId];
        if (!destCfg) return;

        const isHouseboat = destCfg.type === 'houseboat';
        const baseUnitRate = state.useDestinationRates
            ? Number(destCfg.ratePerNight)
            : Number(isHouseboat ? state.rates.houseboatBase : state.rates.hotelBase);

        const perNightForGroup = (rooms * baseUnitRate) + (extraPersons * extraRate);
        const stopTotal = nights * perNightForGroup;

        if (isHouseboat) {
            houseboatNights += nights;
            totalHouseboatCost += stopTotal;
        } else {
            hotelNights += nights;
            totalHotelCost += stopTotal;
        }

        stopBreakdowns.push({
            uid: stop.uid,
            destId: stop.destId,
            name: destCfg.name,
            type: destCfg.type,
            nights,
            baseUnitRate,
            perNightForGroup,
            stopTotal
        });
    });

    const totalNights = hotelNights + houseboatNights;
    const totalDays = totalNights > 0 ? totalNights + 1 : 0;

    const avgHotelPerNightRate = hotelNights > 0
        ? totalHotelCost / hotelNights
        : (rooms * state.rates.hotelBase) + (extraPersons * extraRate);

    const avgHouseboatPerNightRate = houseboatNights > 0
        ? totalHouseboatCost / houseboatNights
        : (rooms * state.rates.houseboatBase) + (extraPersons * extraRate);

    // Cab Cost
    let totalCabCost = 0;
    if (state.cabMode === 'route') {
        const tier = cfg.cabTiers[state.cabRouteTier] || cfg.cabTiers[1];
        totalCabCost = state.cabVehicle === 'ertiga'
            ? Number(tier.ertigaPrice)
            : Number(tier.swiftPrice);
    } else if (state.cabMode === 'total') {
        totalCabCost = Math.max(0, Number(state.cabTotalCost) || 0);
    } else {
        totalCabCost = Math.max(0, Number(state.cabPerDayRate) || 0) * totalDays;
    }

    const addonsCost = Math.max(0, Number(state.addonsCost) || 0);
    const baseSubtotal = totalHotelCost + totalHouseboatCost + totalCabCost + addonsCost;

    let marginAmount = 0;
    const marginVal = Math.max(0, Number(state.marginValue) || 0);
    if (marginVal > 0) {
        marginAmount = state.marginType === 'fixed'
            ? marginVal
            : (baseSubtotal * marginVal) / 100;
    }

    const grandTotal = baseSubtotal + marginAmount;
    const payingPax = Math.max(1, Number(state.totalPax) || 1);
    const perPersonPrice = grandTotal / payingPax;

    return {
        hotelNights,
        houseboatNights,
        totalNights,
        totalDays,
        rooms,
        extraPersons,
        hotelPerNightRate: avgHotelPerNightRate,
        totalHotelCost,
        houseboatPerNightRate: avgHouseboatPerNightRate,
        totalHouseboatCost,
        totalCabCost,
        addonsCost,
        baseSubtotal,
        marginAmount,
        grandTotal,
        payingPax,
        perPersonPrice,
        stopBreakdowns
    };
}

// Theme Helper
function initTheme() {
    let saved = 'light';
    try {
        saved = localStorage.getItem(CALQUICK_THEME_KEY) || 'light';
    } catch (e) {}
    applyTheme(saved);
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
        localStorage.setItem(CALQUICK_THEME_KEY, theme);
    } catch (e) {}
    const sun = document.getElementById('themeIconSun');
    const moon = document.getElementById('themeIconMoon');
    const label = document.getElementById('themeToggleLabel');
    if (sun && moon) {
        if (theme === 'dark') {
            sun.classList.remove('hidden');
            moon.classList.add('hidden');
            if (label) label.textContent = 'Light';
        } else {
            sun.classList.add('hidden');
            moon.classList.remove('hidden');
            if (label) label.textContent = 'Dark';
        }
    }
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
}

// Toast Helper
let toastTimer = null;
function showToast(message) {
    const toast = document.getElementById('toastNotification');
    const msgEl = document.getElementById('toastMessage');
    if (!toast || !msgEl) return;
    msgEl.textContent = message;
    toast.classList.remove('opacity-0', 'translate-y-3', 'pointer-events-none');
    toast.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-3', 'pointer-events-none');
        toast.classList.remove('opacity-100', 'translate-y-0');
    }, 2600);
}
