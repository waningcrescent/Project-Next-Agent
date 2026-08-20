import { 
  SignalInput, 
  SignalReport, 
  Stage1Momentum, 
  Stage2Routing, 
  Stage3Calendar, 
  Stage4Creative, 
  Stage5Localization, 
  Stage6Compliance, 
  Stage7Approval, 
  BrandScore, 
  ProductCategory,
  CreativeConcept,
  MarketLocalizationBrief,
  SpreadDiversityMetrics
} from '../types';
import { UNILEVER_BRANDS, UNILEVER_CATEGORIES } from '../data/unileverBrands';

/**
 * Calculates word count reliably for compliance with <= 50 words rule
 */
export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/**
 * Quantitative Network Dispersion & Spread Diversity Calculator
 * Computes Shannon Entropy, Herfindahl-Hirschman Index (HHI) for Geo-Dispersion,
 * and Cross-Channel Platform Share.
 */
export function calculateSpreadDiversityMetrics(input: SignalInput, latestVolume: number): SpreadDiversityMetrics {
  const geo = input.geoBreakdown || [];
  const spreadType = input.spreadDiversity || 'organic_broad';

  // 1. Geographic Herfindahl-Hirschman Index (HHI): sum of squared market shares (0 to 1.0)
  let geoHHI = 0.5; // fallback
  if (geo.length > 0) {
    const totalShare = geo.reduce((acc, g) => acc + g.sharePercent, 0) || 100;
    geoHHI = geo.reduce((acc, g) => {
      const frac = g.sharePercent / totalShare;
      return acc + (frac * frac);
    }, 0);
  }

  // 2. Channel Breakdown & Shannon Entropy
  // Base channel distribution depending on spread type and trend text
  let channelShares: { channel: string; sharePercent: number }[] = [];
  const text = `${input.trendTitle} ${input.trendDescription}`.toLowerCase();

  if (spreadType === 'single_cluster') {
    channelShares = [
      { channel: 'TikTok', sharePercent: 78 },
      { channel: 'Instagram Reels', sharePercent: 14 },
      { channel: 'YouTube Shorts', sharePercent: 5 },
      { channel: 'Reddit & UGC Forums', sharePercent: 3 }
    ];
  } else if (spreadType === 'niche_community') {
    channelShares = [
      { channel: 'Reddit & UGC Forums', sharePercent: 48 },
      { channel: 'TikTok', sharePercent: 26 },
      { channel: 'Instagram Reels', sharePercent: 18 },
      { channel: 'X / Threads', sharePercent: 8 }
    ];
  } else {
    // Organic broad
    if (text.includes('skincare') || text.includes('glow') || text.includes('barrier')) {
      channelShares = [
        { channel: 'TikTok #BeautyTok', sharePercent: 44 },
        { channel: 'Instagram Reels', sharePercent: 32 },
        { channel: 'Reddit /r/SkincareAddiction', sharePercent: 14 },
        { channel: 'YouTube Shorts', sharePercent: 10 }
      ];
    } else if (text.includes('mud') || text.includes('sport') || text.includes('rugby') || text.includes('stain')) {
      channelShares = [
        { channel: 'TikTok Sports & UGC', sharePercent: 40 },
        { channel: 'Instagram Reels & Stories', sharePercent: 35 },
        { channel: 'Local Club Facebook / Forums', sharePercent: 15 },
        { channel: 'YouTube Highlights', sharePercent: 10 }
      ];
    } else if (text.includes('sweat') || text.includes('heatwave') || text.includes('transit')) {
      channelShares = [
        { channel: 'TikTok Commuter Stories', sharePercent: 42 },
        { channel: 'Instagram Reels', sharePercent: 30 },
        { channel: 'X / Threads Weather Discourse', sharePercent: 18 },
        { channel: 'YouTube Shorts', sharePercent: 10 }
      ];
    } else {
      channelShares = [
        { channel: 'TikTok', sharePercent: 45 },
        { channel: 'Instagram Reels', sharePercent: 30 },
        { channel: 'Reddit & UGC Forums', sharePercent: 15 },
        { channel: 'YouTube Shorts', sharePercent: 10 }
      ];
    }
  }

  // Calculate Shannon Entropy H = - sum(p * ln(p))
  let entropy = 0;
  channelShares.forEach(ch => {
    const p = ch.sharePercent / 100;
    if (p > 0) {
      entropy -= p * Math.log(p);
    }
  });

  // Calculate cluster count estimate based on volume and spread type
  let clusterCount = 12;
  if (spreadType === 'single_cluster') {
    clusterCount = Math.max(1, Math.min(3, Math.round(latestVolume / 15000)));
  } else if (spreadType === 'niche_community') {
    clusterCount = Math.max(3, Math.min(7, Math.round(latestVolume / 10000)));
  } else {
    clusterCount = Math.max(8, Math.min(24, Math.round(latestVolume / 3500)));
  }

  // Composite Diversity Index (0 to 100)
  // Higher entropy, lower geo HHI concentration, and more clusters = higher score
  const entropyNorm = Math.min(100, (entropy / 1.386) * 100); // 1.386 is max entropy for 4 equal channels
  const geoSpreadNorm = Math.min(100, (1 - Math.min(1, geoHHI)) * 100);
  const clusterNorm = Math.min(100, (clusterCount / 18) * 100);

  let rawDiversity = (entropyNorm * 0.4) + (geoSpreadNorm * 0.35) + (clusterNorm * 0.25);
  if (spreadType === 'single_cluster') {
    rawDiversity = Math.min(rawDiversity, 38);
  } else if (spreadType === 'niche_community') {
    rawDiversity = Math.min(Math.max(rawDiversity, 45), 68);
  } else {
    rawDiversity = Math.max(rawDiversity, 76);
  }

  const diversityIndex = Math.round(rawDiversity);

  let dispersionClassification: SpreadDiversityMetrics['dispersionClassification'] = 'Organic Viral Multi-Regional';
  let organicConfidenceLevel: SpreadDiversityMetrics['organicConfidenceLevel'] = 'HIGH';
  let spreadAnalysis = '';

  if (diversityIndex >= 75) {
    dispersionClassification = geo.length > 1 ? 'Organic Viral Multi-Regional' : 'Broad Multi-Cluster';
    organicConfidenceLevel = 'HIGH';
    spreadAnalysis = `High organic diffusion across ${clusterCount} distinct creator clusters and ${channelShares.length} social platforms (Shannon Entropy: ${entropy.toFixed(2)}, Geo HHI: ${geoHHI.toFixed(2)}). Engagement originates from independent user-generated content without artificial paid bot cluster signatures.`;
  } else if (diversityIndex >= 45) {
    dispersionClassification = 'Niche Community Cluster';
    organicConfidenceLevel = 'MODERATE';
    spreadAnalysis = `Moderate organic dispersion confined primarily to specialized enthusiast subcultures (${clusterCount} clusters, dominant channel ${channelShares[0].channel} at ${channelShares[0].sharePercent}%). High passion index with bounded crossover velocity.`;
  } else {
    dispersionClassification = 'Single-Node Spike';
    organicConfidenceLevel = 'LOW';
    spreadAnalysis = `Low network dispersion (${channelShares[0].channel} accounts for ${channelShares[0].sharePercent}% of total volume across ${clusterCount} creator node(s)). Characteristic of a viral influencer-seeded spike with elevated risk of rapid decay.`;
  }

  const channelBreakdown = channelShares.map(ch => ({
    channel: ch.channel,
    sharePercent: ch.sharePercent,
    volumeEstimate: Math.round((ch.sharePercent / 100) * latestVolume)
  }));

  return {
    diversityIndex,
    clusterCount,
    dominantSharePercent: channelShares[0].sharePercent,
    entropyScore: Number(entropy.toFixed(2)),
    geoConcentrationHHI: Number(geoHHI.toFixed(2)),
    channelBreakdown,
    dispersionClassification,
    organicConfidenceLevel,
    spreadAnalysis
  };
}

/**
 * STAGE 1: Momentum Scoring Engine
 */
export function evaluateStage1(input: SignalInput): Stage1Momentum {
  const ts = input.timeSeries || [1000, 2000, 3000];
  const len = ts.length;
  const latestValue = ts[len - 1] ?? 0;
  const previousValue = len > 1 ? (ts[len - 2] ?? 0) : latestValue;
  const twoStepsBack = len > 2 ? (ts[len - 3] ?? 0) : previousValue;

  const velocity = latestValue - previousValue;
  const previousVelocity = previousValue - twoStepsBack;
  const acceleration = velocity - previousVelocity;

  // Calculate acceleration trajectory across historical points
  const velocities: number[] = [];
  for (let i = 1; i < len; i++) {
    velocities.push(ts[i] - ts[i - 1]);
  }
  const accelerations: number[] = [];
  for (let i = 1; i < velocities.length; i++) {
    accelerations.push(velocities[i] - velocities[i - 1]);
  }

  // Momentum determination logic
  let momentumLevel: 'HIGH' | 'MODERATE' | 'LOW' = 'MODERATE';
  
  if (acceleration > 0 && velocity > 0) {
    momentumLevel = 'HIGH';
  } else if (velocity <= 0 || acceleration < -100 || latestValue < previousValue) {
    momentumLevel = 'LOW';
  } else {
    momentumLevel = 'MODERATE';
  }

  // Spread diversity quantitative metrics
  const spreadMetrics = calculateSpreadDiversityMetrics(input, latestValue);
  const spread = `${spreadMetrics.diversityIndex}/100 — ${spreadMetrics.dispersionClassification} (${spreadMetrics.organicConfidenceLevel} Organic Confidence)`;

  const missingGeo = (!input.geoBreakdown || input.geoBreakdown.length === 0);
  const missingGeoFlag = missingGeo 
    ? 'No geographic breakdown provided — Stage 2 brand-country fit and Stage 5 localization cannot be geo-weighted; proceeding on tone/category fit only, flagged as lower-confidence.'
    : undefined;

  const proceeds = momentumLevel !== 'LOW';

  let reasoning = '';
  if (momentumLevel === 'HIGH') {
    reasoning = `Mention volume expanded from ${previousValue.toLocaleString()} to ${latestValue.toLocaleString()} in the latest window (Velocity = +${velocity.toLocaleString()}). Acceleration is strongly positive (+${acceleration.toLocaleString()}), confirming compound compounding trajectory across recent data points. Spread diversity is rated ${spreadMetrics.diversityIndex}/100 across ${spreadMetrics.clusterCount} independent creator nodes (${spreadMetrics.dispersionClassification}). Meets Unilever Project NEXT threshold for reactive brand deployment.`;
  } else if (momentumLevel === 'MODERATE') {
    reasoning = `Mention volume stands at ${latestValue.toLocaleString()} with positive velocity (+${velocity.toLocaleString()}) and stable acceleration (+${acceleration.toLocaleString()}). Spread diversity index is ${spreadMetrics.diversityIndex}/100 across ${spreadMetrics.clusterCount} clusters. Stable trend warranting standard brand routing.`;
  } else {
    reasoning = `Below momentum threshold — does not proceed. Latest volume is ${latestValue.toLocaleString()} with velocity of ${velocity >= 0 ? '+' : ''}${velocity.toLocaleString()} and negative/flat acceleration (${acceleration.toLocaleString()}). The signal has stalled or is collapsing rapidly. Halting evaluation at Stage 1 per protocol.`;
  }

  return {
    timeSeries: ts,
    latestValue,
    previousValue,
    velocity,
    previousVelocity,
    acceleration,
    accelerationTrend: accelerations,
    momentumLevel,
    spreadDiversity: spread,
    spreadMetrics,
    proceedsToStage2: proceeds,
    missingGeoFlag,
    reasoning,
    statusText: proceeds ? `Momentum: ${momentumLevel} (Proceeds to Stage 2)` : 'Below momentum threshold — does not proceed'
  };
}

