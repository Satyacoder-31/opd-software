import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

import { PrismaClient, Gender } from "@prisma/client";
import type { Medicine } from "../lib/types";

const prisma = new PrismaClient();

const PATIENTS_DATA = [
  {
    name: "Rameshwar Prasad Sharma",
    phone: "+919876543210",
    age: 62,
    gender: Gender.male,
    mrn: "ORTHO-2026-101",
    address: "Flat 402, Shanti Kunj Apartments, Civil Lines, Jaipur, Rajasthan",
    chronicConditions: "Hypertension (controlled on Amlodipine 5mg)",
    allergies: "No Known Drug Allergies",
    tokenNumber: 1,
    vitals: {
      bp: "130/84",
      pulse: "72",
      weight: "76",
      temp: "98.4",
      spo2: "98",
    },
    chiefComplaint:
      "Severe pain and morning stiffness in both knees (right > left) for 6 months, acutely aggravated since 4 days after climbing stairs. Crepitus and difficulty standing up from seated position.",
    history: {
      presentIllness:
        "Gradual onset bilateral mechanical knee pain for 2 years. Pain worsens towards evening and with prolonged walking. Mild joint swelling noticed over medial aspect of right knee. No history of recent major trauma, fever, or constitutional symptoms.",
      allergies: "No Known Drug Allergies",
      medicalHistory: "Known hypertensive for 5 years, well controlled on tab Amlodipine 5mg once daily.",
    },
    examination: {
      general: "Well-oriented, afebrile, antalgic gait favoring right lower limb.",
      localExam:
        "Bilateral medial joint line tenderness (+), coarse crepitus on passive knee flexion, mild effusion right knee joint, ROM 0-110 degrees with end-range pain. Stability tests (Lachman, Pivot Shift, Varus/Valgus stress) stable. No erythema or localized warmth.",
    },
    investigations: {
      imaging: "Advised: Weight-bearing X-Ray Both Knees (AP and Lateral views)",
      labs: "Advised: Serum Uric Acid, ESR, CRP, CBC",
    },
    diagnosis:
      "Primary Osteoarthritis of Bilateral Knee Joints (Grade III Kellgren-Lawrence) with Acute Inflammatory Flare",
    diagnosisCodes: [
      { code: "M17.0", display: "Bilateral primary osteoarthritis of knee", type: "primary" },
      { code: "M25.46", display: "Effusion, knee", type: "secondary" },
    ],
    advice:
      "• Quadriceps isometric strengthening exercises (straight leg raises 10 reps x 3 sets daily).\n• Avoid squatting, cross-legged sitting (palithi), and Indian-style toilets; use western commode.\n• Apply warm fomentation or ice pack for 15 mins during acute flare.\n• Weight management and low-impact exercises (swimming/cycling).",
    followUp: "Review in OPD after 10 days with X-Ray bilateral knee AP/Lateral films.",
    medicines: [
      {
        name: "Tab Etoricoxib 90 mg",
        dosage: "1 Tablet(s)",
        frequency: "OD - Once daily",
        duration: "5 Day(s)",
        route: "Oral",
        instructions: "After meal; take after dinner for joint pain & flare",
      },
      {
        name: "Tab Pantoprazole 40 mg",
        dosage: "1 Tablet(s)",
        frequency: "OD - Once daily",
        duration: "7 Day(s)",
        route: "Oral",
        instructions: "Empty stomach; 30 mins before breakfast",
      },
      {
        name: "Tab Thiocolchicoside 4 mg",
        dosage: "1 Tablet(s)",
        frequency: "BD - Morning & Night",
        duration: "5 Day(s)",
        route: "Oral",
        instructions: "After meal; muscle relaxant for peri-articular spasm",
      },
      {
        name: "Sachet Collagen Peptide + Glucosamine + Chondroitin",
        dosage: "1 Sachet(s)",
        frequency: "OD - Once daily",
        duration: "30 Day(s)",
        route: "Oral",
        instructions: "With food; dissolve in 100ml water after breakfast for joint cartilage support",
      },
      {
        name: "Diclofenac Gel 1.16% (Volini / Voveran Emulgel)",
        dosage: "1 Application",
        frequency: "TDS - Thrice daily",
        duration: "10 Day(s)",
        route: "Topical",
        instructions: "Apply gently over knee joints; do not rub vigorously",
      },
    ] as Medicine[],
  },
  {
    name: "Pooja Rajesh Verma",
    phone: "+919876543211",
    age: 38,
    gender: Gender.female,
    mrn: "ORTHO-2026-102",
    address: "C-12, Green Park Extension, New Delhi",
    chronicConditions: "None",
    allergies: "Sulfa drugs (rash & pruritus)",
    tokenNumber: 2,
    vitals: {
      bp: "118/76",
      pulse: "78",
      weight: "61",
      temp: "98.6",
      spo2: "99",
    },
    chiefComplaint:
      "Severe lower back pain radiating down the left posterolateral thigh and calf to the dorsum of the foot for 1 week. Tingling sensation and numbness in left L5 dermatome.",
    history: {
      presentIllness:
        "Sudden onset sharp electric-like pain after lifting a heavy luggage bucket 7 days ago. Pain aggravated by coughing, sneezing, and prolonged sitting. Relieved slightly in recumbent position with knees flexed. No bladder or bowel incontinence (red flags negative).",
      allergies: "Sulfa drugs",
      medicalHistory: "No prior spine surgery or chronic back disorders.",
    },
    examination: {
      general: "Conscious, cooperative, distress due to acute back spasm, standing with forward antalgic tilt.",
      localExam:
        "Paravertebral muscle spasm lumbar region with flattening of lumbar lordosis. Tenderness over L4-L5 spinous process and left sciatic notch. Straight Leg Raise (SLR) test positive on left side at 35 degrees (Lasegue test +). EHL (Extensor Hallucis Longus) power 4/5 on left side. Deep tendon reflex (Achilles and Patellar) preserved.",
    },
    investigations: {
      imaging: "Advised: MRI Lumbo-Sacral Spine with whole spine screening; Digital X-Ray L-S Spine (AP & Lateral views)",
      labs: "Advised: Vitamin B12, Vitamin D3, Serum Calcium",
    },
    diagnosis:
      "Acute Lumbar Disc Prolapse (L4-L5) with Left Sciatic Radiculopathy",
    diagnosisCodes: [
      { code: "M51.16", display: "Intervertebral disc disorders with radiculopathy, lumbar region", type: "primary" },
      { code: "M54.32", display: "Sciatica, left side", type: "secondary" },
    ],
    advice:
      "• Strict bed rest on a firm mattress for 48 hours; avoid forward bending and lifting heavy weights.\n• Wear Lumbo-sacral (LS) contour belt while standing or walking.\n• Ice packs on the lower back for 20 minutes every 4 hours.\n• Core stabilization exercises and McKenzie extension exercises once acute pain subsides.\n• Red flag warning given: immediate emergency visit if urinary retention or numbness in groin develops.",
    followUp: "Review in OPD after 7 days with MRI LS Spine report.",
    medicines: [
      {
        name: "Tab Aceclofenac 100 mg + Paracetamol 325 mg (Zerodol-P)",
        dosage: "1 Tablet(s)",
        frequency: "BD - Morning & Night",
        duration: "5 Day(s)",
        route: "Oral",
        instructions: "After meal; anti-inflammatory pain relief",
      },
      {
        name: "Cap Pregabalin 75 mg + Methylcobalamin 750 mcg",
        dosage: "1 Capsule(s)",
        frequency: "HS - At bedtime",
        duration: "15 Day(s)",
        route: "Oral",
        instructions: "At bedtime; for nerve pain & radiculopathy; may cause mild drowsiness",
      },
      {
        name: "Tab Tolperisone 150 mg",
        dosage: "1 Tablet(s)",
        frequency: "BD - Morning & Night",
        duration: "5 Day(s)",
        route: "Oral",
        instructions: "After meal; centrally acting muscle relaxant for lumbar spasm",
      },
      {
        name: "Cap Rabeprazole 20 mg",
        dosage: "1 Capsule(s)",
        frequency: "OD - Once daily",
        duration: "7 Day(s)",
        route: "Oral",
        instructions: "Empty stomach; early morning before breakfast",
      },
    ] as Medicine[],
  },
  {
    name: "Sunita Devi Agrawal",
    phone: "+919876543212",
    age: 52,
    gender: Gender.female,
    mrn: "ORTHO-2026-103",
    address: "B-504, Neelkanth Heights, Thane West, Mumbai, Maharashtra",
    chronicConditions: "Type 2 Diabetes Mellitus (HbA1c: 7.4%, on Metformin 500mg)",
    allergies: "No Known Drug Allergies",
    tokenNumber: 3,
    vitals: {
      bp: "124/82",
      pulse: "76",
      weight: "69",
      temp: "98.2",
      spo2: "98",
    },
    chiefComplaint:
      "Progressively increasing dull aching pain and profound stiffness in the right shoulder for 3 months. Unable to reach overhead cabinets or hook garments behind the back. Severe night pain disrupting sleep when turning to the right side.",
    history: {
      presentIllness:
        "Pain started insidiously 3 months back without any inciting trauma. Initially painful (freezing stage), now marked restriction of all shoulder movements (stage 2 adhesive phase). Patient is a known diabetic for 6 years.",
      allergies: "No Known Drug Allergies",
      medicalHistory: "Type 2 Diabetes Mellitus for 6 years on Metformin 500mg BD. No past shoulder trauma or dislocation.",
    },
    examination: {
      general: "Comfortable at rest, guarding right upper limb during arm elevation.",
      localExam:
        "Right shoulder inspection shows mild deltoid wasting. Significant active AND passive range of motion restriction: External rotation 15° (contralateral 60°), Abduction 70° (contralateral 170°), Internal rotation to L5 level only. Generalized capsular tenderness around glenohumeral joint. Impingement signs equivocal due to stiffness.",
    },
    investigations: {
      imaging: "Advised: Digital X-Ray Right Shoulder (AP and Axillary views) to rule out glenohumeral arthritis",
      labs: "Advised: Fasting Blood Sugar, HbA1c, Thyroid Profile (TSH)",
    },
    diagnosis:
      "Adhesive Capsulitis of Right Shoulder (Frozen Shoulder - Stage 2 Freezing Phase)",
    diagnosisCodes: [
      { code: "M75.01", display: "Adhesive capsulitis of right shoulder", type: "primary" },
      { code: "E11.9", display: "Type 2 diabetes mellitus without complications", type: "secondary" },
    ],
    advice:
      "• Dedicated Shoulder Rehabilitation: Codman's pendulum exercises 5 minutes thrice daily.\n• Finger ladder wall climbing and towel stretch exercises within pain limits.\n• Avoid sleeping on the affected right side; place a small pillow beneath the arm.\n• Strict glycemic control (target HbA1c < 7.0).\n• Short-wave diathermy (SWD) or moist heat therapy before daily physiotherapy.",
    followUp: "Review in OPD after 2 weeks for assessment of ROM. Intra-articular hydrodilatation/corticosteroid considered if unresponsive.",
    medicines: [
      {
        name: "Tab Deflazacort 6 mg",
        dosage: "1 Tablet(s)",
        frequency: "OD - Once daily",
        duration: "7 Day(s)",
        route: "Oral",
        instructions: "After meal; morning after breakfast (anti-inflammatory steroid burst for capsular synovitis)",
      },
      {
        name: "Tab Tramadol 37.5 mg + Paracetamol 325 mg (Ultracet)",
        dosage: "1 Tablet(s)",
        frequency: "SOS - Whenever needed",
        duration: "5 Day(s)",
        route: "Oral",
        instructions: "After meal; take for severe breakthrough night pain (max 2 tabs/day)",
      },
      {
        name: "Cap Pantoprazole 40 mg",
        dosage: "1 Capsule(s)",
        frequency: "OD - Once daily",
        duration: "10 Day(s)",
        route: "Oral",
        instructions: "Empty stomach; morning before food",
      },
      {
        name: "Aceclofenac + Linseed Oil + Menthol Gel",
        dosage: "1 Application",
        frequency: "TDS - Thrice daily",
        duration: "14 Day(s)",
        route: "Topical",
        instructions: "Apply gently over right shoulder and trapezius; avoid vigorous rubbing",
      },
    ] as Medicine[],
  },
  {
    name: "Vikramaditya Sengupta",
    phone: "+919876543213",
    age: 44,
    gender: Gender.male,
    mrn: "ORTHO-2026-104",
    address: "Flat 14B, IT Corridor Towers, Whitefield, Bengaluru, Karnataka",
    chronicConditions: "None (Software Architect, desk work 10-12 hrs/day)",
    allergies: "No Known Drug Allergies",
    tokenNumber: 4,
    vitals: {
      bp: "122/80",
      pulse: "80",
      weight: "74",
      temp: "98.6",
      spo2: "99",
    },
    chiefComplaint:
      "Neck pain radiating to the interscapular region and right upper arm for 4 weeks. Occipital tension-type headache at the end of working hours. Aggravated by prolonged laptop use and looking down at smartphone.",
    history: {
      presentIllness:
        "Chronic neck stiffness for 6 months, acute exacerbation over last 4 weeks with heavy coding schedule. Tingling paresthesia over right thumb and index finger (C6 dermatome). No weakness in hand grip, no gait unsteadiness or clumsy hands.",
      allergies: "No Known Drug Allergies",
      medicalHistory: "No previous neck trauma, non-smoker, sedentary IT desk professional.",
    },
    examination: {
      general: "Fit, comfortable, cervical posture shows forward head carriage and rounded shoulders.",
      localExam:
        "Spasm and taut bands over bilateral trapezius and levator scapulae muscles with trigger point tenderness. Cervical active ROM restricted in lateral rotation (45° bilaterally) and extension. Spurling test mildly positive on right side (reproduces arm paresthesia). Upper limb reflexes normal. Hoffman sign negative.",
    },
    investigations: {
      imaging: "Advised: Digital X-Ray Cervical Spine (AP, Lateral, and Flexion-Extension views)",
      labs: "Advised: Serum Vitamin B12, Serum Vitamin D (25-OH)",
    },
    diagnosis:
      "Cervical Spondylosis with C5-C6 Radiculopathy & Myofascial Neck Spasm",
    diagnosisCodes: [
      { code: "M47.812", display: "Spondylosis without myelopathy or radiculopathy, cervical region", type: "primary" },
      { code: "M54.2", display: "Cervicalgia (Neck pain)", type: "secondary" },
    ],
    advice:
      "• Ergonomic adjustments: Keep monitor at eye level, use chair with proper cervical lumbar support, take micro-breaks every 45 mins.\n• Isometric cervical neck strengthening exercises (forehead, back, side presses).\n• Use a thin contoured cervical pillow; avoid using multiple stacked pillows.\n• Soft cervical collar during extended travel or transit only (avoid continuous daytime collar wear).",
    followUp: "Review in OPD after 14 days with cervical spine X-Ray films.",
    medicines: [
      {
        name: "Tab Aceclofenac 100 mg + Thiocolchicoside 4 mg (Zerodol-TH)",
        dosage: "1 Tablet(s)",
        frequency: "BD - Morning & Night",
        duration: "5 Day(s)",
        route: "Oral",
        instructions: "After meal; for acute cervical paraspinal spasm & neck pain",
      },
      {
        name: "Tab Gabapentin 300 mg + Methylcobalamin 500 mcg",
        dosage: "1 Tablet(s)",
        frequency: "HS - At bedtime",
        duration: "14 Day(s)",
        route: "Oral",
        instructions: "At bedtime; for nerve radiculopathy and tingling in fingers",
      },
      {
        name: "Cap Pantoprazole 40 mg",
        dosage: "1 Capsule(s)",
        frequency: "OD - Once daily",
        duration: "7 Day(s)",
        route: "Oral",
        instructions: "Empty stomach; morning 30 mins before food",
      },
      {
        name: "Tab Paracetamol 650 mg (Dolo 650)",
        dosage: "1 Tablet(s)",
        frequency: "SOS - Whenever needed",
        duration: "5 Day(s)",
        route: "Oral",
        instructions: "After meal; as needed for severe tension headache (max 3 times/day)",
      },
    ] as Medicine[],
  },
  {
    name: "Arjun Harish Nair",
    phone: "+919876543214",
    age: 26,
    gender: Gender.male,
    mrn: "ORTHO-2026-105",
    address: "18/2, Lake View Road, Indiranagar, Bengaluru, Karnataka",
    chronicConditions: "None (Recreational badminton player)",
    allergies: "Penicillin allergy (developed urticaria in childhood)",
    tokenNumber: 5,
    vitals: {
      bp: "120/78",
      pulse: "74",
      weight: "71",
      temp: "98.4",
      spo2: "100",
    },
    chiefComplaint:
      "Acute pain, swelling, and inability to bear full weight on the right ankle following an accidental twisting injury while playing badminton 18 hours ago.",
    history: {
      presentIllness:
        "Inversion and plantarflexion injury sustained yesterday evening during badminton match. Heard a pop sensation followed by immediate swelling over lateral aspect of right ankle. Succeeded in hobbling off court, applied cold water. Ecchymosis noticed this morning.",
      allergies: "Penicillin allergy",
      medicalHistory: "Young active athlete, no previous ankle sprain or ligament rupture.",
    },
    examination: {
      general: "Young adult male, non-weight bearing on right lower limb, using elbow crutches.",
      localExam:
        "Prominent edema and ecchymosis over anterior and inferior aspect of right lateral malleolus. Marked pinpoint tenderness over Anterior Talofibular Ligament (ATFL) and Calcaneofibular Ligament (CFL). No bony tenderness over posterior 6 cm of lateral or medial malleolus (Ottawa Ankle Rules negative for malleolar fracture). Base of 5th metatarsal and navicular non-tender. Anterior Drawer test mildly positive with soft endpoint.",
    },
    investigations: {
      imaging: "Advised: Digital X-Ray Right Ankle (AP, Lateral, and Mortise views) to rule out avulsion fractures",
      labs: "Not indicated acutely",
    },
    diagnosis:
      "Acute Inversion Sprain Right Ankle Joint - Grade II Tear of Anterior Talofibular Ligament (ATFL)",
    diagnosisCodes: [
      { code: "S93.411A", display: "Sprain of anterior talofibular ligament of right ankle, initial encounter", type: "primary" },
      { code: "M25.571", display: "Pain in right ankle and joints of right foot", type: "secondary" },
    ],
    advice:
      "• Strict R.I.C.E Protocol:\n  - Rest: Non-weight bearing on right foot for 3-5 days; use elbow crutches.\n  - Ice: Crushed ice packs wrapped in towel for 15-20 minutes every 3 hours.\n  - Compression: Crepe bandage or semi-rigid anatomical ankle brace with lateral stirrups.\n  - Elevation: Keep leg elevated above heart level on pillows while resting.\n• Active toe movements and calf muscle contractions to prevent venous pooling.\n• Avoid hot water soaks and vigorous massage during acute 72 hours.",
    followUp: "Review in OPD after 5 days for clinical reassessment and initiation of peroneal strengthening / proprioceptive balance board rehab.",
    medicines: [
      {
        name: "Tab Trypsin 48 mg + Bromelain 90 mg + Rutoside 100 mg (Chymoral Forte)",
        dosage: "1 Tablet(s)",
        frequency: "TDS - Thrice daily",
        duration: "5 Day(s)",
        route: "Oral",
        instructions: "Empty stomach; take 30 mins before meals (anti-edema and anti-inflammatory enzyme)",
      },
      {
        name: "Tab Diclofenac Potassium 50 mg + Paracetamol 325 mg",
        dosage: "1 Tablet(s)",
        frequency: "BD - Morning & Night",
        duration: "5 Day(s)",
        route: "Oral",
        instructions: "After meal; for acute post-traumatic pain and inflammation",
      },
      {
        name: "Cap Pantoprazole 40 mg",
        dosage: "1 Capsule(s)",
        frequency: "OD - Once daily",
        duration: "5 Day(s)",
        route: "Oral",
        instructions: "Empty stomach; morning 30 mins before breakfast",
      },
      {
        name: "Heparin Sodium + Benzyl Nicotinate Ointment (Thrombophob Gel)",
        dosage: "1 Application",
        frequency: "BD - Morning & Night",
        duration: "7 Day(s)",
        route: "Topical",
        instructions: "Apply gently over ecchymotic area around lateral malleolus; do not massage violently",
      },
    ] as Medicine[],
  },
];

