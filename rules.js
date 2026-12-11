(() => {
  "use strict";

  const rule = (section) => ({
    label: "14 CFR § 107." + section,
    url: "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/section-107." + section
  });
  const source = (label, url) => ({ label, url });
  const part107 = source("Current 14 CFR Part 107", "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107");
  const certification = source("FAA certification and recurrent training", "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot");
  const bulletin = source("PSI UAG Applicant Information Bulletin", "https://media.psiexams.com/faa/UAG_Information_Bulletin.pdf#page=4");
  const register = source("FAA registration instructions", "https://www.faa.gov/uas/getting_started/register_drone");
  const dronezone = source("FAA DroneZone registration and safety events", "https://faadronezone.faa.gov/");
  const remoteId = source("FAA Remote ID guide", "https://www.faa.gov/uas/getting_started/remote_id");
  const part89 = source("Current 14 CFR Part 89", "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-89");
  const waiver = source("FAA Part 107 waivers", "https://www.faa.gov/uas/commercial_operators/part_107_waivers");
  const pending = source("Federal Part 108 rule review", "https://www.reginfo.gov/public/do/eoDetails?rrid=1457213");
  const people = source("FAA operations over people and at night", "https://www.faa.gov/uas/commercial_operators/operations_over_people");
  const vision = source("FAA Pilot’s Handbook, Aeromedical Factors", "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-17-aeromedical-factors");
  const intoxicants = source("14 CFR § 91.17", "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-91/section-91.17");
  const checklist = source("FAA Advisory Circular 107-2A", "https://www.faa.gov/regulations_policies/advisory_circulars/index.cfm/go/document.current/documentNumber/107-2A");
  const traffic = source("FAA LAANC and airspace authorizations", "https://www.faa.gov/uas/getting_started/laanc");

  const lessons = [
    {
      id: "rules",
      title: "Part 107 rules and certification",
      summary: "Get certified, know who is responsible for the flight, and apply the baseline rules before takeoff.",
      sections: [
        {
          title: "When Part 107 applies",
          body: '<p>Part 107 is the usual framework for civil small-drone flights in the U.S. National Airspace System outside the limited recreational exception. Purpose controls. A free roof inspection for a friend is a nonrecreational flight. A flight solely for personal enjoyment may qualify for the recreational exception if all its requirements are met. TRUST is the safety test for that recreational exception.</p><p>A small unmanned aircraft weighs <strong>less than 55 pounds at takeoff</strong>, including batteries, payload and attachments. The <strong>aircraft</strong> is the flying device. The <strong>system</strong> also includes the control station, links and other elements necessary to operate it. Part 107 does not govern flights conducted entirely indoors.</p>'
        },
        {
          title: "From studying to holding the certificate",
          body: '<ol><li>Create your own IACRA profile and obtain an FAA Tracking Number (FTN).</li><li>Schedule Unmanned Aircraft General – Small (<strong>UAG</strong>) through PSI at an FAA-approved test center. Bring current identification showing photo, date of birth, signature and physical residential address, with additional proof if needed. PSI lists 60 scored questions and five unscored validation questions, 120 minutes total, and a 70% passing score.</li><li>Keep your Airman Knowledge Test Report and its 17-digit exam ID. If you fail, wait 14 calendar days and bring the failed report when retesting.</li><li>Apply in IACRA using FAA Form 8710-13. Enter the exam ID after the score posts, sign the application and wait for the TSA security vetting. Follow the FAA notice to print your temporary certificate. The permanent certificate is mailed after processing.</li></ol><p>For the certificate, you must be at least <strong>16</strong>, meet the FAA English-language requirements, and have no known physical or mental condition that would interfere with safe operation. A current Part 61 pilot with a qualifying flight review and a certificate other than student pilot can use the FAA’s alternate ALC-451 and identity-verification route. The standard UAG path has no practical flight test or FAA medical certificate requirement.</p>'
        },
        {
          title: "Stay current and keep records accessible",
          body: '<p>To exercise remote PIC privileges, meet the aeronautical knowledge requirement within the preceding <strong>24 calendar months</strong>. The FAA provides free recurrent online training through ALC-677 for Part 107 pilots. Pilots who also hold a qualifying Part 61 certificate and are current on their flight review may use ALC-515. If recency has lapsed, complete the applicable training before acting as PIC. For example, training completed March 8, 2026 meets the recency requirement through March 31, 2028.</p><p>Have the remote pilot certificate and identification readily accessible when exercising certificate privileges. Carry the aircraft registration certificate, electronically or on paper, and have applicable authorizations or waivers available. The FAA can request documents, records, tests or inspection. After 30 days from a permanent mailing-address change, certificate privileges depend on notifying the FAA of the update. A name change requires proof of the new name.</p>'
        },
        {
          title: "Assign the flight crew and keep visual line of sight",
          body: '<p>Designate a <strong>remote pilot in command (remote PIC)</strong> before or during flight. The PIC has final authority and responsibility, ensures compliance and must be able to direct the aircraft. A person without a current remote pilot certificate can manipulate the controls under a remote PIC’s direct supervision if the PIC can take direct control immediately.</p><p>Under § 107.31, the remote PIC, person manipulating the controls and any visual observer (VO) must each be able to see the aircraft throughout flight using unaided vision except corrective lenses. The ability must be exercised throughout the flight by the PIC and controller or by the VO. The view must allow the crew to determine aircraft location, attitude, altitude and direction of flight, scan for other traffic and hazards, and see that the flight poses no danger. A camera, goggles or telemetry can supplement this lookout. Brief the crew on effective communication and coordinate who scans for collision hazards and tracks the aircraft.</p><p>Without a waiver, one person may act as PIC, control manipulator or VO for at most one unmanned aircraft operation at a time. Small UAS yield to all aircraft, airborne vehicles and launch or reentry vehicles. Give them space and avoid crossing over, under or ahead unless well clear.</p>'
        },
        {
          title: "Memorize the baseline operating limits",
          body: '<ul><li><strong>Groundspeed:</strong> At most 87 knots (100 mph). Groundspeed is speed over the ground and changes with wind.</li><li><strong>Altitude:</strong> At most 400 feet above ground level (AGL). Within 400 feet of a structure, you may fly up to 400 feet above its highest immediate point. Airspace authorization and other restrictions still apply.</li><li><strong>Visibility:</strong> At least 3 statute miles of flight visibility as viewed from the control station.</li><li><strong>Cloud clearance:</strong> Stay at least 500 feet below and 2,000 feet horizontally from clouds.</li></ul><p><strong>Work it out:</strong> Within 400 feet horizontally of a 300-foot tower on level terrain, the Part 107 structure calculation is 300 + 400 = 700 feet AGL. If your applicable airspace authorization caps flight at 200 feet AGL, comply with the authorization. Check which limit controls each scenario.</p>'
        },
        {
          title: "Registration and Remote ID",
          body: '<p>Register <strong>each</strong> drone flown under Part 107, including one under 250 g. The FAA’s Part 48 online registration is normally $5 per aircraft for three years. Mark the outside of the aircraft with the registration number so it is legible and always carry the registration certificate when flying. The registration number and Remote ID serial number serve different purposes.</p><p>Part 89 generally requires Remote ID for drones that are registered or required to be registered. A <strong>Standard Remote ID</strong> aircraft broadcasts identifying and location data, including the control station location. A compliant <strong>broadcast module</strong> retrofits an aircraft, broadcasts the takeoff location and requires the person at the controls to be able to see the aircraft throughout the flight. Add the applicable Remote ID serial number to the registration. A drone without Remote ID equipment may operate within an <strong>FAA-Recognized Identification Area (FRIA)</strong> if both the drone and the person at the controls stay inside its boundaries and visual line of sight is maintained.</p><p>Check that the required broadcast works before takeoff. If a required broadcast stops during flight, land as soon as practicable. Part 107 also generally prohibits turning on an ATC transponder or transmitting with ADS-B Out unless the FAA authorizes it.</p>'
        },
        {
          title: "Preflight, prohibited conduct, and moving platforms",
          body: '<p>Check local weather, airspace, restrictions, people, property and other hazards. Brief the crew on roles, operating conditions, contingency and emergency procedures. Verify safe condition, control links, available power, secure loads and continuing controllability, and confirm eligibility before flying over people. End the flight when you know or have reason to know the system is no longer safe.</p><p>From a <strong>moving land or water vehicle</strong>, the baseline rule permits flight only over a sparsely populated area and only when you are not transporting another person’s property for compensation or hire. Operation from a moving aircraft needs special approval. Flying <em>from</em> a moving vehicle and flying <em>over an occupant</em> are governed by different rules. Part 107 prohibits hazardous-material carriage and careless or reckless operation. An object may be dropped only when doing so creates no undue hazard. Part 107 carriage of another person’s property for pay is subject to additional restrictions, including visual line of sight, staying within one state and a combined takeoff weight under 55 pounds.</p><p>The PIC, controller and VO are subject to the alcohol and drug rules. Do not serve in those roles within eight hours after drinking, while under the influence, at a blood or breath alcohol concentration of 0.04% or more, or while using a drug that affects faculties contrary to safety. An impairing medication or other physical or mental condition can also disqualify you from serving.</p>'
        },
        {
          title: "Emergencies, reports, waivers and authorizations",
          body: '<p>In an in-flight emergency that requires immediate action, the remote PIC may deviate from Part 107 as far as needed to handle the emergency. Send the FAA a written account of the deviation if requested. Separately, report a qualifying safety event to the FAA within <strong>10 calendar days</strong>. The trigger is serious injury, any loss of consciousness, or damage to property other than the drone when repair costs exceed $500 or a total loss has a fair market value over $500. Exactly $500 alone does not cross the damage threshold. Use FAA DroneZone or contact the local FAA Flight Standards District Office.</p><p>An <strong>airspace authorization</strong> permits operation in specified controlled airspace subject to conditions. An FAA <strong>waiver</strong> permits a deviation from an eligible Part 107 provision when you show how your operation can be conducted safely. Apply for the necessary permissions separately and comply with both sets of terms. The FAA waiver portal is Aviation Integrated Safety (AIS) Services. Section 107.205 lists waivable provisions, including operating limits, VLOS, use of a VO, multiple aircraft, certain night-lighting requirements and operations over people or moving vehicles. Hazardous-material carriage is outside that list and would require a separate exemption. Waivers of §§ 107.25 and 107.31 cannot authorize the carriage of another person’s property for compensation or hire.</p><p>As checked December 11, 2026, the federal Part 108 rulemaking for routine beyond-visual-line-of-sight operations was still under review. The current Part 107 VLOS rule applies unless you have an applicable waiver or other authorization.</p>'
        }
      ],
      takeaways: [
        "Less than 55 lb at takeoff includes every attachment and payload.",
        "The remote PIC has final authority and must be able to take direct control immediately when supervising an uncertificated controller.",
        "Baseline limits are 400 ft AGL, 87 kt groundspeed, 3 statute miles visibility, and 500 ft below / 2,000 ft horizontally from clouds.",
        "Part 107 requires individual drone registration even below 250 g. Know the three Remote ID operating options.",
        "Keep knowledge current every 24 calendar months. Report a qualifying safety event within 10 calendar days."
      ],
      sources: [part107, certification, bulletin, register, dronezone, remoteId, part89, waiver, pending, intoxicants, checklist]
    },
    {
      id: "night-people",
      title: "Night flights and operations over people",
      summary: "Work through twilight, visual illusions, the four over-people categories, and moving-vehicle rules.",
      sections: [
        {
          title: "Night, civil twilight and lighting",
          body: '<p>Routine Part 107 night flight is allowed when the remote PIC has completed the applicable initial knowledge test or training after April 6, 2021 and the aircraft has lighted anti-collision lighting visible for <strong>at least 3 statute miles</strong>, flashing sufficiently to avoid a collision. The light has the same requirement during civil twilight. Outside Alaska, Part 107 defines the civil-twilight periods as the 30 minutes before official sunrise and the 30 minutes after official sunset for this lighting rule. In Alaska, use the Air Almanac. The PIC may reduce the light’s intensity for safety but may not extinguish it under this rule.</p><p>Determine the applicable permission for controlled airspace at the date and time of the flight. Night qualification and lighting do not replace airspace authorization. Seeing a strobe from far away also does not establish the visual line of sight needed to determine position, attitude and direction and scan for hazards. The 3-statute-mile flight visibility rule remains separate from the lighting rating.</p>'
        },
        {
          title: "Recognize night vision limits and illusions",
          body: '<p>Cones in the center of the retina give sharp detail and color in good light. Rods away from the center are more useful in dim light but give less detail and color. Allow about <strong>30 minutes</strong> for good adaptation to darkness. Bright displays, lights or white flashlights can impair that adaptation. Lower screen brightness as appropriate and make short, overlapping scans slightly to the side of a faint target.</p><p><strong>Autokinesis:</strong> A stationary light appears to move after you stare at it against a dark background. Move your gaze and compare it with fixed references. <strong>False horizon:</strong> Sloping rows of lights, a cloud bank or an obscured horizon can create a misleading sense of level. Cross-check aircraft orientation and known landmarks. Unlit wires, obstacles and terrain can disappear into the background. Walk the site in daylight if possible, identify alternate landing areas and brief lost-orientation and loss-of-link procedures.</p>'
        },
        {
          title: "Start with who is below the flight path",
          body: '<p>A Part 107 flight over a person must fit a § 107.39 exception, an applicable Subpart D category or a waiver. Direct participants are people necessary to conduct the operation safely, such as the pilot or a briefed VO. Notice or consent alone does not make a spectator a participant. A person under a covered structure or inside a <strong>stationary</strong> vehicle qualifies for the shelter exception when it offers reasonable protection from a falling aircraft. A brief crossing directly above a person still counts as operating over that person.</p>'
        },
        {
          title: "Aircraft eligibility and the four categories",
          body: '<dl><dt><strong>Category 1 · Weight and exposed parts</strong></dt><dd>0.55 lb or less at takeoff and throughout the operation, including guards and accessories. There can be no exposed rotating parts that could lacerate skin on impact. A nominal 249 g label alone does not establish eligibility.</dd><dt><strong>Category 2 · Lower injury threshold</strong></dt><dd>Injury severity must stay below the equivalent of 11 ft-lb transferred by a rigid object on impact. The aircraft must have no qualifying exposed parts or safety defects, have an FAA-accepted declaration of compliance and be marked for the category.</dd><dt><strong>Category 3 · Restricted operations</strong></dt><dd>Injury severity must stay below the equivalent of 25 ft-lb. Comparable exposed-part, defect, declaration and labeling requirements apply. Never use Category 3 over an open-air assembly. Over other people, stay within or over a closed or restricted site where everyone is on notice, or avoid sustained flight over anyone other than direct participants or people under adequate shelter.</dd><dt><strong>Category 4 · Airworthiness certificate</strong></dt><dd>The aircraft must hold a Part 21 airworthiness certificate and follow FAA-approved operating limitations that permit the operation. Specific maintenance, inspection and recordkeeping requirements apply.</dd></dl><p>For Category 2 and 3, verify the actual aircraft and configuration in the FAA-accepted declaration and follow the applicable operating instructions. Replace a missing or damaged category label with a correct, legible and prominent label in English before the operation. An aircraft can qualify in more than one configuration if the remote PIC cannot switch inadvertently.</p>'
        },
        {
          title: "Crowds versus moving vehicles",
          body: '<p>A stadium crowd, concert or parade can be an <strong>open-air assembly</strong>. Consider whether people can move away freely and judge the specific setting. Hovering, repeating passes or circling above some portion of an assembly constitutes sustained flight. A one-time incidental transit across part of the gathering on an unrelated point-to-point flight is treated differently, but the general rules for flying over people still apply. For Categories 1, 2 and 4, sustained flight over an open-air assembly requires compliance with the Remote ID broadcast options listed in the rule. Category 3 prohibits flight over an open-air assembly even when the aircraft broadcasts.</p><p>Flight over a <strong>person inside a moving vehicle</strong> must meet the relevant category. In Categories 1–3, remain within or over a closed or restricted-access site throughout the operation with all occupants there on notice, or avoid sustained flight over moving vehicles. Category 4 requires operating limitations that allow the flight. Following traffic along a public road would be sustained flight, while an incidental crossing may satisfy the non-sustained condition if the other rules are met.</p>'
        }
      ],
      takeaways: [
        "Night requires applicable updated test or training. Night and civil twilight require qualifying anti-collision lighting.",
        "Use off-center scanning for faint targets and preserve your dark adaptation.",
        "Category 1 includes all attached equipment in the 0.55 lb limit. Categories 2 and 3 require declarations and labels. Category 4 requires an airworthiness certificate.",
        "Category 3 prohibits flight over open-air assemblies. For Categories 1, 2 and 4, sustained flight above an assembly requires the specified Remote ID broadcast compliance.",
        "Flying over occupants in moving vehicles has its own conditions under § 107.145."
      ],
      sources: [rule(29), people, vision, rule(39), rule(110), rule(115), rule(120), rule(125), rule(130), rule(135), rule(140), rule(145), traffic]
    }
  ];

  const question = (topic, prompt, choices, answer, explanation, reference) => ({
    topic, prompt, choices, answer, explanation, source: reference
  });
  const rules = (prompt, choices, answer, explanation, reference) =>
    question("rules", prompt, choices, answer, explanation, reference);
  const night = (prompt, choices, answer, explanation, reference) =>
    question("night-people", prompt, choices, answer, explanation, reference);

  const questions = [
    rules("A pilot agrees to photograph a neighbor’s roof so a contractor can plan a repair. The pilot receives no money. Which rule generally governs the outdoor flight?",
      ["The recreational exception because no money changes hands", "Part 107 because the flight has a nonrecreational purpose", "The recreational exception if the drone weighs less than 250 g"], 1,
      "The purpose of the flight determines whether it is solely recreational. Imagery used to plan a roof repair serves a nonrecreational purpose.", certification),
    rules("A drone weighs 51 lb with batteries before a 4 lb instrument is attached. How does the rule classify its 55 lb takeoff weight?",
      ["It qualifies as a small unmanned aircraft because the battery is removable", "It qualifies as a small unmanned aircraft because the instrument is removable", "It falls outside the Part 107 definition of small unmanned aircraft"], 2,
      "The maximum is strictly less than 55 lb on takeoff, including everything on board and attached.", rule(3)),
    rules("A 16-year-old who meets the language and safety requirements is pursuing the regular UAG certification path. What should the applicant get before scheduling the test?",
      ["An FAA Tracking Number from IACRA", "A registration number for the aircraft used at the test center", "A third-class FAA medical certificate"], 0,
      "Create an IACRA account to obtain an FTN before scheduling the UAG with the FAA’s testing provider.", certification),
    rules("The test center gives a candidate an Airman Knowledge Test Report marked as failed. When is the earliest the candidate can reapply to take UAG?",
      ["After seven calendar days", "After fourteen calendar days", "After thirty calendar days"], 1,
      "The retest waiting period after a failed UAG is 14 calendar days. Bring the failed test report for retest authorization.", rule(71)),
    rules("A pilot last completed recurrent training on March 8, 2026. Which is the last date covered by that training for knowledge recency?",
      ["March 31, 2028", "March 8, 2028", "February 29, 2028"], 0,
      "Section 107.65 uses calendar months. The training covers the pilot through the final day of March 2028.", rule(65)),
    rules("A coworker without a remote pilot certificate wants to manipulate the controls during a Part 107 photo flight. When is this allowed?",
      ["When the coworker has taken TRUST and the aircraft is registered", "When a certificated employee is reachable by radio from another site", "When the remote PIC directly supervises the coworker and can immediately take direct control"], 2,
      "An uncertificated controller may fly under direct supervision only when the remote PIC can take direct control immediately.", rule(12)),
    rules("A client tells the camera operator to extend the flight after the remote PIC calls for landing. Who has final authority over the flight?",
      ["The client, because they commissioned the flight", "The remote pilot in command", "The person currently manipulating the controls"], 1,
      "The designated remote PIC has final authority and responsibility even when another person is manipulating the controls.", rule(19)),
    rules("The crew can see the drone using a camera feed, but the drone has gone behind a building and none of them has a direct view. How does that affect an ordinary Part 107 flight?",
      ["The camera feed provides VLOS if the drone remains within control-link range", "VLOS is satisfied if a second camera can see the drone from the ground", "The crew has lost VLOS required for ordinary Part 107 flight"], 2,
      "VLOS uses unaided direct vision, except for corrective lenses. A feed or other device does not replace that capability throughout the flight.", rule(31)),
    rules("One visual observer is asked to cover two separate Part 107 aircraft flying simultaneously. What must the crews do under the baseline rule?",
      ["Use a separate observer for each operation if both need an observer", "Share one observer as long as the aircraft fly below 200 ft AGL", "Share one observer whenever both aircraft have different remote PICs"], 0,
      "Absent a waiver, a person may act as a visual observer for only one unmanned aircraft operation at a time.", rule(35)),
    rules("A crewed helicopter approaches a mapping drone’s operating area from below. What should the remote pilot do?",
      ["Maintain the mapping pass because the drone arrived first", "Yield and stay well clear of the helicopter", "Maintain position if the helicopter is below 400 ft AGL"], 1,
      "A small UAS must yield to other aircraft at any altitude. Give way early and do not create a collision hazard.", rule(37)),
    rules("A 220 ft tower stands on flat ground. The aircraft will stay within 400 ft of the structure. Assuming no competing restrictions, what is the maximum altitude allowed by the structure exception?",
      ["400 ft AGL", "420 ft AGL", "620 ft AGL"], 2,
      "Within the 400 ft radius, the aircraft may fly up to 400 ft above the top of the structure. Here the maximum is 220 + 400 = 620 ft AGL.", rule(51)),
    rules("A flight’s observed visibility is 4 statute miles. The aircraft will be 450 ft below the nearest cloud and at least 3,000 ft horizontally from any other clouds. Which adjustment meets the baseline weather limits?",
      ["Descend enough to remain at least 500 ft below the nearest cloud", "Proceed because flight visibility exceeds 3 statute miles", "Proceed because 400 ft is enough below any cloud"], 0,
      "Visibility and cloud clearance are independent. The 450 ft vertical distance is short of the required 500 ft below the cloud.", rule(51)),
    rules("A drone is traveling at a groundspeed of 91 knots. It is below 400 ft AGL and all other conditions are within limits. Which change is required under ordinary Part 107 rules?",
      ["Reduce groundspeed to 100 knots", "Reduce groundspeed to 87 knots or less", "Reduce altitude while maintaining the same groundspeed"], 1,
      "Maximum permitted groundspeed is 87 knots (100 mph). Being below the altitude cap does not change it.", rule(51)),
    rules("The remote PIC plans to fly a 235 g aircraft for a paid inspection. What applies to FAA registration?",
      ["The aircraft must be registered for Part 107", "Registration is required only if a strobe raises its weight above 250 g", "A recreational fleet registration covers the inspection"], 0,
      "Each aircraft operated under Part 107 must be registered, including an aircraft lighter than 250 g.", register),
    rules("What position does a Remote ID broadcast module transmit in place of the control station location transmitted by a Standard Remote ID aircraft?",
      ["The nearest airport reference point", "The aircraft’s intended landing location", "The aircraft’s takeoff location"], 2,
      "The retrofit module broadcasts aircraft and takeoff-location information. Standard Remote ID includes the control station location.", remoteId),
    rules("A required Remote ID broadcast stops after takeoff from a permitted site. What must the pilot do?",
      ["Continue until the end of the planned mission as long as VLOS remains possible", "Land as soon as practicable", "Continue if the app still displays the launch point"], 1,
      "Part 89 requires the operator to land as soon as practicable after the required broadcast stops. Use the nearest suitable safe option.", part89),
    rules("A crew wants to fly an aircraft without Remote ID equipment within a FRIA. Which setup fits the FRIA operating conditions?",
      ["The pilot stands outside the FRIA, with just the drone inside", "The pilot stays inside while the drone crosses the boundary in sight", "Both the drone and person at the controls remain within the FRIA, and the operator maintains visual line of sight"], 2,
      "FRIA operations without Remote ID equipment require both the control manipulator and the aircraft to remain within the FRIA boundaries and maintain visual line of sight.", part89),
    rules("An RPIC is operating from a slowly moving boat over a sparsely populated area. The drone carries the operator’s own camera and all other conditions are met. What does the baseline moving-platform rule allow?",
      ["The flight may proceed from the moving boat", "The flight requires a waiver simply because the boat is moving", "The flight can proceed only if the boat is docked"], 0,
      "Operations from moving land or water vehicles are allowed over sparsely populated areas when not carrying another person’s property for compensation or hire.", rule(25)),
    rules("A pilot wants to carry a package identified as hazardous material under federal transportation rules. Which path applies under Part 107?",
      ["A standard Part 107 waiver for the carriage prohibition", "An exemption or other applicable regulatory authority beyond ordinary Part 107", "A controlled-airspace authorization permitting the carriage"], 1,
      "Section 107.36 prohibits carrying hazardous material. Section 107.205 does not list § 107.36 as eligible for a Part 107 waiver.", rule(205)),
    rules("A propeller defect creates an in-flight emergency that requires immediate action. The remote PIC deviates from an applicable Part 107 rule only as needed to avoid injuring anyone. When must the PIC submit a written report of the deviation under § 107.21?",
      ["Only when requested by the FAA Administrator", "By the end of the flight day", "Automatically within 10 calendar days"], 0,
      "The deviation report is required upon the Administrator’s request. Section 107.9 has separate rules for qualifying safety events.", rule(21)),
    rules("A drone crash causes $501 in repair costs to a parked car and no injuries. How soon must the remote PIC report the safety event to the FAA?",
      ["Within 24 hours", "Within 30 calendar days", "Within 10 calendar days"], 2,
      "Repair costs greater than $500 to property other than the small unmanned aircraft trigger a report within 10 calendar days.", rule(9)),
    rules("After last drinking alcohol six hours ago, a visual observer reports feeling fine and has a zero blood alcohol reading. What must the crew do?",
      ["Let the observer serve, provided the PIC manipulates the controls", "Use another eligible observer or wait until eight hours have passed and the observer is otherwise fit", "Let the observer serve if the drone stays below 200 ft AGL"], 1,
      "The eight-hour minimum applies independently of the alcohol concentration and impairment restrictions, including to visual observers.", intoxicants),

    night("Official sunset is at 7:10 p.m. outside Alaska. The pilot will fly at 7:25 p.m. What lighting is required under § 107.29?",
      ["An operating anti-collision light visible for at least 3 statute miles with an adequate flash rate", "Steady position lights visible for one statute mile", "No additional lighting until 7:40 p.m."], 0,
      "Under § 107.29, the period through 30 minutes after official sunset is civil twilight. The flashing anti-collision requirement already applies.", rule(29)),
    night("During a night flight, the anti-collision light reflects off a nearby white surface and impairs safe visual observation. What may the remote PIC do under § 107.29?",
      ["Turn the light off for the rest of the mission", "Replace the light with a phone’s flashlight during the flight", "Reduce the light intensity when that improves safety while keeping the light operating"], 2,
      "The PIC may reduce intensity when operating conditions make that safer, but cannot extinguish the light under the rule.", rule(29)),
    night("A recently certificated remote PIC plans to operate at night in a Class D surface area. The drone has qualifying lighting. What else is required?",
      ["The lighting removes the requirement for ATC authorization", "Prior ATC authorization covering the flight location and time", "Filing a VFR flight plan with Flight Service"], 1,
      "Night qualification and anti-collision lighting do not replace the prior authorization required in Class D airspace.", rule(41)),
    night("During setup at night, a faint stationary light appears to drift after a pilot stares at it. What is the best explanation and response?",
      ["Autokinesis. Shift the gaze and compare the light with a known reference.", "Dark adaptation. Increase display brightness until the light looks sharper.", "Ground-effect drift. Increase transmitter power and look straight at the light."], 0,
      "Autokinesis is apparent movement of a fixed point against a dark background after sustained fixation. Use scanning and other known visual references.", vision),
    night("A Category 1 configuration weighs 0.54 lb. Adding its night strobe raises takeoff weight to 0.57 lb. All rotating parts are safely enclosed. What changes?",
      ["Category 1 eligibility remains because the aircraft was below the limit without the strobe", "Category 1 eligibility remains if the strobe has its own battery", "That configuration exceeds the Category 1 weight limit"], 2,
      "The 0.55 lb cap includes the strobe and anything else on board or attached, at takeoff and throughout the operation.", rule(110)),
    night("An eligible Category 2 aircraft is prepared to hover over a packed outdoor concert. Which extra condition applies specifically to sustained flight over the assembly?",
      ["Mark the aircraft with a second Category 2 label", "Meet the applicable Part 89 Remote ID broadcast requirements", "Ask the venue operator to announce the flight over the speakers in lieu of Remote ID"], 1,
      "Sustained flight over an open-air assembly in Category 2 requires the specified broadcast compliance under § 89.110 or § 89.115(a).", rule(115)),
    night("An operator has a Category 3 aircraft with Remote ID and wants to make a quick pass directly over a parade crowd. How does Category 3 apply?",
      ["It prohibits flight over an open-air assembly, even during a quick pass", "It allows a single pass if the aircraft is equipped with Remote ID", "It allows the pass if the parade organizer approves it"], 0,
      "Category 3 operation over an open-air assembly is prohibited. Its site and sustained-flight alternatives apply to situations outside assemblies.", rule(125)),
    night("A drone is to be operated over uninvolved people under Category 4. Which aircraft document forms the basis for that eligibility?",
      ["A declaration for Category 2 operations", "A Remote ID broadcast module serial number", "A Part 21 airworthiness certificate with compatible operating limitations"], 2,
      "Category 4 requires a Part 21 airworthiness certificate, operating limitations that permit the mission, and continued airworthiness measures.", rule(140)),
    night("A Category 2 aircraft will follow an occupied moving car along an unrestricted public road for several blocks. What does the baseline rule allow?",
      ["Sustained flight because Category 2 is eligible over people", "The proposed sustained vehicle overflight is outside the baseline rule at this site", "Sustained flight if the driver agrees to be filmed"], 1,
      "For Category 1–3, sustained flight above moving vehicles requires a closed or restricted-access site with occupants on notice. Consent does not make a public road a restricted site.", rule(145)),
    night("A flight path passes above a bystander seated in a parked hard-roof vehicle that provides reasonable protection from a falling drone. Which provision can permit the overflight without relying on a Subpart D category?",
      ["The stationary vehicle shelter provision", "The moving vehicle provision", "The provision for people directly participating in the operation"], 0,
      "A person inside a stationary vehicle that provides reasonable protection is covered by § 107.39(b). A bystander does not become a participant simply by observing.", rule(39)),
    rules("A 15-year-old applicant has already passed the UAG test. At what age can the FAA issue the remote pilot certificate if all other requirements are met?",
      ["15", "16", "18"], 1,
      "The ability to take the test earlier is separate from certificate eligibility. Section 107.61 requires a minimum age of 16 for certification.", rule(61)),
    rules("A current private pilot with a qualifying flight review is applying for an initial remote pilot certificate. Which FAA course is an alternative to the regular UAG test?",
      ["ALC-677, the standard Part 107 recurrent course", "TRUST, the recreational safety test", "ALC-451, the initial small UAS course for eligible Part 61 pilots"], 2,
      "ALC-451 is the initial training pathway for holders of a qualifying Part 61 certificate other than a student pilot certificate who meet the flight-review requirement. The applicant still submits the application and verifies identity.", certification),
    rules("An applicant has passed UAG but the certificate application is still pending. The applicant plans to act as the only PIC on a Part 107 photo survey tomorrow. What must happen first?",
      ["The applicant must receive at least the temporary remote pilot certificate", "The applicant may use the passing score report in place of a certificate", "The applicant may act as PIC when the aircraft is already registered"], 0,
      "The passing test report is evidence used to apply for certification. Acting as remote PIC generally requires the actual certificate and knowledge recency.", rule(12)),
    rules("A local police officer requests the remote PIC’s certificate and identification at a Part 107 flight site. Who may request these items for inspection?",
      ["Only an FAA representative", "Federal, state, or local law enforcement, among the authorities identified in § 107.7", "Only the state office where the pilot is registered"], 1,
      "Section 107.7 authorizes Federal, State and local law enforcement as well as the FAA Administrator and authorized NTSB and TSA representatives to request certificate and identification for inspection.", rule(7)),
    rules("Thirty-five days have passed since a remote pilot changed permanent mailing addresses. The pilot has not informed the FAA and plans to act as PIC. What should the pilot do?",
      ["Wait until the next recurrent training to update the address", "Exercise certificate privileges as long as the address in DroneZone is current", "Notify the FAA of the new permanent mailing address before exercising certificate privileges"], 2,
      "Under § 107.77, after 30 days the pilot may not exercise remote pilot certificate privileges until the FAA has been notified.", rule(77)),
    rules("An applicant intentionally copies a UAG exam question while taking the test. What consequence can follow under Part 107?",
      ["A one-year prohibition on applying for the covered certificate or rating or taking a test under Part 107", "A 14-day wait with no other consequence", "A warning only if the applicant did not give the copy to someone else"], 0,
      "Intentionally copying an exam is prohibited. If the FAA makes a finding, § 107.69 imposes a one-year prohibition on applying for the certificate or rating and taking any test under Part 107.", rule(69)),
    rules("During a hard landing, only the drone is damaged, with $1,000 in repair costs. Nobody is injured and no other property is damaged. What does § 107.9 require on these facts?",
      ["A report because all repair costs above $500 count", "A report because the cost of the drone is above $500", "No § 107.9 report based solely on the drone’s own damage"], 2,
      "Section 107.9 excludes damage to the small unmanned aircraft itself from the property threshold. No injury, loss of consciousness or qualifying external property damage is specified.", rule(9)),
    rules("A person briefly loses consciousness during a drone strike, then regains consciousness and declines further treatment. No property damage occurs. What does § 107.9 require?",
      ["Report within 10 calendar days", "Report only if hospital treatment is required", "No report because the person recovered and property damage was zero"], 0,
      "Any loss of consciousness is independently reportable to the FAA within 10 calendar days under § 107.9.", rule(9)),
    rules("A pilot wants to control a drone from a moving airplane above an unpopulated area. Which rule applies without a waiver?",
      ["The flight is permitted above a sparsely populated area", "Operation from the moving aircraft is prohibited", "The flight is permitted if the drone carries only the operator’s camera"], 1,
      "The sparsely populated-area exception applies to a moving land or water vehicle. It does not allow operation from a moving aircraft.", rule(25)),
    rules("A drone is to release a lightweight marker onto an empty, secured test pad. Which Part 107 condition governs dropping this object?",
      ["An authorization from the nearest tower is always required for the drop", "The drop is prohibited regardless of its circumstances", "The drop must create no undue hazard to people or property"], 2,
      "Section 107.23 prohibits dropping an object in a manner that creates an undue hazard. Evaluate the drop area, drift and possible consequences before release.", rule(23)),
    rules("Before a flight using a visual observer, the pilot learns their usual radio channel has stopped working. When can the planned operation proceed with that observer?",
      ["When the crew has another method that maintains effective communication at all times", "When the observer records a video to provide a report after landing", "When the pilot tells the observer the route and no longer needs to communicate"], 0,
      "When a VO is used, the PIC, controller and VO must maintain effective communication and coordinate to scan for hazards and track the drone.", rule(33)),
    rules("A manufacturer uses ADS-B Out on a drone that is being flown under Part 107. When may it be switched into transmit mode?",
      ["Any time when flying in Class G airspace", "When the FAA Administrator authorizes it", "When flying in Class C airspace because the aircraft has an ATC authorization to enter"], 1,
      "Section 107.53 prohibits transmitting ADS-B Out under Part 107 unless otherwise authorized by the Administrator. Ordinary airspace authorization does not alone grant that permission.", rule(53)),
    rules("A drone is 450 ft horizontally from a 300 ft tower on flat ground. Assuming no other structure, waiver or airspace restriction, what altitude cap applies at that point?",
      ["700 ft AGL", "300 ft AGL", "400 ft AGL"], 2,
      "The higher structure-based cap applies only within 400 ft of the structure. Outside that radius, the default cap is 400 ft AGL.", rule(51)),
    rules("Weather looks clear from a distant airport’s observation point, but the crew measures only 2.5 statute miles of flight visibility at its control station. What applies under Part 107?",
      ["Delay the flight until local flight visibility meets the 3 statute mile minimum", "Use the airport observation in place of local flight visibility", "Proceed if the crew has a visual observer"], 0,
      "The 3 statute mile flight visibility is measured from the control station. A different location’s observation and a VO do not replace the local requirement.", rule(51)),
    rules("A plan needs to exceed a standard operating limit in § 107.51, and the site also requires Class C authorization. What must the operator obtain for that plan?",
      ["Only a Class C airspace authorization", "The applicable operating-limit waiver and the airspace authorization", "Only a § 107.51 waiver because it supersedes the need for airspace authorization"], 1,
      "The operating-limit waiver and approval to use the controlled airspace address separate requirements. Plan to have a valid approval for each and follow both sets of conditions.", traffic),
    rules("A pilot wants a § 107.31 waiver to fly beyond visual line of sight and carry a customer’s property for hire. Can this provision be waived for that purpose?",
      ["Yes, if the customer’s package is below 1 pound", "Yes, if the route remains entirely in the same state", "No, § 107.205 excludes that for-hire carriage from a § 107.31 waiver"], 2,
      "Section 107.205(c) does not allow a § 107.31 waiver for the carriage of another person’s property for compensation or hire.", rule(205)),
    rules("An applicant is planning a night operation with anti-collision lighting that does not meet § 107.29. Which requirement is listed as waivable under § 107.205?",
      ["The applicable anti-collision lighting requirement", "The pilot’s night knowledge training requirement", "All requirements under Part 89"], 0,
      "Section 107.205(b) identifies § 107.29(a)(2) and (b), which cover night and civil-twilight anti-collision lighting. It does not list the night knowledge requirement in § 107.29(a)(1).", rule(205)),

    night("Which part of the eye helps detect a faint light by looking slightly to one side of it in a dark environment?",
      ["The center of the retina, because cones are most effective at low light", "The outer areas of the retina, because rods are more effective in dim light", "The optic disc, because it contains the most photoreceptors"], 1,
      "Rods outside the center of the retina are more sensitive at low light levels. Looking slightly off-center helps place the faint target on that part of the retina.", vision),
    night("The intended flight is outside Alaska during the period that begins 20 minutes before official sunrise. How does § 107.29 treat that period?",
      ["It is civil twilight and calls for qualifying flashing anti-collision lighting", "The civil twilight requirement begins at official sunrise", "It is daylight if the pilot can already see the horizon"], 0,
      "Section 107.29 defines morning civil twilight outside Alaska as beginning 30 minutes before official sunrise and ending at sunrise.", rule(29)),
    night("A drone weighs 0.50 lb with all equipment, but its exposed rotating propellers could lacerate skin on impact. What does that mean for Category 1 eligibility?",
      ["It is eligible because it weighs under 0.55 lb", "It is eligible when the flight over a person is momentary", "It fails Category 1 eligibility because of the exposed rotating parts"], 2,
      "Category 1 sets two independent conditions. The aircraft must meet the weight cap and have no exposed rotating parts that could lacerate skin on impact.", rule(110)),
    night("An aircraft with suitable guarding and no safety defects has an injury severity equivalent to the impact of a rigid object transferring 11 foot-pounds. Does it meet the Category 2 injury criterion?",
      ["Yes, because 11 foot-pounds is inclusive", "No, injury must be less severe than that threshold", "Yes, provided the operation is restricted to a closed site"], 1,
      "Category 2 excludes injury severity equivalent to or greater than the specified 11 foot-pound impact. A controlled site does not change Category 2 aircraft eligibility.", rule(120)),
    night("The Category 2 label falls off a drone with confirmed Category 2 eligibility. What must the remote PIC do before conducting a Category 2 operation over people?",
      ["Use the existing declaration as a substitute for the aircraft label", "Apply the label only when sustained flight over an assembly is planned", "Apply a correct, legible and prominent Category 2 label in English that will remain for the operation"], 2,
      "Section 107.135 requires the remote PIC to replace a damaged, destroyed or missing category label before operations over human beings.", rule(135)),
    night("An eligible Category 3 aircraft will hover above employees at a closed industrial site that is not an open-air assembly. What condition allows this operation within the site?",
      ["All people in the closed site must be on notice that the drone may fly over them", "Only the site owner needs notice", "Category 3 allows the hover at any location as long as Remote ID broadcasts"], 0,
      "A closed or restricted-access site with all people on notice is one of the § 107.125 routes for operations over people outside open-air assemblies.", rule(125)),
    night("A sports fan sees a sign that drones are filming an outdoor match and stays to watch. What does that notice establish about the fan’s role?",
      ["The fan has become a directly participating crewmember", "The fan remains a nonparticipant unless they have a role necessary for safe operation", "The fan is now covered by the stationary vehicle shelter exception"], 1,
      "A direct participant plays a role necessary for safely conducting the operation. Notice alone does not convert a spectator into a direct participant.", people)
  ];

  window.rules = { lessons, questions };
})();
