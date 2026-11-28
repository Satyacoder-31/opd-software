export type ClinicalMacroCategory =
  | "complaints"
  | "history"
  | "currentMeds"
  | "examination"
  | "diagnosis"
  | "investigations"
  | "procedures"
  | "advice"
  | "plan"
  | "all";

export type ClinicalMacro = {
  id: string;
  code: string;
  category: ClinicalMacroCategory;
  description: string;
  isBuiltIn?: boolean;
};

export const BUILTIN_CLINICAL_MACROS: ClinicalMacro[] = [
  // =========================================================================
  // 1. COMPLAINTS MACROS (Patient Symptoms & Duration)
  // =========================================================================
  {
    id: "macro-lower-back-pain",
    code: "LOWER BACK PAIN",
    category: "complaints",
    description:
      "Lower back pain without radiculopathy. Pain aggravated by prolonged sitting, forward bending, and turning in bed. Associated with morning stiffness. No numbness, weakness, or bowel/bladder involvement.",
    isBuiltIn: true,
  },
  {
    id: "macro-sciatica-complaint",
    code: "SCIATICA RADICULOPATHY",
    category: "complaints",
    description:
      "Lower back pain with radiating sharp shooting pain down posterior thigh and calf for 2 weeks. Aggravated by coughing, sneezing, and prolonged sitting. Associated with tingling in foot.",
    isBuiltIn: true,
  },
  {
    id: "macro-knee-oa-complaint",
    code: "KNEE OA COMPLAINT",
    category: "complaints",
    description:
      "Bilateral knee joint pain, aggravated by prolonged standing, squatting, and climbing stairs. Morning joint stiffness lasting < 30 minutes, with audible joint crepitus on movement.",
    isBuiltIn: true,
  },
  {
    id: "macro-ankle-twist-complaint",
    code: "ANKLE TWIST INJURY",
    category: "complaints",
    description:
      "Left ankle pain and swelling following an inversion twisting injury 4 days ago. Difficulty bearing weight. No open wounds, no history of fever or previous fractures.",
    isBuiltIn: true,
  },
  {
    id: "macro-cervical-pain-complaint",
    code: "CERVICAL NECK PAIN",
    category: "complaints",
    description:
      "Neck pain and stiffness radiating to bilateral upper trapezius for 3 weeks, aggravated by prolonged screen time, looking down, and driving. Occasional occipital tension headache.",
    isBuiltIn: true,
  },
  {
    id: "macro-frozen-shoulder-complaint",
    code: "FROZEN SHOULDER PAIN",
    category: "complaints",
    description:
      "Dull aching pain in shoulder joint with severe nocturnal disturbance when sleeping on affected side. Progressive limitation in overhead reach and dressing.",
    isBuiltIn: true,
  },
  {
    id: "macro-heel-pain-complaint",
    code: "HEEL PAIN / PLANTAR",
    category: "complaints",
    description:
      "Severe sharp plantar heel pain on taking the first few steps out of bed in the morning. Pain eases after mild walking but recurs after prolonged standing or walking on hard floors.",
    isBuiltIn: true,
  },
  {
    id: "macro-wrist-thumb-complaint",
    code: "WRIST & THUMB PAIN",
    category: "complaints",
    description:
      "Pain and swelling over radial styloid and thumb base, aggravated by wringing clothes, grasping objects, and mobile texting. Weakness in grip strength.",
    isBuiltIn: true,
  },

  // =========================================================================
  // 2. HISTORY OF PRESENT ILLNESS (HOPI) MACROS
  // =========================================================================
  {
    id: "macro-hopi-insidious-knee-oa",
    code: "HOPI KNEE OA",
    category: "history",
    description:
      "Gradual onset, progressive mechanical pain in bilateral knee joints over the past 6 months. Aggravated by climbing stairs, squatting, and prolonged walking. Associated with morning stiffness lasting < 20 minutes and joint crepitus. No history of true locked knee, giving way, joint warmth, fever, or prior intra-articular injections.",
    isBuiltIn: true,
  },
  {
    id: "macro-hopi-acute-ankle-sprain",
    code: "HOPI ANKLE SPRAIN",
    category: "history",
    description:
      "Acute onset severe pain and swelling over lateral aspect of ankle following an inversion twisting injury while walking 4 days ago. Immediately unable to bear full weight. No open laceration, no pop heard at time of injury. No previous history of ankle fractures, recurrent sprains, or joint laxity.",
    isBuiltIn: true,
  },
  {
    id: "macro-hopi-lumbar-sciatica",
    code: "HOPI LUMBAR SCIATICA",
    category: "history",
    description:
      "Low back pain began 3 weeks ago following lifting heavy luggage, with progressive radiation down posterior thigh and posterolateral calf to sole of foot. Pain is sharp and lancinating, worsened by forward bending, coughing, and straining. Relieved partially by lying supine with knee flexion. Denies bowel or bladder incontinence, saddle anesthesia, or progressive foot drop.",
    isBuiltIn: true,
  },
  {
    id: "macro-hopi-frozen-shoulder",
    code: "HOPI FROZEN SHOULDER",
    category: "history",
    description:
      "Insidious onset progressive dull aching pain in shoulder since 2 months, worsening steadily with prominent night pain when rolling onto the affected side. Progressive global restriction in active and passive range of motion (abduction, external and internal rotation). No history of major trauma or dislocation. Previous trial of oral analgesics gave only transient relief.",
    isBuiltIn: true,
  },
  {
    id: "macro-hopi-cervical-spondylosis",
    code: "HOPI CERVICAL SPONDYLOSIS",
    category: "history",
    description:
      "Intermittent neck pain and upper trapezius stiffness over past 1 month, exacerbated by prolonged desktop computer work and looking down at smartphone. Radiation to interscapular region without distal arm parasthesia or hand weakness. Partially relieved by rest and warm compression. No history of vertigo, tinnitus, or gait unsteadiness.",
    isBuiltIn: true,
  },
  {
    id: "macro-hopi-post-traumatic",
    code: "HOPI POST-TRAUMATIC FALL",
    category: "history",
    description:
      "History of accidental slip and fall on outstretched hand / direct impact 2 days ago, followed immediately by localized pain, rapid swelling, and guarded limb movement. Ice was applied locally at home with mild relief. No open bone exposure, no loss of consciousness, no other synchronous injuries.",
    isBuiltIn: true,
  },
  {
    id: "macro-hopi-chronic-joint-no-trauma",
    code: "HOPI CHRONIC NON-TRAUMATIC",
    category: "history",
    description:
      "Chronic intermittent joint ache and stiffness over past 1 year without any definitive inciting trauma, fever, rash, or constitutional symptoms. No history of multi-joint swelling, psoriasis, or inflammatory bowel disease. Patient has been self-medicating with occasional OTC analgesics with temporary relief.",
    isBuiltIn: true,
  },

  // =========================================================================
  // 3. CURRENT MEDICATION MACROS
  // =========================================================================
  {
    id: "macro-med-none",
    code: "NO REGULAR MEDS",
    category: "currentMeds",
    description:
      "Patient is currently not taking any regular prescription medications. No known drug allergies (NKDA).",
    isBuiltIn: true,
  },
  {
    id: "macro-med-hypertension",
    code: "ON HYPERTENSIVE",
    category: "currentMeds",
    description:
      "Tab Telmisartan 40mg OD in morning. Compliant with treatment. Blood pressure regularly monitored and reported stable.",
    isBuiltIn: true,
  },
  {
    id: "macro-med-diabetic",
    code: "ON DIABETIC MEDS",
    category: "currentMeds",
    description:
      "Tab Metformin 500mg BD after meals. Fasting and post-prandial blood glucose reported under fair control.",
    isBuiltIn: true,
  },
  {
    id: "macro-med-htn-dm",
    code: "ON HTN & DIABETES",
    category: "currentMeds",
    description:
      "Tab Telmisartan 40mg OD (morning); Tab Metformin 500mg BD (after meals). Compliant with daily doses. No recent episodes of hypoglycemia or hypotension.",
    isBuiltIn: true,
  },
  {
    id: "macro-med-recent-nsaid",
    code: "RECENT NSAID USE",
    category: "currentMeds",
    description:
      "Tab Aceclofenac + Paracetamol BD taken for the past 5 days with partial symptom relief; reports mild gastric discomfort / acidity.",
    isBuiltIn: true,
  },
  {
    id: "macro-med-calcium-vitd",
    code: "CALCIUM & VIT D3",
    category: "currentMeds",
    description:
      "Tab Calcium Carbonate 500mg OD post lunch + Cap Vitamin D3 60,000 IU once weekly.",
    isBuiltIn: true,
  },
  {
    id: "macro-med-blood-thinner",
    code: "ON BLOOD THINNER",
    category: "currentMeds",
    description:
      "Tab Ecosprin 75mg OD after lunch for cardiovascular prophylaxis. Prescriber alerted prior to any invasive or interventional procedures.",
    isBuiltIn: true,
  },
  {
    id: "macro-med-thyroid",
    code: "ON THYROID (THYRONORM)",
    category: "currentMeds",
    description:
      "Tab Thyronorm 50mcg OD early morning empty stomach. Annual thyroid profile reported within normal limits.",
    isBuiltIn: true,
  },
  {
    id: "macro-med-neuropathic",
    code: "NEUROPATHIC REGIMEN",
    category: "currentMeds",
    description:
      "Tab Pregabalin 75mg + Methylcobalamin 750mcg once daily at bedtime for radicular neuropathic discomfort.",
    isBuiltIn: true,
  },

  // =========================================================================
  // 4. PHYSICAL EXAMINATION MACROS
  // =========================================================================
  {
    id: "macro-lumbar",
    code: "LUMBAR SPINE",
    category: "examination",
    description:
      "LS SPINE: LUMBAR LORDOSIS MAINTAINED, ACTIVE SLR POSSIBLE BILATERALLY (80°/80°), NO SCIATIC STRETCH PAIN, FIGURE OF 4 FREE & PAINLESS, PARASPINAL MUSCLE SPASM ++, NO MIDLINE SPINAL TENDERNESS, NO STEP DEFORMITY. ROM: FORWARD FLEXION & ROTATIONS PAINLESS, EXTENSION TERMINALLY PAINFUL. ADP & PTP WELL FELT. ABLE TO WALK ON TOES AND HEELS. NO NEUROLOGICAL DEFICIT (NO NVD).",
    isBuiltIn: true,
  },
  {
    id: "macro-knee",
    code: "KNEE JOINTS",
    category: "examination",
    description:
      "KNEE: ACTIVE SLR POSSIBLE, PAINLESS. PATELLOFEMORAL CREPITUS PRESENT ON ACTIVE EXTENSION. JOINT LINE TENDERNESS: PRESENT OVER MEDIAL JOINT LINE, LATERAL JOINT LINE FREE. NO VISIBLE SWELLING OR GROSS JOINT EFFUSION. COLLATERAL STABILITY: VARUS/VALGUS STABLE. LACHMAN TEST: NEGATIVE, ANTERIOR DRAWER NEGATIVE. ADP & PTP WELL PALPABLE. NO POPLITEAL FULLNESS. DISTAL NEUROVASCULAR STATUS INTACT.",
    isBuiltIn: true,
  },
  {
    id: "macro-hip",
    code: "HIP JOINTS",
    category: "examination",
    description:
      "HIP BOTH SIDES: ACTIVE SLR PAINLESS & FULL ROM. INTERNAL AND EXTERNAL ROTATION PAINLESS AND FREE. NO GREATER TROCHANTERIC TENDERNESS. HIP FLEXION AND EXTENSION FULL AND PAINLESS. NO SIGHTED DEFORMITY, DISTAL PULSES WELL FELT, ABLE TO STAND ON HEELS AND TOES, NO NEUROLOGICAL DEFICIT.",
    isBuiltIn: true,
  },
  {
    id: "macro-shoulder",
    code: "SHOULDER JOINT",
    category: "examination",
    description:
      "SHOULDER: ACTIVE ELEVATION 160°, ABDUCTION 150°, INTERNAL ROTATION RESTRICTED TERMINALLY TO L1 LEVEL. SUBACROMIAL TENDERNESS (+), HAWKINS-KENNEDY IMPINGEMENT TEST MILDLY POSITIVE. DELTOID & ROTATOR CUFF POWER 5/5. DISTAL NEUROVASCULAR STATUS INTACT.",
    isBuiltIn: true,
  },
  {
    id: "macro-cervical",
    code: "CERVICAL SPINE",
    category: "examination",
    description:
      "CERVICAL SPINE: CERVICAL LORDOSIS MAINTAINED, NO SPINOUS TENDERNESS. PARASPINAL MUSCLE SPASM (+). RANGE OF MOTION: FLEXION & EXTENSION FULL, LATERAL ROTATIONS MILDLY RESTRICTED TERMINALLY. SPURLING TEST NEGATIVE, LHERMITTE SIGN NEGATIVE. UPPER LIMB MOTOR POWER 5/5 BILATERALLY, HAND GRIP SYMMETRIC, NO DISTAL NEUROVASCULAR DEFICIT.",
    isBuiltIn: true,
  },
  {
    id: "macro-carpal-tunnel",
    code: "CARPAL TUNNEL CTS",
    category: "examination",
    description:
      "WRIST & HAND: NO LOCAL DEFORMITY OR SWELLING. PALMAR TENDERNESS OVER VOLAR CARPAL TUNNEL. TINEL SIGN POSITIVE OVER MEDIAN NERVE AT WRIST. PHALEN TEST POSITIVE WITHIN 45 SECONDS. SENSATION: BLUNTED LIGHT TOUCH OVER RADIAL 3 AND 1/2 DIGITS. THENAR EMINENCE BULK PRESERVED, OPPOSITION POWER 5/5.",
    isBuiltIn: true,
  },
  {
    id: "macro-ankle-sprain",
    code: "ANKLE & FOOT",
    category: "examination",
    description:
      "ANKLE: LOCALIZED EDEMA OVER LATERAL MALLEOLUS. TENDERNESS (+) OVER ANTERIOR TALOFIBULAR LIGAMENT (ATFL), CALCANEOFIBULAR LIGAMENT (CFL) TENDER. NO BONY TENDERNESS OVER POSTERIOR MALLEOLI OR 5TH METATARSAL BASE (OTTAWA ANKLE RULES NEGATIVE). ANTERIOR DRAWER NEGATIVE, TALAR TILT NEGATIVE. EHL/FDL POWER 5/5, DISTAL PEDAL PULSES WELL FELT.",
    isBuiltIn: true,
  },
  {
    id: "macro-exam-normal-nad",
    code: "NORMAL / NAD EXAM",
    category: "examination",
    description:
      "MUSCULOSKELETAL SYSTEM: NO SWELLING, DEFORMITY, OR ERYTHEMA. NO SPINAL OR JOINT LINE TENDERNESS. ACTIVE AND PASSIVE RANGE OF MOTION OF ALL JOINTS FULL AND PAINLESS. BILATERAL MOTOR POWER 5/5 IN ALL MUSCLE GROUPS. SENSATION INTACT SYMMETRICALLY. PERIPHERAL PULSES PALPABLE AND SYMMETRIC. GAIT NORMAL AND STEADY.",
    isBuiltIn: true,
  },
  {
    id: "macro-exam-tennis-elbow",
    code: "TENNIS ELBOW EXAM",
    category: "examination",
    description:
      "ELBOW JOINT: NO VISIBLE SWELLING OR EFFUSION. POINT TENDERNESS (+) OVER LATERAL HUMERAL EPICONDYLE. COZEN TEST (RESISTED WRIST EXTENSION) STRONGLY POSITIVE. MILL TEST (PASSIVE WRIST FLEXION WITH PRONATION) POSITIVE. FULL ELBOW EXTENSION & FLEXION PAINLESS. DISTAL NEUROVASCULAR STATUS INTACT.",
    isBuiltIn: true,
  },

  // =========================================================================
  // 5. DIAGNOSIS MACROS
  // =========================================================================
  {
    id: "macro-diag-knee-oa",
    code: "BILATERAL KNEE OA",
    category: "diagnosis",
    description: "Primary Osteoarthritis of Bilateral Knee Joints (Kellgren-Lawrence Grade II-III)",
    isBuiltIn: true,
  },
  {
    id: "macro-diag-lumbar-spondylosis",
    code: "LUMBAR SPONDYLOSIS",
    category: "diagnosis",
    description: "Lumbar Spondylosis with Acute Musculoligamentous Back Spasm & Sciatic Radiculopathy",
    isBuiltIn: true,
  },
  {
    id: "macro-diag-frozen-shoulder",
    code: "FROZEN SHOULDER",
    category: "diagnosis",
    description: "Adhesive Capsulitis (Frozen Shoulder) of Shoulder Joint - Freezing Phase",
    isBuiltIn: true,
  },
  {
    id: "macro-diag-ankle-sprain",
    code: "ANKLE LIGAMENT SPRAIN",
    category: "diagnosis",
    description: "Acute Inversion Sprain of Lateral Ankle Ligament Complex (ATFL/CFL Grade I-II)",
    isBuiltIn: true,
  },
  {
    id: "macro-diag-cervical-radiculopathy",
    code: "CERVICAL RADICULOPATHY",
    category: "diagnosis",
    description: "Cervical Spondylosis with C5-C6 Radiculopathy & Paraspinal Spasm",
    isBuiltIn: true,
  },
  {
    id: "macro-diag-plantar-fasciitis",
    code: "PLANTAR FASCIITIS",
    category: "diagnosis",
    description: "Plantar Fasciitis of Heel (Calcaneal Enthesopathy)",
    isBuiltIn: true,
  },
  {
    id: "macro-diag-lateral-epicondylitis",
    code: "LATERAL EPICONDYLITIS",
    category: "diagnosis",
    description: "Lateral Epicondylitis (Tennis Elbow) of Dominant Arm",
    isBuiltIn: true,
  },
  {
    id: "macro-diag-carpal-tunnel",
    code: "CARPAL TUNNEL CTS",
    category: "diagnosis",
    description: "Carpal Tunnel Syndrome (CTS) with Median Nerve Compression at Wrist",
    isBuiltIn: true,
  },
  {
    id: "macro-diag-osteoporosis",
    code: "OSTEOPENIA / OSTEOPOROSIS",
    category: "diagnosis",
    description: "Senile / Post-Menopausal Osteopenia with High Fracture Risk",
    isBuiltIn: true,
  },

  // =========================================================================
  // 6. INVESTIGATIONS MACROS
  // =========================================================================
  {
    id: "macro-inv-knee-xray",
    code: "X-RAY BOTH KNEES",
    category: "investigations",
    description: "X-Ray Both Knee Joints AP (Standing Weight-Bearing) & Lateral Views",
    isBuiltIn: true,
  },
  {
    id: "macro-inv-spine-xray",
    code: "X-RAY LS SPINE",
    category: "investigations",
    description: "X-Ray Lumbosacral (LS) Spine AP & Lateral Views",
    isBuiltIn: true,
  },
  {
    id: "macro-inv-mri-spine",
    code: "MRI LS SPINE",
    category: "investigations",
    description: "MRI Lumbosacral Spine with Whole Spine Screening",
    isBuiltIn: true,
  },
  {
    id: "macro-inv-cervical-xray",
    code: "X-RAY CERVICAL SPINE",
    category: "investigations",
    description: "X-Ray Cervical Spine AP, Lateral & Flexion-Extension Dynamic Views",
    isBuiltIn: true,
  },
  {
    id: "macro-inv-shoulder-xray",
    code: "X-RAY SHOULDER",
    category: "investigations",
    description: "X-Ray Shoulder Joint AP (True Grashey View) and Axillary Lateral Views",
    isBuiltIn: true,
  },
  {
    id: "macro-inv-mri-knee",
    code: "MRI KNEE JOINT",
    category: "investigations",
    description: "MRI Knee Joint (Evaluation of Meniscal Tears, Cruciate Ligaments & Cartilage Defect)",
    isBuiltIn: true,
  },
  {
    id: "macro-inv-blood-arthritis",
    code: "ARTHRITIS SCREEN PANEL",
    category: "investigations",
    description: "Complete Blood Count (CBC), ESR, C-Reactive Protein (CRP Quantitative), Serum Uric Acid, Rheumatoid Factor (RA Factor)",
    isBuiltIn: true,
  },
  {
    id: "macro-inv-bone-profile",
    code: "BONE MINERAL PROFILE",
    category: "investigations",
    description: "Serum Calcium, Serum Phosphorus, Serum Alkaline Phosphatase (ALP), 25-OH Vitamin D3, Serum Uric Acid",
    isBuiltIn: true,
  },
  {
    id: "macro-inv-dexa-scan",
    code: "DEXA BONE SCAN",
    category: "investigations",
    description: "Dual-Energy X-Ray Absorptiometry (DEXA) Scan - Lumbar Spine (L1-L4) and Bilateral Femoral Necks",
    isBuiltIn: true,
  },

  // =========================================================================
  // 7. PROCEDURES MACROS
  // =========================================================================
  {
    id: "macro-proc-intraarticular-knee",
    code: "INTRA-ARTICULAR KNEE INJ",
    category: "procedures",
    description: "Aspiration & Intra-articular Injection administered under strict aseptic precautions with Triamcinolone 40mg + 2% Lignocaine. Tolerated well, no acute complications.",
    isBuiltIn: true,
  },
  {
    id: "macro-proc-subacromial-inj",
    code: "SUBACROMIAL SHOULDER INJ",
    category: "procedures",
    description: "Subacromial space infiltration performed under strict aseptic precautions with Triamcinolone 40mg + 2% Lignocaine using posterior approach. Dressing applied.",
    isBuiltIn: true,
  },
  {
    id: "macro-proc-crepe-bandage",
    code: "COMPRESSION BANDAGING",
    category: "procedures",
    description: "Elastic crepe compression bandaging applied in figure-of-8 fashion with limb elevation and distal neurovascular check verified intact.",
    isBuiltIn: true,
  },
  {
    id: "macro-proc-trigger-injection",
    code: "TRIGGER POINT INJ",
    category: "procedures",
    description: "Local trigger point infiltration performed at tender myofascial nodule with 0.5% Bupivacaine under aseptic precautions.",
    isBuiltIn: true,
  },
  {
    id: "macro-proc-pop-slab",
    code: "BELOW KNEE POP SLAB",
    category: "procedures",
    description: "Application of Below Knee POP posterior slab under aseptic precautions, well-padded with soft roll, molded in 90° neutral ankle position. Distal toes pink, warm and active.",
    isBuiltIn: true,
  },
  {
    id: "macro-proc-wound-dressing",
    code: "STERILE WOUND DRESSING",
    category: "procedures",
    description: "Removal of old dressing. Wound inspected - margins healthy with no purulent discharge. Cleansed with Betadine and Normal Saline. Sterile dry dressing applied.",
    isBuiltIn: true,
  },

  // =========================================================================
  // 8. ADVICE & SURGICAL OPERATION MACROS (Shifted Plan & Surgical Care)
  // =========================================================================
  {
    id: "macro-surg-preop-prep",
    code: "SURGICAL: PRE-OP PREPARATION",
    category: "advice",
    description:
      "PRE-OPERATIVE SURGICAL PREPARATION:\n1. Fasting (NPO): Strictly nothing by mouth (no food or water) for 6-8 hours before scheduled surgery time.\n2. Medications: Stop blood thinners (Aspirin, Clopidogrel, Ecosprin, Warfarin) 5-7 days prior as advised by physician. Take morning BP tablet with one small sip of water.\n3. PAC Fitness: Complete Pre-Anesthetic Checkup (PAC), 2D Echo, blood tests, and Chest X-ray prior to admission.\n4. Skin Hygiene: Take an antiseptic chlorhexidine bath the night before. Do not shave operative site at home.\n5. Notify clinic immediately if you develop fever, cough, cold, throat infection, or skin boils before admission.",
    isBuiltIn: true,
  },
  {
    id: "macro-surg-tkr-advice",
    code: "SURGICAL: TKR (KNEE REPLACEMENT)",
    category: "advice",
    description:
      "TOTAL KNEE REPLACEMENT (TKR) — PATIENT CARE & EXERCISE PROTOCOL:\n• Mobilization: Start walker-assisted walking from Post-Op Day 1 under physiotherapist supervision.\n• Bed Exercises: Ankle pump exercises (20 times every hour), static quadriceps tightening, knee bending within pain limits.\n• Ice Therapy: Apply cold pack around knee for 15-20 mins 3-4 times daily to reduce post-op swelling.\n• Elevation: Keep operated leg elevated on 1 pillow under calf/heel when resting (avoid pillow directly under knee).\n• Daily Life Rules: Strictly use Western commode. Strictly avoid squatting, sitting cross-legged on floor, or deep knee bending.\n• Wound Care: Keep waterproof dressing intact and completely dry until staple removal on Post-Op Day 12-14.",
    isBuiltIn: true,
  },
  {
    id: "macro-surg-thr-advice",
    code: "SURGICAL: THR (HIP REPLACEMENT)",
    category: "advice",
    description:
      "TOTAL HIP REPLACEMENT (THR) — DISLOCATION PRECAUTIONS & REHAB:\n• Strict Dislocation Precautions (First 12 Weeks):\n  1. Do not cross your legs or ankles while sitting, standing, or lying down.\n  2. Do not bend your hip beyond 90 degrees (do not bend down to pick objects or tie shoelaces).\n  3. Do not twist or turn your operated leg inward.\n  4. Sleep with an abduction pillow between knees while sleeping on back or sides.\n• Toilet & Sitting: Use raised toilet seat / high Western commode. Sit only on firm, high chairs with armrests.\n• Mobilization: Full weight bearing with walker as advised. Active ankle pumps and calf compression stockings for DVT prevention.\n• Wound Check: Keep dressing dry. Staple removal on Post-Op Day 14.",
    isBuiltIn: true,
  },
  {
    id: "macro-surg-acl-advice",
    code: "SURGICAL: ACL RECONSTRUCTION",
    category: "advice",
    description:
      "ARTHROSCOPIC ACL RECONSTRUCTION — PATIENT CARE PROTOCOL:\n• Knee Brace: Keep long knee extension brace locked at 0° while walking and sleeping for the first 3-4 weeks.\n• Crutch Walking: Partial weight bearing with bilateral crutches as tolerated. Progress to full weight bearing as guided.\n• Cryotherapy: Cold pack application 20 mins every 2-3 hours to control joint effusion and graft swelling.\n• Rehabilitation: Straight leg raises (SLR) in locked brace, passive prone knee flexion up to 90°, patellar mobilization, ankle pumps.\n• Portal Care: Keep waterproof portal dressing clean and dry. First portal inspection on Day 3; stitch removal on Day 12.\n• Restrictions: Strictly avoid running, twisting, pivoting, or sudden deceleration for 6-9 months.",
    isBuiltIn: true,
  },
  {
    id: "macro-surg-meniscus-advice",
    code: "SURGICAL: MENISCUS REPAIR / RESECTION",
    category: "advice",
    description:
      "ARTHROSCOPIC MENISCUS SURGERY — POST-OP CARE:\n• Meniscus Repair: Non-weight bearing or light toe-touch walking with crutches for 4 weeks to protect suture anchors. Knee flexion limited to 90° in hinged brace.\n• Partial Meniscectomy: Weight bearing as tolerated from Day 1. Gentle progressive active knee range of motion.\n• Swelling Control: Ice application 15 mins 3 times daily. Keep operated leg elevated on 2 pillows.\n• Wound: Suture removal on Post-Op Day 12. Avoid deep squats, kneeling, or jumping for 3-6 months.",
    isBuiltIn: true,
  },
  {
    id: "macro-surg-rotator-cuff",
    code: "SURGICAL: ROTATOR CUFF / SHOULDER",
    category: "advice",
    description:
      "SHOULDER ARTHROSCOPY / ROTATOR CUFF REPAIR — PATIENT ADVICE:\n• Sling Immobilization: Strict shoulder immobilizer / abduction sling worn 24/7 for 4 to 6 weeks. Remove only for sponge bath.\n• Movement Restrictions: STRICTLY NO active lifting, pushing, pulling, or reaching behind the back.\n• Allowed Exercises: Gentle Codman pendulum swings (let arm hang and swing gently), active hand squeezing ball, elbow and wrist flexion.\n• Sleeping Posture: Sleep in semi-reclining position (30-45° using 3-4 pillows or recliner) with pillow support under operated elbow.\n• Wound Care: Keep portal dressings clean and dry. Suture removal on Post-Op Day 12.",
    isBuiltIn: true,
  },
  {
    id: "macro-surg-fracture-orif",
    code: "SURGICAL: FRACTURE ORIF / PLATING",
    category: "advice",
    description:
      "FRACTURE FIXATION (ORIF / NAILING / PLATING) — POST-OP PROTOCOL:\n• Weight Bearing: STRICTLY NON-WEIGHT BEARING on operated lower limb until bone bridging is confirmed on X-ray (approx 6-8 weeks). Use walker or crutches.\n• Limb Elevation: Keep operated limb elevated strictly above heart level on pillows to reduce tissue tension and edema.\n• Active Movements: Continuously wiggle toes and fingers 20 times every hour to maintain circulation.\n• Plaster / Dressing Care: Keep surgical dressing and splint completely dry. Do not poke objects under cast.\n• Suture Removal: Suture / staple removal on Post-Op Day 14.",
    isBuiltIn: true,
  },
  {
    id: "macro-surg-spine-advice",
    code: "SURGICAL: SPINE DISCECTOMY / FIXATION",
    category: "advice",
    description:
      "SPINE SURGERY (DISCECTOMY / DECOMPRESSION / FUSION) — POST-OP ADVICE:\n• Bed Mobility: Always use the 'Log-Roll' technique when turning in bed or getting up (move shoulders and hips together without twisting back).\n• Lumbar Support: Wear rigid Lumbo-Sacral (LS) corset belt before getting out of bed and during walking.\n• Physical Restrictions (For 6-8 Weeks):\n  1. Strictly NO forward bending from waist (bend at knees with back straight to pick anything).\n  2. Strictly NO lifting weights > 2 kg.\n  3. Avoid continuous sitting > 20-30 minutes; alternate with gentle short walks.\n• Emergency Alerts: Report immediately if sudden perineal numbness, saddle anesthesia, or loss of bowel/bladder control occurs.",
    isBuiltIn: true,
  },
  {
    id: "macro-surg-carpal-trigger",
    code: "SURGICAL: CARPAL TUNNEL / TRIGGER FINGER",
    category: "advice",
    description:
      "HAND SURGERY (CARPAL TUNNEL / TRIGGER FINGER RELEASE) — ADVICE:\n• Elevation: Keep operated hand elevated in arm sling across chest for 48 hours to minimize throbbing swelling.\n• Active Finger Exercises: Make a full fist (fingertips touching palm) and fully extend fingers 10 times every hour.\n• Dressing Protection: Keep bandage completely dry. Use a waterproof plastic cover while bathing.\n• Work Restrictions: Avoid heavy lifting, carrying shopping bags, wringing wet clothes, or two-wheeler driving for 2-3 weeks.\n• Suture Removal: On Post-Op Day 10-12.",
    isBuiltIn: true,
  },
  {
    id: "macro-surg-red-flags",
    code: "SURGICAL: RED FLAG WARNING SIGNS",
    category: "advice",
    description:
      "POST-OPERATIVE EMERGENCY RED FLAGS — CONTACT CLINIC / EMERGENCY IMMEDIATELY:\n1. Persistent high fever (> 100.4°F / 38°C) or severe chills.\n2. Sudden wound soakage, foul-smelling discharge, or expanding redness/warmth around incision.\n3. Severe throbbing pain not responding to prescribed pain medications.\n4. Sudden calf tightness, swelling, warmth, or pain in lower leg (suspected DVT blood clot).\n5. Sudden chest pain, shortness of breath, or breathing difficulty.\n6. Progressive numbness, tingling, or dusky blue discoloration of toes or fingers.",
    isBuiltIn: true,
  },
  {
    id: "macro-plan-ankle-sprain",
    code: "PLAN: ANKLE SPRAIN CONSERVATIVE",
    category: "advice",
    description:
      "• Rest and protection with supportive elastic ankle brace\n• Ice pack application (15 mins 3-4 times daily)\n• Elevation on pillows above heart level\n• Short-term NSAID & anti-edema medication for 5 days\n• Review after 5 days with repeat assessment",
    isBuiltIn: true,
  },
  {
    id: "macro-plan-sciatica",
    code: "PLAN: SCIATICA CONSERVATIVE",
    category: "advice",
    description:
      "• Conservative management with short-term NSAID & neuropathic agent (Pregabalin/Methylcobalamin)\n• Lumbar spinal support belt while standing/travelling\n• Physical therapy & core stabilization once acute spasm subsides\n• MRI screening if radicular pain persists after 2 weeks",
    isBuiltIn: true,
  },
  {
    id: "macro-plan-knee-oa",
    code: "PLAN: KNEE OA MANAGEMENT",
    category: "advice",
    description:
      "• Medical symptom control: NSAID + Gastroprotection for 5-7 days\n• Lifestyle modification: avoid deep squatting and stairs\n• Isometric quadriceps strengthening daily\n• Consider intra-articular Viscosupplementation / PRP if conservative management yields incomplete relief",
    isBuiltIn: true,
  },
  {
    id: "macro-plan-cervical-spondylosis",
    code: "PLAN: CERVICAL SPONDYLOSIS",
    category: "advice",
    description:
      "• Short-term NSAID with skeletal muscle relaxant for 5 days\n• Ergonomic computer monitor adjustment & neck posture correction\n• Cervical isometric exercises once acute spasm settles\n• Review in OPD after 7 days",
    isBuiltIn: true,
  },
  {
    id: "macro-plan-frozen-shoulder",
    code: "PLAN: FROZEN SHOULDER REHAB",
    category: "advice",
    description:
      "• Anti-inflammatory analgesic course for 7 days\n• Glenohumeral active assisted stretching (Codman pendulum, finger ladder exercises)\n• Intra-articular corticosteroid infiltration if pain severely limits physical therapy\n• Review in OPD after 2 weeks",
    isBuiltIn: true,
  },
  {
    id: "macro-teriparat",
    code: "TERIPARAT",
    category: "advice",
    description:
      "INJ FORTEO / TERIFRAC: MR VISHAL RUNWAL (BENIZIA SUN PHARMA) - 9049855777. REFRIGERATED STORAGE REQUIRED (2-8°C).",
    isBuiltIn: true,
  },
  {
    id: "macro-forsteo-inj",
    code: "FORSTEO INJ",
    category: "advice",
    description:
      "ONCE A WEEK IN THE MORNING IN AN EMPTY STOMACH WITH FULL GLASS OF WATER - NOT TO LIE DOWN OR BEND FORWARD FOR 30 MIN",
    isBuiltIn: true,
  },
  {
    id: "macro-diet-exerc",
    code: "DIET/EXERC",
    category: "advice",
    description:
      "DIET: HIGH PROTEIN, MILK & CURD, HYDRATION (3L/DAY), AVOID SMOKING/ALCOHOL. EXERCISES: ISOMETRIC QUADRICEPS, CORE STRENGTHENING, HAMSTRING STRETCH, POSTURE AWARENESS",
    isBuiltIn: true,
  },
  {
    id: "macro-osteoporos",
    code: "OSTEOPOROS",
    category: "advice",
    description:
      "CALCIUM 500MG DAILY AFTER LUNCH + VITAMIN D3 60K WEEKLY FOR 8 WEEKS, REGULAR WEIGHT BEARING WALKING 30 MINS DAILY, SUNLIGHT EXPOSURE IN MORNING, PREVENT FALLS AT HOME",
    isBuiltIn: true,
  },
  {
    id: "macro-surgical-instructions",
    code: "SURGICAL INSTRUCTIONS",
    category: "advice",
    description:
      "POST-OP WOUND CARE: KEEP DRESSING CLEAN & DRY, ELEVATE LIMB, COLD PACK 15 MINS 3 TIMES A DAY, REPORT IMMEDIATELY IF EXCESSIVE SWELLING, PERSISTENT FEVER, OR NUMBNESS",
    isBuiltIn: true,
  },
  {
    id: "macro-telemedicine-clinic",
    code: "TELEMEDICINE / CLINIC",
    category: "advice",
    description:
      "ORTHOS CLINIC - BESIDES MKCL OFFICE, SHOP NO 3-6, OM NEELKANTH, KRSNAA DIAGNOSTICS LTD, HEALTH EXPRESS, PLOT NO. 31, SEAWOODS WEST, SECTOR 42A, SEAWOODS, NAVI MUMBAI, MAHARASHTRA 400706",
    isBuiltIn: true,
  },
  {
    id: "macro-rice-protocol",
    code: "RICE PROTOCOL",
    category: "advice",
    description:
      "REST THE AFFECTED JOINT, ICE APPLICATION 15-20 MINS 3-4 TIMES DAILY, COMPRESSION WITH CREPE BANDAGE, ELEVATION ON PILLOWS ABOVE HEART LEVEL",
    isBuiltIn: true,
  },
  {
    id: "macro-knee-oa-advice",
    code: "KNEE OA ADVICE",
    category: "advice",
    description:
      "AVOID SQUATTING, SITTING CROSS-LEGGED, AND FREQUENT STAIR CLIMBING. USE WESTERN COMMODE. WEAR CUSHIONED FOOTWEAR. QUADRICEPS ISOMETRIC EXERCISES 2 TIMES DAILY.",
    isBuiltIn: true,
  },
  {
    id: "macro-spine-care",
    code: "SPINE CARE",
    category: "advice",
    description:
      "AVOID FORWARD BENDING AND LIFTING HEAVY WEIGHTS. USE LUMBAR SACRAL BELT WHILE TRAVELLING. SLEEP ON A FIRM MATTRESS WITH KNEE SUPPORT PILLOW. REGULAR BACK EXTENSION EXERCISES.",
    isBuiltIn: true,
  },
  {
    id: "macro-gout-diet",
    code: "GOUT DIET CHART",
    category: "advice",
    description:
      "STRICTLY AVOID HIGH PURINE FOODS: RED MEAT, ORGAN MEATS, SEAFOOD, BEER & ALCOHOL, SWEETENED DRINKS. DRINK AT LEAST 3-4 LITERS OF WATER DAILY. REGULAR 30 MIN WALKING ONCE ACUTE FLARE SUBSIDES.",
    isBuiltIn: true,
  },
];