async function main() {
  console.log("Starting creation of 5 OPD patients, consultations, and prescriptions...");

  // 1. Find Clinic
  let clinic = await prisma.clinic.findFirst({
    where: { slug: "dr-orthos" },
  });
  if (!clinic) clinic = await prisma.clinic.findFirst();

  if (!clinic) {
    console.error("No clinic found in database!");
    process.exit(1);
  }
  console.log(`Using Clinic: ${clinic.name} (${clinic.id})`);

  // 2. Find Doctor
  let doctor = await prisma.user.findFirst({
    where: { clinicId: clinic.id, role: "doctor" },
  });
  if (!doctor) {
    doctor = await prisma.user.findFirst({
      where: { role: "doctor" },
    });
  }
  if (!doctor) {
    doctor = await prisma.user.findFirst();
  }
  if (!doctor) {
    console.error("No doctor / user found in database!");
    process.exit(1);
  }
  console.log(`Using Doctor: ${doctor.name} (${doctor.id})`);

  const createdRecords = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (const data of PATIENTS_DATA) {
    console.log(`\nProcessing patient: ${data.name} [${data.mrn}]...`);

    // 1. Upsert Patient
    const patient = await prisma.patient.upsert({
      where: {
        clinicId_phone: {
          clinicId: clinic.id,
          phone: data.phone,
        },
      },
      create: {
        clinicId: clinic.id,
        name: data.name,
        phone: data.phone,
        age: data.age,
        gender: data.gender,
        mrn: data.mrn,
        address: data.address,
        chronicConditions: data.chronicConditions,
        allergies: data.allergies,
      },
      update: {
        name: data.name,
        age: data.age,
        gender: data.gender,
        mrn: data.mrn,
        address: data.address,
        chronicConditions: data.chronicConditions,
        allergies: data.allergies,
      },
    });

    console.log(`  Patient ID: ${patient.id} (${patient.name})`);

    // 2. Find or Create Appointment (status = done)
    let appointment = await prisma.appointment.findFirst({
      where: {
        clinicId: clinic.id,
        queueDate: today,
        tokenNumber: data.tokenNumber,
      },
    });

    if (appointment) {
      appointment = await prisma.appointment.update({
        where: { id: appointment.id },
        data: {
          patientId: patient.id,
          doctorId: doctor.id,
          status: "done",
          reasonForVisit: data.chiefComplaint.slice(0, 100),
          checkedInAt: new Date(),
        },
      });
    } else {
      appointment = await prisma.appointment.create({
        data: {
          clinicId: clinic.id,
          patientId: patient.id,
          doctorId: doctor.id,
          tokenNumber: data.tokenNumber,
          queueDate: today,
          status: "done",
          type: "walkin",
          bookingSource: "walkin",
          reasonForVisit: data.chiefComplaint.slice(0, 100),
          checkedInAt: new Date(),
          createdById: doctor.id,
        },
      });
    }

    console.log(`  Appointment ID: ${appointment.id} (Token #${appointment.tokenNumber})`);

    // 3. Find or Create Consultation
    let consultation = await prisma.consultation.findUnique({
      where: { appointmentId: appointment.id },
    });

    const consultationData = {
      clinicId: clinic.id,
      appointmentId: appointment.id,
      patientId: patient.id,
      doctorId: doctor.id,
      createdById: doctor.id,
      updatedById: doctor.id,
      vitals: data.vitals,
      chiefComplaint: data.chiefComplaint,
      diagnosis: data.diagnosis,
      diagnosisCodes: data.diagnosisCodes,
      patientHistory: data.history,
      examination: data.examination,
      investigationResults: data.investigations,
      advice: { notes: data.advice },
      treatmentPlan: {
        plan: `1. Medications as prescribed below.\n2. Diagnostic workup: ${data.investigations.imaging}.\n3. Follow up: ${data.followUp}`,
      },
      notes: `Consultation finalized. Patient educated about diagnosis, precautions, and alarm signs.`,
    };

    if (consultation) {
      consultation = await prisma.consultation.update({
        where: { id: consultation.id },
        data: consultationData,
      });
    } else {
      consultation = await prisma.consultation.create({
        data: consultationData,
      });
    }

    console.log(`  Consultation ID: ${consultation.id}`);

    // 4. Create or Update Prescription
    const prescription = await prisma.prescription.upsert({
      where: { consultationId: consultation.id },
      create: {
        clinicId: clinic.id,
        consultationId: consultation.id,
        medicines: data.medicines,
        advice: data.advice,
        followUp: data.followUp,
        createdById: doctor.id,
      },
      update: {
        medicines: data.medicines,
        advice: data.advice,
        followUp: data.followUp,
        updatedById: doctor.id,
      },
    });

    console.log(`  Prescription ID: ${prescription.id} (${data.medicines.length} medicines prescribed)`);

    createdRecords.push({
      patientName: patient.name,
      mrn: patient.mrn,
      age: `${patient.age}Y / ${patient.gender}`,
      phone: patient.phone,
      diagnosis: data.diagnosis,
      medCount: data.medicines.length,
      consultationId: consultation.id,
      consultationUrl: `/consultations/${consultation.id}`,
    });
  }

  console.log("\n=======================================================");
  console.log("SUCCESSFULLY CREATED 5 OPD PATIENTS & PRESCRIPTIONS!");
  console.log("=======================================================\n");
  console.table(createdRecords);
}

main()
  .catch((err) => {
    console.error("Failed to seed OPD patients:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