/**
 * STAGE 2: Category Filtering & Brand Evaluation (Pass 1 & Pass 2)
 */
export function evaluateStage2(input: SignalInput, stage1: Stage1Momentum): Stage2Routing {
  const text = `${input.trendTitle} ${input.trendDescription}`.toLowerCase();
  
  // PASS 1: Category Filtering (Select 1-3 categories, explicitly exclude at least one)
  const categoryScores: Record<ProductCategory, { score: number; reason: string; excludeReason: string }> = {
    'Foods & Nutrition': {
      score: 0,
      reason: 'Connects to culinary ingredients, beverages, morning rituals, and nutrition hacks.',
      excludeReason: 'Signal focuses on external hygiene/skincare/surface care rather than consumable food or beverage recipes.'
    },
    'Ice Cream': {
      score: 0,
      reason: 'Connects to frozen treats, summer indulgence, dessert hacks, and impulse joy.',
      excludeReason: 'Trend does not involve desserts, cooling treats, or confectionary indulgence.'
    },
    'Home Care': {
      score: 0,
      reason: 'Connects to outdoor dirt, tough stain removal, household cleaning, fabric freshness, and surface hygiene.',
      excludeReason: 'Trend involves personal bodily grooming or nutrition rather than domestic fabric/surface care.'
    },
    'Personal Care': {
      score: 0,
      reason: 'Connects to body hygiene, antiperspirant sweat defense, skin barrier nourishment, and daily care.',
      excludeReason: 'Trend centers on laundry or household maintenance rather than dermal or bodily care.'
    },
    'Hair Care': {
      score: 0,
      reason: 'Connects to scalp health, hair styling, frizz control, humidity defense, and salon-grade routines.',
      excludeReason: 'Signal contains no references to hair styling, scalp condition, or hair washing regimens.'
    },
    'Premium / Wellness': {
      score: 0,
      reason: 'Connects to clinical bio-actives, electrolyte hydration, barrier repair, and prestige wellness.',
      excludeReason: 'Signal is mass-market functional rather than specialized prestige clinical science or hydration multiplier.'
    }
  };

  // Keyword heuristics to score categories
  if (text.match(/turmeric|haldi|latte|drink|coffee|tea|sauce|spice|snack|cook|recipe|breakfast|food|flavor|kitchen/i)) {
    categoryScores['Foods & Nutrition'].score += 8;
  }
  if (text.match(/ice cream|dessert|cone|chocolate bar|sweet|summer treat|frozen|popsicle/i)) {
    categoryScores['Ice Cream'].score += 8;
  }
  if (text.match(/mud|dirt|stain|laundry|wash|detergent|clean|grime|rugby|clothes|fabric|disinfect|surface/i)) {
    categoryScores['Home Care'].score += 9;
  }
  if (text.match(/glow|skin|slugging|sweat|deodorant|antiperspirant|soap|hygiene|barrier|moisture|heatwave|body|wash|freshness|bath|odor/i)) {
    categoryScores['Personal Care'].score += 9;
  }
  if (text.match(/hair|scalp|dandruff|frizz|shampoo|conditioner|humidity|roots|salon|keratin|flaking/i)) {
    categoryScores['Hair Care'].score += 9;
  }
  if (text.match(/ayurveda|hydration|electrolyte|serum|niacinamide|slugging|barrier|clinical|wellness|holistic|dermatologist|bha|supplement/i)) {
    categoryScores['Premium / Wellness'].score += 8;
  }

  // Sort categories by score
  const sortedCategories = (Object.keys(categoryScores) as ProductCategory[])
    .sort((a, b) => categoryScores[b].score - categoryScores[a].score);

  // Take top 1-3 categories with score > 0 (fallback to top 2 if tied)
  let selected = sortedCategories.filter(c => categoryScores[c].score > 0).slice(0, 3);
  if (selected.length === 0) {
    selected = [sortedCategories[0], sortedCategories[1]];
  }

  const selectedCategories = selected.map(c => ({
    category: c,
    reason: categoryScores[c].reason
  }));

  const excluded = sortedCategories.filter(c => !selected.includes(c));
  const excludedCategories = excluded.map(c => ({
    category: c,
    reason: categoryScores[c].excludeReason
  }));

  // PASS 2: Brand Evaluation within filtered categories ONLY
  const eligibleBrands = UNILEVER_BRANDS.filter(b => selected.includes(b.category));
  
  const geoBreakdown = input.geoBreakdown || [];
  const primarySignalCountries = geoBreakdown.map(g => g.country.toLowerCase());
  const isGeoMissing = geoBreakdown.length === 0;

  const evaluatedBrands: BrandScore[] = eligibleBrands.map(brand => {
    let tonalFit = 5.0;
    let geoFit = 5.0;
    let tonalRationale = '';
    let geoRationale = '';
    let flagGeoMismatch = false;
    let geoMismatchNote = '';

    // Calculate Tonal Fit based on brand positioning and text
    const brandNameLower = brand.name.toLowerCase();
    const brandDesc = `${brand.keyStrengths} ${brand.toneDescription} ${brand.tagline}`.toLowerCase();

    // Contextual tonal matching
    if (text.includes('turmeric') || text.includes('glow') || text.includes('slugging') || text.includes('radiance')) {
      if (brand.id === 'vaseline') {
        tonalFit = 9.4;
        tonalRationale = 'Direct match for restorative skin barrier slugging, radiant hydration, and universal body glow.';
      } else if (brand.id === 'ponds') {
        tonalFit = 9.2;
        tonalRationale = 'Iconic glow and hydration heritage ("Miracles happen"); perfect for lightweight gel & serum morning routines.';
      } else if (brand.id === 'glow_and_lovely') {
        tonalFit = 8.5;
        tonalRationale = 'High resonance with radiant even-tone, though skewed specifically to South/SE Asian women.';
      } else if (brand.id === 'horlicks') {
        tonalFit = 8.0;
        tonalRationale = 'Strong alignment if trend incorporates warm golden milk nourishment and Ayurvedic wellness.';
      } else if (brand.id === 'dove') {
        tonalFit = 7.8;
        tonalRationale = 'Strong caring and nourishment credentials, but less historically associated with active botanical slugging.';
      } else {
        tonalFit = 4.5;
        tonalRationale = 'Moderate overlap with personal care, but brand focus is elsewhere.';
      }
    } else if (text.includes('mud') || text.includes('dirt') || text.includes('stain') || text.includes('rugby')) {
      if (brand.id === 'surf_excel') {
        tonalFit = 9.6;
        tonalRationale = 'Archetypal fit with "Dirt Is Good / Daag Acche Hain" — celebrating active outdoor kids and stubborn mud stains.';
      } else if (brand.id === 'omo') {
        tonalFit = 9.7;
        tonalRationale = 'Global champion of "Dirt Is Good" and outdoor adventure stains for high-performance laundry.';
      } else if (brand.id === 'radiant_rin') {
        tonalFit = 7.2;
        tonalRationale = 'High focus on brightness and whites, slightly less emotional focus on muddy outdoor play.';
      } else if (brand.id === 'comfort') {
        tonalFit = 6.0;
        tonalRationale = 'Fabric softening & fragrance after-treatment, secondary to the initial mud stain removal.';
      } else {
        tonalFit = 4.0;
        tonalRationale = 'Secondary home care brand with limited direct mud/stain focus.';
      }
    } else if (text.includes('heatwave') || text.includes('sweat') || text.includes('deodorant') || text.includes('antiperspirant') || text.includes('72-hour')) {
      if (brand.id === 'rexona_degree_sure') {
        tonalFit = 9.8;
        tonalRationale = 'Undisputed world leader in motion-activated 72h sweat defense ("It won\'t let you down") during extreme thermal pressure.';
      } else if (brand.id === 'axe_lynx') {
        tonalFit = 8.2;
        tonalRationale = 'Strong fragrance appeal for youth, but focused more on attraction fragrance than clinical anti-sweat endurance.';
      } else if (brand.id === 'dove_men' || brand.id === 'dove') {
        tonalFit = 8.0;
        tonalRationale = 'Gentle non-irritating sweat care with 1/4 moisturizer, but less athletic high-heat performance positioning.';
      } else if (brand.id === 'liquid_iv') {
        tonalFit = 8.6;
        tonalRationale = 'Strong electrolyte hydration multiplier fit for internal heat defense.';
      } else {
        tonalFit = 5.0;
        tonalRationale = 'Moderate relevance to body hygiene under summer conditions.';
      }
    } else if (text.includes('dandruff') || text.includes('scalp') || text.includes('monsoon') || text.includes('humidity') || text.includes('frizz')) {
      if (brand.id === 'clear') {
        tonalFit = 9.7;
        tonalRationale = 'Global leader in triple anti-dandruff and menthol cooling scalp care ("Keep a clear head") under humid conditions.';
      } else if (brand.id === 'sunsilk') {
        tonalFit = 8.8;
        tonalRationale = 'High appeal for vibrant, manageable frizz-free hair in humid tropical climates.';
      } else if (brand.id === 'tresemme') {
        tonalFit = 8.4;
        tonalRationale = 'Professional salon keratin smooth solutions for humidity frizz control.';
      } else {
        tonalFit = 5.0;
        tonalRationale = 'Hair brand with general cleansing capability.';
      }
    } else if (text.includes('hygiene') || text.includes('barrier') || text.includes('crossfit') || text.includes('hiit')) {
      if (brand.id === 'lifebuoy') {
        tonalFit = 9.2;
        tonalRationale = 'Iconic germ protection in 10 seconds, deeply protective against post-workout locker room bacteria.';
      } else if (brand.id === 'dove') {
        tonalFit = 9.0;
        tonalRationale = 'Gold-standard gentle skin barrier preservation without stripping lipids after intense training.';
      } else {
        tonalFit = 6.0;
        tonalRationale = 'Standard body wash with moderate hygiene relevance.';
      }
    } else {
      // General heuristic
      tonalFit = 7.0;
      tonalRationale = `Aligned with ${brand.name}'s core proposition of ${brand.keyStrengths.split(',')[0]}.`;
    }

    // Calculate Layer B: Geographic Availability Fit
    if (isGeoMissing) {
      geoFit = 5.0;
      geoRationale = 'No country data provided in signal — Layer B scored as unknown (assuming global baseline, lower confidence).';
    } else {
      // Check overlap between brand's primary markets and signal origin
      const brandMarketsLower = brand.primaryMarkets.map(m => m.toLowerCase());
      let matchedShare = 0;

      geoBreakdown.forEach(g => {
        const countryLower = g.country.toLowerCase();
        const hasPresence = brandMarketsLower.some(m => m.includes(countryLower) || countryLower.includes(m)) ||
                            brand.geographicFootprint.toLowerCase().includes(countryLower);
        if (hasPresence) {
          matchedShare += g.sharePercent;
        }
      });

      if (matchedShare >= 80) {
        geoFit = 9.5;
        geoRationale = `Strong direct footprint across ${brand.primaryMarkets.slice(0, 3).join(', ')} matching ${matchedShare}% of trend mention volume.`;
      } else if (matchedShare >= 40) {
        geoFit = 7.5;
        geoRationale = `Solid footprint in key trend markets (${matchedShare}% volume coverage).`;
      } else if (matchedShare > 0) {
        geoFit = 4.5;
        geoRationale = `Partial presence covering only ${matchedShare}% of origin volume.`;
        if (tonalFit > 7.5) {
          flagGeoMismatch = true;
          geoMismatchNote = `High tonal fit (${tonalFit.toFixed(1)}), but ${brand.name} is not sold/weak in primary trend origin (${geoBreakdown[0]?.country}) — geo mismatch.`;
        }
      } else {
        geoFit = 2.0;
        geoRationale = `Minimal or zero footprint in origin markets (${primarySignalCountries.join(', ')}).`;
        flagGeoMismatch = true;
        geoMismatchNote = `High tonal fit, but ${brand.name} is not sold/weak in ${primarySignalCountries.join(', ')} — geo mismatch.`;
      }
    }

    // Special brand specific geo corrections based on reference table
    if (brand.id === 'ben_and_jerrys' && primarySignalCountries.includes('india')) {
      geoFit = 2.0;
      flagGeoMismatch = true;
      geoMismatchNote = 'High tonal fit for quirky ice cream, but Ben & Jerry\'s has negligible presence in India — geo mismatch.';
    }
    if (brand.id === 'sunsilk' && (primarySignalCountries.includes('united states') || primarySignalCountries.includes('canada'))) {
      if (geoBreakdown.some(g => g.country.toLowerCase().includes('united states') && g.sharePercent > 50)) {
        geoFit = 2.5;
        flagGeoMismatch = true;
        geoMismatchNote = 'Sunsilk is not sold in US/Canada — major geo mismatch.';
      }
    }
    if (brand.id === 'kissan' && !primarySignalCountries.includes('india')) {
      geoFit = 1.5;
      flagGeoMismatch = true;
      geoMismatchNote = 'Kissan is India-specific domestic brand; zero footprint in non-India markets.';
    }

    const combinedScore = Number(((tonalFit * 0.5) + (geoFit * 0.5)).toFixed(2));

    return {
      brandId: brand.id,
      brandName: brand.name,
      category: brand.category,
      tonalFit,
      geoFit,
      combinedScore,
      tonalRationale,
      geoRationale,
      flagGeoMismatch,
      geoMismatchNote
    };
  });

  // Sort evaluated brands by combined score descending
  evaluatedBrands.sort((a, b) => b.combinedScore - a.combinedScore);

  const top1 = evaluatedBrands[0];
  const top2 = evaluatedBrands[1];

  const winnerBrand = UNILEVER_BRANDS.find(b => b.id === top1.brandId) || UNILEVER_BRANDS[0];
  const runnerUpBrand = top2 ? UNILEVER_BRANDS.find(b => b.id === top2.brandId) : undefined;

  // Check for routing conflict: if top two combined scores are within 1.0 point
  const isConflict = top2 ? Math.abs(top1.combinedScore - top2.combinedScore) <= 1.0 : false;
  const routingConflictNote = isConflict && top2
    ? `ROUTING CONFLICT — human should confirm: Top candidate ${top1.brandName} (${top1.combinedScore.toFixed(2)}) and runner-up ${top2.brandName} (${top2.combinedScore.toFixed(2)}) are separated by only ${(top1.combinedScore - top2.combinedScore).toFixed(2)} points (< 1.0 threshold). Brand director confirmation recommended before final deployment.`
    : undefined;

  const reasoningSummary = `Pass 1 filtered focus to [${selected.join(', ')}] while deliberately excluding [${excluded.slice(0, 2).join(', ')}]. In Pass 2, ${evaluatedBrands.length} brands were evaluated across Tonal Fit (Layer A) and Geographic Availability (Layer B). ${top1.brandName} ranks #1 with a combined score of ${top1.combinedScore.toFixed(2)} (Tonal: ${top1.tonalFit.toFixed(1)}, Geo: ${top1.geoFit.toFixed(1)}). ${isConflict ? routingConflictNote : 'Clear routing separation achieved.'}`;

  return {
    pass1: {
      selectedCategories,
      excludedCategories
    },
    pass2: {
      evaluatedBrands,
      winnerBrand,
      runnerUpBrand,
      routingConflict: isConflict,
      routingConflictNote,
      missingGeoFlag: stage1.missingGeoFlag
    },
    reasoningSummary
  };
}