const CUSTOM_MACROS_STORAGE_KEY = "dr_orthos_custom_clinical_macros_v1";

export function loadAllClinicalMacros(): ClinicalMacro[] {
  if (typeof window === "undefined") {
    return BUILTIN_CLINICAL_MACROS;
  }
  try {
    const raw = localStorage.getItem(CUSTOM_MACROS_STORAGE_KEY);
    if (!raw) return BUILTIN_CLINICAL_MACROS;
    const custom: ClinicalMacro[] = JSON.parse(raw);
    return [...BUILTIN_CLINICAL_MACROS, ...custom];
  } catch {
    return BUILTIN_CLINICAL_MACROS;
  }
}

export function saveCustomClinicalMacro(macro: Omit<ClinicalMacro, "id" | "isBuiltIn">): ClinicalMacro {
  const newMacro: ClinicalMacro = {
    id: "custom-macro-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
    code: macro.code.trim().toUpperCase(),
    category: macro.category,
    description: macro.description.trim(),
    isBuiltIn: false,
  };

  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem(CUSTOM_MACROS_STORAGE_KEY);
      const existing: ClinicalMacro[] = raw ? JSON.parse(raw) : [];
      const updated = [newMacro, ...existing];
      localStorage.setItem(CUSTOM_MACROS_STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error("Failed to save custom macro:", e);
    }
  }

  return newMacro;
}

