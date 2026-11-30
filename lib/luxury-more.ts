import type { LuxuryBrand } from "./luxury";

/** Additional high-end brands. Content describes common faults and how we work; no other company names. */
export const MORE_LUXURY_BRANDS: LuxuryBrand[] = [
  {
    slug: "miele",
    name: "Miele",
    image: "dishwasher",
    summary:
      "Miele is a German premium brand known for very quiet dishwashers, built-in and steam ovens, refrigeration and front-load laundry. These machines are built to last for many years, so a repair is usually worth it when something fails.",
    services: [
      {
        slug: "dishwasher-repair",
        label: "Dishwasher",
        image: "dishwasher",
        intro:
          "Miele dishwashers use a water softener, sensitive leak protection and careful wash programs. When one stops draining, shows a fault code or leaves dishes dirty, the cause is often a blocked filter, a drain pump or a sensor rather than a major failure.",
        problems: [
          "Water left in the bottom after a cycle or a drain fault message",
          "Leak protection tripped and the machine will not start",
          "Dishes still dirty or spotty, or white residue on glasses",
          "Cycle stops partway or the door will not latch",
          "Dishwasher not heating water or not drying",
          "Detergent or rinse aid not dispensing",
        ],
        approach: [
          "Clean and check the filter combination, drain pump and drain hose",
          "Test the leak protection, water inlet valve and softener settings",
          "Check the heater, circulation pump and door lock",
          "Explain the diagnosis and the cost before starting the repair",
        ],
        tip: "Rinse the filter combination at the bottom of the tub every few weeks. A clogged filter causes many drain faults and poor wash results.",
      },
      {
        slug: "oven-repair",
        label: "Wall Oven",
        image: "wall-oven",
        intro:
          "Miele wall ovens include standard, convection, speed and steam models. Steam and combination ovens add water tanks, pumps and descaling programs, so we check both the heating side and the water system when something goes wrong.",
        problems: [
          "Oven not heating or temperature that does not match the setting",
          "Steam oven showing a water or descaling message",
          "Fan noise or convection fan not running",
          "Door lock stuck after self-clean",
          "Touch controls not responding or display errors",
          "Oven light or cooling fan staying on",
        ],
        approach: [
          "Measure actual oven temperature during a full heating cycle",
          "Test heating elements, temperature sensor, fans and door lock",
          "Check the water tank, pump and scale build-up on steam models",
          "Go over the parts needed and the price before work starts",
        ],
        tip: "On steam ovens, follow the descaling reminder when it appears. Houston's hard water builds scale quickly and can block the steam system.",
      },
      {
        slug: "refrigerator-repair",
        label: "Refrigerator",
        image: "refrigerator",
        intro:
          "Miele built-in and freestanding refrigerators use separate cooling zones and sensitive electronic controls. A small fault, such as a frozen drain or a failing fan, can quickly change temperatures in one zone while the rest seems fine.",
        problems: [
          "Fresh food section not cold enough",
          "Freezer frosting up or ice building on the back wall",
          "Water collecting under drawers or on the floor",
          "Ice maker not producing ice",
          "Temperature alarm going off",
          "Fan or compressor noise that is louder than usual",
        ],
        approach: [
          "Check actual temperatures in each zone",
          "Inspect condenser airflow, evaporator fans and the defrost system",
          "Clear frozen drain lines and check door seals",
          "Explain the repair and cost before starting",
        ],
        tip: "Built-in refrigerators need clear airflow at the grille. Keep the vent area free of dust so the compressor does not run hot.",
      },
      {
        slug: "washer-repair",
        label: "Washing Machine",
        image: "washer",
        intro:
          "Miele front-load washers are known for long life and gentle washing. Common repairs involve drainage, door locks and sensors, and most can be handled in a single visit once the cause is confirmed.",
        problems: [
          "Washer not draining or showing a drain fault",
          "Door will not unlock at the end of a cycle",
          "Washer not spinning or loads coming out very wet",
          "Water leaking from the front or bottom",
          "Automatic detergent dosing not working",
          "Loud noise or shaking during spin",
        ],
        approach: [
          "Clean the drain filter and check the drain pump",
          "Test the door lock, water inlet valves and pressure sensor",
          "Inspect the door seal and hoses for leaks",
          "Go over the parts and price before the repair",
        ],
        tip: "Leave the door open a little after washing so the drum and gasket can dry. This helps prevent odor and mold.",
      },
    ],
  },
  {
    slug: "jennair",
    name: "JennAir",
    image: "refrigerator",
    summary:
      "JennAir makes built-in refrigerators, professional-style ranges, wall ovens and dishwashers for design-focused kitchens. Our technicians repair these appliances in homes across the greater Houston area.",
    services: [
      {
        slug: "refrigerator-repair",
        label: "Refrigerator",
        image: "refrigerator",
        intro:
          "JennAir built-in and column refrigerators have powerful cooling systems hidden behind custom panels. When the temperature starts to drift, we test the sealed system, fans and defrost parts to find out what is really causing it.",
        problems: [
          "Refrigerator warm while the freezer still feels cold",
          "Ice maker or water dispenser not working",
          "Frost on the back wall of the freezer",
          "Water leaking inside the fresh food section",
          "Loud buzzing, clicking or fan noise",
          "Display showing a temperature alert",
        ],
        approach: [
          "Measure temperatures in each compartment",
          "Check condenser coils, evaporator fan and defrost heater",
          "Test the ice maker, water valve and filter housing",
          "Explain the diagnosis and cost before starting work",
        ],
        tip: "Replace the water filter on schedule. A clogged filter slows ice production and dispenser flow.",
      },
      {
        slug: "range-repair",
        label: "Range",
        image: "range",
        intro:
          "JennAir ranges come in gas, dual-fuel and induction versions, and some include grills or griddles. We test burners, ignition and oven heat under real use so the diagnosis matches what you see while cooking.",
        problems: [
          "Burner not lighting or clicking constantly",
          "Oven not heating evenly or slow to preheat",
          "Induction zone not recognizing cookware",
          "Convection fan not turning",
          "Control knobs or display not working",
          "Oven door that will not close tightly",
        ],
        approach: [
          "Clean and test igniters, burner caps and gas flow",
          "Check oven elements, bake igniter and temperature sensor",
          "Test induction boards and cooling fans",
          "Go over the parts needed and the price before work starts",
        ],
        tip: "Use cookware with a flat magnetic base on induction zones. A pan that a magnet will not stick to will not heat.",
      },
      {
        slug: "oven-repair",
        label: "Wall Oven",
        image: "wall-oven",
        intro:
          "JennAir wall ovens include single, double and combination models with convection and touch controls. Built into tight cabinets, they run hot, so we also check the wiring and cooling fans when we test the oven itself.",
        problems: [
          "Oven not reaching the set temperature",
          "Lower or upper cavity in a double oven not working",
          "Door locked after self-clean",
          "Touch screen not responding",
          "Cooling fan noisy or running nonstop",
          "Error codes on the display",
        ],
        approach: [
          "Verify temperature during a full heating cycle",
          "Test elements, sensors, door lock and fans",
          "Inspect wiring and connections for heat damage",
          "Explain the repair and cost before starting",
        ],
        tip: "Avoid running self-clean right before a holiday meal. If a part is going to fail, the high heat of self-clean is often when it happens.",
      },
      {
        slug: "dishwasher-repair",
        label: "Dishwasher",
        image: "dishwasher",
        intro:
          "JennAir dishwashers are often panel-ready and blend into the cabinets. When one stops cleaning or draining, we work through the filter, pumps and sensors carefully without damaging the custom panel.",
        problems: [
          "Standing water after the cycle ends",
          "Dishes not getting clean on the upper rack",
          "Leak under the door or from below",
          "Dishwasher will not start or stops mid-cycle",
          "Dishes not drying",
          "Strange grinding or humming sounds",
        ],
        approach: [
          "Clean the filter and check the drain pump and hose",
          "Test spray arms, wash pump and water inlet valve",
          "Check the door latch, seals and control board",
          "Go over the parts and price before work starts",
        ],
        tip: "Run hot water at the kitchen sink before starting the dishwasher so the first fill is already hot.",
      },
    ],
  },
  {
    slug: "gaggenau",
    name: "Gaggenau",
    image: "wall-oven",
    summary:
      "Gaggenau is one of the most exclusive appliance brands, known for combi-steam ovens, modular cooktops, column refrigeration and dishwashers. These appliances need a careful, unhurried repair, and that is how we approach them.",
    services: [
      {
        slug: "oven-repair",
        label: "Wall Oven",
        image: "wall-oven",
        intro:
          "Gaggenau ovens include large convection ovens and combi-steam models with water tanks or a fixed water connection. We test heating, steam generation and controls together, since a fault in one often shows up as an error in another.",
        problems: [
          "Oven not heating or slow to reach temperature",
          "Combi-steam oven not producing steam or showing a water error",
          "Descaling program failing or repeating",
          "Door hinge or seal problems",
          "Rotary controls or display not responding",
          "Cooling fan noise after cooking",
        ],
        approach: [
          "Check temperature accuracy under real heat",
          "Test the steam generator, pump, water supply and drain",
          "Inspect hinges, seals, fans and controls",
          "Explain the diagnosis and cost before starting work",
        ],
        tip: "Use the recommended descaling routine on steam ovens. Scale from hard water is the most common reason steam stops working.",
      },
      {
        slug: "cooktop-repair",
        label: "Cooktop",
        image: "rangetop",
        intro:
          "Gaggenau cooktops come as modular gas, induction, teppanyaki and grill units installed side by side. Each module works on its own, so we isolate the one that is failing and repair it without disturbing the rest.",
        problems: [
          "Gas burner not igniting or flame going out",
          "Induction zone shutting off or showing an error",
          "Teppanyaki or grill module not heating",
          "Knobs loose or not controlling the burner",
          "Cooling fan noise under an induction module",
          "Uneven flame on a wok burner",
        ],
        approach: [
          "Test igniters, thermocouples and gas valves on gas modules",
          "Check induction boards, coils and cooling fans",
          "Inspect the heating elements on teppanyaki and grill units",
          "Go over the parts needed and the price before work starts",
        ],
        tip: "If a gas flame goes out when you release the knob, the flame safety sensor is usually dirty or failing, which is a quick fix.",
      },
      {
        slug: "refrigerator-repair",
        label: "Refrigerator",
        image: "refrigerator",
        intro:
          "Gaggenau column refrigerators, freezers and wine units are fully integrated into the cabinetry. We diagnose them in place whenever possible and protect the surrounding panels when a unit has to be pulled forward.",
        problems: [
          "Column refrigerator not cooling enough",
          "Freezer column icing up",
          "Wine unit temperature drifting",
          "Door not closing or seal not holding",
          "Water leaking under the unit",
          "Alarm or error showing on the display",
        ],
        approach: [
          "Measure temperatures and check airflow at the vents",
          "Test fans, defrost system and sensors",
          "Check door hinges, closers and gaskets",
          "Explain the repair and cost before starting",
        ],
        tip: "Integrated columns rely on hinges that carry heavy custom panels. If a door starts to sag, have it adjusted early to protect the seal.",
      },
      {
        slug: "dishwasher-repair",
        label: "Dishwasher",
        image: "dishwasher",
        intro:
          "Gaggenau dishwashers are fully integrated and include leak protection that shuts the machine down if water reaches the base. We find the source of the leak or fault before resetting anything.",
        problems: [
          "Dishwasher not starting because the leak protection is triggered",
          "Water not draining at the end of the cycle",
          "Poor wash results or film on glasses",
          "Door spring or hinge problems on a heavy panel",
          "Dishwasher not drying",
          "Fault code shown at the end of a cycle",
        ],
        approach: [
          "Locate the leak source and dry the base pan",
          "Clean the filters and test the drain pump",
          "Check door springs, hinges and seals",
          "Go over the parts and price before the repair",
        ],
        tip: "Do not keep resetting a dishwasher that shows a leak error. Find the source first, or it will shut down again.",
      },
    ],
  },
  {
    slug: "dacor",
    name: "Dacor",
    image: "range",
    summary:
      "Dacor builds professional-style ranges, wall ovens, cooktops and column refrigerators, many with modern touch controls. We repair Dacor appliances in homes throughout the greater Houston area.",
    services: [
      {
        slug: "range-repair",
        label: "Range",
        image: "range",
        intro:
          "Dacor ranges are available in gas, dual-fuel and induction models, often with large ovens and steam-assist features. We test the cooktop and the oven separately to pinpoint which system has the problem.",
        problems: [
          "Burner clicking but not lighting",
          "Oven not heating or heating unevenly",
          "Steam-assist feature not working",
          "Touch control panel not responding",
          "Oven light or convection fan failure",
          "Gas smell near the range",
        ],
        approach: [
          "Check igniters, burner heads and gas pressure",
          "Test oven elements, igniters and temperature sensors",
          "Check controls, wiring and fans",
          "Explain the diagnosis and cost before starting work",
        ],
        tip: "If you ever smell gas, turn off the range, open windows and call your gas company first. We can repair the range once it is safe.",
      },
      {
        slug: "oven-repair",
        label: "Wall Oven",
        image: "wall-oven",
        intro:
          "Dacor wall ovens include single, double and combination steam models with touch screens. We test real oven temperature and the steam system so baking results are accurate again.",
        problems: [
          "Oven not preheating or overheating",
          "Steam oven water reservoir error",
          "Door lock stuck",
          "Touch screen frozen or blank",
          "Convection fan noisy",
          "Error code during cooking",
        ],
        approach: [
          "Verify temperature during a full heating cycle",
          "Test elements, sensors, door lock and fans",
          "Check the steam pump and reservoir on steam models",
          "Go over the parts needed and the price before work starts",
        ],
        tip: "If the touch screen freezes, turn off the breaker for a minute and restart it. If the problem returns, the control may need service.",
      },
      {
        slug: "cooktop-repair",
        label: "Cooktop",
        image: "rangetop",
        intro:
          "Dacor gas and induction cooktops and rangetops deliver strong heat in a sleek design. Most issues come from ignition, gas flow or the electronics under an induction surface.",
        problems: [
          "Burner not igniting or constant clicking",
          "Weak or uneven flame",
          "Induction zone not heating",
          "Error code on an induction cooktop",
          "Knob or control damage",
          "Cracked glass surface",
        ],
        approach: [
          "Clean and test igniters and burner ports",
          "Check gas valves and flow",
          "Test induction boards, coils and cooling fans",
          "Explain the repair and cost before starting",
        ],
        tip: "Wipe spills from burner caps right after cooking. Dried food and moisture are the most common causes of ignition problems.",
      },
      {
        slug: "refrigerator-repair",
        label: "Refrigerator",
        image: "refrigerator",
        intro:
          "Dacor column and built-in refrigerators use electronic controls and multiple fans. We check each cooling zone and the defrost system to find out why the temperature is off.",
        problems: [
          "Refrigerator not cold enough",
          "Freezer frosting up",
          "Ice maker not working",
          "Water on the floor",
          "Display or control panel problems",
          "Unusual noise from the back or top",
        ],
        approach: [
          "Measure temperatures in each zone",
          "Test fans, defrost heater and sensors",
          "Check the ice maker and water valve",
          "Go over the parts and price before work starts",
        ],
        tip: "Avoid blocking the air vents inside the refrigerator with food. Good airflow keeps temperatures even.",
      },
    ],
  },
  {
    slug: "bosch",
    name: "Bosch",
    image: "dishwasher",
    summary:
      "Bosch is known for quiet, efficient dishwashers, and its premium lines also include wall ovens, induction cooktops and counter-depth refrigerators. We repair Bosch appliances across the greater Houston area.",
    services: [
      {
        slug: "dishwasher-repair",
        label: "Dishwasher",
        image: "dishwasher",
        intro:
          "Bosch dishwashers are quiet, efficient and protected against leaks. When one shows a fault code, will not drain or leaves dishes wet, the cause is usually a clogged filter, a drain pump or water in the base pan.",
        problems: [
          "Leak error and the dishwasher will not run",
          "Water not draining or a drain fault code",
          "Dishes wet at the end of the cycle",
          "Dishwasher not heating water",
          "Display flashing or the cycle not starting",
          "Detergent pod not dissolving",
        ],
        approach: [
          "Check the base pan and find the source of any leak",
          "Clean the filter and test the drain pump",
          "Test the heater, circulation pump and door latch",
          "Explain the diagnosis and cost before starting the repair",
        ],
        tip: "Bosch dishwashers dry better with rinse aid. If dishes stay wet, check the rinse aid level first.",
      },
      {
        slug: "oven-repair",
        label: "Wall Oven",
        image: "wall-oven",
        intro:
          "Bosch wall ovens include single, double, combination and speed ovens. We test real oven temperature, fans and controls so we can repair the actual cause instead of guessing.",
        problems: [
          "Oven not heating or slow to preheat",
          "Temperature not accurate",
          "Convection fan not working",
          "Door lock stuck after self-clean",
          "Display or touch controls not responding",
          "Oven light not working",
        ],
        approach: [
          "Verify temperature during a full heating cycle",
          "Test elements, sensors and the door lock",
          "Check the convection fan and the cooling fan",
          "Go over the parts needed and the price before work starts",
        ],
        tip: "Keep the oven door closed while it preheats. Opening it often makes the oven work harder and can hide a real heating problem.",
      },
      {
        slug: "cooktop-repair",
        label: "Cooktop",
        image: "rangetop",
        intro:
          "Bosch gas and induction cooktops are reliable, but ignition, flame sensors and induction electronics can fail over time. We test each burner or zone to find the fault.",
        problems: [
          "Gas burner not lighting or going out",
          "Induction zone not heating or shutting off",
          "Error code on the cooktop",
          "Touch controls not responding",
          "Cracked or chipped glass",
          "Cooling fan noise under the cooktop",
        ],
        approach: [
          "Test igniters, flame sensors and gas valves",
          "Check induction boards, coils and fans",
          "Inspect controls and wiring",
          "Explain the repair and cost before starting",
        ],
        tip: "Keep the touch controls clean and dry. Water or spills on the controls can lock the cooktop.",
      },
      {
        slug: "refrigerator-repair",
        label: "Refrigerator",
        image: "refrigerator",
        intro:
          "Bosch counter-depth and built-in refrigerators use multi-airflow cooling and electronic controls. We check fans, the defrost system and sealed system performance to restore steady temperatures.",
        problems: [
          "Refrigerator section warm",
          "Freezer not freezing",
          "Ice maker not producing ice",
          "Water leaking inside or under the refrigerator",
          "Frost or ice buildup",
          "Clicking or buzzing noise",
        ],
        approach: [
          "Measure temperatures in each compartment",
          "Check the condenser, fans and defrost system",
          "Test the ice maker and water valve",
          "Go over the parts and price before work starts",
        ],
        tip: "Clean the condenser area at least once a year so the refrigerator does not overheat during Houston summers.",
      },
    ],
  },
  {
    slug: "bertazzoni",
    name: "Bertazzoni",
    image: "range",
    summary:
      "Bertazzoni is an Italian maker of professional-style ranges, rangetops and wall ovens. These appliances have powerful burners and large ovens, and we repair them in homes throughout the greater Houston area.",
    services: [
      {
        slug: "range-repair",
        label: "Range",
        image: "range",
        intro:
          "Bertazzoni ranges are available in gas, dual-fuel and induction models, many with high-output brass burners and one or two ovens. We test the cooktop and each oven so we know exactly which part has failed.",
        problems: [
          "Burner not lighting or the flame goes out when the knob is released",
          "Uneven or yellow flame",
          "Oven not heating or not holding temperature",
          "Convection fan not working",
          "Oven door that will not close evenly",
          "Knobs loose or difficult to turn",
        ],
        approach: [
          "Clean and test burner heads, igniters and flame safety sensors",
          "Check gas flow and burner adjustment",
          "Test oven elements or the gas oven igniter and temperature sensor",
          "Explain the diagnosis and cost before starting work",
        ],
        tip: "Push in the knob and hold it a few seconds after the burner lights. The flame safety sensor needs time to warm up before it stays on.",
      },
      {
        slug: "oven-repair",
        label: "Wall Oven",
        image: "wall-oven",
        intro:
          "Bertazzoni wall ovens include convection and steam models in single and double configurations. We check real temperature, fans and controls so the oven bakes evenly again.",
        problems: [
          "Oven not heating",
          "Temperature too high or too low",
          "Convection fan noise",
          "Door seal or hinge problems",
          "Controls or display not working",
          "Self-clean not starting or the door staying locked",
        ],
        approach: [
          "Verify temperature during a full heating cycle",
          "Test elements, sensors and fans",
          "Inspect the door hinges and gasket",
          "Go over the parts needed and the price before work starts",
        ],
        tip: "Avoid lining the oven floor with foil. It blocks airflow and can damage the bottom element.",
      },
      {
        slug: "cooktop-repair",
        label: "Rangetop",
        image: "rangetop",
        intro:
          "Bertazzoni rangetops and cooktops use powerful gas burners and induction zones. Most problems are ignition, flame safety or gas flow issues, which can usually be repaired in place.",
        problems: [
          "Burner not lighting or constant clicking",
          "Flame going out during cooking",
          "Weak or uneven flame",
          "Induction zone not heating",
          "Knob or valve problems",
          "Griddle or wok burner not working",
        ],
        approach: [
          "Clean burner ports and test igniters",
          "Test the flame safety sensors and gas valves",
          "Check induction electronics and fans",
          "Explain the repair and cost before starting",
        ],
        tip: "Make sure burner caps sit flat and centered. A cap that is off by a little causes uneven flame and lighting problems.",
      },
    ],
  },
  {
    slug: "u-line",
    name: "U-Line",
    image: "ice-maker",
    summary:
      "U-Line makes undercounter ice makers, wine refrigerators and beverage centers for kitchens, bars and outdoor kitchens. These compact units work hard, especially in Houston heat, and we repair them in place.",
    services: [
      {
        slug: "ice-maker-repair",
        label: "Ice Maker",
        image: "ice-maker",
        intro:
          "U-Line undercounter ice makers produce clear or nugget ice and depend on clean water flow, a working drain and good airflow. When production slows or stops, we check all three before replacing any part.",
        problems: [
          "Ice maker not making ice or making very little",
          "Cloudy, small or hollow ice",
          "Water leaking under the unit",
          "Drain pump not working or the bin filling with water",
          "Ice melting in the bin",
          "Loud noise or the unit running constantly",
        ],
        approach: [
          "Check the water supply, inlet valve and filter",
          "Test the drain, drain pump and bin thermostat",
          "Inspect the condenser, fan and refrigeration performance",
          "Explain the diagnosis and cost before starting the repair",
        ],
        tip: "Clean and descale the ice maker on the schedule in your owner's guide. Scale and slime are the most common reasons ice production drops.",
      },
      {
        slug: "wine-cooler-repair",
        label: "Wine Refrigerator",
        image: "wine-cooler",
        intro:
          "U-Line wine refrigerators keep bottles at steady temperatures, often in two separate zones. If one zone drifts or the unit stops cooling, we check fans, sensors and the cooling system before your wine is affected.",
        problems: [
          "Wine refrigerator not cooling",
          "One zone warmer than the setting",
          "Condensation or water inside",
          "Fan noise or vibration",
          "Display or controls not working",
          "Door not sealing",
        ],
        approach: [
          "Measure the temperature in each zone",
          "Test fans, sensors and controls",
          "Check the condenser and refrigeration performance",
          "Go over the parts needed and the price before work starts",
        ],
        tip: "Leave space for airflow at the front grille. Undercounter units breathe through the front, and blocking it causes overheating.",
      },
      {
        slug: "undercounter-refrigerator-repair",
        label: "Undercounter Refrigerator",
        image: "refrigerator",
        intro:
          "U-Line undercounter refrigerators, refrigerator drawers and beverage centers are common in kitchen islands, bars and outdoor kitchens. Heat, dust and heavy use can wear out fans and controls over time.",
        problems: [
          "Beverages not cold enough",
          "Unit running all the time",
          "Ice building up inside",
          "Drawers not closing or sealing",
          "Water leaking on the floor",
          "Outdoor unit struggling in summer heat",
        ],
        approach: [
          "Check temperatures and airflow",
          "Clean the condenser and test the fans",
          "Inspect door and drawer seals",
          "Explain the repair and cost before starting",
        ],
        tip: "Clean the condenser on outdoor units a few times a year. Pollen and dust in Houston clog them faster than indoor units.",
      },
    ],
  },
  {
    slug: "scotsman",
    name: "Scotsman",
    image: "ice-maker",
    summary:
      "Scotsman ice machines range from residential undercounter nugget and gourmet ice makers to commercial machines used in restaurants, bars and offices. We repair both in homes and businesses across the greater Houston area.",
    services: [
      {
        slug: "ice-maker-repair",
        label: "Ice Maker",
        image: "ice-maker",
        intro:
          "Scotsman residential ice makers make nugget or gourmet cube ice and are often installed under the counter. Most problems come from water supply, drainage, scale or airflow, and we test each one to find the real cause.",
        problems: [
          "No ice or very slow ice production",
          "Ice soft, cloudy or in small pieces",
          "Water leaking or the bin not draining",
          "Ice maker making grinding or squealing noise",
          "Unit stopped with a light or alert showing",
          "Bad taste or odor in the ice",
        ],
        approach: [
          "Check water supply, filter and inlet valve",
          "Test the drain or drain pump and bin sensor",
          "Inspect the auger and motor on nugget machines",
          "Explain the diagnosis and cost before starting the repair",
        ],
        tip: "Change the water filter and run the cleaning cycle regularly. Hard water in the Houston area builds scale quickly inside ice makers.",
      },
      {
        slug: "commercial-ice-machine-repair",
        label: "Commercial Ice Machine",
        image: "ice-maker",
        intro:
          "Scotsman commercial ice machines keep restaurants, bars and offices running. When ice production stops, we work quickly to find the cause, whether it is water flow, scale, the condenser or the refrigeration system.",
        problems: [
          "Ice machine not making ice",
          "Low production during busy hours",
          "Ice not releasing from the evaporator",
          "Water leaking from the machine or bin",
          "Machine shutting off on a safety limit",
          "Condenser dirty or unit overheating",
        ],
        approach: [
          "Check water supply, filters and the water distribution system",
          "Test the harvest cycle, sensors and controls",
          "Clean and inspect the condenser and fan",
          "Go over the parts needed and the price before work starts",
        ],
        tip: "Schedule regular cleaning and sanitizing. A clean machine makes more ice, uses less energy and helps you stay ready for health inspections.",
      },
    ],
  },
];