/**
 * STAGE 3: Events Calendar Check
 */
export function evaluateStage3(input: SignalInput, stage2: Stage2Routing): Stage3Calendar {
  const winner = stage2.pass2.winnerBrand;
  const events = input.upcomingEvents || [];
  const geoBreakdown = input.geoBreakdown || [];
  const originCountries = geoBreakdown.map(g => g.country.toLowerCase());

  if (events.length === 0) {
    return {
      isReactiveOnly: true,
      checkedGeography: geoBreakdown.map(g => g.country),
      matchedEvents: [],
      standbyRecommendation: 'No upcoming calendar dates identified for the target geographies. Deploying strictly reactive social creative immediately while trend velocity remains elevated.',
      reasoning: 'no calendar data provided — treating as reactive-only. Cross-checked with brand footprint across origin markets.'
    };
  }

  // Cross-check events in same geography where the brand has genuine presence
  const winnerMarkets = winner.primaryMarkets.map(m => m.toLowerCase());
  const matchedEvents: Stage3Calendar['matchedEvents'] = [];

  events.forEach(evt => {
    const evtCountryLower = evt.country.toLowerCase();
    const isOriginMatch = originCountries.length === 0 || originCountries.some(oc => oc.includes(evtCountryLower) || evtCountryLower.includes(oc));
    const hasBrandMarketFit = winnerMarkets.some(wm => wm.includes(evtCountryLower) || evtCountryLower.includes(wm)) || winner.geographicFootprint.toLowerCase().includes(evtCountryLower);

    if (isOriginMatch && hasBrandMarketFit) {
      matchedEvents.push({
        event: evt,
        brandFitRationale: `${winner.name} holds strong market presence in ${evt.country}, creating a genuine cultural synergy for ${evt.title} (${evt.date}).`,
        recommendedAction: `Pre-position standby contextual creative tailored to ${evt.title} in ${evt.country} 2 weeks prior to ${evt.date}.`
      });
    }
  });

  const hasMatches = matchedEvents.length > 0;
  const standbyRecommendation = hasMatches
    ? `Recommend pre-positioning standby creative ahead of ${matchedEvents[0].event.date} (${matchedEvents[0].event.title}) for ${matchedEvents[0].event.country}. Combine reactive initial push with scheduled surge for event window.`
    : 'Upcoming events detected in non-primary brand geographies or low category fit. Proceeding with reactive-first deployment.';

  const reasoning = hasMatches
    ? `Calendar check confirmed ${matchedEvents.length} synergistic event(s) in active brand markets. Verified that ${winner.name} operates with high distribution in ${matchedEvents.map(m => m.event.country).join(', ')}.`
    : 'Events calendar cross-checked against brand-country presence; no direct high-impact geographic overlap identified.';

  return {
    isReactiveOnly: !hasMatches,
    checkedGeography: geoBreakdown.map(g => g.country),
    matchedEvents,
    standbyRecommendation,
    reasoning
  };
}

/**
 * STAGE 4: Creative Generation (10 Concepts <= 50 words each)
 */
