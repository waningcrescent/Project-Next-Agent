import { SignalInput } from '../types';

export interface PresetCase {
  id: string;
  name: string;
  badge: string;
  badgeColor: 'blue' | 'emerald' | 'amber' | 'rose' | 'purple';
  description: string;
  expectedOutcome: string;
  signal: SignalInput;
}

export const PRESET_SIGNALS: PresetCase[] = [
  {
    id: 'turmeric_radiance',
    name: 'Turmeric Golden Glow & Haldi Skincare Rituals',
    badge: 'High Momentum — Skincare & Wellness',
    badgeColor: 'emerald',
    description: 'Viral social explosion around DIY turmeric cold foam lattes, golden skincare slugging, and Ayurvedic brightening rituals across urban centers.',
    expectedOutcome: 'High momentum -> Routes to Personal Care & Premium/Wellness -> Vaseline / Pond\'s wins -> Multi-market localization with festival calendar synergy.',
    signal: {
      trendTitle: 'Turmeric Golden Glow & Haldi Rituals',
      trendDescription: 'Viral creator movement blending Ayurvedic turmeric morning tonics with nighttime barrier slugging. Users celebrate natural radiance, golden latte aesthetic, and anti-inflammatory skin recovery.',
      timeSeries: [1400, 3100, 7800, 19500, 48200],
      timeUnit: 'Weeks',
      geoBreakdown: [
        { country: 'India', sharePercent: 55, mentionCount: 26500 },
        { country: 'United Kingdom', sharePercent: 25, mentionCount: 12050 },
        { country: 'United States', sharePercent: 20, mentionCount: 9650 }
      ],
      spreadDiversity: 'organic_broad',
      spreadNotes: 'Cross-pollinating between beauty influencers, holistic nutritionists, and diaspora lifestyle communities. 8,400+ distinct creator handles posting.',
      upcomingEvents: [
        {
          title: 'Diwali & Wedding Festivity Season',
          country: 'India',
          date: 'Nov 2026',
          description: 'Peak festive grooming, pre-wedding haldi celebrations, and heavy gift purchasing.'
        },
        {
          title: 'London Autumn Holistic Health Expo',
          country: 'United Kingdom',
          date: 'Oct 2026',
          description: 'Major UK wellness summit spotlighting botanical bio-actives and functional superfoods.'
        }
      ]
    }
  },
  {
    id: 'mud_run_laundry',
    name: 'Obstacle Mud-Run & Weekend Grime Revolution',
    badge: 'High Momentum — Home Care (OMO / Surf)',
    badgeColor: 'blue',
    description: 'Surge in extreme mud-run races, children outdoor puddle stomping, and viral "stain comparison" laundry time-lapses.',
    expectedOutcome: 'Routes to Home Care -> OMO / Surf Excel battle -> OMO wins in Brazil/UK/Australia or Surf Excel in India -> Standby creative for mud racing season.',
    signal: {
      trendTitle: 'Tough Mudder & Outdoor Mud Stomping Grime Challenge',
      trendDescription: 'Families and weekend athletes proudly posting caked-on clay, red dirt, and grassroots rugby kit stains under #DirtIsGlory and #MudProofLife.',
      timeSeries: [2200, 4100, 8900, 21400, 52000],
      timeUnit: 'Weeks',
      geoBreakdown: [
        { country: 'United Kingdom', sharePercent: 40, mentionCount: 20800 },
        { country: 'Brazil', sharePercent: 35, mentionCount: 18200 },
        { country: 'Australia', sharePercent: 25, mentionCount: 13000 }
      ],
      spreadDiversity: 'organic_broad',
      spreadNotes: 'Broad community adoption across outdoor sports leagues, parenting forums, and fitness creators.',
      upcomingEvents: [
        {
          title: 'National Grassroots Rugby Tournament',
          country: 'United Kingdom',
          date: 'Sep 2026',
          description: 'Thousands of youth and amateur clubs playing in wet autumn conditions.'
        },
        {
          title: 'Circuito das Estações Autumn Mud Run',
          country: 'Brazil',
          date: 'Oct 2026',
          description: 'Premier Brazilian amateur adventure race with 30,000+ runners traversing mud pits.'
        }
      ]
    }
  },
  {
    id: 'heatwave_sweat_defense',
    name: 'Extreme Heatwave & 72-Hour Freshness Surge',
    badge: 'High Momentum — Rexona / Degree',
    badgeColor: 'purple',
    description: 'Record temperatures driving desperate searches for non-stop motion-activated sweat defense and commuter freshness hacks.',
    expectedOutcome: 'High momentum -> Personal Care -> Rexona / Degree / Sure wins -> High geo-weighted fit across US, India, and Spain.',
    signal: {
      trendTitle: 'Extreme Summer Commuter Heatwave Sweat-Lock',
      trendDescription: 'Commuters and festival-goers documenting surviving 42°C heat waves, packed transit, and outdoor concerts while staying dry and confident.',
      timeSeries: [3500, 6800, 15200, 36000, 84000],
      timeUnit: 'Days',
      geoBreakdown: [
        { country: 'India', sharePercent: 45, mentionCount: 37800 },
        { country: 'United States', sharePercent: 30, mentionCount: 25200 },
        { country: 'Spain', sharePercent: 25, mentionCount: 21000 }
      ],
      spreadDiversity: 'organic_broad',
      spreadNotes: 'Mass organic conversation spanning city subways, fitness groups, and open-air summer music festival attendees.',
      upcomingEvents: [
        {
          title: 'Primavera Sound & Iberian Summer Festival Circuit',
          country: 'Spain',
          date: 'Jul 2026',
          description: 'Major multi-day outdoor festival under direct sun and high humidity.'
        },
        {
          title: 'India Premier Cricket League Finals',
          country: 'India',
          date: 'May 2026',
          description: 'Stadium crowds cheering in peak summer afternoon temperatures.'
        }
      ]
    }
  },
  {
    id: 'sub_threshold_stop',
    name: 'Sub-Threshold Micro-Niche (Stage 1 Stop Check)',
    badge: 'Low Momentum — Stage 1 Stop Verification',
    badgeColor: 'rose',
    description: 'A transient single-account meme that quickly stalled with decelerating velocity and negative acceleration.',
    expectedOutcome: 'Velocity drops and acceleration is negative -> System strictly STOPS at Stage 1 with "Below momentum threshold — does not proceed"!',
    signal: {
      trendTitle: 'Sparkling Celery Juice Hair Rinse Hack',
      trendDescription: 'A single influencer suggested pouring carbonated celery juice over scalp for shine. Mention volume spiked once then collapsed.',
      timeSeries: [850, 1400, 1600, 1200, 650],
      timeUnit: 'Weeks',
      geoBreakdown: [
        { country: 'United States', sharePercent: 70, mentionCount: 455 },
        { country: 'Canada', sharePercent: 30, mentionCount: 195 }
      ],
      spreadDiversity: 'single_cluster',
      spreadNotes: 'Driven by 2 affiliate creators with low organic reposting or comments.',
      upcomingEvents: []
    }
  },
  {
    id: 'routing_conflict_case',
    name: 'Post-Gym Hygiene vs Gentle Barrier Care (Routing Conflict)',
    badge: 'Routing Conflict Check (<1.0 pt delta)',
    badgeColor: 'amber',
    description: 'Fitness trend on heavy sweat cleansing without stripping skin barrier, creating a tight tie between Lifebuoy (hygiene) and Dove (moisture).',
    expectedOutcome: 'Lifebuoy and Dove combined scores differ by <= 1.0 -> Triggers "ROUTING CONFLICT — human should confirm" flag.',
    signal: {
      trendTitle: 'Sweat-Safe Barrier Wash: Deep Hygiene vs Gentle Moisture',
      trendDescription: 'CrossFit and HIIT athletes discussing the dilemma of killing sweat bacteria without destroying the delicate skin moisture barrier.',
      timeSeries: [1800, 3600, 8200, 18900, 42100],
      timeUnit: 'Weeks',
      geoBreakdown: [
        { country: 'India', sharePercent: 50, mentionCount: 21050 },
        { country: 'Indonesia', sharePercent: 30, mentionCount: 12630 },
        { country: 'South Africa', sharePercent: 20, mentionCount: 8420 }
      ],
      spreadDiversity: 'organic_broad',
      spreadNotes: 'Engaged debate across fitness influencers, dermatologists, and everyday gym goers.',
      upcomingEvents: [
        {
          title: 'National Fitness & Wellness Expo Mumbai',
          country: 'India',
          date: 'Nov 2026',
          description: '100,000+ fitness enthusiasts and athletes gathering for functional training summits.'
        }
      ]
    }
  },
  {
    id: 'no_geo_breakdown',
    name: 'Dark Chocolate Chili Sauce Trend (Missing Geo Gap)',
    badge: 'Geo-Data Missing Check',
    badgeColor: 'amber',
    description: 'Rapidly rising food culinary hack on dark chocolate chili sauce for street snacks, but scraping feeds lack country-level IP metadata.',
    expectedOutcome: 'Stage 1 flags missing geo breakdown -> Stage 2 Layer B marks "unknown — assume global availability, lower confidence" -> Knorr / Hellmann\'s evaluated on tonal fit.',
    signal: {
      trendTitle: 'Savory Dark Chocolate Chili Dipping Glaze',
      trendDescription: 'Foodies drizzling dark chocolate infused chili glaze over crispy fried snacks, dumplings, and savory waffles.',
      timeSeries: [900, 2100, 5400, 13800, 34500],
      timeUnit: 'Days',
      geoBreakdown: undefined, // Missing geo on purpose!
      spreadDiversity: 'organic_broad',
      spreadNotes: 'Dispersed global foodie community across TikTok and Instagram Reels.',
      upcomingEvents: []
    }
  },
  {
    id: 'monsoon_scalp_care',
    name: 'Monsoon Humidity & Scalp Flake Surge',
    badge: 'High Momentum — Hair Care (Clear vs Sunsilk)',
    badgeColor: 'blue',
    description: 'Seasonal humidity spike causing greasy roots, itchy scalp, and anti-dandruff routine searches in tropical megacities.',
    expectedOutcome: 'High momentum -> Hair Care -> Clear wins in Indonesia/India -> Standby creative for monsoon peak.',
    signal: {
      trendTitle: 'Tropical Monsoon Humidity & Itchy Scalp Defense',
      trendDescription: 'Urban commuters battling daily rain, helmet humidity, greasy roots, and dandruff flare-ups seeking instant cooling menthol relief.',
      timeSeries: [2100, 4800, 11200, 26000, 61000],
      timeUnit: 'Weeks',
      geoBreakdown: [
        { country: 'India', sharePercent: 50, mentionCount: 30500 },
        { country: 'Indonesia', sharePercent: 35, mentionCount: 21350 },
        { country: 'Vietnam', sharePercent: 15, mentionCount: 9150 }
      ],
      spreadDiversity: 'organic_broad',
      spreadNotes: 'Active discussion across motorbiking commuters, student dorms, and salon stylists.',
      upcomingEvents: [
        {
          title: 'Jakarta Tropical Rainy Season Onset',
          country: 'Indonesia',
          date: 'Oct 2026',
          description: 'Peak monsoon weather triggering nationwide scalp and hair wash frequency increases.'
        },
        {
          title: 'Mumbai Monsoon Festival Season',
          country: 'India',
          date: 'Sep 2026',
          description: 'Heavy rain downpours and humid transit across Greater Mumbai.'
        }
      ]
    }
  }
];
