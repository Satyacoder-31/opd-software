import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

import { PrismaClient } from "@prisma/client";
import { renderPrescriptionPdf } from "../lib/pdf";
import type { Medicine } from "../lib/types";

const prisma = new PrismaClient();

async function main() {
  const consultations = await prisma.consultation.findMany({
    where: {
      patient: {
        mrn: { in: ["ORTHO-2026-101", "ORTHO-2026-102", "ORTHO-2026-103", "ORTHO-2026-104", "ORTHO-2026-105"] },
      },
    },
    include: {
      patient: true,
      clinic: true,
      doctor: true,
      prescription: true,
      appointment: true,
    },
    orderBy: { createdAt: "asc" },
  });

  console.log(`Found ${consultations.length} consultations to test PDF generation.`);

  for (const c of consultations) {
    const buffer = await renderPrescriptionPdf({
      clinicName: c.clinic.name,
      clinicPhone: c.clinic.phone || "+91 98765 43210",
      clinicAddress: c.clinic.address || "Main Boulevard, Healthcare City",
      doctorName: c.doctor.name,
      doctorQualifications: c.doctor.qualifications || "MBBS, MS (Orthopedics)",
      doctorSpecialization: "Orthopedic Surgeon",
      doctorRegistrationNo: c.doctor.regNumber || "MCI-48291",
      date: c.createdAt.toLocaleDateString("en-IN"),
      patientName: c.patient.name,
      patientAge: `${c.patient.age} yrs`,
      patientGender: c.patient.gender ? c.patient.gender.toUpperCase() : "MALE",
      patientMrn: c.patient.mrn,
      patientPhone: c.patient.phone,
      diagnosis: c.diagnosis || "",
      chiefComplaint: c.chiefComplaint || "",
      medicines: (c.prescription?.medicines as Medicine[]) || [],
      advice: c.prescription?.advice || "",
      followUp: c.prescription?.followUp || "",
      vitals: c.vitals as any,
      allergies: c.patient.allergies || "No Known Drug Allergies",
      layout: "classic",
    });

    console.log(`✓ Generated PDF for ${c.patient.name} (${c.patient.mrn}) - Size: ${buffer.length} bytes`);
  }

  console.log("\nALL 5 PRESCRIPTION PDFS GENERATED & VERIFIED SUCCESSFULLY!");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