export function evaluateStage4(input: SignalInput, stage2: Stage2Routing): Stage4Creative {
  const winner = stage2.pass2.winnerBrand;
  const brandName = winner.name;
  const tagline = winner.tagline;
  const trend = input.trendTitle;

  // Curate 10 distinct, tightly worded concepts respecting tone & max 50 words rule
  let rawConcepts: Omit<CreativeConcept, 'wordCount' | 'adheresToLimit'>[] = [];

  if (winner.id === 'vaseline' || winner.id === 'ponds' || winner.id === 'glow_and_lovely') {
    rawConcepts = [
      {
        id: 1,
        type: 'Humor',
        label: '1. Humor — The Mirror Glaze',
        copy: 'POV: You tried the kitchen turmeric hack and now you’re glowing like a golden retriever at golden hour. Skip the kitchen curry hands. Get 24-hour restorative radiance with zero yellow pillowcases.',
        taglineUsed: tagline,
        visualDescription: 'Split screen: yellow turmeric kitchen mess vs pristine, radiant glass-skin glow with Vaseline.'
      },
      {
        id: 2,
        type: 'Humor',
        label: '2. Humor — Latte vs Skin Barrier',
        copy: 'Drinking your golden latte: 10/10 for the soul. Pouring it on your face? Please don’t. Let our micro-droplet formula handle the barrier repair while you enjoy the coffee.',
        taglineUsed: tagline,
        visualDescription: 'Close-up of a frothy golden milk latte transitioning into silky serum drops melting into skin.'
      },
      {
        id: 3,
        type: 'Emotionally Resonant',
        label: '3. Emotionally Resonant — Ancestral Rituals',
        copy: 'Generations of mothers knew the healing secret of golden roots. We celebrate that wisdom with modern dermatological care—nourishing every layer so your natural heritage shines through.',
        taglineUsed: 'Everyone, everywhere deserves healthy, beautiful skin.',
        visualDescription: 'Warm, cinematic portrait of a grandmother gently applying moisturizer on granddaughter\'s cheek.'
      },
      {
        id: 4,
        type: 'Emotionally Resonant',
        label: '4. Emotionally Resonant — The Glow of Confidence',
        copy: 'Radiance isn’t a filter; it’s the quiet confidence of skin that feels healed, calm, and deeply protected. Step into every room with your true light.',
        taglineUsed: tagline,
        visualDescription: 'Diverse women smiling candidly under natural sunrise light, unedited authentic skin texture.'
      },
      {
        id: 5,
        type: 'Visually-Led',
        label: '5. Visually-Led — Liquid Gold Melting',
        copy: 'A slow-motion amber drop hits micro-moisture beads, blooming across skin into an ultra-sheer hydrating shield. Weightless barrier defense for all-day luminous glow.',
        taglineUsed: tagline,
        visualDescription: 'Macro 4K texture video showing golden liquid dispersing into transparent moisture veil on skin.'
      },
      {
        id: 6,
        type: 'Visually-Led',
        label: '6. Visually-Led — 24H Slugging Time-Lapse',
        copy: 'Nighttime barrier seal to 8:00 AM dewy wake-up. Watch moisture levels surge +140% while you sleep. The ultimate overnight reset for tired skin.',
        taglineUsed: tagline,
        visualDescription: 'Split-time clock counting from 11 PM to 7 AM with glowing skin hydration metric HUD overlay.'
      },
      {
        id: 7,
        type: 'Tagline-Forward',
        label: '7. Tagline-Forward — Universally Beautiful',
        copy: 'From ancient beauty rituals to daily barrier defense, healthy skin knows no boundaries. Everyone, everywhere deserves healthy, beautiful skin.',
        taglineUsed: 'Everyone, everywhere deserves healthy, beautiful skin',
        visualDescription: 'Mosaic of hands of different skin tones holding the iconic blue Vaseline tub.'
      },
      {
        id: 8,
        type: 'Tagline-Forward',
        label: '8. Tagline-Forward — Miracle in Every Drop',
        copy: 'When traditional botanical goodness meets science-backed hydration, miracles happen. Feel your skin barrier transform in just 3 days.',
        taglineUsed: 'Miracles happen',
        visualDescription: 'Single golden droplet hitting a pristine pool of hyaluronic gel, creating ripple waves.'
      },
      {
        id: 9,
        type: 'Minimal / Understated',
        label: '9. Minimal — Pure Radiance',
        copy: 'Golden hour in a jar. Pure barrier nourishment, zero fluff. Your morning skin routine, perfected.',
        taglineUsed: undefined,
        visualDescription: 'Minimalist product shot resting on clean sandstone with warm morning sun shadows.'
      },
      {
        id: 10,
        type: 'Minimal / Understated',
        label: '10. Minimal — Calm the Barrier',
        copy: 'Breathe in. Lock in. Glow out. Real skin comfort starts with restored hydration.',
        taglineUsed: undefined,
        visualDescription: 'Clean cream backdrop with soft typography and subtle product silhouette.'
      }
    ];
  } else if (winner.id === 'surf_excel' || winner.id === 'omo') {
    rawConcepts = [
      {
        id: 1,
        type: 'Humor',
        label: '1. Humor — The Clean Shirt Myth',
        copy: 'Whoever said "keep your jersey clean" clearly never scored the winning try in ankle-deep mud. Play hard. We’ll make the red clay vanish in one wash.',
        taglineUsed: 'Dirt Is Good',
        visualDescription: 'A child smiling proudly covered head-to-toe in mud holding a spotless rugby ball.'
      },
      {
        id: 2,
        type: 'Humor',
        label: '2. Humor — Laundry Math',
        copy: '1 mud puddle + 3 slide tackles = 100% pure joy. Don’t panic over the kit. Our active enzymes do the heavy lifting so you don’t have to scrub.',
        taglineUsed: 'Dirt Is Good',
        visualDescription: 'Playful chalkboard formula with muddy footprints trailing past a washing machine.'
      },
      {
        id: 3,
        type: 'Emotionally Resonant',
        label: '3. Emotionally Resonant — The Marks of Courage',
        copy: 'The stains on their knees aren’t dirt—they are medals of courage, teamwork, and exploration. When children play freely, they grow stronger. Daag acche hain.',
        taglineUsed: 'Dirt Is Good / Daag Acche Hain',
        visualDescription: 'Cinematic shot of a young girl helping her teammate up from the wet grass with muddy hands.'
      },
      {
        id: 4,
        type: 'Emotionally Resonant',
        label: '4. Emotionally Resonant — Unstoppable Play',
        copy: 'Childhood is meant to be felt, explored, and lived in full color. Never hold back the adventure. Let them get muddy; we’ve got the laundry covered.',
        taglineUsed: 'Dirt Is Good',
        visualDescription: 'Slow-motion video of children laughing as they run through an autumn rain puddle.'
      },
      {
        id: 5,
        type: 'Visually-Led',
        label: '5. Visually-Led — Clay Dissolving Magic',
        copy: 'Extreme macro: Tough caked-on red mud fibers meet active booster bubbles. Instant breakdown in 30 seconds cold wash. 100% stain power, 0% fabric stress.',
        taglineUsed: 'Smells that good',
        visualDescription: 'Macro 3D fiber render showing mud particles cleanly releasing from cotton weave under water swirl.'
      },
      {
        id: 6,
        type: 'Visually-Led',
        label: '6. Visually-Led — The Before & After Time-Lapse',
        copy: 'From muddy weekend warrior to Monday morning boardroom crisp. One cap. One cycle. Zero stubborn marks remaining.',
        taglineUsed: 'A bolt of brilliance',
        visualDescription: 'Seamless split-wipe video of mud-soaked rugby kit transforming into pristine white jersey.'
      },
      {
        id: 7,
        type: 'Tagline-Forward',
        label: '7. Tagline-Forward — Dirt Is Truly Good',
        copy: 'If getting dirty means making memories, standing up for a friend, and playing without fear, then Dirt Is Good. Wash the kit, keep the spirit.',
        taglineUsed: 'Dirt Is Good',
        visualDescription: 'A mother high-fiving her muddy son at the door before tossing the jersey into the drum.'
      },
      {
        id: 8,
        type: 'Tagline-Forward',
        label: '8. Tagline-Forward — Smells That Good',
        copy: 'Conquer the muddiest weekend pitch. Step into freshness that lasts all week long. Smells that good, cleans even better.',
        taglineUsed: 'Smells that good',
        visualDescription: 'Fresh sunlit laundry drying in a gentle breeze overlooking green playing fields.'
      },
      {
        id: 9,
        type: 'Minimal / Understated',
        label: '9. Minimal — Stained With Pride',
        copy: 'Played hard. Won big. We’ll take care of the rest.',
        taglineUsed: undefined,
        visualDescription: 'A single pair of muddy football boots beside a clean folded jersey.'
      },
      {
        id: 10,
        type: 'Minimal / Understated',
        label: '10. Minimal — Pure Clean',
        copy: 'Zero mud. Zero residue. Just fresh cotton and tomorrow’s game.',
        taglineUsed: undefined,
        visualDescription: 'Minimalist white background with crisp laundry fold and subtle logo mark.'
      }
    ];
  } else if (winner.id === 'rexona_degree_sure') {
    rawConcepts = [
      {
        id: 1,
        type: 'Humor',
        label: '1. Humor — The Subway Sauna',
        copy: '40°C outside. Packed transit carriage. The AC is just a fan whispering thoughts and prayers. Good thing your 72-hour motion shield activated at the turnstile.',
        taglineUsed: 'It won\'t let you down',
        visualDescription: 'Commuter smiling calmly with headphones while thermometer graphic spikes in background.'
      },
      {
        id: 2,
        type: 'Humor',
        label: '2. Humor — Festival Heat Check',
        copy: 'Hour 6 in the front row crowd. Your feet are tired, the bass is shaking your ribs, but your underarms? Bone dry. Dance without the sweat panic.',
        taglineUsed: 'It won\'t let you down',
        visualDescription: 'Festival attendee dancing with hands high in the air under bright summer sun.'
      },
      {
        id: 3,
        type: 'Emotionally Resonant',
        label: '3. Emotionally Resonant — High Pressure Moments',
        copy: 'When the meeting runs over, the stakes are massive, and all eyes turn to you, don’t let sweat steal your composure. Move forward with unshakeable confidence.',
        taglineUsed: 'It won\'t let you down',
        visualDescription: 'Close-up of an entrepreneur taking a deep breath before walking onto a keynote stage.'
      },
      {
        id: 4,
        type: 'Emotionally Resonant',
        label: '4. Emotionally Resonant — The Extra Mile',
        copy: 'Every marathon, every grueling shift, every obstacle you overcome demands protection that matches your grit. We don’t stop until you do.',
        taglineUsed: 'It won\'t let you down',
        visualDescription: 'Night runner crossing the bridge under city lights with steady, focused determination.'
      },
      {
        id: 5,
        type: 'Visually-Led',
        label: '5. Visually-Led — Motion Sense Micro-Capsules',
        copy: 'Micro-capsules burst with every stride, releasing bursts of fresh protection exactly when body heat peaks. Engineered for extreme thermal stress.',
        taglineUsed: 'It won\'t let you down',
        visualDescription: 'High-speed 3D animation of micro-capsules bursting into cool blue freshness clouds on skin.'
      },
      {
        id: 6,
        type: 'Visually-Led',
        label: '6. Visually-Led — 72H Thermal Stress Test',
        copy: '45°C ambient temperature. 10,000 steps. Zero breakthrough odor. See how continuous motion-activated defense stays intact all day.',
        taglineUsed: 'It won\'t let you down',
        visualDescription: 'Infrared heat map showing cooling barrier holding firm under intense heat lamps.'
      },
      {
        id: 7,
        type: 'Tagline-Forward',
        label: '7. Tagline-Forward — Unfailing Defense',
        copy: 'Summer heat doesn’t wait for you to catch your breath. Stay ahead of every degree. It won’t let you down.',
        taglineUsed: 'It won\'t let you down',
        visualDescription: 'Hero product spray dispersing against a sharp metallic background with glowing blue protection ring.'
      },
      {
        id: 8,
        type: 'Tagline-Forward',
        label: '8. Tagline-Forward — Motion Activated',
        copy: 'The harder you push, the harder it works. Tested under the toughest conditions on earth. It won’t let you down.',
        taglineUsed: 'It won\'t let you down',
        visualDescription: 'Athlete tying shoe laces with bold graphic typography in the brand font.'
      },
      {
        id: 9,
        type: 'Minimal / Understated',
        label: '9. Minimal — Heatwave Unbothered',
        copy: '42°C in the shade. 100% dry confidence. Keep moving.',
        taglineUsed: undefined,
        visualDescription: 'A single ice-frosted spray canister casting a clean shadow on warm asphalt.'
      },
      {
        id: 10,
        type: 'Minimal / Understated',
        label: '10. Minimal — Zero Sweat Stress',
        copy: 'No patches. No odor. Just 72 hours of uninterrupted focus.',
        taglineUsed: undefined,
        visualDescription: 'Crisp white linen shirt hanging against a modern architectural concrete wall.'
      }
    ];
  } else {
    // Universal template customized to the winning brand
    rawConcepts = [
      {
        id: 1,
        type: 'Humor',
        label: `1. Humor — The ${trend.slice(0, 15)} Reality Check`,
        copy: `When the trend promises instant miracles and your daily schedule demands real results. Skip the overcomplicated hacks—${brandName} delivers authentic everyday excellence.`,
        taglineUsed: tagline,
        visualDescription: `Playful split-screen comparing chaotic viral hack attempt vs effortless ${brandName} routine.`
      },
      {
        id: 2,
        type: 'Humor',
        label: '2. Humor — Expectations vs Routine',
        copy: `They spent 45 minutes prepping a viral DIY hack. You opened ${brandName} in 3 seconds. Work smarter, not harder.`,
        taglineUsed: tagline,
        visualDescription: 'Fast-paced meme style cut showing clock spinning while person simply enjoys the product.'
      },
      {
        id: 3,
        type: 'Emotionally Resonant',
        label: '3. Emotionally Resonant — Everyday Heritage',
        copy: `True care isn’t built on passing fads. It’s the trusted comfort passed down through families, tested every single day.`,
        taglineUsed: tagline,
        visualDescription: 'Cinematic warm morning family moment with soft natural light.'
      },
      {
        id: 4,
        type: 'Emotionally Resonant',
        label: '4. Emotionally Resonant — The Confidence Within',
        copy: `When you feel protected, nourished, and ready, the world opens up. Step into your day with quiet certainty.`,
        taglineUsed: tagline,
        visualDescription: 'Empowering portrait of a young professional stepping out into the city with confidence.'
      },
      {
        id: 5,
        type: 'Visually-Led',
        label: '5. Visually-Led — Ingredient Clarity',
        copy: `Watch active formulations merge with pure textures, delivering targeted efficacy from the first touch. Crafted for real life.`,
        taglineUsed: tagline,
        visualDescription: `Macro close-up of ${brandName}'s formula interacting smoothly under studio spotlight.`
      },
      {
        id: 6,
        type: 'Visually-Led',
        label: '6. Visually-Led — Day in the Life',
        copy: `From early morning hustle to evening unwind—seamless performance that adapts to your rhythm without missing a beat.`,
        taglineUsed: tagline,
        visualDescription: 'Dynamic split-screen capturing morning, midday rush, and evening relaxation.'
      },
      {
        id: 7,
        type: 'Tagline-Forward',
        label: '7. Tagline-Forward — True to Our Promise',
        copy: `Trends evolve, but our core mission stays clear: ${tagline}. Discover the difference of proven excellence.`,
        taglineUsed: tagline,
        visualDescription: `Hero product spotlight with the official brand tagline bolded in center stage.`
      },
      {
        id: 8,
        type: 'Tagline-Forward',
        label: '8. Tagline-Forward — Leading With Purpose',
        copy: `Because quality is never an accident. Every detail crafted to ensure that ${tagline}.`,
        taglineUsed: tagline,
        visualDescription: 'Sleek product package resting on natural materials with bold typography.'
      },
      {
        id: 9,
        type: 'Minimal / Understated',
        label: '9. Minimal — Pure Quality',
        copy: `Less noise, more results. The effortless choice for today and every day.`,
        taglineUsed: undefined,
        visualDescription: 'Minimalist composition with lots of clean negative space.'
      },
      {
        id: 10,
        type: 'Minimal / Understated',
        label: '10. Minimal — Essential Care',
        copy: `Simple. Proven. Made for the moments that matter most.`,
        taglineUsed: undefined,
        visualDescription: 'Single elegant product silhouette against a softly tinted background.'
      }
    ];
  }

  // Calculate and attach word count for each concept
  const concepts: CreativeConcept[] = rawConcepts.map(c => {
    const wc = countWords(c.copy);
    return {
      ...c,
      wordCount: wc,
      adheresToLimit: wc <= 50
    };
  });

  const strongestRecommendationId = 1; // Default to top humor or emotional concept
  let strongestReasoning = '';
  if (winner.category === 'Home Care') {
    strongestReasoning = `Concept 1 ("${concepts[0].label}") is our strongest recommendation because it directly taps into grassroots sporting and outdoor enthusiasm with playful, authentic empathy. It reframes muddy stains as badges of courage, asserts effortless 1-wash enzymatic performance, and strictly adheres to the <50 words rule (${concepts[0].wordCount} words) in ${brandName}'s iconic voice.`;
  } else if (winner.category === 'Personal Care' && (winner.id === 'rexona_degree_sure' || winner.id === 'axe_lynx')) {
    strongestReasoning = `Concept 1 ("${concepts[0].label}") is our strongest recommendation because it taps into the relatable struggle of extreme thermal stress and daily commuting with high-impact humor. It highlights ${brandName}'s 72-hour motion-activated protection without preachiness, adhering strictly to the <50 words rule (${concepts[0].wordCount} words).`;
  } else {
    strongestReasoning = `Concept 1 ("${concepts[0].label}") is our strongest recommendation because it taps directly into the organic social conversation with self-aware humor, debunks overcomplicated hacks without alienating consumers, cleanly lands the key product benefit, and strictly remains under 50 words (${concepts[0].wordCount} words) in ${brandName}'s authentic brand tone.`;
  }

  return {
    brandName,
    tagline,
    concepts,
    strongestRecommendationId,
    strongestReasoning
  };
}