export function updateCustomClinicalMacro(
  macroId: string,
  patch: Partial<Omit<ClinicalMacro, "id" | "isBuiltIn">>
): ClinicalMacro | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CUSTOM_MACROS_STORAGE_KEY);
    if (!raw) return null;
    const existing: ClinicalMacro[] = JSON.parse(raw);
    const index = existing.findIndex((m) => m.id === macroId);
    if (index === -1) return null;

    const updatedMacro: ClinicalMacro = {
      ...existing[index],
      ...patch,
      code: patch.code ? patch.code.trim().toUpperCase() : existing[index].code,
      description: patch.description !== undefined ? patch.description.trim() : existing[index].description,
    };
    existing[index] = updatedMacro;
    localStorage.setItem(CUSTOM_MACROS_STORAGE_KEY, JSON.stringify(existing));
    return updatedMacro;
  } catch (e) {
    console.error("Failed to update custom macro:", e);
    return null;
  }
}

export function deleteCustomClinicalMacro(macroId: string): void {
  if (typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(CUSTOM_MACROS_STORAGE_KEY);
    if (!raw) return;
    const existing: ClinicalMacro[] = JSON.parse(raw);
    const updated = existing.filter((m) => m.id !== macroId);
    localStorage.setItem(CUSTOM_MACROS_STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error("Failed to delete custom macro:", e);
  }
}
