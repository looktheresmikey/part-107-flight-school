(() => {
  const part107 = 'https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107';
  const ac = 'https://www.faa.gov/documentLibrary/media/Advisory_Circular/Editorial_Update_AC_107-2A.pdf';
  const acSource = { label: 'FAA AC 107-2A, small UAS guidance', url: ac };
  const acLoading = { label: 'FAA AC 107-2A, Appendix B', url: `${ac}#page=91` };
  const acMaintenance = { label: 'FAA AC 107-2A, Chapter 7', url: `${ac}#page=41` };
  const acSpectrum = { label: 'FAA AC 107-2A, Appendix B.6', url: `${ac}#page=93` };
  const handbook = { label: 'FAA Pilot’s Handbook of Aeronautical Knowledge', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' };
  const adm = { label: 'FAA handbook, Chapter 2 on decision-making', url: handbook.url };
  const aero = { label: 'FAA handbook, Chapters 4 and 5 on aerodynamics', url: handbook.url };
  const balance = { label: 'FAA handbook, Chapters 10 and 11 on loading and performance', url: handbook.url };
  const physiology = { label: 'FAA handbook, Chapter 17 on aeromedical factors', url: handbook.url };
  const preflight = { label: '14 CFR § 107.49, preflight responsibilities', url: `${part107}/section-107.49` };
  const safeCondition = { label: '14 CFR § 107.15, safe operating condition', url: `${part107}/section-107.15` };
  const fitness = { label: '14 CFR § 107.17, medical condition', url: `${part107}/section-107.17` };
  const observer = { label: '14 CFR § 107.33, visual observer', url: `${part107}/section-107.33` };
  const alcohol = { label: '14 CFR § 91.17, alcohol and drugs', url: 'https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-91/subpart-A/section-91.17' };
  const emergency = { label: '14 CFR § 107.21, in-flight emergency', url: `${part107}/section-107.21` };
  const reporting = { label: '14 CFR § 107.9, safety event reporting', url: `${part107}/section-107.9` };
  const reportHow = { label: 'FAA instructions for submitting a Part 107 report', url: 'https://www.faa.gov/faq/how-do-i-submit-accident-report-under-small-uas-rule-part-107-faa' };
  const ntsb = { label: '49 CFR § 830.5, immediate NTSB notification', url: 'https://www.ecfr.gov/current/title-49/subtitle-B/chapter-VIII/part-830/subpart-B/section-830.5' };
  const ntsbDefinitions = { label: '49 CFR § 830.2, NTSB accident definitions', url: 'https://www.ecfr.gov/current/title-49/subtitle-B/chapter-VIII/part-830/subpart-A/section-830.2' };
  const batteries = { label: 'FAA PackSafe, airline passengers and batteries', url: 'https://www.faa.gov/hazmat/packsafe/airline-passengers-and-batteries' };
  const rpic = { label: '14 CFR § 107.19, remote PIC responsibility', url: `${part107}/section-107.19` };
  const category4 = { label: '14 CFR § 107.140, Category 4 maintenance and records', url: `${part107}/section-107.140` };
  const studyGuide = 'https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf';
  const emergencyGuide = { label: 'FAA Remote Pilot Study Guide, Chapter 5', url: `${studyGuide}#page=43` };
  const declarations = { label: 'FAA Declarations of Compliance', url: 'https://uasdoc.faa.gov/listDocs' };

  const lessons = [
    {
      id: 'performance',
      title: 'Loading & performance',
      summary: 'Determine whether the aircraft can safely carry its load and complete the flight in the actual conditions.',
      sections: [
        {
          title: 'Weight and payload',
          body: `<p>Takeoff weight includes the aircraft, installed batteries, guards, accessories and everything carried or attached. Part 107 applies to small unmanned aircraft that weigh <strong>less than 55 lb at takeoff</strong>. Also check the aircraft’s own maximum takeoff weight and any payload limits. The aircraft can reach a manufacturer or environmental limit well below 55 lb.</p><p>More weight increases the lift or thrust needed to maintain altitude. It usually reduces climb, maneuver and endurance margins and increases energy needed to stop or arrest a descent. A fixed-wing aircraft also generally requires higher takeoff and landing speeds and more runway as weight increases. Check the payload attachment and orientation. Nothing can shift, obstruct propellers or sensors, or make the aircraft hard to control.</p>`
        },
        {
          title: 'Center of gravity and balance',
          body: `<p>The center of gravity (CG) is the aircraft’s balance point. The <strong>datum</strong> is a reference location, the <strong>arm</strong> is an item’s signed distance from it, and the <strong>moment</strong> is weight × arm. Compute each moment in consistent units, add the moments and divide by total weight to get the CG arm. Check the result against the manufacturer’s allowed range at the actual gross weight. Include both takeoff and later configurations when the load can change.</p><p>For a typical fixed-wing aircraft, moving the CG aft reduces longitudinal stability and can make stall recovery harder. A CG too far forward can leave inadequate elevator authority for rotation or landing. A multirotor with an off-center load may require some motors to work harder, reducing thrust reserve and control authority. An offset payload can affect roll and pitch even when the total weight is acceptable.</p><details><summary>Work a CG example</summary><p>An 8 lb drone has its CG 5 in aft of a datum. A 2 lb payload is installed 10 in aft of the datum. Total weight is 10 lb. The total moment is (8 × 5) + (2 × 10) = 60 lb·in. The new CG is 60 ÷ 10 = <strong>6 in aft of the datum</strong>. A permitted range of 4.5 to 5.8 in would make this load unsuitable.</p></details>`
        },
        {
          title: 'Density altitude and available thrust',
          body: `<p>Density altitude expresses how an aircraft will perform in air of a given density. It is pressure altitude corrected for nonstandard temperature. Higher elevation, lower pressure or higher temperature can raise density altitude. Humid air is also less dense than dry air at the same temperature and pressure. In thinner air, propellers and wings produce less thrust or lift under comparable conditions. An electric aircraft can lose climb and hover margin even though its motor does not need oxygen for combustion.</p><p>Look up performance at the expected temperature, elevation or density altitude and takeoff weight. Maximum rated weight describes a limit under specified conditions. Conditions on a hot day can call for a smaller load, a lower launch site or postponing.</p>`
        },
        {
          title: 'Turns, stalls and wind',
          body: `<p>A bank tilts the lift or thrust vector. When altitude is held, the aircraft needs more total lift or thrust to supply the same vertical component. In a coordinated level 60° fixed-wing turn, the load factor is 2 G and the stall speed is about 1.41 times the 1 G stall speed. A wing stalls when it exceeds its critical angle of attack. A steep bank, abrupt maneuver or gust can consume an aircraft’s performance margin even at a weight that is within limits.</p><p>Wind affects groundspeed and drift. A fixed-wing aircraft launching into a headwind reaches the required airspeed at a lower groundspeed. A multirotor returning into a headwind can take much longer and use more energy to cover the same ground distance. Plan for gusts, turbulence downwind of terrain or buildings, and wind changes with altitude. Use the aircraft’s actual limits and remember that the Part 107 speed limit is stated in groundspeed.</p>`
        },
        {
          title: 'Using manufacturer performance data',
          body: `<ol><li>Choose the figures for the flown configuration, including propellers, battery and payload.</li><li>Read the units, axes, test assumptions and any notes. Apply the published temperature, density altitude, wind or climb corrections.</li><li>Check whether launch, climb, cruise or hover, return and landing fit the conditions. Use conservative values when measurements vary. Interpolate only when the chart permits it and stay within published data.</li><li>Account for time into wind, maneuvering, go-arounds or alternate landing and a reserve. Cold or aged batteries can deliver less usable energy. A percent display or ideal-condition flight time alone gives an incomplete estimate.</li></ol><details><summary>Practice a data-table decision</summary><p>Suppose a manual allows an 8 lb maximum takeoff weight at 2,000 ft density altitude but only 7 lb at 6,000 ft. Your loaded weight is 7.4 lb and the forecast density altitude is 6,000 ft. <strong>Reduce weight to the allowable limit or change the plan.</strong> Use the high-density-altitude row even if the aircraft starts normally.</p></details>`
        }
      ],
      takeaways: ['Confirm total takeoff weight and allowable CG separately.', 'Hot, high or low-pressure conditions reduce thrust and lift margin.', 'Use actual wind and performance data to leave usable energy for the return and landing.'],
      sources: [acLoading, balance, preflight]
    },
    {
      id: 'planning',
      title: 'Preflight, decisions & crew',
      summary: 'Build a go/no-go process that catches hazards in the aircraft, crew and operating area before launch.',
      sections: [
        {
          title: 'The required preflight checks',
          body: `<p>For each flight, the remote pilot in command (remote PIC) must determine that the full system is safe to operate. Under § 107.49, assess risks in the air and on the surface, including weather, local airspace and restrictions, people and property, and ground hazards. Brief all direct participants on the conditions, their roles, known hazards and emergency and contingency actions.</p><p>Verify the control links, sufficient power for the planned time, and that attached or carried items are secure and compatible with safe flight. If using a category to fly over people, verify that the aircraft meets the applicable category requirements. Confirm the category labeling, approved configuration and FAA-accepted Declaration of Compliance for Category 2 or 3, as applicable. Aircraft modifications can affect eligibility.</p>`
        },
        {
          title: 'Inspect the whole system',
          body: `<p>Use the checklist for the aircraft and ground station. Look for cracked propellers, loose mounts, damaged arms, bent components, binding flight controls, battery swelling, loose plugs and unsecured payload. Check correct control response, antennas, displayed warnings and modes, controller and display battery levels, navigation sensors, home point, lost-link mode, Remote ID when required, and the legibility of the registration marking. Test functionality according to the manufacturer’s procedures.</p><p>Recheck after a battery swap, payload change, hard landing, equipment alert or relocation. At night, check anti-collision lighting and its power source, and review whether glare or the terrain will affect visual line of sight. Walk the intended launch and landing site in daylight when practical. Identify obstacles and alternate landing spots before they become hard to see.</p>`
        },
        {
          title: 'Maintenance and recordkeeping',
          body: `<p>Follow applicable aircraft maintenance instructions and use personnel with the right knowledge, skills and equipment. Some manufacturers specify who should perform a task. Scheduled work may be tied to calendar time, flight hours or battery cycles. Unscheduled work follows a defect, damage or a required corrective update. Ground a system with an unresolved safety defect. After repair, verify correct operation as the manufacturer directs before routine use.</p><p>Track dates, flight hours or cycles, components or serial numbers, findings, work performed and who did the work. Logs help you track recurring faults, confirm that repairs were made and replace worn or life-limited parts before their limits. For Category 4, § 107.140 also specifies required maintenance, inspections and records, including the status of relevant life-limited parts and applicable airworthiness directives.</p>`
        },
        {
          title: 'Decision-making tools',
          body: `<p>A hazard is a source of potential harm. Risk combines the likelihood and severity of an outcome. Identify hazards and reduce the risk with a specific action, then reassess. Delay, shorten, move or cancel the flight when remaining risk is unacceptable. Set personal limits for weather, battery reserve, effective visibility and crew readiness before schedules or clients influence the decision.</p><p><strong>PAVE</strong> is a preflight risk scan of Pilot, Aircraft, enVironment and External pressures. <strong>3P</strong> means Perceive hazards, Process the risk and Perform risk management. <strong>DECIDE</strong> is a cycle of Detect the change, Estimate the need to react, Choose an outcome, Identify actions, Do the action and Evaluate the result. Workload and conditions can change during the flight.</p><ul><li><strong>Anti-authority:</strong> “Don’t tell me.” Follow the rules.</li><li><strong>Impulsivity:</strong> “Do something quickly.” Slow down and think first.</li><li><strong>Invulnerability:</strong> “It won’t happen to me.” It could happen to you.</li><li><strong>Macho:</strong> “I can do it.” Taking chances is foolish.</li><li><strong>Resignation:</strong> “What’s the use?” You can make a difference.</li></ul>`
        },
        {
          title: 'Crew resource management',
          body: `<p>Use people, equipment and available information to manage workload. Assign a remote PIC, person manipulating the controls and visual observer (VO) as needed. The remote PIC has final authority. When using a VO, ensure effective communication throughout the operation. Coordinate traffic scans and knowledge of aircraft position through direct observation. Use a clear call such as “traffic, left, low and closing,” then confirm that it was heard and understood. Delegate tasks without losing awareness of the aircraft, surroundings or contingency options.</p><p>Agree on who calls an abort, who keeps eyes on the aircraft and who alerts people, ATC or emergency services if needed. If workload rises, pause filming or other secondary tasks. Use checklists, callouts and an explicit exchange when control is transferred.</p>`
        },
        {
          title: 'Fitness for flight and night vision',
          body: `<p>Use <strong>IMSAFE</strong> before flying: Illness, Medication, Stress, Alcohol, Fatigue and Emotion. Also check nutrition, hydration and effects of heat. Fatigue, stress, dehydration and heat illness can impair attention and judgment. Stop or postpone when anyone’s condition interferes with safe operation. Cold remedies and other over-the-counter or prescribed medications can cause sedation or slowed reactions. Anxiety and rapid breathing can produce dizziness or tingling through hyperventilation. Stop the task safely if you are impaired.</p><p>For the remote PIC, control manipulator and VO, § 107.27 applies the alcohol and drug limits in §§ 91.17 and 91.19. The alcohol restrictions include the 8-hour minimum since consumption, no impairment and a concentration below 0.04. Drugs that affect faculties contrary to safety also prohibit participation in those roles.</p><p>Dark adaptation takes time, often around 30 minutes, and a bright screen or glare can quickly undo it. Use dim illumination consistent with safe operation and scan slightly off center for dim objects. A fixed point of light can appear to move in darkness (autokinesis), while sparse ground lighting can make distance and orientation hard to judge. Use known visual references, coordinated scans and conservative ranges.</p>`
        }
      ],
      takeaways: ['Assess the area, brief the crew and inspect the complete system before every flight.', 'Follow maintenance limits and keep records of defects, repairs, hours and cycles.', 'Use PAVE and IMSAFE to set no-go limits early. Keep crew communication active throughout the flight.'],
      sources: [preflight, safeCondition, observer, acMaintenance, handbook, fitness, alcohol, category4, declarations]
    },
    {
      id: 'emergencies',
      title: 'Emergencies & reporting',
      summary: 'Understand lost-link behavior, choose a safe response to a failure and know when the FAA or NTSB must be notified.',
      sections: [
        {
          title: 'Prepare and communicate',
          body: `<p>Decide before takeoff what will end the flight, which areas provide safe alternate landing and who communicates if something goes wrong. Brief crew on hazards, contact numbers and site coordinates. Include an unexpected aircraft, pedestrian incursion, low power, loss of visual contact, control failure and fire. At night or when operating over people, plan where to land clear of people and obstacles if equipment fails or conditions change.</p><p>During a failure, protect people and other aircraft, maintain control if possible and end the operation safely. Promptly alert ATC if a flyaway threatens an airport or controlled airspace and contact emergency services if people are in danger. Give the location, last known altitude and course, and likely aircraft behavior if known. Section 107.21 permits the remote PIC to depart from Part 107 only as far as necessary in an in-flight emergency requiring immediate action. If the FAA Administrator asks, send a written report of the deviation.</p>`
        },
        {
          title: 'Lost link, lost position and flyaways',
          body: `<p><strong>Lost link</strong> means a loss or interruption of aircraft command and control. A video or telemetry-only failure can occur while control remains available. Know which warnings mean loss of control and which mean loss of a display function. Common control and video links use 2.4 or 5.8 GHz. Buildings, terrain, antenna orientation, distance and other transmitters can weaken links. Shared unlicensed bands can be crowded.</p><p>Review and set the aircraft’s failsafe for the site. A model may hover, land or return to a stored point. Verify that point and review where the aircraft might travel, whether any automatic climb is safe and authorized, and whether a return remains feasible with wind and available power. Follow the aircraft’s documented recovery procedures. If an aircraft departs the planned path and control cannot be restored, track it visually if possible and use your notification plan.</p><p><strong>GPS or GNSS loss</strong> can disable position hold, navigation or automatic return while the control link still functions. Some aircraft drift with the wind or change control modes. Recognize the model’s response, maintain visual orientation, use a supported control mode and end the flight safely.</p>`
        },
        {
          title: 'Battery warnings, handling and fires',
          body: `<p>A low-battery warning calls for using the planned return or alternate landing with the remaining margin. A damaged, crushed, swollen, very hot or leaking lithium battery can overheat or enter thermal runaway, which may spread to other cells and reignite. Remove a suspect battery from service. Keep people away from smoke and heat and use site emergency procedures. Charge with the manufacturer-approved equipment, monitor the charge, and protect batteries from impact, excess heat and terminal short circuits.</p><p>When traveling as an airline passenger, protect each spare lithium-ion battery against short circuit and put it in carry-on. Remove it from any bag being checked at the gate. Under the typical passenger rules, spares of 100 Wh or less are generally allowed for personal use. Airline approval is required for up to two larger spares over 100 Wh through 160 Wh, and airlines may apply tighter limits. Watt-hours equal nominal volts × amp-hours. A 14.8 V, 5 Ah battery is 74 Wh.</p>`
        },
        {
          title: 'FAA safety event reports',
          body: `<p>The remote PIC has <strong>10 calendar days</strong> to report a qualifying event to the FAA. Under § 107.9, report serious injury to any person or any loss of consciousness. Report damage to property other than the drone when repair cost, including labor and materials, <strong>exceeds $500</strong>, or fair market value exceeds $500 in the event of a total loss. Exactly $500 is within the property exception. Drone damage alone does not count toward this test.</p><p>Use the FAA’s reporting instructions for FAADroneZone or the responsible Flight Standards District Office. Record the pilot and aircraft identification, time, location, injuries or damage and what happened. In-flight rule deviation reports under § 107.21 are a separate requirement triggered when requested by the Administrator.</p><details><summary>Practice the reporting threshold</summary><p>There were no injuries, the drone needs $900 of repair and someone else’s gate needs exactly $500 of repair. <strong>The property threshold in § 107.9 is not met.</strong> If the same gate requires $550 in repairs and is not a total loss, the event meets the threshold.</p></details>`
        },
        {
          title: 'Separate NTSB notification',
          body: `<p>49 CFR Part 830 governs immediate NTSB notification for qualifying accidents and listed serious incidents, including in-flight collisions and fires. The definition of an unmanned aircraft accident includes death or serious injury to any person, or substantial damage to a drone that holds an airworthiness certificate. Check Part 830 independently of the FAA’s 10-day reporting rule when an event may qualify. When applicable, preserve flight records and evidence while protecting people and preventing further damage.</p>`
        }
      ],
      takeaways: ['Know your model’s lost-link and GPS-loss behavior before launch.', 'Use only the Part 107 deviations necessary to resolve an immediate in-flight emergency.', 'Check the FAA’s 10-calendar-day criteria and the NTSB’s immediate criteria independently.'],
      sources: [rpic, emergency, acSpectrum, emergencyGuide, batteries, reporting, reportHow, ntsb, ntsbDefinitions]
    }
  ];

  const questions = [];
  const add = (topic, prompt, choices, answer, explanation, source) => {
    questions.push({ topic, prompt, choices, answer, explanation, source });
  };

  add('performance', 'A 41 lb aircraft is fitted with a 10 lb battery and a 5 lb sensor. The listed aircraft weight excludes both. What is the Part 107 weight result?',
    ['51 lb, so it qualifies if the sensor is removable', '56 lb, so it is outside the less-than-55-lb limit', '46 lb, so it qualifies if the battery is integral to the system'], 1,
    'All items on board or attached at takeoff count, including the battery and sensor. The total is 56 lb.', { label: '14 CFR § 107.3, small unmanned aircraft definition', url: `${part107}/section-107.3` });
  add('performance', 'A 12 lb aircraft has a CG arm of 4 in aft of datum. You install an additional 3 lb package 9 in aft of datum. Where is the loaded CG?',
    ['5 in aft', '6.5 in aft', '7 in aft'], 0,
    'The total moment is 12 × 4 + 3 × 9 = 75 lb·in. Divide by 15 lb to find 5 in aft.', balance);
  add('performance', 'An offset camera is installed on the right side of a quadcopter. Total weight is under the manufacturer’s limit. What must you still evaluate?',
    ['Whether removing the left propellers would restore balance', 'Whether the camera’s own maximum weight is unchanged', 'Whether lateral CG is within limits and the aircraft retains adequate control margin'], 2,
    'Gross weight and center of gravity are separate limits. An offset load can require uneven thrust, reducing the reserve available for maneuvering.', acLoading);
  add('performance', 'A fixed-wing drone is loaded with its CG beyond the aft limit. What is a likely consequence?',
    ['Greater longitudinal stability', 'Reduced longitudinal stability and more difficult stall recovery', 'A higher density altitude during the flight'], 1,
    'An excessively aft center of gravity can reduce longitudinal stability and stall-recovery capability.', balance);
  add('performance', 'A manufacturer chart permits 8 lb at 2,000 ft density altitude and 7 lb at 6,000 ft. Your 7.5 lb aircraft will take off at 6,000 ft density altitude. What should you do?',
    ['Carry the load if the planned flight is under five minutes', 'Take off because 8 lb is listed as a maximum somewhere in the chart', 'Reduce weight within the 7 lb limit or change the operating conditions'], 2,
    'Use the limit for the actual conditions. Thin air reduces thrust and performance margins even on a short flight.', acLoading);
  add('performance', 'Which change, by itself, is most likely to increase density altitude at the same site?',
    ['A rise in air temperature', 'A drop in air temperature', 'A rise in air pressure with temperature unchanged'], 0,
    'Warmer air is less dense at the same pressure. Higher density altitude usually reduces hover and climb performance.', balance);
  add('performance', 'A fixed-wing drone makes a coordinated, level turn at 60° bank. What is its approximate load factor?',
    ['1 G', '2 G', '4 G'], 1,
    'At 60° bank the lift vector must be about twice the aircraft’s weight to maintain altitude. The higher load factor also raises its stall speed.', aero);
  add('performance', 'A multirotor makes the outbound leg with a tailwind. The wind is forecast to strengthen before it turns back. What is the main planning concern?',
    ['A headwind on return automatically increases groundspeed', 'Since outbound distance equals return distance, the legs use the same energy', 'The returning headwind can increase time and energy needed to cover the same ground distance'], 2,
    'Budget for the slower upwind leg and a reserve. If return performance is uncertain, shorten the route or plan a safe alternate landing.', acLoading);
  add('performance', 'The maker lists 30 minutes of endurance under ideal conditions. A cold and gusty mission with a payload is expected to take 27 minutes. How should the remote PIC judge available power?',
    ['Use applicable performance and battery information and confirm time for contingencies and reserve', 'Treat 30 minutes as guaranteed whenever the battery starts fully charged', 'Subtract only time the ground station is transmitting video'], 0,
    'The remote PIC must confirm sufficient power for the intended operation. Temperature, wind, payload and battery condition can all affect endurance.', preflight);

  add('planning', 'The aircraft and controller pass inspection. Before takeoff, a crew member points out pedestrians entering the original landing area. What should the remote PIC do?',
    ['Keep the plan if a spotter watches the pedestrians', 'Reassess the surface risk, establish a suitable landing area and brief the crew before launch', 'Launch as long as the original landing area was clear at the first site inspection'], 1,
    'Preflight includes people and property in the operating area. Update the plan and make sure the crew knows the current hazards and procedures.', preflight);
  add('planning', 'A control surface on a fixed-wing drone moves opposite the intended control input during preflight. What action is appropriate?',
    ['Ground the aircraft and resolve the control discrepancy before launch', 'Launch and see if the surface responds normally at flight speed', 'Continue if the takeoff will use autopilot'], 0,
    'Before each flight the remote PIC must establish that the entire system is safe. A known incorrect control response is a no-go.', safeCondition);
  add('planning', 'A manufacturer specifies replacement after 150 operating hours for a component. Its log now shows 150 hours with no visible damage. What is the appropriate response?',
    ['Wait until a crack or warning is visible', 'Install a flight-mode update to reset the interval', 'Follow the replacement instructions and document the work before service resumes'], 2,
    'A service limit is tracked by the stated interval, such as time, cycles or hours. A part can look acceptable after its prescribed service life is reached.', acMaintenance);
  add('planning', 'A client says a wind delay will make the job unprofitable. Which PAVE category addresses that risk most directly?',
    ['Aircraft', 'External pressures', 'enVironment'], 1,
    'The wind itself is an environmental hazard. Client or schedule pressure that could bias the decision is an external pressure.', adm);
  add('planning', 'A teammate says, “I can thread that gap. I want to show you what this drone can do.” What hazardous attitude best fits the statement?',
    ['Macho', 'Resignation', 'Anti-authority'], 0,
    'Macho involves taking chances to prove ability. Use operating limits and risk assessment to decide whether to proceed.', adm);
  add('planning', 'The visual observer’s radio fails and the VO can no longer communicate with the flight crew from the assigned position. What should the remote PIC do?',
    ['Wait for the VO to give an after-flight report', 'Continue using the observer as long as the observer can see the aircraft', 'Restore effective communication, end the flight safely, or continue only if all requirements can be met without relying on the VO'], 2,
    'When a VO is used, effective communication among the VO, remote PIC and control manipulator is required at all times.', observer);
  add('planning', 'Ten hours after drinking, a proposed visual observer has a measured alcohol concentration of 0.04. Can that person act as VO?',
    ['Yes, if the drone stays below 100 ft', 'No, 0.04 or greater prohibits participation in that role', 'Yes, because the 8-hour window has passed'], 1,
    'The 8-hour restriction, impairment restriction and alcohol concentration limit all apply. The threshold is 0.04 or greater.', alcohol);
  add('planning', 'A crew member takes a nonprescription cold medicine and experiences drowsiness that interferes with safe work. What is the right action?',
    ['Let them participate because the medicine is sold over the counter', 'Let them perform VO duties if they avoid using the controls', 'Replace them with a fit person or delay the operation'], 2,
    'An impaired person may not manipulate the controls, serve as remote PIC or VO, or otherwise act as a direct participant when the condition would interfere with safety.', fitness);
  add('planning', 'At night, a stationary light seems to wander after you look directly at it for several seconds. What is this illusion called?',
    ['Autokinesis', 'A false horizon', 'Glare recovery'], 0,
    'Autokinesis is apparent movement of a fixed light viewed in darkness. Shift your gaze, scan and use other known references.', physiology);
  add('planning', 'For a Category 4 operation, which maintenance information must the owner or operator track under § 107.140?',
    ['Only the battery percentage at launch', 'The status of life-limited parts and compliance with applicable inspections and airworthiness directives', 'Only repairs that cost more than $500'], 1,
    'The Category 4 record rules cover maintenance performed and the status of life-limited parts, required inspections and applicable airworthiness directives.', category4);

  add('emergencies', 'An in-flight emergency requires the remote PIC to deviate from Part 107 to prevent an immediate collision. When is a written report of that deviation required under § 107.21?',
    ['Upon request of the FAA Administrator', 'After every emergency, no later than 10 calendar days', 'Only if the airspace had a control tower'], 0,
    'Section 107.21 allows only the deviation needed to meet the emergency. Its written-report rule is triggered by an FAA Administrator request.', emergency);
  add('emergencies', 'There are no injuries. A drone strikes a sign that can be repaired for $520 including labor and materials. The drone itself takes $200 of damage. What does § 107.9 require?',
    ['No FAA report because the drone repair costs under $500', 'No report because at least $1,000 of property damage is required', 'The remote PIC reports the event to the FAA within 10 calendar days'], 2,
    'The $520 repair to other property exceeds the $500 threshold. The cost to fix the drone does not count toward this threshold.', reporting);
  add('emergencies', 'A person struck by a drone briefly loses consciousness and then appears uninjured. There is no other property damage. What does § 107.9 require?',
    ['No report because the person recovered before the crew left', 'An FAA report within 10 calendar days because any loss of consciousness qualifies', 'A report only if the drone has an airworthiness certificate'], 1,
    'Any loss of consciousness independently triggers FAA reporting. The property damage threshold is irrelevant when this injury condition is met.', reporting);
  add('emergencies', 'A small unmanned aircraft collides with another aircraft in flight. Which rule addresses immediate notification of the NTSB?',
    ['14 CFR § 107.49', '14 CFR § 107.29', '49 CFR § 830.5'], 2,
    'In-flight collision is among the events listed in § 830.5 for immediate NTSB notification. Evaluate FAA § 107.9 separately.', ntsb);
  add('emergencies', 'The aircraft loses GNSS reception, but commands from the controller still work. What should the remote PIC expect?',
    ['Position hold and automatic navigation may degrade or stop even though control remains available', 'The loss automatically terminates the command link', 'The drone always climbs and returns precisely to the stored home point'], 0,
    'GNSS supports navigation. The ground station’s command link is separate. Follow the aircraft’s procedures for degraded navigation and land safely.', emergencyGuide);
  add('emergencies', 'A drone’s default lost-link procedure is return to its recorded home point. What should the remote PIC verify before launch?',
    ['That a video feed will replace the need for visual observation', 'That the home point and expected climb and return route are suitable for the site and authorization', 'That the highest available return altitude is always selected'], 1,
    'Automatic behavior depends on the model and settings. Verify the programmed behavior accounts for terrain, obstacles, airspace limits and available power.', rpic);
  add('emergencies', 'An uncontrollable drone is moving toward an active airport. The crew can still see it. What should the remote PIC do?',
    ['Wait until the drone crosses the airport boundary before alerting anyone', 'Reassign control to a visual observer regardless of training', 'Use the emergency plan, promptly alert ATC and relay the last known position, altitude and direction'], 2,
    'Prompt communication gives air traffic personnel information they can use to manage the hazard. Continue to monitor if possible and follow the crew’s emergency plan.', emergencyGuide);
  add('emergencies', 'You find a swollen lithium-polymer flight battery during setup. What is the appropriate decision?',
    ['Remove it from service and follow manufacturer and local procedures for safe handling', 'Use it for a brief flight while monitoring voltage', 'Recharge it immediately to confirm it still has capacity'], 0,
    'Swelling signals possible damage or instability. Charging or using a suspect battery can increase the risk of fire or thermal runaway.', acLoading);
  add('emergencies', 'An airline passenger carries two undamaged 74 Wh spare lithium-ion drone batteries. Where should they go under the FAA passenger rules?',
    ['In checked baggage with the connectors uncovered', 'In carry-on baggage, individually protected from short circuits', 'In either bag if the batteries are fully discharged'], 1,
    'Spare lithium-ion batteries travel in the cabin with terminals protected. Take spares out if a carry-on bag must be checked at the gate.', batteries);

  window.operations = { lessons, questions };
})();