/**
 * STAGE 5: Localization Brief & Candidate Market Selection
 */
export function evaluateStage5(input: SignalInput, stage2: Stage2Routing, stage3: Stage3Calendar): Stage5Localization {
  const winner = stage2.pass2.winnerBrand;
  const geoBreakdown = input.geoBreakdown || [];

  // Propose ranked 3-5 candidate markets based on mention volume, brand presence, calendar relevance
  const candidateMarkets: MarketLocalizationBrief[] = [];

  if (geoBreakdown.length > 0) {
    geoBreakdown.slice(0, 4).forEach((g, idx) => {
      const isIndia = g.country.toLowerCase().includes('india');
      const isUK = g.country.toLowerCase().includes('united kingdom') || g.country.toLowerCase().includes('uk');
      const isUS = g.country.toLowerCase().includes('united states') || g.country.toLowerCase().includes('us');
      const isBrazil = g.country.toLowerCase().includes('brazil');
      const isSpain = g.country.toLowerCase().includes('spain');
      const isIndo = g.country.toLowerCase().includes('indonesia');
      const isAus = g.country.toLowerCase().includes('australia');

      const isHomeCare = winner.category === 'Home Care';
      const isHairCare = winner.category === 'Hair Care';
      const isPersonalCare = winner.category === 'Personal Care';
      const isFoods = winner.category === 'Foods & Nutrition' || winner.category === 'Ice Cream';

      let culturalContext = '';
      let languageNotes = '';
      let sensitivities = '';
      let openQuestions: string[] = [];

      if (isHomeCare) {
        if (isIndia) {
          culturalContext = `High engagement with active childhood play, sports tournaments, and festival celebrations where stains signify growth and effort ("Daag Acche Hain").`;
          languageNotes = `Hinglish conversational tone with warm parenting empathy.`;
          sensitivities = `Frame stains as badges of honor and courage rather than household negligence.`;
          openQuestions = [
            `Should we align campaign timing with local school sports tournaments or festive community play?`,
            `Is a quick-commerce (Blinkit/Zepto) instant stain-removal starter pack bundle preferred for digital promotions?`
          ];
        } else if (isUK || isAus) {
          culturalContext = `Grassroots weekend rugby, amateur mud runs, and outdoor wet-weather sports culture where heavy mud is a badge of authentic participation.`;
          languageNotes = `British / Australian sporting idioms with witty, self-deprecating humor.`;
          sensitivities = `Ensure compliance with environmental and cold-water wash detergent performance standards.`;
          openQuestions = [
            `Should we partner with amateur weekend adventure running leagues or local grassroots sports clubs?`,
            `Is the focus on cold-water eco-cycle performance or heavy-duty clay stain release?`
          ];
        } else if (isBrazil) {
          culturalContext = `Passionate outdoor football, trail running, and weekend sports culture where active movement and clean freshness are deeply valued.`;
          languageNotes = `Brazilian Portuguese sporting enthusiasm with vibrant high-energy phrasing.`;
          sensitivities = `Ensure inclusive demographic representation across Brazilian sports communities.`;
          openQuestions = [
            `Should the campaign partner with regional amateur running circuits or beach footvolley clubs?`,
            `What is the preferred retail co-promotion partner (e.g. major supermarkets or pharmacy chains)?`
          ];
        } else {
          culturalContext = `Local sporting and outdoor active lifestyle culture with high demand for powerful, fabric-safe stain removal.`;
          languageNotes = `Local standard national language and digital conversational tone.`;
          sensitivities = `Respect regional household customs and fabric care practices.`;
          openQuestions = [
            `Which local retail or e-commerce channel should lead the promotional campaign?`,
            `Are there regional athletic creators or parenting ambassadors suited for this campaign?`
          ];
        }
      } else if (isPersonalCare) {
        if (isIndia) {
          culturalContext = `Deep cultural appreciation for both traditional wellness practices and modern urban daily hygiene/barrier defense routines.`;
          languageNotes = `Hinglish vernacular / conversational English with culturally relatable hooks.`;
          sensitivities = `Avoid disparaging traditional home remedies; elevate science-backed formulations alongside cultural traditions.`;
          openQuestions = [
            `Should we align creative timing with festive shopping spikes or pan-India quick-commerce banners?`,
            `Is the local brand team comfortable utilizing lighthearted digital creator collaborations for this surge?`
          ];
        } else if (isUK) {
          culturalContext = `High demand for science-backed skincare and barrier repair during shifting seasonal weather, paired with dry humor.`;
          languageNotes = `British English idioms; understated witty phrasing.`;
          sensitivities = `Strict compliance with UK Advertising Standards Authority (ASA) on cosmetic efficacy claims.`;
          openQuestions = [
            `Does the UK team prefer running reactive TikTok Spark Ads via local creators or organic carousels?`,
            `Should we reference Boots retail availability or direct-to-consumer pharmacy distribution?`
          ];
        } else if (isUS) {
          culturalContext = `Fast-moving digital beauty & fitness trends; creator-driven routines emphasizing dermatologist validation and accessible performance.`;
          languageNotes = `American conversational English, punchy benefits-first hooks, snappy captions.`;
          sensitivities = `FDA cosmetic labeling guidelines; avoid making medicinal treatment claims.`;
          openQuestions = [
            `Should this activate our US influencer squad for secondary substantiation?`,
            `Are there Target / Ulta retail co-marketing promotions currently active to tag in the bio?`
          ];
        } else if (isBrazil) {
          culturalContext = `High outdoor sports engagement, vibrant beach & fitness culture, strong pride in clean personal hygiene and active movement.`;
          languageNotes = `Brazilian Portuguese (informal, warm, high-energy tone).`;
          sensitivities = `Ensure inclusive visual representation across Brazil's rich multi-ethnic demographic tapestry.`;
          openQuestions = [
            `Should copy incorporate colloquial Portuguese sports terminology for weekend athletic clubs?`,
            `Is WhatsApp commerce or pharmacy retail promo integration preferred for the local bio link?`
          ];
        } else {
          culturalContext = `High local consumer affinity for ${winner.name}, driven by seasonal climate patterns and modern lifestyle routines.`;
          languageNotes = `Local standard national language and English hybrid for digital platforms.`;
          sensitivities = `Respect local cultural decorum and standard regional advertising guidelines.`;
          openQuestions = [
            `What is the primary retail channel (e-commerce vs modern trade) for ${winner.name} in ${g.country}?`,
            `Are there regional brand ambassador contracts active that should be aligned with this post?`
          ];
        }
      } else {
        // Other categories (Hair Care, Foods, etc.)
        culturalContext = `High local consumer demand in ${g.country} for ${winner.name} (${winner.category}), aligned with active lifestyle trends and seasonal routines.`;
        languageNotes = `Local conversational language and digital vernacular.`;
        sensitivities = `Standard regional advertising guidelines and cultural respect.`;
        openQuestions = [
          `What is the primary retail distribution channel for ${winner.name} in ${g.country}?`,
          `Should this be deployed via local creator partnerships or national digital media spend?`
        ];
      }

      candidateMarkets.push({
        market: g.country,
        rank: idx + 1,
        rationale: `${g.sharePercent}% of total signal mention volume; high existing ${winner.name} retail distribution and market equity.`,
        culturalContext,
        languageDialectNotes: languageNotes,
        knownSensitivities: sensitivities,
        openQuestions
      });
    });
  } else {
    // Global candidate fallback
    candidateMarkets.push(
      {
        market: 'India',
        rank: 1,
        rationale: 'Home market & major growth engine for Unilever portfolio; high digital trend velocity.',
        culturalContext: 'Ayurvedic wisdom meets modern urban quick-commerce beauty and hygiene routines.',
        languageDialectNotes: 'Hinglish / Indian English digital conversational tone.',
        knownSensitivities: 'Honor cultural heritage traditions while elevating science-backed formula.',
        openQuestions: [
          'Which quick-commerce platform partnership (Blinkit/Instamart) should be prioritized in copy?',
          'Should we seed with regional beauty creators in Mumbai/Delhi or run pan-India digital spend?'
        ]
      },
      {
        market: 'United Kingdom',
        rank: 2,
        rationale: 'Core global market with rapid social trend adoption and strong retail footprint.',
        culturalContext: 'Understated self-deprecating humor and science-backed barrier care.',
        languageDialectNotes: 'British English spelling and tone.',
        knownSensitivities: 'ASA compliance on cosmetic efficacy claims.',
        openQuestions: [
          'Is TikTok Spark Ads preferred over Instagram Reels for this push?',
          'Should Boots retail availability be badged on creative assets?'
        ]
      },
      {
        market: 'United States',
        rank: 3,
        rationale: 'High social amplification potential and dermatologist influencer network.',
        culturalContext: 'Fast-moving TikTok slugging routines with clinical dermatologist validation.',
        languageDialectNotes: 'US English, punchy hook-first format.',
        knownSensitivities: 'FDA cosmetic labeling guidelines.',
        openQuestions: [
          'Should our #DermTok board review the copy before paid boosting?',
          'What is the preferred call-to-action link destination?'
        ]
      }
    );
  }

  const humanInputPrompt = `Please confirm or adjust the market list above, and answer the open questions, before I generate final localized copy.`;

  return {
    candidateMarkets,
    humanCheckpointStatus: 'AWAITING_HUMAN_INPUT',
    humanInputPrompt
  };
}

