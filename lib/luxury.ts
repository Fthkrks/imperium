import { MORE_LUXURY_BRANDS } from "./luxury-more";

export type LuxuryImage =
  | "range"
  | "rangetop"
  | "wall-oven"
  | "refrigerator"
  | "wine-cooler"
  | "microwave"
  | "dishwasher"
  | "ice-maker"
  | "washer";

export type LuxuryService = {
  slug: string;
  label: string;
  image: LuxuryImage;
  intro: string;
  problems: string[];
  approach: string[];
  tip: string;
};

export type LuxuryBrand = {
  slug: string;
  name: string;
  summary: string;
  image: LuxuryImage;
  services: LuxuryService[];
};

export const LUXURY_IMAGE_ALT: Record<LuxuryImage, string> = {
  range: "Stainless steel professional range",
  rangetop: "Stainless steel gas rangetop",
  "wall-oven": "Stainless steel built-in wall oven",
  refrigerator: "Stainless steel built-in refrigerator",
  "wine-cooler": "Stainless steel dual-zone wine storage unit",
  microwave: "Stainless steel built-in microwave",
  dishwasher: "Stainless steel built-in dishwasher",
  "ice-maker": "Stainless steel undercounter ice maker",
  washer: "Stainless steel front-load washing machine",
};

const CORE_LUXURY_BRANDS: LuxuryBrand[] = [
  {
    slug: "wolf",
    name: "Wolf",
    image: "range",
    summary:
      "Wolf builds professional-style cooking equipment: dual-fuel and gas ranges, built-in wall ovens, rangetops, cooktops and microwave drawers. These are heavy, precise appliances, and most repairs start with careful testing of ignition, temperature and controls.",
    services: [
      {
        slug: "range-repair",
        label: "Range",
        image: "range",
        intro:
          "Wolf ranges combine sealed gas burners with a large oven, often in a dual-fuel setup where the cooktop runs on gas and the oven is electric. When one burner, the oven or the controls stop working, the rest of the range usually keeps going, so the fault is easier to isolate than people expect.",
        problems: [
          "Burner that clicks but will not light, or igniters that keep clicking after the flame is on",
          "Low or uneven flame on a sealed burner",
          "Oven slow to preheat or running hotter or cooler than the setting",
          "Convection fan noisy or not turning",
          "Oven door that does not close evenly or a worn door gasket",
          "Control knob or display problems",
        ],
        approach: [
          "Check burner caps, ports and spark electrodes for spills and moisture, a common cause of constant clicking",
          "Measure actual oven temperature and test the temperature sensor and heating elements or igniter",
          "Inspect convection fan, hinges and gasket for wear",
          "Explain the diagnosis and cost before starting the repair",
        ],
        tip: "If burners click constantly after cleaning, let the cooktop dry completely before using it again. Moisture under the burner caps is a frequent cause.",
      },
      {
        slug: "oven-repair",
        label: "Wall Oven",
        image: "wall-oven",
        intro:
          "Wolf built-in wall ovens, including single, double and convection steam models, depend on accurate sensors and controls. A small temperature error is enough to ruin baking, so we test the oven under real heat instead of guessing from error messages alone.",
        problems: [
          "Oven not heating or taking too long to preheat",
          "Temperature that does not match the setting",
          "Convection fan or cooling fan noise",
          "Door that will not lock or unlock after self-clean",
          "Touch control or display not responding",
          "Steam oven water tank or descaling issues",
        ],
        approach: [
          "Verify temperature with a separate thermometer during a full heat cycle",
          "Test elements, temperature sensor, door lock and fans",
          "Check controls and wiring for heat damage in tight built-in cabinets",
          "Go over the parts needed and the price before work starts",
        ],
        tip: "Do not run self-clean right before a holiday or event. If the door lock or a component fails during the cycle, the oven can stay locked until it is repaired.",
      },
      {
        slug: "cooktop-repair",
        label: "Cooktop & Rangetop",
        image: "rangetop",
        intro:
          "Wolf rangetops and cooktops come in gas, induction and electric versions, and some include a griddle or charbroiler. We diagnose ignition, burner, induction and control problems so you can get your main cooking surface back.",
        problems: [
          "Gas burner will not ignite or the flame goes out",
          "Igniters clicking continuously",
          "Induction zone not detecting the pan or showing an error",
          "Griddle or charbroiler not heating evenly",
          "Knobs or touch controls not responding",
          "Cracked glass surface on electric or induction models",
        ],
        approach: [
          "Clean and test burner ports, igniters and the spark module",
          "Test induction zones with compatible cookware and check the control and power modules",
          "Check gas pressure related symptoms such as weak flames",
          "Confirm the repair cost before replacing larger parts",
        ],
        tip: "For induction, test with a pan that a magnet sticks to. Pans that are not magnetic will not be detected.",
      },
      {
        slug: "microwave-repair",
        label: "Microwave Drawer",
        image: "microwave",
        intro:
          "Wolf microwave drawers and built-in microwaves are installed in cabinetry, so replacing them is not as simple as buying a countertop unit. Microwaves hold dangerous voltage even when unplugged, which is why internal repairs belong with a technician.",
        problems: [
          "Drawer will not open or close smoothly",
          "Runs but does not heat food",
          "Touch panel not responding",
          "Sparking, buzzing or burning smell",
          "Unit stops partway through a cycle",
          "Interior light or fan not working",
        ],
        approach: [
          "Inspect the drawer mechanism, rails and door switches",
          "Safely test the heating components and controls",
          "Check ventilation and installation clearance in the cabinet",
          "Explain whether repair or replacement makes more sense for the age of the unit",
        ],
        tip: "Stop using the microwave right away if you see sparks or smell burning, and keep the drawer clear of metal.",
      },
    ],
  },
  {
    slug: "sub-zero",
    name: "Sub-Zero",
    image: "refrigerator",
    summary:
      "Sub-Zero is known for built-in refrigeration: full-size and column refrigerators, freezers, undercounter units and wine storage. Many models use separate cooling systems for the fresh food and freezer sections, and built-in units often have the compressor and condenser at the top, behind a grille.",
    services: [
      {
        slug: "refrigerator-repair",
        label: "Refrigerator",
        image: "refrigerator",
        intro:
          "A Sub-Zero refrigerator is built into your cabinetry and is expensive to replace, so diagnosing it correctly matters. We check airflow, the condenser, controls, fans and the sealed system to find out why it is warm, frosting or leaking.",
        problems: [
          "Fresh food section warm while the freezer is cold, or the other way around",
          "Compressor running constantly or making loud noises",
          "Dirty condenser behind the top or bottom grille",
          "Frost buildup or water leaking inside the unit",
          "Ice maker or water dispenser not working",
          "Door not closing on its own, or a worn gasket",
        ],
        approach: [
          "Clean and inspect the condenser, one of the most common causes of poor cooling",
          "Test evaporator and condenser fans, sensors and the control board",
          "Check defrost operation and drain lines for frost and leaks",
          "If the sealed system is involved, explain the repair and its cost before any work",
        ],
        tip: "Built-in units pull air through the grille. Keep it clear, and have the condenser cleaned regularly, especially if you have pets.",
      },
      {
        slug: "freezer-repair",
        label: "Freezer",
        image: "refrigerator",
        intro:
          "Sub-Zero freezers, freezer drawers and freezer columns protect a lot of food, so a rising temperature needs fast attention. We repair cooling, defrost, ice maker and door problems on built-in freezer sections and standalone freezer units.",
        problems: [
          "Food softening or the freezer not reaching temperature",
          "Heavy frost on the walls or evaporator cover",
          "Ice maker making little or no ice",
          "Freezer drawer not sealing or sliding properly",
          "Water or ice on the floor of the freezer",
          "Alarm or error indicator on the control panel",
        ],
        approach: [
          "Check the condenser, fans and temperature sensors",
          "Test defrost components when frost is building up",
          "Inspect the ice maker, water valve and water supply line",
          "Check drawer slides, gaskets and door closers",
        ],
        tip: "Keep the door closed as much as possible while you wait for service. A full freezer holds its temperature longer than an empty one.",
      },
      {
        slug: "wine-cooler-repair",
        label: "Wine Storage",
        image: "wine-cooler",
        intro:
          "Sub-Zero wine storage units keep bottles at stable temperatures, often with separate zones. A unit that drifts warm or swings in temperature can put a valuable collection at risk, so we focus on finding the cause quickly.",
        problems: [
          "One zone too warm or too cold",
          "Temperature swinging during the day",
          "Condensation on the glass door or inside the cabinet",
          "Fan noise or vibration",
          "Display, lights or controls not working",
          "Door not sealing or closing properly",
        ],
        approach: [
          "Measure the temperature in each zone",
          "Clean the condenser and test fans and sensors",
          "Check door gaskets, hinges and the installation airflow",
          "Explain the repair before replacing controls or cooling parts",
        ],
        tip: "If the temperature keeps rising, move your most valuable bottles to a cool, dark, stable place until the unit is repaired.",
      },
    ],
  },
  {
    slug: "thermador",
    name: "Thermador",
    image: "dishwasher",
    summary:
      "Thermador makes luxury cooking, dishwashing and refrigeration appliances, including professional ranges, built-in ovens, cooktops, dishwashers and column refrigerators. We repair Thermador appliances in homes across the greater Houston area.",
    services: [
      {
        slug: "range-repair",
        label: "Range",
        image: "range",
        intro:
          "Thermador professional ranges are known for their burner design and wide simmer-to-high heat range. When a burner will not light, the flame is uneven or the oven will not heat, we test the ignition, gas components and oven parts to find the exact fault.",
        problems: [
          "Burner not igniting or igniters clicking continuously",
          "Low simmer setting not working as expected",
          "Uneven or yellow flame",
          "Oven not heating or temperature not accurate",
          "Griddle or grill not heating evenly",
          "Knobs or controls not responding",
        ],
        approach: [
          "Clean burner caps and ports and test igniters and the spark module",
          "Check burner valves and flame quality",
          "Test oven elements or igniter, temperature sensor and controls",
          "Share the diagnosis and cost before starting work",
        ],
        tip: "Make sure burner caps are seated correctly after cleaning. A cap that is slightly off can cause clicking and an uneven flame.",
      },
      {
        slug: "oven-repair",
        label: "Wall Oven",
        image: "wall-oven",
        intro:
          "Thermador single, double, combination and steam ovens rely on electronics, sensors and fans working together. We diagnose heating, temperature, door lock and control problems on built-in Thermador ovens.",
        problems: [
          "Oven not heating or slow to preheat",
          "Baking results uneven or temperature inaccurate",
          "Error message on the display",
          "Door locked after self-clean",
          "Cooling fan or convection fan noise",
          "Steam oven water or descaling issues",
        ],
        approach: [
          "Measure actual temperature during a heat cycle",
          "Test elements, sensors, door lock and fans",
          "Check controls and wiring in the built-in cabinet",
          "Explain repair costs before work starts",
        ],
        tip: "Write down any error code shown on the display before calling. It helps narrow down the problem faster.",
      },
      {
        slug: "cooktop-repair",
        label: "Cooktop",
        image: "rangetop",
        intro:
          "Thermador gas and induction cooktops are central to a busy kitchen. We repair burners that will not ignite, induction zones that do not respond and controls that stop working.",
        problems: [
          "Gas burner will not light or keeps clicking",
          "Weak or uneven flame",
          "Induction zone shows an error or does not detect the pan",
          "Touch controls not responding",
          "Cooktop shuts off during cooking",
          "Cracked glass on induction models",
        ],
        approach: [
          "Clean and test burners, igniters and the spark module",
          "Test induction zones, power and control modules",
          "Check for overheating causes such as blocked ventilation",
          "Confirm the price before replacing larger parts",
        ],
        tip: "Keep the induction surface dry and clear of metal objects. Spills and utensils on the controls can cause errors or shutoffs.",
      },
      {
        slug: "dishwasher-repair",
        label: "Dishwasher",
        image: "dishwasher",
        intro:
          "Thermador dishwashers are usually built in flush with the cabinetry, so a leak or a drain problem needs to be fixed carefully. We diagnose cleaning, drying, draining and leak issues and explain error codes.",
        problems: [
          "Dishes not getting clean or drying poorly",
          "Water left in the bottom after the cycle",
          "Error codes, such as water detected in the base",
          "Leaks under the unit",
          "Cycle not starting or stopping midway",
          "Noisy pump during wash or drain",
        ],
        approach: [
          "Clean and inspect filters, spray arms and the drain path",
          "Test the pumps, heater and water inlet valve",
          "Find the source of leaks before the base is dried and reset",
          "Explain the repair before replacing pumps or controls",
        ],
        tip: "Clean the filter at the bottom of the tub every few weeks. A clogged filter is a common cause of poor cleaning and slow draining.",
      },
      {
        slug: "refrigerator-repair",
        label: "Refrigerator",
        image: "refrigerator",
        intro:
          "Thermador column and built-in refrigerators are designed to blend into the kitchen. When cooling, the ice maker or the door alignment fails, we diagnose the problem without disturbing your cabinetry more than necessary.",
        problems: [
          "Refrigerator or freezer column not cooling",
          "Frost buildup or water leaking",
          "Ice maker or dispenser not working",
          "Door not closing or alarm sounding",
          "Loud fan or compressor noise",
          "Display or control errors",
        ],
        approach: [
          "Check the condenser, fans and temperature sensors",
          "Test defrost components and drain lines",
          "Inspect the ice maker and water supply",
          "Check hinges, door closers and gaskets",
        ],
        tip: "Make sure nothing inside is blocking the door. Column refrigerators warm up quickly if the door does not seal completely.",
      },
    ],
  },
  {
    slug: "viking",
    name: "Viking",
    image: "rangetop",
    summary:
      "Viking is known for professional-style ranges, along with wall ovens, cooktops, ventilation and built-in refrigeration. We repair Viking cooking and refrigeration appliances across the greater Houston area.",
    services: [
      {
        slug: "range-repair",
        label: "Range",
        image: "range",
        intro:
          "Viking ranges are built for heavy cooking, and gas ovens often use an igniter that must glow hot enough before the gas valve opens. Weak igniters, burner ignition and oven temperature problems are among the repairs we see most.",
        problems: [
          "Oven not heating or taking very long to preheat",
          "Burners not lighting or clicking continuously",
          "Low or uneven burner flame",
          "Convection fan not working",
          "Oven door hinges or gasket worn",
          "Knobs, switches or indicator lights not working",
        ],
        approach: [
          "Test the oven igniter, gas valve and temperature sensor",
          "Clean and test burners, ports and spark electrodes",
          "Inspect fans, hinges and gaskets",
          "Explain the diagnosis and cost before repairs",
        ],
        tip: "If you smell gas, do not use the range. Leave the area and contact your gas utility before scheduling repair.",
      },
      {
        slug: "oven-repair",
        label: "Wall Oven",
        image: "wall-oven",
        intro:
          "Viking wall ovens need accurate heating and good airflow to cook evenly. We diagnose heating, temperature, convection and control problems on single and double built-in ovens.",
        problems: [
          "Oven not heating or heating unevenly",
          "Temperature does not match the setting",
          "Convection mode not working",
          "Door lock problems after self-clean",
          "Display or control panel errors",
          "Cooling fan running constantly or noisy",
        ],
        approach: [
          "Measure actual temperature under real heat",
          "Test elements, sensor, fans and door lock",
          "Check wiring and controls in the built-in cabinet",
          "Share the repair cost before work starts",
        ],
        tip: "Use an oven thermometer to compare the actual temperature with the setting before assuming the oven needs calibration.",
      },
      {
        slug: "refrigerator-repair",
        label: "Refrigerator",
        image: "refrigerator",
        intro:
          "Viking built-in and column refrigerators combine refrigeration with heavy doors and integrated panels. We repair cooling, frost, ice maker and door problems.",
        problems: [
          "Refrigerator not cooling enough",
          "Freezer too warm or frosting up",
          "Water leaking inside or under the unit",
          "Ice maker not producing ice",
          "Doors not closing or gaskets worn",
          "Constant running or loud noises",
        ],
        approach: [
          "Clean the condenser and check fans and sensors",
          "Test defrost parts and clear drain lines",
          "Inspect the ice maker and water valve",
          "Check hinges, closers and gaskets",
        ],
        tip: "Keep the air grille clear. Built-in refrigerators need steady airflow to the condenser to cool properly.",
      },
    ],
  },
  {
    slug: "monogram",
    name: "Monogram",
    image: "wall-oven",
    summary:
      "Monogram is a luxury built-in appliance brand, including professional ranges, wall ovens, cooktops, built-in refrigerators and wine reserves. We repair Monogram appliances in homes across the greater Houston area.",
    services: [
      {
        slug: "range-repair",
        label: "Range",
        image: "range",
        intro:
          "Monogram professional ranges pair powerful burners with large ovens. We diagnose burner ignition, flame, oven heating and control problems and explain what failed before any repair.",
        problems: [
          "Burner will not light or igniters keep clicking",
          "Uneven or weak flame",
          "Oven not heating or temperature inaccurate",
          "Convection fan problems",
          "Door that does not close or seal well",
          "Display or control issues",
        ],
        approach: [
          "Clean and test burners, igniters and the spark module",
          "Test the oven igniter or elements, temperature sensor and controls",
          "Inspect fans, hinges and gaskets",
          "Confirm the repair cost before starting",
        ],
        tip: "Let burner parts dry fully after cleaning. Water left under the caps is a common cause of clicking igniters.",
      },
      {
        slug: "oven-repair",
        label: "Wall Oven",
        image: "wall-oven",
        intro:
          "Monogram wall ovens, including convection and speed-cooking models, rely on sensors, fans and electronic controls. We test the oven under real conditions to find heating and control faults.",
        problems: [
          "Oven not heating or preheating slowly",
          "Inaccurate or uneven temperature",
          "Error codes on the display",
          "Convection or cooling fan noise",
          "Door lock stuck after self-clean",
          "Speed oven not heating correctly",
        ],
        approach: [
          "Verify temperature during a full heat cycle",
          "Test elements, sensor, fans and the door lock",
          "Check controls and wiring for heat damage",
          "Explain the repair and cost before work",
        ],
        tip: "Note any error code and when it appears. It makes diagnosis faster and can save a second visit.",
      },
      {
        slug: "refrigerator-repair",
        label: "Refrigerator",
        image: "refrigerator",
        intro:
          "Monogram built-in refrigerators and wine reserves are designed to fit flush with your cabinetry. We repair cooling, frost, leak, ice maker and door problems on these units.",
        problems: [
          "Not cooling or temperature rising",
          "Frost or ice buildup",
          "Water leaking inside or on the floor",
          "Ice maker or dispenser not working",
          "Door not closing or alarm sounding",
          "Unusual noises from fans or the compressor",
        ],
        approach: [
          "Clean the condenser and test fans and sensors",
          "Check defrost operation and drains",
          "Inspect the ice maker and water supply",
          "Check door alignment, hinges and gaskets",
        ],
        tip: "If the temperature is rising, keep the doors closed and move sensitive food to a cooler while you wait for service.",
      },
    ],
  },
];

export const LUXURY_BRANDS: LuxuryBrand[] = [...CORE_LUXURY_BRANDS, ...MORE_LUXURY_BRANDS];

export function findLuxuryBrand(slug: string) {
  return LUXURY_BRANDS.find((brand) => brand.slug === slug);
}

export function findLuxuryService(brandSlug: string, serviceSlug: string) {
  const brand = findLuxuryBrand(brandSlug);
  const service = brand?.services.find((item) => item.slug === serviceSlug);
  return brand && service ? { brand, service } : null;
}

export const LUXURY_PATHS = [
  "/luxury-appliance-repair",
  ...LUXURY_BRANDS.flatMap((brand) => brand.services.map((service) => `/brands/${brand.slug}/${service.slug}`)),
];
