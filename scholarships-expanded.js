// Source-reviewed expansion, 26 December 2026. Dates are snapshots, not live availability.
(()=>{const updates = {"nsp-2026-01": "2026-12-31", "nsp-2026-02": "2026-12-31", "nsp-2026-03": "2026-12-31", "nsp-2026-04": "2026-12-31", "nsp-2026-05": "2026-12-31", "nsp-2026-06": "2026-12-31", "nsp-2026-07": "2026-12-31", "nsp-2026-08": "2026-12-31", "nsp-2026-09": "2026-12-31", "nsp-2026-10": "2026-12-31", "nsp-2026-11": "2026-12-31", "nsp-2026-12": "2026-12-31", "nsp-2026-13": "2026-10-31", "nsp-2026-14": "2026-12-31", "nsp-2026-15": "2026-12-11", "nsp-2026-16": "2026-12-31", "nsp-2026-17": "2026-12-31", "nsp-2026-18": "2026-12-31", "nsp-2026-19": "2026-12-31", "nsp-2026-20": "2026-12-31", "nsp-2026-21": "2026-12-31", "nsp-2026-22": "2026-12-11", "nsp-2026-23": "2026-12-31", "nsp-2026-24": "2026-10-31", "nsp-2026-25": "2026-12-31", "nsp-2026-26": "2026-12-31", "nsp-2026-27": "2026-12-31", "nsp-2026-28": "2026-12-31", "nsp-2026-29": "2026-12-31", "nsp-2026-30": "2026-12-31", "nsp-2026-31": "2026-12-31"};
window.FUNDMENT_PROGRAMS=(window.FUNDMENT_PROGRAMS||[]).map(p=>{
 const q={studyScope: p.id.startsWith('nos-')?'international':'domestic',studyDestination:p.id.startsWith('nos-')?'Multiple countries':'India',...p};
 if(!updates[p.id])return q;
 const deadline=updates[p.id],open=deadline>='2026-12-26';
 q.deadline=deadline;q.window=open?'open':'check';q.sourceDate='Official NSP listing reviewed 26 Dec 2026 · snapshot';
 q.note='Official NSP 2026–27 student application listing reviewed 26 Dec 2026. '+(open?'Listed application deadline ':'Listed closure date ')+deadline+'. Recheck scheme specification and any subsequent changes.';
 q.sourceUrl='https://scholarships.gov.in/All-Scholarships';
 if(p.id==='nsp-2026-28'){q.name='PM-USP CSSS — College & University Students (Fresh / renewal)';q.renewalOnly=false;q.freshRenewal='Fresh and renewal per NSP homepage announcement.';q.description='Central sector scholarship for eligible college and university students; the official NSP homepage lists fresh and renewed applications through 31 Dec 2026.';q.eligibility=q.eligibility.filter(t=>!t.includes('Renewal applicants only'));}
 if(p.id==='nsp-2026-14'){q.note+=' NSP homepage lists temporary fresh-application restrictions for Rajasthan, Kerala and Karnataka; verify before applying.';}
 if(q.renewalOnly)q.note+=' Renewal only in listed window.';
 return q;
});
window.FUNDMENT_PROGRAMS.push(...[
  {
    "id": "assam-st-pre",
    "name": "Pre-Matric Scholarship for ST Students (Classes IX–X) — Assam",
    "department": "National Scholarship Portal / Assam",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "School"
    ],
    "states": [
      "Assam"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Assam programme listed for AY 2026–27. Intended for sT students in classes 9–10.",
    "eligibility": [
      "ST students in classes 9–10",
      "Check applicable domicile, income, academic and institution requirements in the scheme specification."
    ],
    "award": "Amount and benefit schedule not captured; see official specification.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "2026-10-06",
    "window": "check",
    "url": "https://scholarships.gov.in/allschemesdomicile?stateidschems=60",
    "source": "National Scholarship Portal / Assam — official source",
    "sourceUrl": "https://scholarships.gov.in/allschemesdomicile?stateidschems=60",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Student application date taken from the official state NSP listing on 26 Dec 2026. Verification deadlines are different. Recheck the portal for any changes.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "assam-sc-occupation",
    "name": "Pre-Matric Scholarship for Children of Parents in Specified Occupations — Assam",
    "department": "National Scholarship Portal / Assam",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "School"
    ],
    "states": [
      "Assam"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Assam programme listed for AY 2026–27. Intended for children in classes 1–10 whose parents or guardians meet the scheme occupation criteria.",
    "eligibility": [
      "Children in classes 1–10 whose parents or guardians meet the scheme occupation criteria",
      "Check applicable domicile, income, academic and institution requirements in the scheme specification."
    ],
    "award": "Amount and benefit schedule not captured; see official specification.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "2026-12-27",
    "window": "open",
    "url": "https://scholarships.gov.in/allschemesdomicile?stateidschems=60",
    "source": "National Scholarship Portal / Assam — official source",
    "sourceUrl": "https://scholarships.gov.in/allschemesdomicile?stateidschems=60",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Student application date taken from the official state NSP listing on 26 Dec 2026. Verification deadlines are different. Recheck the portal for any changes.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "assam-obc-post",
    "name": "Post-Matric Scholarship for OBC Students — Assam",
    "department": "National Scholarship Portal / Assam",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "School",
      "Undergraduate",
      "Postgraduate",
      "Diploma / Technical"
    ],
    "states": [
      "Assam"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Assam programme listed for AY 2026–27. Intended for oBC learners pursuing eligible post-matric education.",
    "eligibility": [
      "OBC learners pursuing eligible post-matric education",
      "Check applicable domicile, income, academic and institution requirements in the scheme specification."
    ],
    "award": "Amount and benefit schedule not captured; see official specification.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "2026-09-30",
    "window": "check",
    "url": "https://scholarships.gov.in/allschemesdomicile?stateidschems=60",
    "source": "National Scholarship Portal / Assam — official source",
    "sourceUrl": "https://scholarships.gov.in/allschemesdomicile?stateidschems=60",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Student application date taken from the official state NSP listing on 26 Dec 2026. Verification deadlines are different. Recheck the portal for any changes.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "assam-sc-pre",
    "name": "Pre-Matric Scholarship for SC Students (Classes IX–X) — Assam",
    "department": "National Scholarship Portal / Assam",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "School"
    ],
    "states": [
      "Assam"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Assam programme listed for AY 2026–27. Intended for sC students in classes 9–10.",
    "eligibility": [
      "SC students in classes 9–10",
      "Check applicable domicile, income, academic and institution requirements in the scheme specification."
    ],
    "award": "Amount and benefit schedule not captured; see official specification.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "2026-12-27",
    "window": "open",
    "url": "https://scholarships.gov.in/allschemesdomicile?stateidschems=60",
    "source": "National Scholarship Portal / Assam — official source",
    "sourceUrl": "https://scholarships.gov.in/allschemesdomicile?stateidschems=60",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Student application date taken from the official state NSP listing on 26 Dec 2026. Verification deadlines are different. Recheck the portal for any changes.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "assam-obc-pre",
    "name": "Pre-Matric Scholarship for OBC Students (Classes IX–X) — Assam",
    "department": "National Scholarship Portal / Assam",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "School"
    ],
    "states": [
      "Assam"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Assam programme listed for AY 2026–27. Intended for oBC learners in classes 9–10.",
    "eligibility": [
      "OBC learners in classes 9–10",
      "Check applicable domicile, income, academic and institution requirements in the scheme specification."
    ],
    "award": "Amount and benefit schedule not captured; see official specification.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "2026-09-30",
    "window": "check",
    "url": "https://scholarships.gov.in/allschemesdomicile?stateidschems=60",
    "source": "National Scholarship Portal / Assam — official source",
    "sourceUrl": "https://scholarships.gov.in/allschemesdomicile?stateidschems=60",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Student application date taken from the official state NSP listing on 26 Dec 2026. Verification deadlines are different. Recheck the portal for any changes.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "assam-st-post",
    "name": "Post-Matric Scholarship for ST Students — Assam",
    "department": "National Scholarship Portal / Assam",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "School",
      "Undergraduate",
      "Postgraduate",
      "Diploma / Technical"
    ],
    "states": [
      "Assam"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Assam programme listed for AY 2026–27. Intended for sT learners in eligible post-matric education.",
    "eligibility": [
      "ST learners in eligible post-matric education",
      "Check applicable domicile, income, academic and institution requirements in the scheme specification."
    ],
    "award": "Amount and benefit schedule not captured; see official specification.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "2026-10-06",
    "window": "check",
    "url": "https://scholarships.gov.in/allschemesdomicile?stateidschems=60",
    "source": "National Scholarship Portal / Assam — official source",
    "sourceUrl": "https://scholarships.gov.in/allschemesdomicile?stateidschems=60",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Student application date taken from the official state NSP listing on 26 Dec 2026. Verification deadlines are different. Recheck the portal for any changes.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "assam-sc-post",
    "name": "Post-Matric Scholarship for SC Students — Assam",
    "department": "National Scholarship Portal / Assam",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "School",
      "Undergraduate",
      "Postgraduate",
      "Diploma / Technical"
    ],
    "states": [
      "Assam"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Assam programme listed for AY 2026–27. Intended for sC learners in eligible post-matric education.",
    "eligibility": [
      "SC learners in eligible post-matric education",
      "Check applicable domicile, income, academic and institution requirements in the scheme specification."
    ],
    "award": "Amount and benefit schedule not captured; see official specification.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "2026-10-15",
    "window": "check",
    "url": "https://scholarships.gov.in/allschemesdomicile?stateidschems=60",
    "source": "National Scholarship Portal / Assam — official source",
    "sourceUrl": "https://scholarships.gov.in/allschemesdomicile?stateidschems=60",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Student application date taken from the official state NSP listing on 26 Dec 2026. Verification deadlines are different. Recheck the portal for any changes.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "manipur-obc-pre",
    "name": "PM YASASVI Pre-Matric Scholarship for OBC Students (Classes IX–X) — Manipur",
    "department": "National Scholarship Portal / Manipur",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "School"
    ],
    "states": [
      "Manipur"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Manipur programme listed for AY 2026–27. Intended for oBC students in classes 9–10.",
    "eligibility": [
      "OBC students in classes 9–10",
      "Check applicable domicile, income, academic and institution requirements in the scheme specification."
    ],
    "award": "Amount and benefit schedule not captured; see official specification.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "2026-11-15",
    "window": "check",
    "url": "https://scholarships.gov.in/allschemesdomicile?stateidschems=64",
    "source": "National Scholarship Portal / Manipur — official source",
    "sourceUrl": "https://scholarships.gov.in/allschemesdomicile?stateidschems=64",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Student application date taken from the official state NSP listing on 26 Dec 2026. Verification deadlines are different. Recheck the portal for any changes.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "manipur-obc-post",
    "name": "PM YASASVI Post-Matric Scholarship for OBC Students — Manipur",
    "department": "National Scholarship Portal / Manipur",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "School",
      "Undergraduate",
      "Postgraduate",
      "Diploma / Technical"
    ],
    "states": [
      "Manipur"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Manipur programme listed for AY 2026–27. Intended for oBC students in eligible post-matric courses.",
    "eligibility": [
      "OBC students in eligible post-matric courses",
      "Check applicable domicile, income, academic and institution requirements in the scheme specification."
    ],
    "award": "Amount and benefit schedule not captured; see official specification.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "2026-11-15",
    "window": "check",
    "url": "https://scholarships.gov.in/allschemesdomicile?stateidschems=64",
    "source": "National Scholarship Portal / Manipur — official source",
    "sourceUrl": "https://scholarships.gov.in/allschemesdomicile?stateidschems=64",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Student application date taken from the official state NSP listing on 26 Dec 2026. Verification deadlines are different. Recheck the portal for any changes.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "manipur-sc-pre",
    "name": "Centrally Sponsored Pre-Matric Scholarship for SC Students (Classes IX–X) — Manipur",
    "department": "National Scholarship Portal / Manipur",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "School"
    ],
    "states": [
      "Manipur"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Manipur programme listed for AY 2026–27. Intended for sC students in classes 9–10.",
    "eligibility": [
      "SC students in classes 9–10",
      "Check applicable domicile, income, academic and institution requirements in the scheme specification."
    ],
    "award": "Amount and benefit schedule not captured; see official specification.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "2026-11-15",
    "window": "check",
    "url": "https://scholarships.gov.in/allschemesdomicile?stateidschems=64",
    "source": "National Scholarship Portal / Manipur — official source",
    "sourceUrl": "https://scholarships.gov.in/allschemesdomicile?stateidschems=64",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Student application date taken from the official state NSP listing on 26 Dec 2026. Verification deadlines are different. Recheck the portal for any changes.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "manipur-st-pre",
    "name": "Pre-Matric Scholarship for ST Students (Classes IX–X) — Manipur",
    "department": "National Scholarship Portal / Manipur",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "School"
    ],
    "states": [
      "Manipur"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Manipur programme listed for AY 2026–27. Intended for sT students in classes 9–10.",
    "eligibility": [
      "ST students in classes 9–10",
      "Check applicable domicile, income, academic and institution requirements in the scheme specification."
    ],
    "award": "Amount and benefit schedule not captured; see official specification.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "2027-01-15",
    "window": "open",
    "url": "https://scholarships.gov.in/allschemesdomicile?stateidschems=64",
    "source": "National Scholarship Portal / Manipur — official source",
    "sourceUrl": "https://scholarships.gov.in/allschemesdomicile?stateidschems=64",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Student application date taken from the official state NSP listing on 26 Dec 2026. Verification deadlines are different. Recheck the portal for any changes.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "manipur-merit-x-xii",
    "name": "Merit Scholarship for Class X and XII — Manipur",
    "department": "National Scholarship Portal / Manipur",
    "providerType": "State Government",
    "kind": "Merit-based",
    "levels": [
      "School"
    ],
    "states": [
      "Manipur"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Manipur programme listed for AY 2026–27. Intended for students meeting class 10 or 12 merit conditions.",
    "eligibility": [
      "Students meeting class 10 or 12 merit conditions",
      "Check applicable domicile, income, academic and institution requirements in the scheme specification."
    ],
    "award": "Amount and benefit schedule not captured; see official specification.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "2026-10-31",
    "window": "check",
    "url": "https://scholarships.gov.in/allschemesdomicile?stateidschems=64",
    "source": "National Scholarship Portal / Manipur — official source",
    "sourceUrl": "https://scholarships.gov.in/allschemesdomicile?stateidschems=64",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Student application date taken from the official state NSP listing on 26 Dec 2026. Verification deadlines are different. Recheck the portal for any changes.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "manipur-st-post",
    "name": "Post-Matric Scholarship for ST Students — Manipur",
    "department": "National Scholarship Portal / Manipur",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "School",
      "Undergraduate",
      "Postgraduate",
      "Diploma / Technical"
    ],
    "states": [
      "Manipur"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Manipur programme listed for AY 2026–27. Intended for sT students in eligible post-matric courses.",
    "eligibility": [
      "ST students in eligible post-matric courses",
      "Check applicable domicile, income, academic and institution requirements in the scheme specification."
    ],
    "award": "Amount and benefit schedule not captured; see official specification.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "2027-01-15",
    "window": "open",
    "url": "https://scholarships.gov.in/allschemesdomicile?stateidschems=64",
    "source": "National Scholarship Portal / Manipur — official source",
    "sourceUrl": "https://scholarships.gov.in/allschemesdomicile?stateidschems=64",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Student application date taken from the official state NSP listing on 26 Dec 2026. Verification deadlines are different. Recheck the portal for any changes.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "manipur-competitive",
    "name": "State Competitive Scholarship Examination (Classes III, V and VIII) — Manipur",
    "department": "National Scholarship Portal / Manipur",
    "providerType": "State Government",
    "kind": "Merit-based",
    "levels": [
      "School"
    ],
    "states": [
      "Manipur"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Manipur programme listed for AY 2026–27. Intended for students in the named school classes; exam-specific rules apply.",
    "eligibility": [
      "Students in the named school classes; exam-specific rules apply",
      "Check applicable domicile, income, academic and institution requirements in the scheme specification."
    ],
    "award": "Amount and benefit schedule not captured; see official specification.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "2026-11-25",
    "window": "check",
    "url": "https://scholarships.gov.in/allschemesdomicile?stateidschems=64",
    "source": "National Scholarship Portal / Manipur — official source",
    "sourceUrl": "https://scholarships.gov.in/allschemesdomicile?stateidschems=64",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Student application date taken from the official state NSP listing on 26 Dec 2026. Verification deadlines are different. Recheck the portal for any changes.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "manipur-sc-post",
    "name": "Centrally Sponsored Post-Matric Scholarship for SC Students — Manipur",
    "department": "National Scholarship Portal / Manipur",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "School",
      "Undergraduate",
      "Postgraduate",
      "Diploma / Technical"
    ],
    "states": [
      "Manipur"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Manipur programme listed for AY 2026–27. Intended for sC learners in eligible post-matric study.",
    "eligibility": [
      "SC learners in eligible post-matric study",
      "Check applicable domicile, income, academic and institution requirements in the scheme specification."
    ],
    "award": "Amount and benefit schedule not captured; see official specification.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "2026-11-15",
    "window": "check",
    "url": "https://scholarships.gov.in/allschemesdomicile?stateidschems=64",
    "source": "National Scholarship Portal / Manipur — official source",
    "sourceUrl": "https://scholarships.gov.in/allschemesdomicile?stateidschems=64",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Student application date taken from the official state NSP listing on 26 Dec 2026. Verification deadlines are different. Recheck the portal for any changes.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "maharashtra-obc-pre",
    "name": "PM YASASVI Pre-Matric Scholarship for OBC/EBC/DNT — Maharashtra",
    "department": "National Scholarship Portal / Maharashtra",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "School"
    ],
    "states": [
      "Maharashtra"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Maharashtra programme listed for AY 2026–27. Intended for students in the designated OBC, EBC or DNT groups at eligible school level.",
    "eligibility": [
      "Students in the designated OBC, EBC or DNT groups at eligible school level",
      "Check applicable domicile, income, academic and institution requirements in the scheme specification."
    ],
    "award": "Amount and benefit schedule not captured; see official specification.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "2027-01-31",
    "window": "open",
    "url": "https://scholarships.gov.in/allschemesdomicile?stateidschems=77",
    "source": "National Scholarship Portal / Maharashtra — official source",
    "sourceUrl": "https://scholarships.gov.in/allschemesdomicile?stateidschems=77",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Student application date taken from the official state NSP listing on 26 Dec 2026. Verification deadlines are different. Recheck the portal for any changes.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "maharashtra-obc-post",
    "name": "PM YASASVI Post-Matric Scholarship for OBC/EBC/DNT — Maharashtra",
    "department": "National Scholarship Portal / Maharashtra",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "School",
      "Undergraduate",
      "Postgraduate",
      "Diploma / Technical"
    ],
    "states": [
      "Maharashtra"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Maharashtra programme listed for AY 2026–27. Intended for students in designated OBC, EBC or DNT groups in eligible post-matric education.",
    "eligibility": [
      "Students in designated OBC, EBC or DNT groups in eligible post-matric education",
      "Check applicable domicile, income, academic and institution requirements in the scheme specification."
    ],
    "award": "Amount and benefit schedule not captured; see official specification.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "2027-01-31",
    "window": "open",
    "url": "https://scholarships.gov.in/allschemesdomicile?stateidschems=77",
    "source": "National Scholarship Portal / Maharashtra — official source",
    "sourceUrl": "https://scholarships.gov.in/allschemesdomicile?stateidschems=77",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Student application date taken from the official state NSP listing on 26 Dec 2026. Verification deadlines are different. Recheck the portal for any changes.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "mh-disability",
    "name": "Post-Matric Scholarship for Persons with Disabilities — Maharashtra",
    "department": "Government of Maharashtra / MahaDBT",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "School",
      "Undergraduate",
      "Postgraduate",
      "Diploma / Technical"
    ],
    "states": [
      "Maharashtra"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Maharashtra education assistance programme. Applicants with disability of 40% or more, Maharashtra residence and recognised institution enrolment.",
    "eligibility": [
      "Applicants with disability of 40% or more, Maharashtra residence and recognised institution enrolment.",
      "Verify current 2026–27 scheme rules and application route on MahaDBT 2.0."
    ],
    "award": "Tuition and exam fees plus maintenance allowance; old listing shows ₹230–₹550 monthly for day students or ₹380–₹1,200 for hostellers, depending on group.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://mahadbt2.maharashtra.gov.in/",
    "source": "Government of Maharashtra / MahaDBT — official source",
    "sourceUrl": "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51ABCC44582035F06CB9B6B2704869FE16E9E8F561A36261D4D",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Scheme information is from the legacy official MahaDBT scheme page. The current year uses MahaDBT 2.0; amounts and eligibility must be rechecked there.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "mh-raj-shahu-dhe",
    "name": "Rajarshi Chhatrapati Shahu Maharaj Shikshan Shulkh Shishyavrutti (DHE) — Maharashtra",
    "department": "Government of Maharashtra / MahaDBT",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "Undergraduate",
      "Postgraduate"
    ],
    "states": [
      "Maharashtra"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Maharashtra education assistance programme. Eligible DHE course and family income up to ₹8 lakh; official listing specifies admission, domicile and other conditions.",
    "eligibility": [
      "Eligible DHE course and family income up to ₹8 lakh; official listing specifies admission, domicile and other conditions.",
      "Verify current 2026–27 scheme rules and application route on MahaDBT 2.0."
    ],
    "award": "Listed tuition and examination fee coverage varies by course, gender, income and institution; up to 100% in some cases.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://mahadbt2.maharashtra.gov.in/",
    "source": "Government of Maharashtra / MahaDBT — official source",
    "sourceUrl": "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51AA86467549C6E0CFFDFD61E992C8610ED352EC9DEF886C9CD",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Scheme information is from the legacy official MahaDBT scheme page. The current year uses MahaDBT 2.0; amounts and eligibility must be rechecked there.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "mh-ex-servicemen",
    "name": "Education Concession to Family of Ex-Servicemen — Maharashtra",
    "department": "Government of Maharashtra / MahaDBT",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "Undergraduate"
    ],
    "states": [
      "Maharashtra"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Maharashtra education assistance programme. Eligible child, spouse or widow of an ex-serviceman studying at a government or aided college in Maharashtra.",
    "eligibility": [
      "Eligible child, spouse or widow of an ex-serviceman studying at a government or aided college in Maharashtra.",
      "Verify current 2026–27 scheme rules and application route on MahaDBT 2.0."
    ],
    "award": "Listed coverage of admission, semester, library and laboratory fees.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://mahadbt2.maharashtra.gov.in/",
    "source": "Government of Maharashtra / MahaDBT — official source",
    "sourceUrl": "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51A7909EC2FB46546FC0ADC6852AEB8D3556C79D437D47E3A55",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Scheme information is from the legacy official MahaDBT scheme page. The current year uses MahaDBT 2.0; amounts and eligibility must be rechecked there.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "mh-eklavya",
    "name": "Eklavya Scholarship — Maharashtra",
    "department": "Government of Maharashtra / MahaDBT",
    "providerType": "State Government",
    "kind": "Merit-based",
    "levels": [
      "Postgraduate"
    ],
    "states": [
      "Maharashtra"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Maharashtra education assistance programme. Maharashtra resident entering eligible postgraduate studies; listed graduation marks are 60% in arts, commerce or law and 70% in science; parental income ceiling ₹75,000.",
    "eligibility": [
      "Maharashtra resident entering eligible postgraduate studies; listed graduation marks are 60% in arts, commerce or law and 70% in science; parental income ceiling ₹75,000.",
      "Verify current 2026–27 scheme rules and application route on MahaDBT 2.0."
    ],
    "award": "Listed award ₹5,000; merit selection.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://mahadbt2.maharashtra.gov.in/",
    "source": "Government of Maharashtra / MahaDBT — official source",
    "sourceUrl": "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51A1655B141877065672B6A562E1EC5891E6D5A884AC6702F5D",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Scheme information is from the legacy official MahaDBT scheme page. The current year uses MahaDBT 2.0; amounts and eligibility must be rechecked there.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "mh-open-merit",
    "name": "State Government Open Merit Scholarship — Maharashtra",
    "department": "Government of Maharashtra / MahaDBT",
    "providerType": "State Government",
    "kind": "Merit-based",
    "levels": [
      "Undergraduate"
    ],
    "states": [
      "Maharashtra"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Maharashtra education assistance programme. Eligible arts, commerce, science or law undergraduate; listed fresh applicants need 60% in Class 12.",
    "eligibility": [
      "Eligible arts, commerce, science or law undergraduate; listed fresh applicants need 60% in Class 12.",
      "Verify current 2026–27 scheme rules and application route on MahaDBT 2.0."
    ],
    "award": "Listed amount ₹100 per month, subject to selection.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://mahadbt2.maharashtra.gov.in/",
    "source": "Government of Maharashtra / MahaDBT — official source",
    "sourceUrl": "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51AED33CA69606C0CC2EF25388FB8EC7046E5E9B1E993657CEB",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Scheme information is from the legacy official MahaDBT scheme page. The current year uses MahaDBT 2.0; amounts and eligibility must be rechecked there.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "mh-maths-physics",
    "name": "Merit Scholarship for Mathematics / Physics Students — Maharashtra",
    "department": "Government of Maharashtra / MahaDBT",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "Undergraduate"
    ],
    "states": [
      "Maharashtra"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Maharashtra education assistance programme. Students pursuing the specified mathematics or physics courses; verify the current merit requirements.",
    "eligibility": [
      "Students pursuing the specified mathematics or physics courses; verify the current merit requirements.",
      "Verify current 2026–27 scheme rules and application route on MahaDBT 2.0."
    ],
    "award": "Confirm the current award on the official scheme page.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://mahadbt2.maharashtra.gov.in/",
    "source": "Government of Maharashtra / MahaDBT — official source",
    "sourceUrl": "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51AE50D4D8851DF49C43E0ED43F316413C64DC359D08045E4DB",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Scheme information is from the legacy official MahaDBT scheme page. The current year uses MahaDBT 2.0; amounts and eligibility must be rechecked there.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "mh-research",
    "name": "Government Research Adhichatra — Maharashtra",
    "department": "Government of Maharashtra / MahaDBT",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "Research"
    ],
    "states": [
      "Maharashtra"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Maharashtra education assistance programme. Applicants pursuing research in the programme’s approved institutions and subjects; consult the scheme criteria.",
    "eligibility": [
      "Applicants pursuing research in the programme’s approved institutions and subjects; consult the scheme criteria.",
      "Verify current 2026–27 scheme rules and application route on MahaDBT 2.0."
    ],
    "award": "Research support; consult the applicable rate.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://mahadbt2.maharashtra.gov.in/",
    "source": "Government of Maharashtra / MahaDBT — official source",
    "sourceUrl": "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51AF8D6D26D8FA7FEBA8680F51C3601BE8CE372CCCB64746C38",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Scheme information is from the legacy official MahaDBT scheme page. The current year uses MahaDBT 2.0; amounts and eligibility must be rechecked there.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "mh-junior-merit",
    "name": "Open Merit Scholarships in Junior College — Maharashtra",
    "department": "Government of Maharashtra / MahaDBT",
    "providerType": "State Government",
    "kind": "Merit-based",
    "levels": [
      "School"
    ],
    "states": [
      "Maharashtra"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Maharashtra education assistance programme. Junior college students who satisfy the prescribed academic merit criteria.",
    "eligibility": [
      "Junior college students who satisfy the prescribed academic merit criteria.",
      "Verify current 2026–27 scheme rules and application route on MahaDBT 2.0."
    ],
    "award": "Check current award rate and class-specific requirements.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://mahadbt2.maharashtra.gov.in/",
    "source": "Government of Maharashtra / MahaDBT — official source",
    "sourceUrl": "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51AD2BE9F3A5300828BE4EFF8979CAC37F89BF462A7353CD060",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Scheme information is from the legacy official MahaDBT scheme page. The current year uses MahaDBT 2.0; amounts and eligibility must be rechecked there.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "mh-vjnt-post",
    "name": "Post-Matric Scholarship for VJNT Students — Maharashtra",
    "department": "Government of Maharashtra / MahaDBT",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "School",
      "Undergraduate",
      "Postgraduate",
      "Diploma / Technical"
    ],
    "states": [
      "Maharashtra"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Maharashtra education assistance programme. VJNT category learners in eligible post-matric education; check state residence and income conditions.",
    "eligibility": [
      "VJNT category learners in eligible post-matric education; check state residence and income conditions.",
      "Verify current 2026–27 scheme rules and application route on MahaDBT 2.0."
    ],
    "award": "See the official schedule for fees and maintenance.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://mahadbt2.maharashtra.gov.in/",
    "source": "Government of Maharashtra / MahaDBT — official source",
    "sourceUrl": "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51AFD83FFC8C5199983E26D3BE9645241F26E1947ED73B2823D",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Scheme information is from the legacy official MahaDBT scheme page. The current year uses MahaDBT 2.0; amounts and eligibility must be rechecked there.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "mh-obc-girls",
    "name": "Post-Matric Scholarship for OBC Girls in Professional Courses — Maharashtra",
    "department": "Government of Maharashtra / MahaDBT",
    "providerType": "State Government",
    "kind": "Welfare-based",
    "levels": [
      "Undergraduate",
      "Diploma / Technical"
    ],
    "states": [
      "Maharashtra"
    ],
    "studyDestination": "India",
    "studyScope": "domestic",
    "description": "Maharashtra education assistance programme. OBC girls admitted to eligible professional courses; confirm admission and income requirements.",
    "eligibility": [
      "OBC girls admitted to eligible professional courses; confirm admission and income requirements.",
      "Verify current 2026–27 scheme rules and application route on MahaDBT 2.0."
    ],
    "award": "Review official benefit schedule and applicable fees.",
    "docs": [
      "Academic marksheets and current admission record",
      "State residence evidence if required",
      "Income and category certificate if applicable",
      "Official scheme-specific supporting documents"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://mahadbt2.maharashtra.gov.in/",
    "source": "Government of Maharashtra / MahaDBT — official source",
    "sourceUrl": "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51A20E2AADEC5FCAFCAA9EF15C9E7BE6DA49EFF8397D1CB5063",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Scheme information is from the legacy official MahaDBT scheme page. The current year uses MahaDBT 2.0; amounts and eligibility must be rechecked there.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-chevening",
    "name": "Chevening Scholarship — India",
    "department": "UK Government / Chevening",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Postgraduate"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "United Kingdom",
    "studyScope": "international",
    "description": "Scholarship for eligible one-year UK master’s study. The programme seeks candidates with leadership potential.",
    "eligibility": [
      "Indian applicants should use the India constituency.",
      "Check degree, work experience, return-home and university offer conditions."
    ],
    "award": "Full funding: tuition, living support and eligible travel subject to programme rules.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://www.chevening.org/scholarship/india/",
    "source": "UK Government / Chevening — official source",
    "sourceUrl": "https://www.chevening.org/scholarship/india/",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "2027–28 applications are closed according to the India programme page. Check the next round.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-great",
    "name": "GREAT Scholarships — India",
    "department": "British Council / UK universities",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Postgraduate"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "United Kingdom",
    "studyScope": "international",
    "description": "Tuition support for one-year taught postgraduate degrees at participating UK universities.",
    "eligibility": [
      "Indian passport and permanent residence; qualifying undergraduate degree.",
      "Meet the participating university’s course and English-language criteria."
    ],
    "award": "At least £10,000 toward tuition.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://study-uk.britishcouncil.org/scholarships-funding/great-scholarships/india",
    "source": "British Council / UK universities — official source",
    "sourceUrl": "https://study-uk.britishcouncil.org/scholarships-funding/great-scholarships/india",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "2027–28 scheme. Application deadlines vary by university.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-commonwealth-masters",
    "name": "Commonwealth Master’s Scholarship",
    "department": "Commonwealth Scholarship Commission / Ministry of Education",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Postgraduate"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "United Kingdom",
    "studyScope": "international",
    "description": "Master’s scholarship administered via eligible nominating agencies and the UK commission. India appears in the Ministry external scholarships directory.",
    "eligibility": [
      "Indian nomination route and eligible master’s programme.",
      "Check academic merit, development impact and current nominating instructions."
    ],
    "award": "Check the specific call for funded tuition, travel and living support.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://cscuk.fcdo.gov.uk/apply/scholarships/",
    "source": "Commonwealth Scholarship Commission / Ministry of Education — official source",
    "sourceUrl": "https://www.education.gov.in/sites/upload_files/mhrd/files/upload_document/countries_1.pdf",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "India Ministry directory establishes the route; current deadline and nomination procedure not independently confirmed.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-commonwealth-shared",
    "name": "Commonwealth Shared Scholarship",
    "department": "Commonwealth Scholarship Commission / participating universities",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Postgraduate"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "United Kingdom",
    "studyScope": "international",
    "description": "Scholarships for designated master’s courses at partner universities. India is included on the eligible country list.",
    "eligibility": [
      "Meet course admission and citizenship/residence requirements.",
      "Apply for the scholarship and separately secure admission to an eligible course."
    ],
    "award": "Check award components on the individual programme page.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://cscuk.fcdo.gov.uk/shared/",
    "source": "Commonwealth Scholarship Commission / participating universities — official source",
    "sourceUrl": "https://cscuk.fcdo.gov.uk/shared/",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Check the current intake, complete eligibility criteria, benefits, required documents and application route on the official source. No eligibility or award is guaranteed.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-rhodes",
    "name": "Rhodes Scholarship — India",
    "department": "Rhodes Trust",
    "providerType": "University / Foundation / NGO",
    "kind": "Merit-based",
    "levels": [
      "Postgraduate",
      "Research"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "United Kingdom",
    "studyScope": "international",
    "description": "Funded postgraduate study at Oxford through the India constituency.",
    "eligibility": [
      "Meet India constituency citizenship/residence, age and academic requirements.",
      "Demonstrate academic excellence and leadership; check Oxford course requirements."
    ],
    "award": "Oxford course fees and stipend, with award duration dependent on course and terms.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "2026-07-23",
    "window": "check",
    "url": "https://www.rhodeshouse.ox.ac.uk/scholarships/applications/india/",
    "source": "Rhodes Trust — official source",
    "sourceUrl": "https://www.rhodeshouse.ox.ac.uk/media2/nqzpfu41/india-information-for-candidates-document-2027-final.pdf",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Check the current intake, complete eligibility criteria, benefits, required documents and application route on the official source. No eligibility or award is guaranteed.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-clarendon",
    "name": "Clarendon Scholarship — Oxford",
    "department": "University of Oxford",
    "providerType": "University / Foundation / NGO",
    "kind": "Merit-based",
    "levels": [
      "Postgraduate",
      "Research"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "United Kingdom",
    "studyScope": "international",
    "description": "Competitive graduate funding for master’s and DPhil courses at Oxford; no nationality restriction.",
    "eligibility": [
      "Apply to an eligible Oxford graduate programme by its applicable funding deadline.",
      "Selection is merit-based; course requirements apply."
    ],
    "award": "Full course fees and living support under programme terms.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://www.ox.ac.uk/admissions/graduate/fees-and-funding/funding/clarendon",
    "source": "University of Oxford — official source",
    "sourceUrl": "https://www.ox.ac.uk/admissions/graduate/fees-and-funding/funding/clarendon",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Check the current intake, complete eligibility criteria, benefits, required documents and application route on the official source. No eligibility or award is guaranteed.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-gates",
    "name": "Gates Cambridge Scholarship",
    "department": "University of Cambridge / Gates Cambridge Trust",
    "providerType": "University / Foundation / NGO",
    "kind": "Merit-based",
    "levels": [
      "Postgraduate",
      "Research"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "United Kingdom",
    "studyScope": "international",
    "description": "Full-cost funding for outstanding applicants outside the UK in eligible full-time Cambridge postgraduate degrees.",
    "eligibility": [
      "Applicants from outside the UK including India may be considered.",
      "Check eligible courses and required funding application materials, statement and reference."
    ],
    "award": "Full-cost scholarship; covers qualifying fees and maintenance with other support per rules.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://www.student-funding.cam.ac.uk/fund/gates-cambridge-scholarship-2026",
    "source": "University of Cambridge / Gates Cambridge Trust — official source",
    "sourceUrl": "https://www.student-funding.cam.ac.uk/fund/gates-cambridge-scholarship-2026",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Check the current intake, complete eligibility criteria, benefits, required documents and application route on the official source. No eligibility or award is guaranteed.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-women-stem",
    "name": "British Council Women in STEM Scholarship",
    "department": "British Council",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Postgraduate"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "United Kingdom",
    "studyScope": "international",
    "description": "Scholarships supporting women in eligible science, technology, engineering and mathematics master’s programmes. India was listed in the Ministry external scholarship directory.",
    "eligibility": [
      "Check eligible nationality, participating course and financial-need requirements.",
      "Read the latest British Council call and apply via the participating university."
    ],
    "award": "Award components depend on official call.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://www.britishcouncil.org/study-work-abroad/in-uk/scholarship-women-stem/eligibility-criteria-applicants",
    "source": "British Council — official source",
    "sourceUrl": "https://www.britishcouncil.org/study-work-abroad/in-uk/scholarship-women-stem/eligibility-criteria-applicants",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "The British Council says 2026–27 applications are closed. Confirm the next India intake.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [
      "B.Sc / M.Sc",
      "B.Tech / M.Tech"
    ],
    "renewalOnly": false
  },
  {
    "id": "intl-erasmus",
    "name": "Erasmus Mundus Joint Masters",
    "department": "European Union / university consortia",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Postgraduate"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "Europe (multiple countries)",
    "studyScope": "international",
    "description": "Joint master’s degrees delivered by multiple universities; applications welcome from across the globe.",
    "eligibility": [
      "Bachelor’s-level qualification and programme requirements.",
      "Apply to the consortium offering your chosen joint master’s."
    ],
    "award": "Competitive full scholarships may cover participation and contribute to travel, visa and living expenses.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://erasmus-plus.ec.europa.eu/opportunities/individuals/students/erasmus-mundus-joint-masters",
    "source": "European Union / university consortia — official source",
    "sourceUrl": "https://erasmus-plus.ec.europa.eu/opportunities/individuals/students/erasmus-mundus-joint-masters",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Check the current intake, complete eligibility criteria, benefits, required documents and application route on the official source. No eligibility or award is guaranteed.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-mext-research",
    "name": "MEXT Scholarship — Research Students",
    "department": "Government of Japan / Embassy of Japan in India",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Postgraduate",
      "Research"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "Japan",
    "studyScope": "international",
    "description": "Graduate-level research route, potentially leading to a master’s or doctorate.",
    "eligibility": [
      "Check relevant research subject and qualifying degree.",
      "Follow embassy/university route, research plan and 2027 age conditions."
    ],
    "award": "Check MEXT grant schedule for tuition, monthly allowance and travel.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "2026-05-15",
    "window": "check",
    "url": "https://www.in.emb-japan.go.jp/education/Research_Student.html?st_source=ai_overview",
    "source": "Government of Japan / Embassy of Japan in India — official source",
    "sourceUrl": "https://www.in.emb-japan.go.jp/education/Research_Student.html?st_source=ai_overview",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "2027 intake closed according to the Indian embassy scholarship table.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-mext-ug",
    "name": "MEXT Scholarship — Undergraduate",
    "department": "Government of Japan / Embassy of Japan in India",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Undergraduate"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "Japan",
    "studyScope": "international",
    "description": "Bachelor’s-level study in Japan in eligible fields.",
    "eligibility": [
      "Meet secondary-school completion and age rules.",
      "Select approved subject group and follow embassy screening."
    ],
    "award": "Check current MEXT scholarship schedule.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "2026-05-25",
    "window": "check",
    "url": "https://www.in.emb-japan.go.jp/Education/Undergraduate_Student.html",
    "source": "Government of Japan / Embassy of Japan in India — official source",
    "sourceUrl": "https://www.in.emb-japan.go.jp/Education/Undergraduate_Student.html",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "2027 intake closed according to the embassy.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-mext-kosen",
    "name": "MEXT Scholarship — College of Technology (KOSEN)",
    "department": "Government of Japan / Embassy of Japan in India",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Diploma / Technical"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "Japan",
    "studyScope": "international",
    "description": "Technical college route leading to an associate degree.",
    "eligibility": [
      "Check age, school qualifications and selected technical field.",
      "Complete the embassy screening process."
    ],
    "award": "Check current MEXT scholarship schedule.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "2026-05-25",
    "window": "check",
    "url": "https://www.in.emb-japan.go.jp/Education/Technology_Student.html",
    "source": "Government of Japan / Embassy of Japan in India — official source",
    "sourceUrl": "https://www.in.emb-japan.go.jp/Education/Technology_Student.html",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Check the current intake, complete eligibility criteria, benefits, required documents and application route on the official source. No eligibility or award is guaranteed.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [
      "Diploma / Polytechnic",
      "B.Tech / M.Tech"
    ],
    "renewalOnly": false
  },
  {
    "id": "intl-mext-specialised",
    "name": "MEXT Scholarship — Specialised Training College",
    "department": "Government of Japan / Embassy of Japan in India",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Diploma / Technical"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "Japan",
    "studyScope": "international",
    "description": "Specialised professional training in eligible fields at Japanese colleges.",
    "eligibility": [
      "Confirm school qualification, age and available training subject.",
      "Follow the embassy application instructions."
    ],
    "award": "Check current MEXT scholarship schedule.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "2026-05-25",
    "window": "check",
    "url": "https://www.in.emb-japan.go.jp/Education/Specialised_Student.html",
    "source": "Government of Japan / Embassy of Japan in India — official source",
    "sourceUrl": "https://www.in.emb-japan.go.jp/Education/Specialised_Student.html",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Check the current intake, complete eligibility criteria, benefits, required documents and application route on the official source. No eligibility or award is guaranteed.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-mext-teacher",
    "name": "MEXT Scholarship — Teacher Training",
    "department": "Government of Japan / Embassy of Japan in India",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Postgraduate"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "Japan",
    "studyScope": "international",
    "description": "Teacher training programme in Japan; includes a separate recruitment category.",
    "eligibility": [
      "Teachers should read current employment, subject, age and experience conditions.",
      "Apply via the relevant Japanese mission."
    ],
    "award": "Check official teacher training grant schedule.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://www.studyinjapan.go.jp/en/smap-stopj-applications-teacher.html",
    "source": "Government of Japan / Embassy of Japan in India — official source",
    "sourceUrl": "https://www.in.emb-japan.go.jp/Education/japanese_government_scholarships.html",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "India embassy lists 2027 teacher training as open in its 17 Dec update; exact closing date not captured, so check the embassy.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [
      "B.Ed / M.Ed"
    ],
    "renewalOnly": false
  },
  {
    "id": "intl-brunei",
    "name": "Brunei Darussalam Government Scholarship",
    "department": "Ministry of Foreign Affairs, Brunei",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Diploma / Technical"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "Brunei",
    "studyScope": "international",
    "description": "Government-funded study at participating Brunei institutions; the 2026–27 notice expressly included eligible Indian students.",
    "eligibility": [
      "Meet programme-level academic, language and age conditions.",
      "Apply directly through the Brunei official route."
    ],
    "award": "Confirm current benefits in the provider’s notice.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://www.mfa.gov.bn/Pages/online-bdgs.aspx",
    "source": "Ministry of Foreign Affairs, Brunei — official source",
    "sourceUrl": "https://www.education.gov.in/sites/upload_files/mhrd/files/scholarship/Public_Notice_Brunei_Darussalam_Scholarship_2026_27.pdf",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Check the current intake, complete eligibility criteria, benefits, required documents and application route on the official source. No eligibility or award is guaranteed.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-gks",
    "name": "Global Korea Scholarship — Graduate Degrees (GKS-G)",
    "department": "Government of Republic of Korea / NIIED",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Postgraduate",
      "Research"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "South Korea",
    "studyScope": "international",
    "description": "Graduate scholarship for international master’s and doctoral students. The Indian Ministry lists GKS among overseas scholarship opportunities.",
    "eligibility": [
      "Check current India allocation, nationality and academic requirements.",
      "Choose the applicable embassy or university application track."
    ],
    "award": "Check programme-specific tuition and allowance requirements.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://www.studyinkorea.go.kr/",
    "source": "Government of Republic of Korea / NIIED — official source",
    "sourceUrl": "https://www.studyinkorea.go.kr/public/v3/download/gks_graduate_user_guide.pdf",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Current India graduate intake, country quotas and deadlines not independently verified.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-hungary",
    "name": "Stipendium Hungaricum — India",
    "department": "Hungarian Government / Tempus Public Foundation",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Research"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "Hungary",
    "studyScope": "international",
    "description": "International study award under bilateral sending-partner arrangements; India is listed.",
    "eligibility": [
      "Verify India sending-partner conditions, eligible degree types and fields.",
      "Use the official application route and any required nomination."
    ],
    "award": "Consult the current call for tuition, stipend, accommodation and insurance terms; additional funds may be necessary.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://stipendiumhungaricum.hu/partners/?partner=india",
    "source": "Hungarian Government / Tempus Public Foundation — official source",
    "sourceUrl": "https://stipendiumhungaricum.hu/partners/?partner=india",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Check the current intake, complete eligibility criteria, benefits, required documents and application route on the official source. No eligibility or award is guaranteed.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-turkiye",
    "name": "Türkiye Scholarships",
    "department": "Government of Türkiye",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Research"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "Türkiye",
    "studyScope": "international",
    "description": "International scholarships for study at Turkish universities; the Indian Ministry lists the programme.",
    "eligibility": [
      "Check degree-level eligibility, academic thresholds and programme choice.",
      "Review language requirements and recognition of the qualification."
    ],
    "award": "Fully funded options; see current terms for individual components.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://www.turkiyeburslari.gov.tr/fulltimeprograms",
    "source": "Government of Türkiye — official source",
    "sourceUrl": "https://www.turkiyeburslari.gov.tr/fulltimeprograms",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Check the current intake, complete eligibility criteria, benefits, required documents and application route on the official source. No eligibility or award is guaranteed.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-cgi",
    "name": "Chulabhorn Graduate Institute Scholarship",
    "department": "Chulabhorn Graduate Institute",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Postgraduate"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "Thailand",
    "studyScope": "international",
    "description": "Postgraduate science scholarship listed by the Indian Ministry for the 2026 academic year.",
    "eligibility": [
      "Relevant bachelor’s qualification; archived call listed GPA at least 2.75/4.",
      "Check lab research experience and science discipline requirements."
    ],
    "award": "Archived call covered tuition and various allowances, travel and insurance.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://www.education.gov.in/scholarships",
    "source": "Chulabhorn Graduate Institute — official source",
    "sourceUrl": "https://www.education.gov.in/sites/upload_files/mhrd/files/cgi_thailand.pdf",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "2026 call is historical; next application dates and the provider application route must be checked.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [
      "B.Sc / M.Sc",
      "B.Tech / M.Tech",
      "Nursing / Pharmacy"
    ],
    "renewalOnly": false
  },
  {
    "id": "intl-inlaks",
    "name": "Inlaks Scholarship",
    "department": "Inlaks Shivdasani Foundation",
    "providerType": "University / Foundation / NGO",
    "kind": "Merit-based",
    "levels": [
      "Postgraduate",
      "Research"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "United Kingdom, Europe or United States",
    "studyScope": "international",
    "description": "Overseas postgraduate study at eligible institutions for Indian graduates.",
    "eligibility": [
      "Check graduation, age, residency, course and admission conditions.",
      "Some subjects are excluded; confirm eligible study plans."
    ],
    "award": "Up to US$120,000 for approved costs under foundation terms.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://inlaksfoundation.org/opportunities/scholarship/",
    "source": "Inlaks Shivdasani Foundation — official source",
    "sourceUrl": "https://inlaksfoundation.org/opportunities/scholarship/",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Foundation page says 2026 applications are closed; verify the next call.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-fulbright-masters",
    "name": "Fulbright-Nehru Master’s Fellowship",
    "department": "United States–India Educational Foundation",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Postgraduate"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "United States",
    "studyScope": "international",
    "description": "Fellowship for Indian professionals pursuing select master’s fields in the United States.",
    "eligibility": [
      "Archived call: qualifying degree with at least 55% and relevant paid work experience of three years.",
      "Check subject list, general prerequisites and return/leadership conditions."
    ],
    "award": "Tuition and fees, living and travel support, subject to grant rules; may not cover all costs.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://usief.org.in/fulbright-fellowships/fellowships-for-indian-citizen/fulbright-nehru-masters-fellowships/",
    "source": "United States–India Educational Foundation — official source",
    "sourceUrl": "https://usief.org.in/fulbright-fellowships/fellowships-for-indian-citizen/fulbright-nehru-masters-fellowships/",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Source page describes the 2026–27 competition. Check the next call.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-fulbright-doctoral",
    "name": "Fulbright-Nehru Doctoral Research Fellowship",
    "department": "United States–India Educational Foundation",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Research"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "United States",
    "studyScope": "international",
    "description": "Research visits for scholars registered for PhD at Indian institutions; not a full new doctorate degree.",
    "eligibility": [
      "Indian PhD enrolment and research in eligible priority fields.",
      "Check affiliation, research proposal and scheduling conditions."
    ],
    "award": "See official grant terms.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://usief.org.in/fulbright-fellowships/fellowships-for-indian-citizen/fulbright-nehru-doctoral-research-fellowships/",
    "source": "United States–India Educational Foundation — official source",
    "sourceUrl": "https://usief.org.in/fulbright-fellowships/fellowships-for-indian-citizen/fulbright-nehru-doctoral-research-fellowships/",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Check the current intake, complete eligibility criteria, benefits, required documents and application route on the official source. No eligibility or award is guaranteed.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-fulbright-postdoc",
    "name": "Fulbright-Nehru Postdoctoral Research Fellowship",
    "department": "United States–India Educational Foundation",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Research"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "United States",
    "studyScope": "international",
    "description": "Research fellowship for early-career Indian faculty and researchers.",
    "eligibility": [
      "Meet current doctorate and career-stage criteria.",
      "Check priority research fields and host affiliation."
    ],
    "award": "See official grant terms.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://usief.org.in/fulbright-fellowships/fellowships-for-indian-citizen/fulbright-nehru-postdoctoral-research-fellowships/",
    "source": "United States–India Educational Foundation — official source",
    "sourceUrl": "https://usief.org.in/fulbright-fellowships/fellowships-for-indian-citizen/fulbright-nehru-postdoctoral-research-fellowships/",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Check the current intake, complete eligibility criteria, benefits, required documents and application route on the official source. No eligibility or award is guaranteed.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-fulbright-excellence",
    "name": "Fulbright-Nehru Academic and Professional Excellence Fellowship",
    "department": "United States–India Educational Foundation",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Research"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "United States",
    "studyScope": "international",
    "description": "Four- to nine-month teaching or research exchange for Indian faculty, researchers and professionals.",
    "eligibility": [
      "Doctoral faculty or qualifying master’s professionals with at least five years relevant experience in the 2027–28 call.",
      "Check publication, employer endorsement and host affiliation requirements."
    ],
    "award": "Monthly stipend, travel, visa and eligible allowances under grant rules.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "2026-07-01",
    "window": "check",
    "url": "https://usief.org.in/fulbright-fellowships/fellowships-for-indian-citizen/fulbright-nehru-academic-and-professional-excellence-fellowships/",
    "source": "United States–India Educational Foundation — official source",
    "sourceUrl": "https://usief.org.in/fulbright-fellowships/fellowships-for-indian-citizen/fulbright-nehru-academic-and-professional-excellence-fellowships/",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Check the current intake, complete eligibility criteria, benefits, required documents and application route on the official source. No eligibility or award is guaranteed.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-pearson",
    "name": "Lester B. Pearson International Scholarship",
    "department": "University of Toronto",
    "providerType": "University / Foundation / NGO",
    "kind": "Merit-based",
    "levels": [
      "Undergraduate"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "Canada",
    "studyScope": "international",
    "description": "Competitive four-year undergraduate award for international students.",
    "eligibility": [
      "School nomination required.",
      "Apply to undergraduate studies at the University of Toronto; demonstrate academic achievement and creativity."
    ],
    "award": "Tuition, books, incidental expenses and residence for four years.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://future.utoronto.ca/pearson-scholarships",
    "source": "University of Toronto — official source",
    "sourceUrl": "https://future.utoronto.ca/pearson-scholarships",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Check the current intake, complete eligibility criteria, benefits, required documents and application route on the official source. No eligibility or award is guaranteed.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-ubc",
    "name": "UBC International Scholars Program",
    "department": "University of British Columbia",
    "providerType": "University / Foundation / NGO",
    "kind": "Merit-based",
    "levels": [
      "Undergraduate"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "Canada",
    "studyScope": "international",
    "description": "Need-sensitive award for international undergraduate students with strong academic performance and leadership.",
    "eligibility": [
      "International undergraduate applicant with significant financial need.",
      "Check school nomination, referee and programme requirements."
    ],
    "award": "Funding varies according to demonstrated need and award terms.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://you.ubc.ca/financial-planning/scholarships-awards-international-students/international-scholars",
    "source": "University of British Columbia — official source",
    "sourceUrl": "https://you.ubc.ca/financial-planning/scholarships-awards-international-students/international-scholars",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Check the current intake, complete eligibility criteria, benefits, required documents and application route on the official source. No eligibility or award is guaranteed.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-knight-hennessy",
    "name": "Knight-Hennessy Scholars",
    "department": "Stanford University",
    "providerType": "University / Foundation / NGO",
    "kind": "Merit-based",
    "levels": [
      "Postgraduate",
      "Research"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "United States",
    "studyScope": "international",
    "description": "Graduate funding and leadership programme open to all citizenships.",
    "eligibility": [
      "Apply separately for qualifying Stanford graduate admission and KHS.",
      "Review degree date restrictions and leadership selection criteria."
    ],
    "award": "Up to three years of graduate funding including stipends under programme policy.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://knight-hennessy.stanford.edu/about-knight-hennessy-scholars/overview-knight-hennessy-scholars",
    "source": "Stanford University — official source",
    "sourceUrl": "https://knight-hennessy.stanford.edu/about-knight-hennessy-scholars/overview-knight-hennessy-scholars",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Provider says applications for the 2028 cohort will open in summer 2027.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-schwarzman",
    "name": "Schwarzman Scholars",
    "department": "Tsinghua University / Schwarzman Scholars",
    "providerType": "University / Foundation / NGO",
    "kind": "Merit-based",
    "levels": [
      "Postgraduate"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "China",
    "studyScope": "international",
    "description": "One-year master’s in Beijing for an international cohort of future leaders.",
    "eligibility": [
      "Check degree, age, English proficiency and leadership requirements.",
      "Apply through official international admissions route."
    ],
    "award": "Fully funded one-year programme per admissions materials.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://www.schwarzmanscholars.org/admissions/",
    "source": "Tsinghua University / Schwarzman Scholars — official source",
    "sourceUrl": "https://www.schwarzmanscholars.org/admissions/",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Check the current intake, complete eligibility criteria, benefits, required documents and application route on the official source. No eligibility or award is guaranteed.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-maitri",
    "name": "Maitri Scholars Program",
    "department": "Australian Government / Centre for Australia-India Relations",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Postgraduate",
      "Research"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "Australia",
    "studyScope": "international",
    "description": "Australian university-nominated scholarships for Indian postgraduate STEM students.",
    "eligibility": [
      "Indian applicants in approved STEM masters or PhD study.",
      "Confirm university nomination, supported fields and whether a round is active."
    ],
    "award": "Funding depends on current programme terms.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://ministers.education.gov.au/wong/inaugural-maitri-scholars-program?page=2",
    "source": "Australian Government / Centre for Australia-India Relations — official source",
    "sourceUrl": "https://ministers.education.gov.au/wong/inaugural-maitri-scholars-program?page=2",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Official announcement describes the inaugural programme; the current nomination round has not been verified.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [
      "B.Sc / M.Sc",
      "B.Tech / M.Tech"
    ],
    "renewalOnly": false
  },
  {
    "id": "intl-gks-ug",
    "name": "Global Korea Scholarship — Undergraduate (GKS-U)",
    "department": "Government of Republic of Korea / Korean Education Centre India",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Undergraduate"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "South Korea",
    "studyScope": "international",
    "description": "Undergraduate degree funding for international applicants through the India 2027 application announcement.",
    "eligibility": [
      "Review eligible universities and departments in the India guidelines.",
      "Submit through Study in Korea by the programme deadline; offline submission is not accepted."
    ],
    "award": "Review the current award components in the application guidelines.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "2026-09-30",
    "window": "check",
    "url": "https://www.studyinkorea.go.kr/",
    "source": "Government of Republic of Korea / Korean Education Centre India — official source",
    "sourceUrl": "https://www.kecindia.org/en/notices/50?from=%2Fen%2Fnewsroom%2Fannouncements%3Fpage%3D1",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "2027 undergraduate India application deadline reported in the official announcement was 30 Sep 2026.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-daad-epos",
    "name": "DAAD Development-Related Postgraduate Courses (EPOS)",
    "department": "German Academic Exchange Service",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Postgraduate",
      "Research"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "Germany",
    "studyScope": "international",
    "description": "Competitive funding for selected development-focused postgraduate courses at German universities.",
    "eligibility": [
      "Graduates from eligible development or newly industrialising countries; check current country list and course.",
      "Provider call specifies relevant professional experience of at least two years; course-specific academic criteria apply."
    ],
    "award": "Check the programme-specific stipend, insurance and travel terms.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://www.daad.de/en/information-services-for-higher-education-institutions/further-information-on-daad-programmes/epos/",
    "source": "German Academic Exchange Service — official source",
    "sourceUrl": "https://www.daad.in/en/find-funding/scholarship-database/?detail_to_show=0&detail_to_show=50076777&onlydaad=1&origin=193&pg=2&q=&status=0&subject=0&target=4&type=a",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Check the DAAD India database for the current intake and available course-specific deadlines.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [],
    "renewalOnly": false
  },
  {
    "id": "intl-russia-government",
    "name": "Russian Government Scholarship — Indian Applicants",
    "department": "Government of the Russian Federation / Indian Ministry public notice",
    "providerType": "International Government",
    "kind": "Merit-based",
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Research"
    ],
    "states": [
      "National / All India"
    ],
    "studyDestination": "Russia",
    "studyScope": "international",
    "description": "The 2026–27 Indian Ministry notice describes 300 tuition scholarships for Indian students, across a range of degree levels and fields.",
    "eligibility": [
      "Indian citizen applying to eligible Russian university and programme.",
      "Check current qualification, portfolio, language and institution requirements."
    ],
    "award": "Tuition fees covered in the archived 2026–27 notice; other living costs are not confirmed.",
    "docs": [
      "Academic transcripts and certificates",
      "Proof of nationality / passport if requested",
      "Admission or programme application records",
      "Statement of purpose and references if required",
      "Financial or language evidence if required by the provider"
    ],
    "deadline": "",
    "window": "check",
    "url": "https://www.education-in-russia.com",
    "source": "Government of the Russian Federation / Indian Ministry public notice — official source",
    "sourceUrl": "https://www.education.gov.in/sites/upload_files/mhrd/files/Scholarships_Russia_Federation_AY_2026_27.pdf",
    "sourceDate": "Official source reviewed 26 Dec 2026 · snapshot",
    "note": "Archived 2026–27 notice; current intake is not verified. Check the official application portal and recognition of any professional qualification.",
    "freshRenewal": "Verify current intake and fresh/renewal rules",
    "applicationSteps": [
      "Review official source and current call",
      "Confirm academic and other eligibility requirements",
      "Prepare only requested application documents",
      "Follow the official provider application process"
    ],
    "courses": [
      "BCA / MCA",
      "BBA / MBA / BBM",
      "B.Sc / M.Sc",
      "B.Tech / M.Tech",
      "MBBS / BDS",
      "Nursing / Pharmacy",
      "BA / MA",
      "PhD / Research"
    ],
    "renewalOnly": false
  }
]);
})();