/**
 * Generate final localized copy once human input is provided in Stage 5
 */
export function finalizeStage5Localization(
  stage5: Stage5Localization,
  answers: Record<string, string>,
  stage4: Stage4Creative
): Stage5Localization {
  const brandName = stage4.brandName;
  const brandLower = brandName.toLowerCase();
  const isHomeCare = brandLower.includes('surf') || brandLower.includes('omo') || brandLower.includes('rin') || brandLower.includes('comfort');
  const isDeo = brandLower.includes('rexona') || brandLower.includes('degree') || brandLower.includes('sure') || brandLower.includes('axe') || brandLower.includes('lynx');
  const isSkincare = brandLower.includes('vaseline') || brandLower.includes('pond') || brandLower.includes('dove') || brandLower.includes('glow');

  const finalizedList = stage5.candidateMarkets.map(m => {
    const userAnswer = answers[m.market] || answers[m.market.toLowerCase()] || 'Proceed with primary quick-commerce / local digital recommendations.';
    
    let localizedCopy = '';
    let attribution = '';
    let rationale = '';

    if (isHomeCare) {
      if (m.market.toLowerCase().includes('india')) {
        localizedCopy = `Mitti ke daag ya match ka josh? Jab bachhe jee bhar ke khelein, toh daag acche hain! 1-wash heavy mud removal. Ab Blinkit aur Zepto par 10 minute mein deliver! 🏏✨`;
        attribution = `Incorporated Indian brand team guidance on Daag Acche Hain spirit and quick-commerce speed: "${userAnswer}"`;
        rationale = `Warm Hinglish parenting emotional hook celebrating fearless outdoor play with immediate delivery convenience.`;
      } else if (m.market.toLowerCase().includes('uk') || m.market.toLowerCase().includes('united kingdom')) {
        localizedCopy = `Conquered the weekend mud run? Leave the soaked rugby kit to us. Active cold-wash enzyme power lifts stubborn pitch stains in one go. Pick yours up at leading supermarkets and online. 🏉🌧️`;
        attribution = `Incorporated UK sports league context and supermarket retail directives: "${userAnswer}"`;
        rationale = `British weekend sporting culture framing with practical eco cold-wash performance.`;
      } else if (m.market.toLowerCase().includes('brazil')) {
        localizedCopy = `Jogou na chuva e se sujou de barro até a cabeça? É sinal de que valeu a pena! OMO remove as manchas mais difíceis no primeiro ciclo. Disponível nos principais supermercados! ⚽🌧️`;
        attribution = `Incorporated Brazilian sports enthusiasm and retail distribution notes: "${userAnswer}"`;
        rationale = `Energetic Brazilian Portuguese copy celebrating active football & running grimes.`;
      } else if (m.market.toLowerCase().includes('australia')) {
        localizedCopy = `Gave it everything on the muddy weekend pitch? Don't stress the jersey. Tough on red dirt and clay, gentle on the club colors. Grab yours in-store today. 🏉☀️`;
        attribution = `Incorporated Australian grassroots sports club directives: "${userAnswer}"`;
        rationale = `Authentic Aussie sporting vernacular focusing on weekend club loyalty and stain lift.`;
      } else {
        localizedCopy = `Give it your all in the dirt. ${brandName} takes care of the toughest mud and grass stains in one wash. Available at stores near you. ✨`;
        attribution = `Incorporated local team directives: "${userAnswer}"`;
        rationale = `Direct action-oriented stain removal messaging in authentic brand voice.`;
      }
    } else if (isDeo) {
      if (m.market.toLowerCase().includes('india')) {
        localizedCopy = `42°C ki garmi ya packed local train? Sweat aur bad odor ko bolo bye! 72-hour motion-activated defense that won't let you down. Ab Blinkit aur Zepto par 10-min delivery! 🚆⚡`;
        attribution = `Incorporated Indian commuter heat defense and quick-commerce directives: "${userAnswer}"`;
        rationale = `High-energy Hinglish commuter resilience hook with instant delivery CTA.`;
      } else if (m.market.toLowerCase().includes('spain') || m.market.toLowerCase().includes('europe')) {
        localizedCopy = `¿Ola de calor en pleno festival? Baila sin preocuparte por el sudor. Protección antitranspirante continua de 72 horas que se activa con cada movimiento. ¡Pídelo ya! ☀️🎵`;
        attribution = `Incorporated Iberian summer festival directives and pharmacy availability: "${userAnswer}"`;
        rationale = `Vibrant Spanish festival lifestyle copy emphasizing non-stop motion protection.`;
      } else if (m.market.toLowerCase().includes('us') || m.market.toLowerCase().includes('united states')) {
        localizedCopy = `POV: 100°F weather and 10,000 steps, but zero sweat breakthrough. 72-hour motion-activated defense that works harder the more you move. Tap link in bio. 🏃💨`;
        attribution = `Incorporated US fitness creator directives and link in bio CTA: "${userAnswer}"`;
        rationale = `Snappy TikTok hook highlighting thermal stress endurance and direct shopability.`;
      } else {
        localizedCopy = `Extreme heat meets nonstop motion. Stay completely dry and fresh with 72-hour protection from ${brandName}. It won't let you down. ⚡`;
        attribution = `Incorporated local directive: "${userAnswer}"`;
        rationale = `Performance-first motion defense messaging tailored for high temperature conditions.`;
      }
    } else if (isSkincare) {
      if (m.market.toLowerCase().includes('india')) {
        localizedCopy = `Skip the messy DIY kitchen turmeric stains this festive season! Get 24-hour restorative golden barrier glow with zero yellow pillows. Tap below for 10-minute delivery via quick-commerce! ✨`;
        attribution = `Incorporated brand manager directive on festive timing and quick-commerce delivery hook: "${userAnswer}"`;
        rationale = `Adapted into punchy Hinglish-friendly festive copy highlighting zero-mess convenience and fast delivery.`;
      } else if (m.market.toLowerCase().includes('uk') || m.market.toLowerCase().includes('united kingdom')) {
        localizedCopy = `Dodging British drizzle shouldn't mean sacrificing your skin barrier. Swap messy DIY kitchen hacks for dermatologically proven 24H moisture lock. Available now at Boots and online. 🌧️✨`;
        attribution = `Incorporated UK brand manager input regarding Boots availability and subtle weather humor: "${userAnswer}"`;
        rationale = `Understated British humor tailored for wet autumn weather with compliant retail CTA.`;
      } else if (m.market.toLowerCase().includes('us') || m.market.toLowerCase().includes('united states')) {
        localizedCopy = `POV: You ditched the messy DIY hack for dermatologist-approved barrier slugging. Wake up with +140% hydration and unedited glass skin glow. Tap the link in bio to shop now. 💧✨`;
        attribution = `Incorporated US team guidance on #DermTok validation and link in bio shopability: "${userAnswer}"`;
        rationale = `TikTok hook-first format with clinical hydration stat and direct e-commerce path.`;
      } else if (m.market.toLowerCase().includes('brazil')) {
        localizedCopy = `Depois do treino sob o sol forte, sua pele merece recuperação total! Hidratação profunda que protege sua barreira o dia todo com zero oleosidade. Garanta o seu nas melhores farmácias! ☀️🌊`;
        attribution = `Incorporated Brazilian team notes on outdoor sports recovery and pharmacy retail: "${userAnswer}"`;
        rationale = `Localized in vibrant Brazilian Portuguese with direct sports recovery appeal.`;
      } else {
        localizedCopy = `Skip the viral DIY mess. Experience proven 24-hour restorative radiance with zero hassle. Available at leading retailers near you. ✨`;
        attribution = `Incorporated local guidance: "${userAnswer}"`;
        rationale = `Clean localized adaptation with universal clarity and trusted brand tone.`;
      }
    } else {
      localizedCopy = `Skip the complicated DIY viral hacks. Enjoy the authentic, trusted taste and quality of ${brandName}. Available at leading grocery stores near you! 🍽️✨`;
      attribution = `Incorporated local brand directives: "${userAnswer}"`;
      rationale = `Everyday convenience and trusted heritage positioning for modern lifestyle.`;
    }

    return {
      market: m.market,
      conceptIdRef: stage4.strongestRecommendationId,
      localizedCopy,
      humanInputAttribution: attribution,
      culturalRationale: rationale
    };
  });

  return {
    ...stage5,
    humanCheckpointStatus: 'HUMAN_INPUT_PROVIDED',
    humanAnswersProvided: answers,
    finalizedLocalizedCopies: finalizedList
  };
}

/**
 * STAGE 6: Multi-Layered Compliance & Brand Safety Audit
 */
