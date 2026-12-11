(() => {
  const source = (label, url) => ({ label, url });
  const rule = (section) => source(`14 CFR § 107.${section}`, `https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/section-107.${section}`);
  const aim = (label, section) => source(label, `https://www.faa.gov/air_traffic/publications/aim_html/${section}.html`);
  const charts = source('FAA Aeronautical Chart Users’ Guide', 'https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/aero_guide/');
  const airspace = aim('FAA AIM, controlled airspace', 'chap3_section_2');
  const special = aim('FAA AIM, special use airspace', 'chap3_section_4');
  const other = aim('FAA AIM, other airspace areas', 'chap3_section_5');
  const wake = aim('FAA AIM, wake turbulence', 'chap7_section_4');
  const traffic = aim('FAA AIM, airport operations', 'chap4_section_3');
  const radio = aim('FAA AIM, services and traffic advisory frequencies', 'chap4_section_1');
  const phraseology = aim('FAA AIM, radio phraseology and phonetic alphabet', 'chap4_section_2');
  const signs = aim('FAA AIM, airport markings and signs', 'chap2_section_3');
  const lights = aim('FAA AIM, airport lighting', 'chap2_section_1');
  const launch = source('FAA Part 107 airspace authorizations', 'https://www.faa.gov/uas/commercial_operators/part_107_airspace_authorizations');
  const laanc = source('FAA LAANC', 'https://www.faa.gov/uas/getting_started/laanc');
  const chartSupplement = source('FAA Chart Supplement', 'https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/dafd/');
  const testingSupplement = source('FAA test supplement FAA-CT-8080-2H', 'https://www.faa.gov/training_testing/testing/supplements');
  const november = source('November 2026 FAA testing advisory, page 6', 'https://www.faa.gov/training_testing/testing/November_2026_Special_Edition_ATCA.pdf#page=6');
  const september = source('FAA embedded chart examples, pages 9–10', 'https://www.faa.gov/training_testing/testing/September_2026_Special_Edition.pdf#page=9');
  const figure = (label, url, image, alt) => ({ label, url, image, alt });
  const millville = figure('FAA advisory, Millville chart', 'https://www.faa.gov/training_testing/testing/September_2026_Special_Edition.pdf#page=9', './faa-millville.webp', 'FAA Washington sectional training excerpt centered on Millville Municipal Airport, with the MIV data block below and left of the airport symbol.');
  const canyon = figure('FAA advisory, Grand Canyon chart', 'https://www.faa.gov/training_testing/testing/September_2026_Special_Edition.pdf#page=10', './faa-grand-canyon.webp', 'FAA Las Vegas sectional training excerpt centered on Grand Canyon National Park Airport, with the GCN data block to the right of the airport symbol.');
  const figure20 = figure('FAA-CT-8080-2H Figure 20 (168 MB PDF)', 'https://www.faa.gov/sites/faa.gov/files/training_testing/testing/supplements/sport_rec_private_akts.pdf#page=53', './faa-figure-20.webp', 'FAA Norfolk training chart. Norfolk International is above center and several special use airspace areas are marked offshore to its east.');
  const figure26 = figure('FAA-CT-8080-2H Figure 26 (168 MB PDF)', 'https://www.faa.gov/sites/faa.gov/files/training_testing/testing/supplements/sport_rec_private_akts.pdf#page=59', './faa-figure-26.webp', 'FAA training chart with numbered locations near Cooperstown and Jamestown Regional in North Dakota. Cooperstown is on the right near marker 2 and Jamestown is below center near marker 4.');
  const notams = source('FAA NOTAM search', 'https://notams.aim.faa.gov/notamSearch/');
  const tfrs = source('FAA Temporary Flight Restrictions', 'https://tfr.faa.gov/');
  const weather = source('FAA Aviation Weather Handbook, FAA-H-8083-28B', 'https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/faa-h-8083-28b-aviation-weather-handbook');
  const awc = source('NOAA Aviation Weather Center', 'https://aviationweather.gov/');
  const ac107 = source('FAA AC 107-2A', 'https://www.faa.gov/regulations_policies/advisory_circulars/index.cfm/go/document.current/documentNumber/107-2A');
  const handbook = source('FAA Pilot’s Handbook of Aeronautical Knowledge', 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak');
  const airports = source('FAA Flying Near Airports', 'https://www.faa.gov/uas/getting_started/where_can_i_fly/airspace_restrictions/flying_near_airports');

  const lessons = [
    {
      id: 'airspace',
      title: 'Airspace and sectional charts',
      summary: 'Read the airspace at your actual flight altitude, interpret the chart legend, and identify the approvals and restrictions that apply.',
      sections: [
        { title: 'Know where the flight sits in the National Airspace System', body: `
          <p>The National Airspace System (NAS) includes airspace, airports, navigation facilities, and air traffic services. Air traffic control (ATC) manages traffic and provides services appropriate to each class. Under § 107.41, obtain prior ATC authorization for Class B, C, D, and the Class E surface area designated for an airport. Class G is uncontrolled, with Part 107 and any applicable restrictions still in effect.</p>
          <ul>
            <li><strong>Class A</strong> generally begins at 18,000 feet MSL and extends through flight level 600. It is well above typical small drone operations.</li>
            <li><strong>Class B</strong> surrounds the busiest airports. Solid blue boundaries show shelves with individually charted floors and ceilings. A shelf can overlie airspace of another class.</li>
            <li><strong>Class C</strong> commonly has a 5 NM core from the surface and a 10 NM shelf from 1,200 feet above airport elevation to 4,000 feet above airport elevation. Solid magenta lines show the actual boundaries. Read the printed altitudes in feet MSL.</li>
            <li><strong>Class D</strong> usually surrounds a towered airport and extends about 2,500 feet above airport elevation. Look for a dashed blue boundary and a boxed ceiling in hundreds of feet MSL. Check the Chart Supplement for published airspace status when a part-time tower closes.</li>
            <li><strong>Class E</strong> may begin at the surface or higher. A dashed magenta line indicates Class E to the surface. Verify that it is the designated airport surface area for § 107.41. A fuzzy magenta boundary generally marks a 700-foot AGL Class E floor on the shaded side. Class E commonly begins at 1,200 feet AGL outside that area unless another floor or class applies. Use the legend for blue vignettes and other exceptions.</li>
          </ul>` },
        { title: 'Translate chart numbers before deciding', body: `
          <p><strong>AGL</strong> is height above ground level. <strong>MSL</strong> is altitude above mean sea level. Add terrain elevation in feet MSL to planned height AGL to compare with a shelf. At terrain elevation 850 feet MSL, a 300-foot AGL flight is at 1,150 feet MSL. A shelf labeled <code>40/15</code> extends from 1,500 to 4,000 feet MSL, so this flight is beneath that shelf. Identify the airspace below it.</p>
          <p>An obstacle label of <code>1750 (320)</code> means the top is 1,750 feet MSL and the obstacle is 320 feet AGL. The terrain at the base is about 1,430 feet MSL. Allow for guy wires that can extend well away from the tower. Large Maximum Elevation Figures (MEFs) are given in hundreds of feet MSL for a chart quadrangle. A large 4 and small 7 means 4,700 feet MSL. The MEF helps assess terrain and obstacles in the whole quadrangle.</p>
          <p>Use the printed scale or latitude ticks for distance. One minute of latitude is approximately one nautical mile. Longitude ticks converge toward the poles. For a resized test figure, use its own scale. Coordinates conventionally put latitude first (N/S), then longitude (E/W). A chart’s effective date matters for operational use.</p>` },
        { title: 'Recognize restrictions and traffic hazards', body: `
          <ul>
            <li><strong>Prohibited areas (P-)</strong> bar flight as published. <strong>Restricted areas (R-)</strong> have limits on entry and may contain invisible hazards such as live firing. Confirm altitude, active times, and applicable permission with the controlling or using agency before operating. A <strong>warning area (W-)</strong> warns of potentially hazardous activity over domestic or international waters.</li>
            <li><strong>Military Operations Areas (MOAs)</strong> separate certain military training from IFR traffic and alert other pilots. Check activity, vertical limits, and overlapping restrictions. <strong>Alert areas (A-)</strong> signal high training volume or unusual activity. <strong>Controlled firing areas</strong> are generally uncharted because activity is suspended when a nonparticipating aircraft approaches.</li>
            <li><strong>Military Training Routes (MTRs)</strong> use an IR or VR prefix. Four digits mean no segment above 1,500 feet AGL. Three digits mean at least one segment above 1,500 feet AGL. Routes can be wider than the charted line. Check the route, schedule, width, and altitude with Flight Service when relevant.</li>
            <li><strong>Temporary Flight Restrictions (TFRs)</strong> can protect incident response, VIP travel, events, and other operations. Check the published notice for boundaries, time in UTC, altitude, and exceptions. Review current NOTAMs for temporary hazards and changes such as runway or tower status.</li>
            <li><strong>Other charted areas</strong> include military or civilian parachute jumping areas, visual corridors and flyways, and Terminal Radar Service Areas (TRSAs). Check Chart Supplement details and applicable underlying airspace. In a National Security Area (NSA), pilots are requested to avoid flight and a restriction may be in effect by separate notice. Special Flight Rules Areas and the Washington, DC FRZ have distinct requirements.</li>
          </ul>` },
        { title: 'Plan the approval and read unfamiliar charts', body: `
          <p>Use an FAA-approved LAANC service or FAA DroneZone as appropriate. UAS Facility Map grid values are altitudes AGL that inform processing. An actual authorization states where and when you can fly and at what altitude. Further coordination can be available to Part 107 pilots above a grid value, including certain zero grids. Check whether the flight needs both authorization and a waiver and use the FAA workflow for that combination.</p>
          <p>Start chart questions by finding the requested airport or point. Trace the boundary around it and find the correct shelf. Check the legend, units, and the altitude you actually plan to fly. For an airport question, find the correct data block before choosing a nearby number. Since October 26, 2026, the UAG exam can show on-screen images from charts outside FAA-CT-8080-2H. Work through the FAA advisory examples and the supplement legend so you can read an unfamiliar excerpt.</p>
          <figure><img src="./faa-millville.webp" loading="lazy" alt="FAA sectional training excerpt with the MIV data block below and left of the Millville airport symbol"><figcaption>Practice excerpt from the <a href="https://www.faa.gov/training_testing/testing/September_2026_Special_Edition.pdf#page=9" target="_blank" rel="noopener noreferrer">FAA September 2026 advisory</a></figcaption></figure>
          <p>Find the MIV airport data block and follow its dashed magenta boundary. Read <code>85 *L 60 123.0</code> as field elevation 85 feet MSL, lighting with limitations, a longest runway about 6,000 feet long, and 123.0 MHz as CTAF (marked with a circled C).</p>
          <p>For field planning, cross-check current sectionals, a current FAA-approved airspace planning source, the Chart Supplement, and current NOTAMs and TFRs. Flight Service can help retrieve established notices. Scout wires and guy lines, poorly lit structures, and downwind turbulence from smoke stacks or cooling towers. Give balloons clearance from below because of suspended equipment. Avoid active emergency operations and leave emergency airborne inspections to aircraft already involved in the response. Precipitation static can interfere with radio reception. Avoid laser illumination of aircraft and promptly report any observed illumination to the appropriate authorities.</p>` },
      ],
      takeaways: ['B/C/D and the designated airport surface area of Class E require prior ATC authorization.', 'Convert to a common altitude reference before judging whether the flight enters a shelf.', 'Read the sectional and the current notices before deciding where or when to fly.'],
      sources: [rule(41), rule(45), charts, airspace, special, other, testingSupplement, november, september, launch, laanc, notams, tfrs],
    },
    {
      id: 'weather',
      title: 'Weather and flight performance',
      summary: 'Decode aviation weather reports, recognize local hazards, and choose whether conditions allow a safe flight.',
      sections: [
        { title: 'Build a weather picture for your exact site', body: `
          <p>Use the NOAA Aviation Weather Center, Flight Service, or other authoritative aviation briefings. Check a nearby METAR and TAF, observed and forecast winds, radar and satellite trends, and relevant advisories. A <strong>SPECI</strong> is an unscheduled airport observation issued after certain significant changes. <strong>ASOS</strong> and <strong>AWOS</strong> are automated observations. Station readings can differ from the wind, cloud, or visibility conditions in your operating area.</p>
          <p>Radar is useful for the location and motion of precipitation. Check its timestamp and loop, and include observations and forecasts from other sources. A <strong>PIREP</strong> is a pilot report describing actual conditions at its stated time, location and altitude. Graphical Forecasts for Aviation can show ceiling, visibility, precipitation and winds. Surface analysis shows observed fronts and pressure patterns. Prognostic charts show forecast conditions. SIGMETs, Convective SIGMETs and Graphical AIRMETs describe hazards on broader scales.</p>` },
        { title: 'Decode a METAR observation', body: `
          <p><code>KFEX 181753Z 23012G20KT 4SM -RA BR BKN012 OVC030 10/08 A2992</code></p>
          <p>This training example reports a station observation on the 18th at 17:53 UTC. Wind is from 230° true at 12 knots, gusting to 20. Visibility is 4 statute miles. Light rain and mist are present. Clouds are broken at 1,200 feet AGL and overcast at 3,000 feet AGL. Temperature is 10°C, dew point 8°C, and the altimeter setting is 29.92 inHg.</p>
          <p><code>FEW</code> and <code>SCT</code> indicate partial coverage. The lowest <code>BKN</code>, <code>OVC</code>, or <code>VV</code> layer defines the ceiling. Read cloud numbers in hundreds of feet AGL. <code>VV003</code> means vertical visibility 300 feet into an obscuration. <code>FG</code> is fog, <code>BR</code> is mist, <code>HZ</code> is haze, <code>TS</code> is thunderstorm, <code>FZRA</code> is freezing rain, and <code>M02</code> means minus 2°C. <code>P6SM</code> means greater than six statute miles. <code>VRB04KT</code> is variable at four knots and <code>00000KT</code> is calm.</p>` },
        { title: 'Decode a TAF forecast', body: `
          <p><code>TAF KFEX 181720Z 1818/1918 25008KT P6SM SCT035 FM182200 29014G24KT P6SM BKN025 TEMPO 1822/1902 3SM -SHRA OVC015</code></p>
          <p>The forecast was issued on the 18th at 17:20 UTC, and is valid 18:00 UTC on the 18th through 18:00 UTC on the 19th. At 22:00 UTC on the 18th, a new prevailing group starts with wind from 290° true at 14 knots, gusting to 24, and a broken ceiling of 2,500 feet AGL. Between 22:00 on the 18th and 02:00 on the 19th, temporary periods of 3 SM, light rain showers and a 1,500-foot overcast are expected. Read the date and time together across midnight.</p>
          <p><code>FM</code> means from the stated date and time. <code>TEMPO</code> indicates temporary fluctuations. <code>PROB30</code> indicates a 30% chance of the stated conditions in the forecast period. <code>AMD</code> identifies a forecast amendment. Terminal forecasts describe conditions near the airport. Verify the actual flight conditions locally.</p>` },
        { title: 'Apply the Part 107 weather minima', body: `
          <p>Under § 107.51, flight visibility observed from the control station is at least <strong>3 statute miles</strong>. The aircraft must stay at least <strong>500 feet below</strong> and <strong>2,000 feet horizontally from clouds</strong>. The cloud distances concern actual clouds, including scattered clouds that do not define a ceiling. A flight at 250 feet AGL beneath a 700-foot AGL cloud base leaves only 450 feet of vertical separation. A legal visibility value also leaves the pilot responsible for maintaining visual line of sight.</p>` },
        { title: 'Anticipate performance and visibility changes', body: `
          <ul>
            <li><strong>Density altitude</strong> is pressure altitude corrected for nonstandard temperature. Hotter temperatures, a higher site elevation, lower station pressure and higher humidity tend to make air less dense. Thin air can reduce propeller thrust and hover/climb margin. A payload or gusty conditions can further reduce available margin.</li>
            <li><strong>Wind</strong> is reported from the named direction. Measure local gusts and check the return leg. A strong headwind reduces groundspeed and can consume the energy reserve before the drone reaches home. A building, tree line or ridge can create eddies, mechanical turbulence or rotor downwind. Wind shear is a sharp change of speed or direction over a short distance.</li>
            <li><strong>Stability and fronts.</strong> Stable air resists vertical motion and often has layered clouds, steadier precipitation and poorer visibility. Unstable air promotes convection, cumulus, turbulence and showery precipitation. Cold fronts can bring squalls, gusts and quick changes. Warm fronts often bring layered clouds and widespread steady precipitation. An inversion can trap haze near the surface.</li>
            <li><strong>Thunderstorms</strong> need moisture, unstable air and lift. Cumulus growth has dominant updrafts, a mature storm has rising and sinking air and precipitation, and the dissipating stage has dominant downdrafts. Microbursts create intense downdrafts and dangerous outflow shear. Outflow, lightning and hail can reach outside the visible rain shaft. Tornado risk and severe weather advisories are reasons to suspend operations.</li>
            <li><strong>Fog and icing.</strong> Small temperature–dew point spreads signal easier saturation if air cools. Radiation fog favors clear skies and light winds after evening surface cooling. Advection fog happens when moist air moves over a colder surface. Upslope fog forms as moist air rises over terrain. Supercooled droplets can freeze on rotors and reduce lift. Cold also reduces battery performance. Follow manufacturer weather, temperature and wind limits.</li>
          </ul>` },
      ],
      takeaways: ['METAR observes. TAF forecasts. A PIREP describes conditions encountered by a pilot.', 'Read wind in knots, visibility in statute miles, cloud bases in hundreds of feet AGL, and times in UTC.', 'Use 3 SM visibility, 500 feet below clouds and 2,000 feet horizontal clearance as regulatory minimums.'],
      sources: [rule(51), weather, awc, handbook],
    },
    {
      id: 'airport',
      title: 'Airport operations and radio',
      summary: 'Anticipate runway traffic, identify airport markings and radio calls, and keep the drone clear of crewed aircraft.',
      sections: [
        { title: 'Identify the airport and active traffic', body: `
          <p>Blue airport symbols on sectionals indicate a control tower. Magenta denotes an airport without a tower. Look up hours, runways, frequencies, pattern information and remarks in the current Chart Supplement. Part-time towers can close and airspace can revert to a published class. Heliports and seaplane bases may have traffic paths that differ from a runway pattern. Class G does not remove the duty to yield or the rule against interfering with airport, heliport or seaplane base traffic.</p>
          <p>Runway numbers generally represent magnetic headings rounded to the nearest 10 degrees with the last zero omitted. Aircraft land eastbound on runway 09, and westbound on its reciprocal runway 27. <code>RP 27</code> means right pattern for runway 27. Standard pattern turns are left unless otherwise published or directed. Pattern legs include departure (upwind), crosswind, downwind, base and final. Downwind parallels the runway opposite the landing direction. Final aligns with the runway for landing. Expect low aircraft beyond both runway ends, including go-arounds. A windsock indicates where the wind comes from, and a segmented circle can display local pattern or landing indicators.</p>` },
        { title: 'Know what each radio frequency tells you', body: `
          <p><strong>CTAF</strong> is the Common Traffic Advisory Frequency used when a tower is absent or closed. The circled C in the airport data block identifies the frequency. It can be a tower, UNICOM, MULTICOM or FSS frequency. Crewed pilots announce airport, call sign, position and intentions. Monitoring CTAF helps awareness. Maintain your own visual scan and follow applicable requirements for any transmission. <strong>UNICOM</strong> is a nongovernment advisory station that can provide local airport information. <strong>ATIS</strong> is an airport information broadcast with weather and operation details, generally identified by a letter. <strong>AWOS/ASOS</strong> reports weather observations.</p>
          <p>For radio spelling use the phonetic alphabet: Alfa, Bravo, Charlie, Delta, Echo, Foxtrot, Golf, Hotel, India, Juliett, Kilo, Lima, Mike, November, Oscar, Papa, Quebec, Romeo, Sierra, Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu. A U.S. aircraft registration begins with N (November). Aircraft may use type plus registration or an assigned call sign. “Two thousand five hundred” is 2,500 feet, “heading zero niner zero” is 090°, and “one eight zero zero Zulu” is 18:00 UTC. Listen for the named runway, position, direction and intent before interpreting the call.</p>` },
        { title: 'Recognize airport markings, lighting and security', body: `
          <p>Runway pavement markings are white. Taxiway markings are yellow. A red sign with white runway numbers is a mandatory instruction such as a runway holding position. The holding position marking has two solid and two dashed yellow lines. Stop on the solid side before entering the runway on the ground. Black signs with yellow inscriptions identify a location. Yellow signs with black letters and arrows give directions.</p>
          <p>Runway edge lights are generally white, runway threshold lights show green toward arriving aircraft and runway end lights show red toward the runway. Taxiway edge lights are blue and centerline lights are green. Civil land airport beacons typically alternate green and white. Seaplane base beacons typically alternate yellow and white. The Chart Supplement lists airport lighting details. A Security Identification Display Area (SIDA) has controlled ground access with identification and escort rules. Coordinate with airport management for on-airport access.</p>` },
        { title: 'Keep clear of wake, aircraft and wildlife', body: `
          <p>Under § 107.37 give way to other aircraft, airborne vehicles, and launch and reentry vehicles. Avoid passing above, below or ahead unless well clear. If a low aircraft could conflict, descend to a safe landing area or move clear early. Wake vortices typically sink and drift with the wind, persisting after aircraft pass. Heavy, clean and slow airplanes tend to produce strong vortices. Helicopters create powerful rotor wash and outwash, including low to the ground. Avoid these flight paths and allow time for wake to dissipate.</p>
          <p>Check wildlife conditions when planning, especially flocks, water, habitat, and landfill areas. Give birds room and land if birds threaten safe operation. For strikes, follow any applicable reporting obligations and use the FAA wildlife strike reporting system where appropriate.</p>` },
        { title: 'Prepare for limited night vision', body: `
          <p>Rods help in dim light and sit mostly away from the center of vision. Scan slightly off center with short, deliberate looks. Allow roughly 30 minutes for substantial dark adaptation. Bright lights can quickly reduce night sensitivity, so dim displays and protect your eyes from glare. A stationary light can appear to move when stared at (autokinesis). Recheck orientation against fixed references.</p>
          <p>Scout the area by day for wires, unlit terrain and obstacles. Crewed aircraft position lights normally show red on the left, green on the right and white to the rear. Under § 107.29, night flights require appropriate updated training or testing and anti-collision lighting visible for at least 3 statute miles with an adequate flash rate. The lighting requirement also applies during civil twilight. When safety warrants, the remote pilot may dim the light and must keep it on. Keep enough visual information to determine drone position, altitude, attitude and direction.</p>` },
      ],
      takeaways: ['Find the circled C or the published CTAF entry. Check tower hours and nearby traffic.', 'Read pattern direction and runway number together. Stay clear of approach, departure and go-around paths.', 'At night, scan slightly off center and identify unlit hazards before flying.'],
      sources: [rule(29), rule(37), rule(43), charts, chartSupplement, airports, radio, phraseology, traffic, lights, signs, wake, ac107, handbook],
    },
  ];

  const question = (topic, prompt, choices, answer, explanation, reference, figure) => ({
    topic, prompt, choices, answer, explanation, source: reference, ...(figure ? { figure } : {}),
  });
  const a = (...args) => question('airspace', ...args);
  const w = (...args) => question('weather', ...args);
  const p = (...args) => question('airport', ...args);
  const questions = [
    a('Open the FAA Grand Canyon excerpt. The GCN tower is operating and a survey would stay at 120 feet AGL near the airport inside the dashed blue boundary. What airspace and approval apply?',
      ['Class D and prior ATC authorization', 'Class G and no prior ATC authorization', 'Class B and only landowner approval'], 0,
      'The dashed blue boundary marks a Class D surface area while the tower is operating. § 107.41 requires prior ATC authorization even at 120 feet AGL.', rule(41), canyon),
    a('A shelf labeled 100/30 is directly above terrain at 2,850 feet MSL. At 225 feet AGL, what is true about the drone?',
      ['It remains 75 feet below the shelf floor.', 'It is 75 feet inside the shelf, measured above the floor.', 'It is 2,775 feet below the shelf floor.'], 1,
      'The shelf floor is 3,000 feet MSL. Add 225 to 2,850 to get 3,075 feet MSL, or 75 feet above the floor.', charts),
    a('On the shaded side of a fuzzy magenta line, what is the commonly depicted Class E floor?',
      ['The surface', '1,200 feet MSL', '700 feet AGL'], 2,
      'A fuzzy magenta vignette depicts a transition area where Class E starts at 700 feet above the surface.', charts),
    a('A launch site sits just beneath a 700-foot AGL Class E floor. Airspace below it is Class G, and no other restriction applies. Does § 107.41 require airspace authorization for a flight at 250 feet AGL?',
      ['Yes, because Class E lies directly overhead.', 'No, because the entire flight is within Class G.', 'Yes, unless the drone weighs less than 0.55 lb.'], 1,
      'At 250 feet AGL the drone stays below Class E and within Class G. Part 107 operating rules still apply.', rule(41)),
    a('Open FAA Figure 20. What is the Class C floor in the Norfolk International core labeled 40/SFC?',
      ['The surface', '400 feet AGL', '4,000 feet MSL'], 0,
      'Within the solid magenta Norfolk core, SFC is the floor. The 40 is the ceiling in hundreds of feet MSL, or 4,000 feet MSL.', charts, figure20),
    a('A tower obstacle is labeled 2360 (510). About what is the terrain elevation at its base?',
      ['510 feet MSL', '2,870 feet MSL', '1,850 feet MSL'], 2,
      'The top is 2,360 feet MSL and the structure is 510 feet AGL. The difference, 1,850 feet, is the approximate base elevation MSL.', charts),
    a('A Maximum Elevation Figure is printed as a large 7 next to a small 3. How should you read it?',
      ['7,300 feet AGL', '7,300 feet MSL', '730 feet MSL'], 1,
      'The MEF for the quadrangle is given in hundreds of feet MSL. The displayed 73 means 7,300 feet MSL.', charts),
    a('A sectional tests your knowledge of distance on an image resized for a phone screen. Which tool gives the most reliable distance on the excerpt?',
      ['The matching printed scale bar on the same image', 'The size of the airport symbol', 'A ruler held to the screen with the full-size chart’s inches-to-miles ratio'], 0,
      'The chart’s own scale bar resizes with the image. The dimensions of a phone screen do not preserve the full-size chart scale.', charts),
    a('You need to compare two points on the same meridian. What ground distance is approximately equal to one minute of latitude?',
      ['One statute mile', 'One kilometer', 'One nautical mile'], 2,
      'One minute of latitude is approximately one nautical mile. Degrees of longitude do not represent a constant distance at all latitudes.', handbook),
    a('An obstacle note says U/C and shows an elevation without a parenthetical height. What does U/C indicate?',
      ['Uncontrolled airspace below the obstacle', 'The obstacle is under construction.', 'An uncharted airport is nearby.'], 1,
      'U/C indicates that the obstruction is under construction. Refer to the legend and treat any unavailable height data conservatively.', charts),
    a('During planning you see R- on the chart with hours listed as “by NOTAM.” What is the next step?',
      ['Check the NOTAM and the controlling or using agency for activity, vertical limits and entry requirements.', 'Proceed whenever the takeoff location is below 400 feet AGL.', 'Treat the label as a warning area with no restrictions and launch.'], 0,
      'An R- area can have hazardous activity and restrictions. Its status and vertical dimensions determine whether the proposed operation is affected.', special),
    a('Which statement describes a Military Operations Area?',
      ['All civilian aircraft are always prohibited from entering.', 'It is one of the temporary areas established only for VIP travel.', 'It separates certain military activities from IFR traffic and alerts other pilots to those activities.'], 2,
      'A MOA can be active with fast or maneuvering aircraft. Check activity and altitude, then evaluate local operating conditions and other restrictions.', special),
    a('Why are controlled firing areas generally absent from VFR sectional charts?',
      ['Their upper limit is always above FL 600.', 'The hazardous activity is suspended when a nonparticipating aircraft approaches.', 'They are displayed only with the P- prefix.'], 1,
      'The contingency for an approaching nonparticipating aircraft is why controlled firing areas are generally not depicted.', special),
    a('Open FAA Figure 20. What does the W- prefix on W-50B east of Virginia Beach represent?',
      ['A warning area where potentially hazardous activity may occur', 'Class E with a floor shown in hundreds of feet', 'A designated VFR weather reporting point'], 0,
      'A warning area alerts pilots to potentially hazardous activity and can lie over domestic or international waters. Figure 20 labels W-50B offshore.', special, figure20),
    a('A proposed flight is near VR1207. What does its four-digit number indicate?',
      ['The route is exactly 1,207 feet MSL.', 'At least one segment is above 1,500 feet AGL.', 'No route segment is above 1,500 feet AGL.'], 2,
      'A four-digit Military Training Route has no segment above 1,500 feet AGL. The route can include fast, low aircraft.', other),
    a('A chart shows IR226. What does the three-digit number tell you about its vertical profile?',
      ['It has at least one segment above 1,500 feet AGL.', 'Every segment stays at or below 1,500 feet AGL.', 'It sets the route’s exact floor at 226 feet AGL.'], 0,
      'A three-digit MTR has one or more segments above 1,500 feet AGL. The numbering leaves room for segments at lower altitudes.', other),
    a('You have airspace authorization for Saturday. On Saturday a wildfire TFR covers the site and does not permit your flight. What should you do?',
      ['Fly only along the perimeter of the incident within the TFR.', 'Keep the aircraft grounded for the restricted operation.', 'Fly within the approval’s altitude because it predates the TFR.'], 1,
      'A later TFR can restrict a previously authorized operation. Read its published limits and exceptions before flight.', rule(47)),
    a('A UAS Facility Map shows 100 feet at your location. Your approved LAANC authorization specifies 70 feet AGL. What ceiling applies to that authorization?',
      ['400 feet AGL', '100 feet AGL', '70 feet AGL'], 2,
      'Use the ceiling in the issued authorization. The facility map grid is an input to the FAA approval process.', launch),
    a('Your planned 150-foot AGL flight is in a 100-foot LAANC grid at a participating airport. Which path could allow it under Part 107?',
      ['Request further coordination through a supported LAANC service and wait for approval.', 'Round the altitude down to 100 feet on the application and fly at 150 feet.', 'Fly at 150 feet if you briefly call the tower beforehand.'], 0,
      'Part 107 pilots may request further coordination above the grid altitude, within program limits. Fly after approval and within its terms.', laanc),
    a('What should you check to see whether a part-time tower closes during your proposed operation and what the published airspace then becomes?',
      ['The takeoff site’s land-use map', 'The airport’s Chart Supplement entry and any relevant NOTAMs', 'Only the color of the airport symbol on a sectional'], 1,
      'The Chart Supplement publishes details such as tower hours and reversion of airspace when applicable. Relevant NOTAMs can modify those details.', chartSupplement),
    a('A non-towered airport is three miles away. Your proposed operation is wholly in Class G with no other applicable airspace restriction. Which planning decision fits Part 107?',
      ['Request Class D authorization solely because of the distance.', 'Conclude airport traffic has priority only within the property boundary.', 'Plan to avoid the traffic pattern and yield. Proximity alone does not trigger § 107.41.'], 2,
      'The authorization test is the airspace used, while § 107.43 applies to potential interference with airport, heliport and seaplane base operations.', airports),
    a('A chart identifies a parachute jumping area near the site. Which reference helps you determine published jump activity and procedures?',
      ['The FAA Chart Supplement', 'The METAR remarks section alone', 'The aircraft registration database'], 0,
      'The Chart Supplement publishes parachute jumping area information. Check current notices and stay clear of operations.', chartSupplement),
    a('A paved road running under a 100-foot drone route is crossed by transmission lines. What should you do before approving the route?',
      ['Assume the lines are visible in the camera feed at any time of day.', 'Locate the wires from a ground survey and build separation or change the route.', 'Use only the nearby airport’s elevation to estimate the wires’ position.'], 1,
      'Wires and guy wires are hard to see in flight and can extend away from mapped structures. A ground survey identifies usable separation.', ac107),
    a('Open the FAA Millville excerpt. What does the leading 85 in the MIV data line indicate in this dated training image?',
      ['The maximum authorized drone height AGL', 'The longest runway length in hundreds of feet', 'The field elevation in feet MSL'], 2,
      'In the airport block, the leading number gives field elevation. The sample chart prints 85 feet MSL, which is separate from altitude limits for drone operations.', charts, millville),
    a('Open FAA Figure 26. What is Cooperstown Airport’s listed field elevation in this dated training figure?',
      ['1,424 feet MSL', '1,424 feet AGL', '1,500 feet MSL'], 0,
      'Find Cooperstown (S32) near the right side and read 1424 in its data block. Airport field elevations are given in feet MSL. The 1500 belongs to Jamestown Regional.', charts, figure26),
    a('Open FAA Figure 26. How should you use the “1727 UC” obstacle annotation southeast of the Jamestown Regional airport symbol?',
      ['Treat the structure as 1,727 feet above the ground.', 'Read the number as an elevation in feet MSL and UC as under construction, then confirm current details before planning a real flight.', 'Use it as the maximum airspace ceiling around the airport.'], 1,
      'The annotation marks an obstruction under construction with a charted top elevation of 1,727 feet MSL. The historical test figure is for study.', charts, figure26),

    w('The control station has 2½ statute miles flight visibility. The drone will remain within 300 feet of the pilot. Which decision follows § 107.51?',
      ['Fly if the pilot can see the aircraft throughout.', 'Fly if a visual observer is present.', 'Postpone until flight visibility is at least 3 statute miles, absent an applicable waiver.'], 2,
      'Flight visibility is measured from the control station. Visual line of sight and the visibility minimum are independent requirements.', rule(51)),
    w('The cloud base directly over your site is at 950 feet AGL. At what highest altitude would the drone meet the 500-foot below-cloud requirement?',
      ['450 feet AGL', '500 feet AGL', '550 feet AGL'], 0,
      '950 minus 500 is 450 feet AGL. The question asks about cloud separation. The ordinary 400-foot AGL limit and other constraints can require a lower altitude.', rule(51)),
    w('A scattered cloud at your altitude is 1,700 feet horizontally away. What is the horizontal clearance decision?',
      ['It is adequate because scattered clouds do not form a ceiling.', 'Increase separation to at least 2,000 feet.', 'It is adequate because the drone is at least 500 feet AGL.'], 1,
      'The horizontal rule applies to actual clouds, even without a reported ceiling. At 1,700 feet you are 300 feet short.', rule(51)),
    w('Decode the wind in “METAR KXYZ 111855Z 31012G21KT.”',
      ['From 130° true at 12 knots, gusts 21', 'From 310° magnetic at 21 knots, gusts 12', 'From 310° true at 12 knots, gusts 21'], 2,
      'The METAR direction is where the wind comes from, in true degrees. The group gives 12 knots sustained and 21 knots gusts.', weather),
    w('In a METAR with “FEW009 SCT018 BKN028 OVC065,” what ceiling is reported?',
      ['2,800 feet AGL', '900 feet AGL', '6,500 feet AGL'], 0,
      'The first qualifying layer is BKN028. A few and scattered layers do not count toward the reported ceiling.', weather),
    w('What does the METAR temperature group “M03/M05” report?',
      ['Temperature 3°C and dew point 5°C', 'Temperature −3°C and dew point −5°C', 'Temperature −5°C and dew point −3°C'], 1,
      'M marks a minus value. METAR lists temperature first and dew point second, in degrees Celsius.', weather),
    w('What do “2SM BR” and “A3012” mean in a U.S. METAR?',
      ['Two nautical miles in haze and a pressure of 30.12 hPa', 'Twelve statute miles in fog and a temperature of 30°C', 'Two statute miles in mist and an altimeter setting of 30.12 inHg'], 2,
      'SM is statute miles, BR means mist, and A3012 encodes 30.12 inches of mercury.', weather),
    w('Which source describes conditions a pilot actually encountered aloft, with its own time, location and altitude?',
      ['PIREP', 'TAF', 'UAS Facility Map'], 0,
      'A pilot report can describe winds, clouds, turbulence, icing or other observed conditions. Check whether and where it applies to your flight.', weather),
    w('What does “FM120300” mean in a TAF?',
      ['A temporary change from 12:00 to 03:00 local', 'A new prevailing forecast group starting at 03:00 UTC on the 12th', 'A forecast issued at 12:03 UTC'], 1,
      'Read the first two digits as the day and the final four as the UTC time. FM starts a new prevailing conditions group.', weather),
    w('What does “TEMPO 1220/1301 2SM TSRA” indicate?',
      ['Thunderstorms have been observed continuously since 12:20 local.', 'The main forecast expires at 01:00 UTC on the 13th.', 'Temporary periods of 2-mile visibility and thunderstorms with rain from 20:00 UTC on the 12th to 01:00 UTC on the 13th.'], 2,
      'TEMPO describes temporary fluctuations during the stated date/hour interval. TSRA is thunderstorm with rain.', weather),
    w('On an automated broadcast an airport ten miles away reports calm winds. The job site sits in a narrow mountain pass. Which plan is best?',
      ['Check weather and gusts at the job site and compare them with aircraft and crew limits.', 'Use calm winds as the condition throughout the pass.', 'Use the aircraft’s maximum airspeed as the forecast gust.'], 0,
      'ASOS and AWOS report at their sensor locations. Terrain can channel wind and create localized gusts and turbulence.', weather),
    w('Which preflight action best uses a delayed radar image while convective weather is changing?',
      ['Use an old clear image as evidence there is no outflow.', 'Check the timestamp and recent radar trend, then compare against observations and current advisories.', 'Use the image to calculate a legal cloud-clearance distance beneath a nearby storm.'], 1,
      'Radar shows precipitation at a particular time. Use timestamps, trends and complementary products to assess rapidly changing conditions.', awc),
    w('How does an unusually hot day at a high-elevation site affect a loaded multicopter?',
      ['It improves hover performance since the aircraft is closer to the airspace ceiling.', 'It has little effect because motor output alone determines available thrust.', 'It can reduce available thrust and climb margin as air density decreases.'], 2,
      'High density altitude means thinner air. Propellers generally produce less thrust for comparable settings, leaving less performance margin.', weather),
    w('A small drone travels outbound with a strong tailwind. What deserves special attention before continuing?',
      ['Return groundspeed and energy reserve into the wind', 'A shorter return because tailwind increases total mission range equally', 'A planned climb to the strongest wind for the return'], 0,
      'The return into a headwind can take much longer and use more battery reserve than the outbound leg.', ac107),
    w('Which part of a ridge is most likely to have mechanical turbulence and rotor in strong cross-ridge wind?',
      ['The calmest part of the windward valley floor', 'The lee side immediately downwind of the ridge', 'Every location equally, independent of the terrain'], 1,
      'Flow separates on the lee side and can create strong eddies, rotors, and downflow.', weather),
    w('Which combination suggests a relatively stable layer of air?',
      ['Rising cumulus and intense convective mixing', 'Gusty showers and strong thermal updrafts', 'Layered clouds, steady precipitation and haze trapped near the surface'], 2,
      'Stable air resists vertical motion. Stratiform clouds and poor visibility are common in those conditions.', weather),
    w('Which three ingredients support thunderstorm development?',
      ['Moisture, instability, and a lifting mechanism', 'Dry air, stability, and a pressure inversion', 'Low humidity, clear skies, and calm surface winds'], 0,
      'Moist air must be able to rise and remain buoyant, with a mechanism initiating the lift.', weather),
    w('An airport nearby reports a microburst. What hazard does that signal?',
      ['Only steady surface wind', 'A concentrated downdraft with strong outflow and rapid wind changes', 'A localized rise in cloud ceilings without strong wind'], 1,
      'A microburst is an intense descending current that spreads on reaching the surface, producing severe low-level shear.', weather),
    w('Which conditions favor radiation fog overnight?',
      ['Dry air and very strong steady surface wind', 'Steady daytime heating across a warm lake', 'Clear skies, light winds and near-saturated surface air cooling after sunset'], 2,
      'Clear skies favor loss of heat from the ground. Light wind and moist low-level air favor fog formation as the temperature reaches the dew point.', weather),
    w('Which combination creates a risk of ice accumulating on small drone propellers?',
      ['Supercooled liquid droplets in near- or below-freezing conditions', 'Warm dry air and a wide temperature–dew point spread', 'Any overcast, regardless of temperature and moisture'], 0,
      'Supercooled droplets can freeze after contact with a rotor. The ice changes the blade shape, reducing thrust and creating imbalance.', weather),
    w('On a U.S. surface analysis chart, what do blue triangles along a line indicate?',
      ['The calm side of a high-pressure ridge', 'A cold front, with triangles pointing in its general direction of motion', 'A stationary front with no colder air'], 1,
      'A cold front is shown with blue triangles pointing toward the advancing side. Watch for gusts and abrupt changes near active fronts.', weather),
    w('In the mature stage of a thunderstorm, what normally distinguishes it from the developing cumulus stage?',
      ['Only downdrafts are present from the start of the storm.', 'Precipitation ends as the updraft alone reaches full height.', 'Precipitation and downdrafts coexist with strong updrafts.'], 2,
      'The mature stage has updrafts and downdrafts with precipitation. Downdrafts dominate the dissipating stage.', weather),

    p('On the FAA Grand Canyon excerpt, which frequency is labeled for the airport information broadcast rather than airport traffic advisories?',
      ['124.3 MHz', '119.0 MHz', '122.95 MHz'], 0,
      'The GCN block labels 124.3 as ATIS. The circled C identifies the designated CTAF, 119.0.', radio, canyon),
    p('A part-time tower has closed. Which chart label identifies the frequency that crewed aircraft use for self-announcing?',
      ['ATIS followed by a letter', 'A circled C next to the frequency', 'A boxed field elevation'], 1,
      'The circled C identifies the designated CTAF. A former tower frequency may serve as CTAF at that airport when the tower is closed.', radio),
    p('A pilot calls “right downwind runway two seven.” In which general direction is that aircraft moving on downwind?',
      ['Westbound along the runway centerline', 'Southbound perpendicular to the runway', 'Eastbound parallel to the runway'], 2,
      'Runway 27 lands toward approximately 270° magnetic, or west. Downwind runs parallel in the opposite direction, approximately east.', traffic),
    p('The airport block shows “RP 18.” What does it tell you to anticipate?',
      ['Aircraft using right turns in the runway 18 pattern', 'An arrival course of 018° magnetic', 'An active restricted area extending 18 miles'], 0,
      'RP means right traffic pattern for the runway number(s) that follow the designation.', traffic),
    p('What does a red airport sign with white runway numbers usually identify beside a taxiway?',
      ['An advisory radio frequency', 'A runway holding position with mandatory instructions', 'The nearest parking ramp'], 1,
      'Red background with white text is used for mandatory instruction signs, including runway holding positions.', signs),
    p('Which lights typically mark taxiway edges at night?',
      ['Red', 'Alternating white and yellow', 'Blue'], 2,
      'Taxiway edges are normally blue. Taxiway centerline lights are green where installed.', lights),
    p('A large transport has just departed across one end of your intended area. Where might its wake go?',
      ['It can sink below the aircraft’s flight path and drift downwind.', 'It immediately rises perpendicular to the runway and stays overhead.', 'It remains centered on the runway and disappears when the aircraft climbs out.'], 0,
      'Wake vortices typically sink and move laterally with wind near the ground. Remain clear and give the wake time to dissipate.', wake),
    p('A helicopter begins a departure toward the edge of your work area. What action best fits Part 107?',
      ['Hold position because the drone is below the crewed aircraft’s likely cruising altitude.', 'Move or land early so that the drone remains well clear of the aircraft and its path.', 'Fly directly beneath the helicopter to keep it in view.'], 1,
      'The drone gives way. Avoid the aircraft’s path and rotor outwash, including low-altitude departures.', rule(37)),
    p('What does a U.S. airport’s SIDA designation concern?',
      ['The airport’s daily local weather minimum', 'The aviation radio service used at a closed tower', 'A ground security area with controlled access and identification requirements'], 2,
      'SIDA means Security Identification Display Area. Follow airport access and escort procedures before entering.', source('49 CFR § 1542.205, Security Identification Display Areas', 'https://www.ecfr.gov/current/title-49/subtitle-B/chapter-XII/subchapter-C/part-1542/subpart-C/section-1542.205')),
    p('At dusk a flock begins circling the flight area and the drone is already airborne. What is the best response?',
      ['Give the birds room and make an early safe landing if they threaten the aircraft.', 'Fly into the flock to test the sensors.', 'Count on the birds to change course once the drone gets close.'], 0,
      'Bird strikes and evasive movements can cause loss of control. Keep separation and land where doing so is safe.', ac107),
    p('While hovering at night you stare at a fixed light and it appears to drift. What is happening?',
      ['A magnetic variation effect', 'Autokinesis', 'A cloud-ceiling illusion specific to an overcast'], 1,
      'Autokinesis is apparent motion of a stationary light after sustained fixation. Use a deliberate scan and fixed references to regain orientation.', handbook),
    p('Which technique helps a pilot detect a dim aircraft light at night?',
      ['Fixate directly on the light and use a bright white screen between scans.', 'Stare at the light for as long as possible without blinking.', 'Scan in short steps slightly off center and protect dark adaptation.'], 2,
      'Looking slightly to the side uses the rods that are more sensitive in dim light. Bright light reduces dark adaptation quickly.', handbook),
  ];

  window.airspaceWeather = { lessons, questions };
})();