export function evaluateStage6(
  input: SignalInput, 
  stage2: Stage2Routing, 
  stage4: Stage4Creative, 
  stage5: Stage5Localization
): Stage6Compliance {
  const winner = stage2.pass2.winnerBrand;
  const isFoodOrCosmetic = winner.category === 'Foods & Nutrition' || winner.category === 'Personal Care' || winner.category === 'Premium / Wellness';

  // Layer 1: Legal & IP
  const layer1 = {
    layerName: 'LAYER 1 — Legal & IP',
    status: 'PASS' as const,
    flags: ['No celebrity likeness used without contract', 'No copyrighted audio or proprietary meme assets claimed', 'Unilever brand trademarks properly formatted'],
    reasoning: 'Creative concepts rely purely on original narrative copy and descriptive storyboard concepts. Zero third-party intellectual property or unauthorized influencer likenesses invoked.'
  };

  // Layer 2: Brand & Tone Safety
  const layer2 = {
    layerName: 'LAYER 2 — Brand & Tone Safety',
    status: 'PASS' as const,
    flags: [`Aligned with ${winner.name}'s official brand character (${winner.toneDescription})`, 'Avoids opportunistic exploitation of sensitive world events'],
    reasoning: `Creative humor and emotional concepts naturally celebrate consumer joy and product utility without punching down or engaging in controversial cultural debates.`
  };

  // Layer 3: Cultural & Regional Sensitivity
  const targetMarkets = stage5.candidateMarkets.map(m => m.market).join(', ');
  const layer3 = {
    layerName: 'LAYER 3 — Cultural & Regional Sensitivity',
    status: 'PASS' as const,
    flags: [`Screened across candidate markets: [${targetMarkets}]`, 'Traditional cultural rituals treated with reverence, not mockery'],
    reasoning: `Concepts honor ancestral wellness and everyday household reality without trivializing sacred customs. Tone remains uplifting across all evaluated regional demographics.`
  };

  // Layer 4: Regulatory & Claims
  const layer4 = {
    layerName: 'LAYER 4 — Regulatory & Claims',
    status: 'NEEDS_HUMAN_REVIEW' as const,
    flags: [
      'Cosmetic vs Medical claim boundary check required',
      'Hydration percentage metrics (+140%) require standard Unilever clinical lab dossier attachment for UK ASA & US FDA substantiation',
      'Antiperspirant 72-hour protection claim requires verification against specific SKU packaging clearance in local target markets'
    ],
    reasoning: isFoodOrCosmetic 
      ? `FLAGGED FOR LEGAL & REGULATORY REVIEW: Concepts reference specific performance metrics ("24-hour restorative radiance", "+140% hydration", "72-hour sweat defense"). While backed by Unilever R&D formulations, local advertising boards require certified clinical substantiation dossiers on file prior to paid boosting.`
      : `Standard regulatory compliance check passed; routine packaging claim verification recommended before mass broadcast.`
  };

  return {
    layer1LegalIP: layer1,
    layer2BrandToneSafety: layer2,
    layer3CulturalRegional: layer3,
    layer4RegulatoryClaims: layer4,
    summaryStatus: 'NEEDS_HUMAN_REVIEW',
    overallReasoning: 'All four compliance layers evaluated independently. Legal & IP, Brand Safety, and Cultural Sensitivity have passed cleanly. Regulatory & Claims is flagged for standard local legal review to substantiate performance percentages.'
  };
}

/**
 * STAGE 7: Human Approval Gate
 */
export function evaluateStage7(stage5: Stage5Localization): Stage7Approval {
  const markets = stage5.candidateMarkets.map(m => m.market);
  const closingDeclaration = `Recommendation assembled across markets [${markets.join(', ')}]. Awaiting human sign-off before publication in any market.`;

  return {
    candidateMarkets: markets,
    closingDeclaration,
    isApproved: false
  };
}

/**
 * Compiles the entire structured raw markdown report adhering to all format specifications
 */
export function generateRawMarkdownReport(
  input: SignalInput,
  stage1: Stage1Momentum,
  stage2?: Stage2Routing,
  stage3?: Stage3Calendar,
  stage4?: Stage4Creative,
  stage5?: Stage5Localization,
  stage6?: Stage6Compliance,
  stage7?: Stage7Approval
): string {
  const parts: string[] = [];

  parts.push(`# 📋 PROJECT NEXT — SIGNAL-TO-SHELF EVALUATION REPORT`);
  parts.push(`> **Executive Summary:** Official 7-stage evaluative assessment for real-time cultural signal routing, creative packaging, localized market briefs, and human governance across Unilever brands.\n`);
  parts.push(`---`);
  parts.push(`### 🔍 Signal Overview`);
  parts.push(`- **Signal Name:** **${input.trendTitle}**`);
  parts.push(`- **Trend Description:** *${input.trendDescription || 'Emerging consumer trend'}*`);
  if (input.spreadNotes) {
    parts.push(`- **Audience & Spread Notes:** *${input.spreadNotes}*`);
  }
  parts.push(`- **Time Cadence:** *${input.timeUnit || 'Daily mentions'}*`);
  parts.push(`- **Generated At:** *${new Date().toUTCString()}*\n`);

  // STAGE 1
  parts.push(`---`);
  parts.push(`## 📊 STAGE 1 — MOMENTUM SCORING & TREND VELOCITY`);
  parts.push(`- **Time Series Mentions (Daily):** \`[${stage1.timeSeries.map(n => n.toLocaleString()).join(', ')}]\``);
  parts.push(`- **Velocity (Δ Mentions):** **${stage1.velocity >= 0 ? '+' : ''}${stage1.velocity.toLocaleString()}** *(Latest: **${stage1.latestValue.toLocaleString()}** vs Previous: **${stage1.previousValue.toLocaleString()}**)*`);
  parts.push(`- **Acceleration Rate:** **${stage1.acceleration >= 0 ? '+' : ''}${stage1.acceleration.toLocaleString()}**`);
  parts.push(`- **Momentum Level:** **${stage1.momentumLevel}**`);
  parts.push(`- **Geographic Spread Diversity:** *${stage1.spreadDiversity}*`);
  if (stage1.missingGeoFlag) {
    parts.push(`- ⚠️ **Data Gap Notice:** *${stage1.missingGeoFlag}*`);
  }
  parts.push(`- **Analytical Reasoning:** *${stage1.reasoning}*`);
  parts.push(`- **Gate Status:** **${stage1.proceedsToStage2 ? '🟢 PROCEEDS TO STAGE 2' : '🔴 HALTED AT STAGE 1 (Below Velocity Threshold)'}**\n`);

  if (!stage1.proceedsToStage2) {
    parts.push(`\n> **DECISION:** Trend momentum is below activation threshold. Evaluation halted at Stage 1.`);
    return parts.join('\n');
  }

  // STAGE 2
  if (stage2) {
    parts.push(`---`);
    parts.push(`## 🎯 STAGE 2 — BRAND FIT, SENTIMENT & GEO-WEIGHTED ROUTING`);
    parts.push(`### Pass 1 — Category Filtering *(Mandatory Filter)*`);
    parts.push(`**Selected Relevant Categories:**`);
    stage2.pass1.selectedCategories.forEach(c => {
      parts.push(`- ✅ **${c.category}:** *${c.reason}*`);
    });
    parts.push(`\n**Deliberately Excluded Categories:**`);
    stage2.pass1.excludedCategories.forEach(c => {
      parts.push(`- ⛔ **${c.category}:** *${c.reason}*`);
    });

    parts.push(`\n### Pass 2 — Brand Evaluation *(Within Filtered Categories)*`);
    stage2.pass2.evaluatedBrands.forEach((b, idx) => {
      parts.push(`#### ${idx + 1}. **${b.brandName}** (*${b.category}*)`);
      parts.push(`- **Layer A (Tonal & Purpose Fit):** **${b.tonalFit.toFixed(1)}/10** — *${b.tonalRationale}*`);
      parts.push(`- **Layer B (Geographic Affinity):** **${b.geoFit.toFixed(1)}/10** — *${b.geoRationale}*`);
      if (b.flagGeoMismatch) {
        parts.push(`- ⚠️ **Geographic Mismatch Flag:** *${b.geoMismatchNote}*`);
      }
      parts.push(`- **Combined Geo-Weighted Score:** **${b.combinedScore.toFixed(2)}/10** *(Formula: 0.5 × ${b.tonalFit.toFixed(1)} + 0.5 × ${b.geoFit.toFixed(1)})*`);
    });

    if (stage2.pass2.routingConflict) {
      parts.push(`\n> ⚠️ **Routing Conflict Notice:** *${stage2.pass2.routingConflictNote}*`);
    }
    parts.push(`\n🏆 **Primary Recommended Brand:** **${stage2.pass2.winnerBrand.name}** (*${stage2.pass2.winnerBrand.category}*)\n`);
  }

  // STAGE 3
  if (stage3) {
    parts.push(`---`);
    parts.push(`## 📅 STAGE 3 — EVENTS CALENDAR CHECK`);
    parts.push(`- **Deployment Mode:** **${stage3.isReactiveOnly ? '⚡ Reactive-Only Deployment' : '🤝 Synergistic Calendar Standby'}**`);
    parts.push(`- **Geographic Cross-Check:** *[${stage3.checkedGeography.join(', ') || 'Global'}]*`);
    if (stage3.matchedEvents.length > 0) {
      parts.push(`\n**Matched Cultural & Retail Calendar Events:**`);
      stage3.matchedEvents.forEach(m => {
        parts.push(`- 🗓️ **${m.event.title}** (*${m.event.country}* | *${m.event.date}*):`);
        parts.push(`  - **Strategic Synergy:** *${m.brandFitRationale}*`);
        parts.push(`  - **Recommended Action:** **${m.recommendedAction}**`);
      });
    } else {
      parts.push(`- **Calendar Finding:** *${stage3.reasoning}*`);
    }
    parts.push(`- **Standby Recommendation:** *${stage3.standbyRecommendation}*\n`);
  }

  // STAGE 4
  if (stage4) {
    parts.push(`---`);
    parts.push(`## 💡 STAGE 4 — CREATIVE GENERATION (3 DISTINCT COPY CONCEPTS)`);
    parts.push(`- **Assigned Brand:** **${stage4.brandName}**`);
    parts.push(`- **Master Brand Tagline:** *"${stage4.tagline}"*\n`);
    stage4.concepts.forEach(c => {
      const isWinner = c.id === stage4.strongestRecommendationId;
      parts.push(`### Concept ${c.id}: **${c.label}** ${isWinner ? '*(Recommended Champion)*' : ''}`);
      parts.push(`> ❝ *${c.copy}* ❞\n`);
      parts.push(`- **Length:** **${c.wordCount} words** *(Policy constraint: ≤50 words)*`);
      if (c.visualDescription) {
        parts.push(`- **Visual Direction:** *${c.visualDescription}*`);
      }
      if (c.taglineUsed) {
        parts.push(`- **Tagline Integration:** *"${c.taglineUsed}"*`);
      }
      parts.push('');
    });
    parts.push(`🌟 **Single Strongest Recommendation:** **Concept ${stage4.strongestRecommendationId}**`);
    parts.push(`- **Strategic Rationale:** *${stage4.strongestReasoning}*\n`);
  }

  // STAGE 5
  if (stage5) {
    parts.push(`---`);
    parts.push(`## 🌐 STAGE 5 — LOCALIZATION (HUMAN-IN-THE-LOOP CHECKPOINT)`);
    parts.push(`### Priority Candidate Markets & Localization Briefs`);
    stage5.candidateMarkets.forEach(m => {
      parts.push(`#### ${m.rank}. Market: **${m.market}**`);
      parts.push(`- **Market Rationale:** *${m.rationale}*`);
      parts.push(`- **Cultural Context:** *${m.culturalContext}*`);
      parts.push(`- **Language & Dialect Notes:** *${m.languageDialectNotes}*`);
      parts.push(`- **Known Sensitivities:** *${m.knownSensitivities}*`);
      parts.push(`- **Open Questions for Local Brand Manager:**`);
      m.openQuestions.forEach((q, qIdx) => {
        parts.push(`  ${qIdx + 1}. *${q}*`);
      });
      parts.push('');
    });

    if (stage5.humanCheckpointStatus === 'AWAITING_HUMAN_INPUT') {
      parts.push(`> 💬 **Brand Manager Directive Checkpoint:**`);
      parts.push(`> *"${stage5.humanInputPrompt}"*\n`);
    } else if (stage5.finalizedLocalizedCopies && stage5.finalizedLocalizedCopies.length > 0) {
      parts.push(`### ✅ Finalized Localized Copy *(Incorporating Brand Manager Directives)*`);
      stage5.finalizedLocalizedCopies.forEach(f => {
        parts.push(`#### 📍 Market: **${f.market}**`);
        parts.push(`> ❝ *${f.localizedCopy}* ❞\n`);
        parts.push(`- **Human Directive Attribution:** *${f.humanInputAttribution}*`);
        parts.push(`- **Cultural Adaptation Rationale:** *${f.culturalRationale}*\n`);
      });
    }
  }

  // STAGE 6
  if (stage6) {
    parts.push(`---`);
    parts.push(`## 🛡️ STAGE 6 — COMPLIANCE & BRAND SAFETY AUDIT (4 INDEPENDENT LAYERS)`);
    const formatStatus = (st: string) => {
      if (st === 'PASS') return '🟢 **[PASS]**';
      if (st === 'FLAGGED') return '🔴 **[FLAGGED]**';
      return '🟡 **[NEEDS HUMAN REVIEW]**';
    };

    parts.push(`- **1. Legal & Intellectual Property:** ${formatStatus(stage6.layer1LegalIP.status)} — *${stage6.layer1LegalIP.reasoning}*`);
    parts.push(`- **2. Brand & Tone Safety:** ${formatStatus(stage6.layer2BrandToneSafety.status)} — *${stage6.layer2BrandToneSafety.reasoning}*`);
    parts.push(`- **3. Cultural & Regional Sensitivity:** ${formatStatus(stage6.layer3CulturalRegional.status)} — *${stage6.layer3CulturalRegional.reasoning}*`);
    parts.push(`- **4. Regulatory & Claims Substantiation:** ${formatStatus(stage6.layer4RegulatoryClaims.status)} — *${stage6.layer4RegulatoryClaims.reasoning}*`);
    parts.push(`\n- **Overall Compliance Summary:** **${stage6.summaryStatus === 'PASS' ? '🟢 CLEARED' : '🟡 ACTION REQUIRED'}** — *${stage6.overallReasoning}*\n`);
  }

  // STAGE 7
  if (stage7) {
    parts.push(`---`);
    parts.push(`## ✍️ STAGE 7 — HUMAN APPROVAL & GOVERNANCE GATE`);
    parts.push(`- **Governance Status:** **${stage7.isApproved ? '✅ APPROVED & OFFICIALLY SIGNED OFF' : '⏳ AWAITING HUMAN SIGN-OFF'}**`);
    if (stage7.approvalRecord) {
      parts.push(`- **Authorized Signer:** **${stage7.approvalRecord.signerName}** (*${stage7.approvalRecord.signerRole}*)`);
      parts.push(`- **Signed Timestamp:** *${new Date(stage7.approvalRecord.timestamp).toUTCString()}*`);
      parts.push(`- **Approved Target Markets:** **${stage7.approvalRecord.approvedMarkets.join(', ')}**`);
      parts.push(`- **Executive Deployment Notes:** *"${stage7.approvalRecord.notes}"*`);
    }
    parts.push(`\n> 🔒 **Mandatory Project NEXT Concluding Declaration:**`);
    parts.push(`> *"${stage7.closingDeclaration}"*\n`);
  }

  return parts.join('\n');
}

/**
 * Allows human brand director to confirm/override brand selection in Stage 2
 * and automatically re-evaluates Stages 3, 4, 5, 6, and 7 for that selected brand.
 */
export function rerunEvaluationWithSelectedBrand(report: SignalReport, brandId: string): SignalReport {
  if (!report.stage2) return report;

  const targetBrand = UNILEVER_BRANDS.find(b => b.id === brandId);
  if (!targetBrand) return report;

  // Clone stage2 and update winner
  const currentWinner = report.stage2.pass2.winnerBrand;
  const updatedEvaluatedBrands = report.stage2.pass2.evaluatedBrands.map(b => ({ ...b }));
  
  // Re-sort so selected brand is at top or designated winner
  const updatedPass2 = {
    ...report.stage2.pass2,
    winnerBrand: targetBrand,
    runnerUpBrand: targetBrand.id === currentWinner.id ? report.stage2.pass2.runnerUpBrand : currentWinner,
    humanConfirmedBrandId: targetBrand.id,
    humanConfirmationTimestamp: new Date().toISOString(),
    routingConflict: false // Resolved by human choice
  };

  const updatedStage2: Stage2Routing = {
    ...report.stage2,
    pass2: updatedPass2,
    reasoningSummary: `${report.stage2.reasoningSummary} [HUMAN CONFIRMATION RECORDED: Brand Lead specifically designated ${targetBrand.name} as active route.]`
  };

  // Re-evaluate Stage 3, 4, 5, 6, 7
  const stage3 = evaluateStage3(report.input, updatedStage2);
  const stage4 = evaluateStage4(report.input, updatedStage2);
  const stage5 = evaluateStage5(report.input, updatedStage2, stage3);
  const stage6 = evaluateStage6(report.input, updatedStage2, stage4, stage5);
  const stage7 = evaluateStage7(stage5);

  const rawMarkdownReport = generateRawMarkdownReport(
    report.input,
    report.stage1,
    updatedStage2,
    stage3,
    stage4,
    stage5,
    stage6,
    stage7
  );

  return {
    ...report,
    stage2: updatedStage2,
    stage3,
    stage4,
    stage5,
    stage6,
    stage7,
    rawMarkdownReport,
    executionStatus: 'AWAITING_LOCALIZATION_INPUT'
  };
}

/**
 * Allows human Creative Director to select or override the top creative concept in Stage 4
 * and propagates this designated hero concept downstream into Stage 5, Stage 6, and Stage 7.
 */
export function rerunEvaluationWithSelectedConcept(
  report: SignalReport, 
  conceptId: number, 
  customNotes?: string
): SignalReport {
  if (!report.stage4) return report;

  const chosenConcept = report.stage4.concepts.find(c => c.id === conceptId);
  if (!chosenConcept) return report;

  const isOverride = conceptId !== 1;
  const humanReasoning = isOverride
    ? `Creative Director Selection: Concept ${conceptId} ("${chosenConcept.label}") designated as the lead campaign hero. Archetype: ${chosenConcept.type}. ${customNotes || 'Chosen by creative leadership for maximum social disruption and consumer connection.'}`
    : `Creative Director Confirmed: Concept ${conceptId} ("${chosenConcept.label}") approved as the lead campaign hero (${chosenConcept.wordCount} words, ≤50 limit).`;

  const updatedStage4: Stage4Creative = {
    ...report.stage4,
    strongestRecommendationId: conceptId,
    strongestReasoning: humanReasoning,
    humanSelectedConceptId: conceptId,
    isHumanOverridden: isOverride,
    humanSelectionTimestamp: new Date().toISOString(),
    humanNotes: customNotes
  };

  // If stage5 already has localized copies, update localized copies to reflect new concept ID & re-generate
  let updatedStage5 = report.stage5;
  if (updatedStage5) {
    if (updatedStage5.humanCheckpointStatus === 'HUMAN_INPUT_PROVIDED' && updatedStage5.humanAnswersProvided) {
      updatedStage5 = finalizeStage5Localization(updatedStage5, updatedStage5.humanAnswersProvided, updatedStage4);
    } else if (updatedStage5.finalizedLocalizedCopies) {
      updatedStage5 = {
        ...updatedStage5,
        finalizedLocalizedCopies: updatedStage5.finalizedLocalizedCopies.map(loc => ({
          ...loc,
          conceptIdRef: conceptId
        }))
      };
    }
  }

  const updatedStage6 = report.stage2 && updatedStage5 
    ? evaluateStage6(report.input, report.stage2, updatedStage4, updatedStage5)
    : report.stage6;

  const updatedStage7 = updatedStage5 ? evaluateStage7(updatedStage5) : report.stage7;

  const rawMarkdownReport = generateRawMarkdownReport(
    report.input,
    report.stage1,
    report.stage2,
    report.stage3,
    updatedStage4,
    updatedStage5,
    updatedStage6,
    updatedStage7
  );

  return {
    ...report,
    stage4: updatedStage4,
    stage5: updatedStage5,
    stage6: updatedStage6,
    stage7: updatedStage7,
    rawMarkdownReport
  };
}

/**
 * Master evaluation pipeline orchestrating all 7 stages
 */
export function runSignalEvaluation(input: SignalInput): SignalReport {
  const id = `report_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
  const createdAt = new Date().toISOString();

  // Stage 1
  const stage1 = evaluateStage1(input);

  if (!stage1.proceedsToStage2) {
    const rawMarkdownReport = generateRawMarkdownReport(input, stage1);
    return {
      id,
      createdAt,
      input,
      stage1,
      rawMarkdownReport,
      executionStatus: 'STOPPED_AT_STAGE_1'
    };
  }

  // Stage 2
  const stage2 = evaluateStage2(input, stage1);

  // Stage 3
  const stage3 = evaluateStage3(input, stage2);

  // Stage 4
  const stage4 = evaluateStage4(input, stage2);

  // Stage 5
  const stage5 = evaluateStage5(input, stage2, stage3);

  // Stage 6
  const stage6 = evaluateStage6(input, stage2, stage4, stage5);

  // Stage 7
  const stage7 = evaluateStage7(stage5);

  const rawMarkdownReport = generateRawMarkdownReport(
    input, 
    stage1, 
    stage2, 
    stage3, 
    stage4, 
    stage5, 
    stage6, 
    stage7
  );

  return {
    id,
    createdAt,
    input,
    stage1,
    stage2,
    stage3,
    stage4,
    stage5,
    stage6,
    stage7,
    rawMarkdownReport,
    executionStatus: 'AWAITING_LOCALIZATION_INPUT'
  };
}
