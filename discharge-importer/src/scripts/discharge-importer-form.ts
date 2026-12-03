import {mapper} from "./Mapper.js";
import jsonDataEn from './reports/FNM-discharge-report-1.en.json' with {type: 'json'};
import jsonDataCs from './reports/FNM-discharge-report-1.cs.json' with {type: 'json'};


// Execute the function 10 minutes after page load
window.onload = function() {
    setTimeout(closeForm, 660000); // 660,000 milliseconds = 11 minutes
}

// The Czech page (discharge-importer-form.cs.html) shows the original Czech letter
let jsonDataStorage = [document.documentElement.lang === 'cs' ? jsonDataCs : jsonDataEn];

interface formField {
    highLights: highLight[];
    FieldId: string;
    TrustCount: number[];
    Verified: boolean[];
    Value: string;
    Edited: boolean[];
}

interface highLight {
    index: number,
    length: number
}

const allFormFields = document.querySelectorAll<HTMLInputElement | HTMLSelectElement>('input, select');

let switchForm: boolean = true;

(window as any).changeColor = changeColor;
(window as any).resetColor  = resetColor;
(window as any).applyWarningStyle  = applyWarningStyle;
(window as any).removeWarningStyle  = removeWarningStyle;
(window as any).toggleDivImaging  = toggleDivImaging;
(window as any).toggleSubDiv  = toggleSubDiv;
(window as any).thrombolysisTimeToggle  = thrombolysisTimeToggle;
(window as any).thrombectomyTimeToggle  = thrombectomyTimeToggle;
(window as any).perfusionDeficitToggle  = perfusionDeficitToggle;
(window as any).dischargeDestinationToggle  = dischargeDestinationToggle;
(window as any).triggerChangeEvent  = triggerChangeEvent;
(window as any).toggleVerification  = toggleVerification;
(window as any).toggleEdit  = toggleEdit;
(window as any).mticiToggle  = mticiToggle;
(window as any).formSwitch  = formSwitch;
(window as any).exportData  = exportData;
(window as any).highLight  = highLight;

let formFields: formField[] = [
    { highLights: [], FieldId: "age", TrustCount: [88], Verified: [false], Value: "20", Edited: [false]},
    { highLights: [], FieldId: "sex", TrustCount: [71], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "wakeUpStrokeCheck", TrustCount: [65], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "wakeUpStrokeUnCheck", TrustCount: [67], Verified: [false], Value: "true", Edited: [false]},
    { highLights: [], FieldId: "wakeUpDate", TrustCount: [75], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "strokeCheck", TrustCount: [89], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "strokeUnCheck", TrustCount: [68], Verified: [false], Value: "true", Edited: [false]},
    { highLights: [], FieldId: "firstAttented", TrustCount: [90], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "arrivalDate", TrustCount: [76], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "arrivalTime", TrustCount: [44], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "onsetDate", TrustCount: [44], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "onsetTime", TrustCount: [60], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "arrivedFrom", TrustCount: [7], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "hospitalizedIn", TrustCount: [64], Verified: [false], Value: "2", Edited: [false]},
    { highLights: [], FieldId: "department", TrustCount: [78], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "radioMedicalHistoryYes", TrustCount: [62], Verified: [false], Value: "true", Edited: [false]},
    { highLights: [], FieldId: "radioMedicalHistoryNone", TrustCount: [75], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "radioMedicalHistoryUnknown", TrustCount: [83], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxMedicalHistoryHypertension", TrustCount: [83], Verified: [false], Value: "true", Edited: [false]},
    { highLights: [], FieldId: "checkBoxMedicalHistoryDiabetes", TrustCount: [75], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxMedicalHistoryHyperlipidemia", TrustCount: [79], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxMedicalHistoryActiveSmoker", TrustCount: [81], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxMedicalHistoryPreviousIschemic", TrustCount: [79], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxMedicalHistoryPreviousHemorrhage", TrustCount: [68], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxMedicalHistoryAtrialFibrillation", TrustCount: [75], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxMedicalHistoryCoronaryArtery", TrustCount: [79], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxMedicalHistoryCongestiveHeartFailure", TrustCount: [67], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxMedicalHistoryHIV", TrustCount: [83], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxMedicalHistoryCOVIDPositive", TrustCount: [69], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "radioTreatmentEventYes", TrustCount: [31], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "radioTreatmentEventNone", TrustCount: [80], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "radioTreatmentEventUnknown", TrustCount: [62], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxTreatmentEventAntidiabetics", TrustCount: [61], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxTreatmentEventAntihypertensives", TrustCount: [86], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxTreatmentEventAntiplatelets", TrustCount: [88], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxTreatmentEventAnticoagulants", TrustCount: [62], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxTreatmentEventHormonalContraception", TrustCount: [73], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxTreatmentEventStatin", TrustCount: [77], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "glucose", TrustCount: [55], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "cholesterol", TrustCount: [66], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "systolic", TrustCount: [21], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "diastolic", TrustCount: [89], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "nihss", TrustCount: [89], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "mrs", TrustCount: [90], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "firstInrTesting", TrustCount: [73], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "coma", TrustCount: [67], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "brainImaging", TrustCount: [69], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "imagingDate", TrustCount: [87], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "imagingTime", TrustCount: [75], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "radioInfarctsYes", TrustCount: [89], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "radioInfarctsNo", TrustCount: [80], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxInfarctsCortical", TrustCount: [89], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxInfarctsSubCortical", TrustCount: [67], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxBrainstem", TrustCount: [88], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "typeStroke", TrustCount: [75], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "aspectScore", TrustCount: [83], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "radioArterialYes", TrustCount: [22], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "radioArterialNo", TrustCount: [71], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxArterialMCA1Left", TrustCount: [74], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxArterialMCA2Left", TrustCount: [88], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxArterialMCA3Left", TrustCount: [78], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxArterialACA", TrustCount: [65], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxArterialPCA1Left", TrustCount: [65], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxArterialPCA2Left", TrustCount: [69], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxArterialCEALeft", TrustCount: [66], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxArterialCIALeft", TrustCount: [71], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxArterialVertebral", TrustCount: [81], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxArterialMCA1Right", TrustCount: [68], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxArterialMCA2Right", TrustCount: [81], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxArterialMCA3Right", TrustCount: [74], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxArterialACARight", TrustCount: [65], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxArterialPCA1Right", TrustCount: [82], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxArterialPCA2Right", TrustCount: [72], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxArterialCEARight", TrustCount: [73], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxArterialCIARight", TrustCount: [60], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxArterialBasilar", TrustCount: [10], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "radioThrombolysisCheck", TrustCount: [88], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "radioThrombolysisUnCheck", TrustCount: [83], Verified: [false], Value: "true", Edited: [false]},
    { highLights: [], FieldId: "thrombolysisReason", TrustCount: [77], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "thrombolysisDate", TrustCount: [72], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "drugUsed", TrustCount: [69], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "radioAnticoagulantYes", TrustCount: [70], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "radioAnticoagulantNo", TrustCount: [75], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "treatmentDose", TrustCount: [85], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "bolusDate", TrustCount: [62], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "thrombolysisGiven", TrustCount: [78], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "thrombectomyCheck", TrustCount: [78], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "thrombectomyUnCheck", TrustCount: [78], Verified: [false], Value: "true", Edited: [false]},
    { highLights: [], FieldId: "thrombectomyReason", TrustCount: [69], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "thrombectomyDate", TrustCount: [12], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "groinDate", TrustCount: [89], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "mTICIScore", TrustCount: [89], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "reperfusionDate", TrustCount: [83], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "radioThrombectomyYes", TrustCount: [82], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "radioThrombectomyNo", TrustCount: [67], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxThrombectomyVesselPerforation", TrustCount: [86], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxThrombectomyDissection", TrustCount: [86], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxThrombectomyEmbolization", TrustCount: [73], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxThrombectomyHematoma", TrustCount: [60], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxThrombectomyOther", TrustCount: [16], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "bleedingVolume", TrustCount: [71], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "infratentorialCheck", TrustCount: [67], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "infratentorialUnCheck", TrustCount: [67], Verified: [false], Value: "true", Edited: [false]},
    { highLights: [], FieldId: "bleedingCheck", TrustCount: [70], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "bleedingUnCheck", TrustCount: [79], Verified: [false], Value: "true", Edited: [false]},
    { highLights: [], FieldId: "intraventricularCheck", TrustCount: [17], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "intraventricularUnCheck", TrustCount: [72], Verified: [false], Value: "true", Edited: [false]},
    { highLights: [], FieldId: "radioBleedingReasonYes", TrustCount: [71], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "radioBleedingReasonNo", TrustCount: [12], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxBleedingReasonArterialHypertension", TrustCount: [66], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxBleedingReasonAneurysm", TrustCount: [86], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxBleedingReasonArteriovenousMalformation", TrustCount: [71], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxBleedingReasonAnticoagulationTherapy", TrustCount: [70], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxBleedingReasonAmyloidAngiopathy", TrustCount: [87], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxBleedingReasonOther", TrustCount: [76], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "antidoteAnticoagulants", TrustCount: [78], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "radioNeurosurgeryYes", TrustCount: [78], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "radioNeurosurgeryNo", TrustCount: [86], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxNeurosurgeryIntracranialHematomaEvacuation", TrustCount: [2], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxNeurosurgeryExternalVentricularDrainage", TrustCount: [89], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxNeurosurgeryDecompresiveCraniectomy", TrustCount: [87], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "clinicalSymptoms", TrustCount: [79], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "symptomsDuration", TrustCount: [88], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "bleedingSubarachnoidCheck", TrustCount: [74], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "bleedingSubarachnoidUnCheck", TrustCount: [44], Verified: [false], Value: "true", Edited: [false]},
    { highLights: [], FieldId: "huntHess", TrustCount: [75], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "radioInterventionYes", TrustCount: [68], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "radioInterventionNo", TrustCount: [79], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxInterventionEndovascular", TrustCount: [85], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxInterventionNeurosurgical", TrustCount: [89], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxInterventionVentricularDrainage", TrustCount: [88], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxInterventionDecompressiveCraniectomy", TrustCount: [90], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxInterventionOther", TrustCount: [85], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "nimodipineTreatment", TrustCount: [66], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "radioTreatmentPerformedYes", TrustCount: [37], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "radioTreatmentPerformedNo", TrustCount: [77], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxTreatmentPerformedAnticoagulation", TrustCount: [83], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxTreatmentPerformedThrombectomy", TrustCount: [81], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxTreatmentPerformedThrombolysis", TrustCount: [79], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxTreatmentPerformedNeurosurgical", TrustCount: [83], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "radioThrombolysisMimicCheck", TrustCount: [80], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "radioThrombolysisMimicUnCheck", TrustCount: [82], Verified: [false], Value: "true", Edited: [false]},
    { highLights: [], FieldId: "drugUsedThrombolysis", TrustCount: [11], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "radioAnticoagulantMimicsYes", TrustCount: [23], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "radioAnticoagulantMimicsNo", TrustCount: [81], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "treatmentDoseMimics", TrustCount: [64], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "bolusMimicDate", TrustCount: [65], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "finalDiagnosis", TrustCount: [71], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "ctmrPerfusion", TrustCount: [61], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "coreVolume", TrustCount: [82], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "hypoperfusionVolume", TrustCount: [75], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "dischargeDestination", TrustCount: [51], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "dischargeDestinationFacility", TrustCount: [77], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "dischargeFacility", TrustCount: [66], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "dischargeDate", TrustCount: [89], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "mrsScore", TrustCount: [83], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "discharge", TrustCount: [62], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "radioTreatmentPrescribedYes", TrustCount: [71], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "radioTreatmentPrescribedNo", TrustCount: [81], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxTreatmentPrescribedAntidiabetics", TrustCount: [84], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxTreatmentPrescribedAntihypertensives", TrustCount: [85], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxTreatmentPrescribedAntiplatelets", TrustCount: [62], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxTreatmentPrescribedAnticoagulants", TrustCount: [86], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxTreatmentPrescribedAnticoagulantPlanned", TrustCount: [68], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxTreatmentPrescribedStatin", TrustCount: [87], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxTreatmentPrescribedOther", TrustCount: [16], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "appointmentScheduled", TrustCount: [16], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "smokingCessation", TrustCount: [74], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "hospitalised24Hour", TrustCount: [65], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "radioVentilatedYes", TrustCount: [86], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "radioVentilatedNo", TrustCount: [13], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "radioCraniectomyYes", TrustCount: [85], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "radioCraniectomyNo", TrustCount: [65], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "radioThromboembolismYes", TrustCount: [67], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "radioThromboembolismNo", TrustCount: [61], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxThromboembolismUFH", TrustCount: [82], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "checkBoxThromboembolismLMWH", TrustCount: [65], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "checkBoxThromboembolismIPC", TrustCount: [74], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "checkBoxThromboembolismGCS", TrustCount: [60], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "checkBoxThromboembolismVTE", TrustCount: [90], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "checkBoxThromboembolismVFP", TrustCount: [82], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "checkBoxThromboembolismXaVTE", TrustCount: [17], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "checkBoxThromboembolismOther", TrustCount: [67], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "radioStrokeCompYes", TrustCount: [64], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "radioStrokeCompNo", TrustCount: [74], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "radioStrokeCompUnknown", TrustCount: [64], Verified: [false], Value: "false", Edited: [false]},
    { highLights: [], FieldId: "checkBoxStrokeCompPneumonia", TrustCount: [72], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "checkBoxStrokeCompDVT", TrustCount: [68], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "checkBoxStrokeCompPulmonary", TrustCount: [60], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "checkBoxStrokeCompUrinary", TrustCount: [66], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "checkBoxStrokeCompSores", TrustCount: [90], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "checkBoxStrokeCompSepsis", TrustCount: [62], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "checkBoxStrokeCompRecurrence", TrustCount: [77], Verified: [false], Value: "", Edited: [false]},
    { highLights: [], FieldId: "checkBoxStrokeCompOther", TrustCount: [24], Verified: [false], Value: "", Edited: [false]},
];

let counter = 0;
let jsonData = jsonDataStorage[counter]

declare var Quill: any;

class HighlightBlot<T> extends Quill.import('blots/inline')<T> {
    static blotName = 'highlight';
    static tagName = 'span';
    static className = 'highlight';
}

Quill.register(HighlightBlot.blotName);

let quill = new Quill('#note-editor-textarea', {
    modules: {
        syntax: true,
        toolbar: false
    },
    theme: 'snow'
});

const updateListValuesFromJson = () => {
    // Iterate over the listData
    for (const item of formFields) {
        // Find the corresponding JSON name from the mapper list
        const mappedItem = mapper.find((mapItem) => mapItem.FormId === item.FieldId);
        if (mappedItem) {
            const { docMarkerId } = mappedItem;
            // Check if the _formData property exists in the JSON data
            if (jsonData.hasOwnProperty('_formData')) {
                // Access the nested property within _formData
                const formData = jsonData['_formData'];
                // Check if the object with the mapped name exists in the nested JSON data
                if (formData.hasOwnProperty(docMarkerId)) {
                    // Update the value in the list with the value from the nested JSON data
                    item.Value = formData[docMarkerId].toString();
                }
            }

            const { HighLightId } = mappedItem;
            if (jsonData.hasOwnProperty('_highlights')) {
                // Access the nested property within _formData
                const formData = jsonData['_highlights'];
                // Check if the object with the mapped name exists in the nested JSON data
                if (formData.hasOwnProperty(HighLightId)) {
                    // Update the value in the list with the value from the nested JSON data
                    item.highLights = formData[HighLightId] as highLight[];
                }
            }
        }
    }
};
// Call the function to update the list values from JSON
updateListValuesFromJson();

const displayReportText = () => {
    const reportText = jsonData._reportText;
    const textAreaElement = document.getElementById('note-editor-textarea');
    quill.setContents([
        { insert: reportText }
    ]);

    //textAreaElement.innerText = reportText;
}

displayReportText();
let index: number = 0;
let fieldId: string = '';


const countFieldsAndMissing = (data: any): { fieldsWithData: number; missingFields: number } => {
    let fieldsWithData = 0;
    let missingFields = 0;

    for (const key in data) {
        const value = data[key];
        if (value !== null && value !== "" && !(Array.isArray(value) && value.length === 0) && !(typeof value === 'object' && Object.keys(value).length === 0)) {
            fieldsWithData++;
        } else {
            missingFields++;
        }
    }

    return { fieldsWithData, missingFields };
};
const calculateFilledPercentage = (data: any): number => {
    const totalFields = Object.keys(data).length;
    const { fieldsWithData } = countFieldsAndMissing(data);
    return (fieldsWithData / totalFields) * 100;
};
const updateDataSummary = (formData: any) => {
    const totalFieldsElement = document.getElementById("totalFieldsValue");
    const fieldsWithDataElement = document.getElementById("fieldsWithDataValue");
    const missingFieldsElement = document.getElementById("missingFieldsValue");
    const filledPercentageElement = document.getElementById("filledPercentageValue");
    const totalFields = Object.keys(formData).length;
    const { fieldsWithData, missingFields } = countFieldsAndMissing(formData);
    const filledPercentage = calculateFilledPercentage(formData).toFixed(2) + "%";
    if (totalFieldsElement) totalFieldsElement.textContent = totalFields.toString();
    if (fieldsWithDataElement) fieldsWithDataElement.textContent = fieldsWithData.toString();
    if (missingFieldsElement) missingFieldsElement.textContent = missingFields.toString();
    if (filledPercentageElement) filledPercentageElement.textContent = filledPercentage;
};
// Assuming you have the jsonData in a variable named formData
updateDataSummary(jsonData["_formData"]);

document.addEventListener('DOMContentLoaded', () => {
  initialiseForm()
});

function changeColor(): void {
    const inputElement = document.getElementById("age") as HTMLInputElement;
    applyWarningStyle(inputElement);
}

function resetColor(): void {
    const inputElement = document.getElementById("age") as HTMLInputElement;
    removeWarningStyle(inputElement);
}

function applyWarningStyle(element: HTMLElement): void {
    element.style.backgroundColor = "#FF8200";
    element.style.color = "var(--grey-900)";
}

function removeWarningStyle(element: HTMLElement): void {
    element.style.backgroundColor = "";
    element.style.color = "";
}

function toggleDivImaging(value: string) {
    const divs = document.querySelectorAll("[id^='imagingDiv']");
    for (let i = 0; i < divs.length; i++) {
        const div = divs[i] as HTMLElement;
        div.style.display = "none";
    }

    const selectedDiv = document.getElementById("imagingDiv" + value);
    if (selectedDiv) {
        selectedDiv.style.display = "flex";
    }
}

function toggleSubDiv(value: string) {
    const divs = document.querySelectorAll("[id^='imagingSubDiv']");
    const imagingDiv = document.getElementById("imagingDateDone");
    const imagingDateVerification = document.getElementById("imagingDateVerification");
    const infarctsDiv = document.getElementById("infarctsDiv");
    const perfusionDeficitDiv = document.getElementById("perfusionDeficitDiv");

    for (let i = 0; i < divs.length; i++) {
        const div = divs[i] as HTMLElement;
        div.style.display = "block";
        imagingDiv.style.display = "block";
        imagingDateVerification.style.display = "flex";
        infarctsDiv.style.display = "block";
        perfusionDeficitDiv.style.display = "none";
    }

    const selectedDiv = document.getElementById("imagingSubDiv");
    if (value == "ct" || value == "mr" || value == "elsewhere" || value == "not_done") {
        selectedDiv.style.display = "none";
    }
    if (value == "not_done") {
        imagingDiv.style.display = "none";
        imagingDateVerification.style.display = "none";
        infarctsDiv.style.display = "none";
    }

    if (value == "cta_perf" || value == "mra_perf") {
        perfusionDeficitDiv.style.display = "flex";
    }
}

function mticiToggle(value: string) {
    const divs = document.querySelectorAll("[id^='mticiDiv']");
    for (let i = 0; i < divs.length; i++) {
        const div = divs[i] as HTMLElement;
        div.style.display = "block";
    }

    const selectedDiv = document.getElementById("mticiDiv");
    if (value == "0") {
        selectedDiv.style.display = "none";
    }
}

function thrombolysisTimeToggle(value: string) {
    const divs = document.querySelectorAll("[id^='thrombolysisDiv']");
    for (let i = 0; i < divs.length; i++) {
        const div = divs[i] as HTMLElement;
        div.style.display = "none";
    }

    const selectedDiv = document.getElementById("thrombolysisDiv");
    if (value == "transferred") {
        selectedDiv.style.display = "block";
    }
}

function thrombectomyTimeToggle(value: string) {
    const divs = document.querySelectorAll("[id^='thrombectomyTimeDiv']");
    for (let i = 0; i < divs.length; i++) {
        const div = divs[i] as HTMLElement;
        div.style.display = "none";
    }

    const selectedDiv = document.getElementById("thrombectomyTimeDiv");
    if (value == "transferred") {
        selectedDiv.style.display = "block";
    }
}

function perfusionDeficitToggle(value: string) {
    const divs = document.querySelectorAll("[id^='perfusionDeficit']");
    for (let i = 0; i < divs.length; i++) {
        const div = divs[i] as HTMLElement;
        div.style.display = "flex";
    }

    const selectedDiv = document.getElementById("perfusionDeficit");
    if (value == "bilateral_stenosis" || value == "no_deficit") {
        selectedDiv.style.display = "none";
    }
}

function dischargeDestinationToggle(value: string) {
    const withinDiv = document.getElementById("withinTransferred");
    const transferredDiv = document.getElementById("centerTransferred");
    withinDiv.style.display = "none";
    transferredDiv.style.display = "none";


    if (value == "same_center") {
        withinDiv.style.display = "block";
    }
    if (value == "another_center") {
        transferredDiv.style.display = "block";
    }
}

function triggerChangeEvent(element: HTMLElement) {
    const event = new Event('change', { bubbles: true });
    element.dispatchEvent(event);
}

function toggleVerification(id: string, ids: string[] = [], checkBoxIds: string [] = []) {
    document.getElementById("verify-"+ id).style.display = "none";
    document.getElementById("edit-"+ id).style.display = "inline";
    if (ids && ids.length > 0) {
        for (let id of ids) {
            (document.getElementById(id) as HTMLInputElement | HTMLSelectElement).disabled = true;
            formFields.find(o => o.FieldId == id).Verified[counter] = true;
        }
        if (checkBoxIds && checkBoxIds.length > 0) {
            for (let checkBoxId of checkBoxIds) {
                (document.getElementById(checkBoxId) as HTMLInputElement | HTMLSelectElement).disabled = true;
                formFields.find(o => o.FieldId == checkBoxId).Verified[counter] = true;
            }
        }
    } else {
        (document.getElementById(id) as HTMLInputElement | HTMLSelectElement).disabled = true;
        formFields.find(o => o.FieldId == id).Verified[counter] = true;
    }
}

function toggleEdit(id: string, ids: string[] = [], checkBoxIds: string [] = []) {
    document.getElementById("verify-"+ id).style.display = "inline";
    document.getElementById("edit-"+ id).style.display = "none";
    if (ids && ids.length > 0) {
        for (let id of ids) {
            (document.getElementById(id) as HTMLInputElement | HTMLSelectElement).disabled = false;
            formFields.find(o => o.FieldId == id).Edited[counter] = true;
        }
        if (checkBoxIds && checkBoxIds.length > 0) {
            for (let checkBoxId of checkBoxIds) {
                (document.getElementById(checkBoxId) as HTMLInputElement | HTMLSelectElement).disabled = false;
                formFields.find(o => o.FieldId == checkBoxId).Edited[counter] = true;
            }
        }
    } else {
        (document.getElementById(id) as HTMLInputElement | HTMLSelectElement).disabled = false;
        formFields.find(o => o.FieldId == id).Edited[counter] = true;
    }
}

function colorPercentage(percentage: number): string {
    if (percentage == null) {
        return '';
    }
    else if (percentage >= 75) {
        return 'var(--green)';
    } else if (percentage >= 25) {
        return  'var(--yellow)';
    } else {
        return  'var(--warning)';
    }
}

function formSwitch(load: boolean = false) {
    if (load) switchForm = !switchForm;
    formFields.forEach(o => {
        const element = document.getElementById(o.FieldId + 'Percentage') as HTMLInputElement | HTMLSelectElement;
        const elementValue = document.getElementById(o.FieldId) as HTMLInputElement | HTMLSelectElement;
        if (element) {
            if (element.id.includes('checkBox') || element.id.includes('radio')) { // THIS IS WHAT DOES THE CHECKBOXES
                if ("checked" in elementValue) {
                    if (elementValue.checked) {
                        element.style.backgroundColor = colorPercentage(o.TrustCount[counter] || null);
                    } else {
                        element.style.backgroundColor = '';
                    }
                }
            } else {
                if (elementValue.value) {
                    element.parentElement.style.backgroundColor = colorPercentage(o.TrustCount[counter] || null);
                } else {
                    element.parentElement.style.backgroundColor = "";
                }

            }

            if (!switchForm) {
                if (elementValue.value) {
                    if (element.id.includes('checkBox') || element.id.includes('radio')) { // THIS IS WHAT DOES THE CHECKBOXES
                        if ("checked" in elementValue) {
                            if (elementValue.checked) {
                                element.innerText = o.TrustCount[counter] ? (o.TrustCount[counter].toString() + "%") : '';
                            } else {
                                element.innerText = '';
                            }
                        }
                    } else {
                        element.innerText = o.TrustCount[counter] ? (o.TrustCount[counter].toString() + "%") : '';
                    }
                } else {
                    element.innerText = "";
                }

            } else {
                element.innerText = "";
            }
        }
    });

    //THESE ARE ONLY HORIZONTAL RADIO BUTTONS WITH TWO OPTIONS
    document.getElementById("strokePercentage").parentElement.style.backgroundColor = colorPercentage([formFields.find(o => o.FieldId === 'strokeCheck').TrustCount[counter], formFields.find(o => o.FieldId === 'strokeUnCheck').TrustCount[counter]].filter(tc => !isNaN(tc)).sort((a, b) => b - a)[0] || null);
    document.getElementById("wakeUpStrokePercentage").parentElement.style.backgroundColor = colorPercentage([formFields.find(o => o.FieldId === 'wakeUpStrokeCheck').TrustCount[counter], formFields.find(o => o.FieldId === 'wakeUpStrokeUnCheck').TrustCount[counter]].filter(tc => !isNaN(tc)).sort((a, b) => b - a)[0] || null);
    document.getElementById("bleedingSubarachnoidPercentage").parentElement.style.backgroundColor = colorPercentage([formFields.find(o => o.FieldId === 'bleedingSubarachnoidCheck').TrustCount[counter], formFields.find(o => o.FieldId === 'bleedingSubarachnoidUnCheck').TrustCount[counter]].filter(tc => !isNaN(tc)).sort((a, b) => b - a)[0] || null);
    document.getElementById("radioThrombolysisMimicPercentage").parentElement.style.backgroundColor = colorPercentage([formFields.find(o => o.FieldId === 'radioThrombolysisMimicCheck').TrustCount[counter], formFields.find(o => o.FieldId === 'radioThrombolysisMimicUnCheck').TrustCount[counter]].filter(tc => !isNaN(tc)).sort((a, b) => b - a)[0] || null);
    document.getElementById("radioThrombolysisPercentage").parentElement.style.backgroundColor = colorPercentage([formFields.find(o => o.FieldId === 'radioThrombolysisCheck').TrustCount[counter], formFields.find(o => o.FieldId === 'radioThrombolysisUnCheck').TrustCount[counter]].filter(tc => !isNaN(tc)).sort((a, b) => b - a)[0] || null);
    document.getElementById("radioAnticoagulantPercentage").parentElement.style.backgroundColor = colorPercentage([formFields.find(o => o.FieldId === 'radioAnticoagulantYes').TrustCount[counter], formFields.find(o => o.FieldId === 'radioAnticoagulantNo').TrustCount[counter]].filter(tc => !isNaN(tc)).sort((a, b) => b - a)[0] || null);
    document.getElementById("thrombectomyPercentage").parentElement.style.backgroundColor = colorPercentage([formFields.find(o => o.FieldId === 'thrombectomyCheck').TrustCount[counter], formFields.find(o => o.FieldId === 'thrombectomyUnCheck').TrustCount[counter]].filter(tc => !isNaN(tc)).sort((a, b) => b - a)[0] || null);
    document.getElementById("infratentorialPercentage").parentElement.style.backgroundColor = colorPercentage([formFields.find(o => o.FieldId === 'infratentorialCheck').TrustCount[counter], formFields.find(o => o.FieldId === 'infratentorialUnCheck').TrustCount[counter]].filter(tc => !isNaN(tc)).sort((a, b) => b - a)[0] || null);
    document.getElementById("bleedingPercentage").parentElement.style.backgroundColor = colorPercentage([formFields.find(o => o.FieldId === 'bleedingCheck').TrustCount[counter], formFields.find(o => o.FieldId === 'bleedingUnCheck').TrustCount[counter]].filter(tc => !isNaN(tc)).sort((a, b) => b - a)[0] || null);
    document.getElementById("intraventricularPercentage").parentElement.style.backgroundColor = colorPercentage([formFields.find(o => o.FieldId === 'intraventricularCheck').TrustCount[counter], formFields.find(o => o.FieldId === 'intraventricularUnCheck').TrustCount[counter]].filter(tc => !isNaN(tc)).sort((a, b) => b - a)[0] || null);
    document.getElementById("bleedingSubarachnoidPercentage").parentElement.style.backgroundColor = colorPercentage([formFields.find(o => o.FieldId === 'radioAnticoagulantMimicsNo').TrustCount[counter], formFields.find(o => o.FieldId === 'radioAnticoagulantMimicsYes').TrustCount[counter]].filter(tc => !isNaN(tc)).sort((a, b) => b - a)[0] || null);
    document.getElementById("radioVentilatedPercentage").parentElement.style.backgroundColor = colorPercentage([formFields.find(o => o.FieldId === 'radioVentilatedYes').TrustCount[counter], formFields.find(o => o.FieldId === 'radioVentilatedNo').TrustCount[counter]].filter(tc => !isNaN(tc)).sort((a, b) => b - a)[0] || null);
    document.getElementById("radioCraniectomyPercentage").parentElement.style.backgroundColor = colorPercentage([formFields.find(o => o.FieldId === 'radioCraniectomyYes').TrustCount[counter], formFields.find(o => o.FieldId === 'radioCraniectomyNo').TrustCount[counter]].filter(tc => !isNaN(tc)).sort((a, b) => b - a)[0] || null);

    if (!switchForm) {
        const getValueText = (fieldId1, fieldId2) => {
            const value = [formFields.find(o => o.FieldId === fieldId1).TrustCount[counter], formFields.find(o => o.FieldId === fieldId2).TrustCount[counter]].filter(tc => !isNaN(tc)).sort((a, b) => b - a)[0];
            return (value !== undefined && value !== null) ? (value.toString() + '%') : '';
        };

        document.getElementById("strokePercentage").innerText = getValueText('strokeCheck', 'strokeUnCheck');
        document.getElementById("wakeUpStrokePercentage").innerText = getValueText('wakeUpStrokeCheck', 'wakeUpStrokeUnCheck');
        document.getElementById("bleedingSubarachnoidPercentage").innerText = getValueText('bleedingSubarachnoidCheck', 'bleedingSubarachnoidUnCheck');
        document.getElementById("radioThrombolysisMimicPercentage").innerText = getValueText('radioThrombolysisMimicCheck', 'radioThrombolysisMimicUnCheck');
        document.getElementById("radioThrombolysisPercentage").innerText = getValueText('radioThrombolysisCheck', 'radioThrombolysisUnCheck');
        document.getElementById("radioAnticoagulantPercentage").innerText = getValueText('radioAnticoagulantYes', 'radioAnticoagulantNo');
        document.getElementById("thrombectomyPercentage").innerText = getValueText('thrombectomyCheck', 'thrombectomyUnCheck');
        document.getElementById("infratentorialPercentage").innerText = getValueText('infratentorialCheck', 'infratentorialUnCheck');
        document.getElementById("bleedingPercentage").innerText = getValueText('bleedingCheck', 'bleedingUnCheck');
        document.getElementById("intraventricularPercentage").innerText = getValueText('intraventricularCheck', 'intraventricularUnCheck');
        document.getElementById("bleedingSubarachnoidPercentage").innerText = getValueText('radioAnticoagulantMimicsNo', 'radioAnticoagulantMimicsYes');
        document.getElementById("radioVentilatedPercentage").innerText = getValueText('radioVentilatedYes', 'radioVentilatedNo');
        document.getElementById("radioCraniectomyPercentage").innerText = getValueText('radioCraniectomyYes', 'radioCraniectomyNo');
    } else {
        document.getElementById("strokePercentage").innerText = "";
        document.getElementById("wakeUpStrokePercentage").innerText = "";
        document.getElementById("bleedingSubarachnoidPercentage").innerText = "";
        document.getElementById("radioThrombolysisMimicPercentage").innerText = "";
        document.getElementById("radioThrombolysisPercentage").innerText = "";
        document.getElementById("radioAnticoagulantPercentage").innerText = "";
        document.getElementById("thrombectomyPercentage").innerText = "";
        document.getElementById("infratentorialPercentage").innerText = "";
        document.getElementById("bleedingPercentage").innerText = "";
        document.getElementById("intraventricularPercentage").innerText = "";
        document.getElementById("bleedingSubarachnoidPercentage").innerText = "";
        document.getElementById("radioVentilatedPercentage").innerText = "";
        document.getElementById("radioCraniectomyPercentage").innerText = "";
    }
}

function exportData() {
    const now = new Date();
    const formattedDate = now.toISOString().replace(/:/g, '-').replace(/\./g, '-');
    const fileName = `data_${formattedDate}.csv`;

    const data: formField[] = formFields;

    const flattenedData = data.map(flattenFormField);
    let csvContent = Object.keys(flattenedData[0]).join(',') + '\n';
    csvContent += flattenedData.map(objectToCsvRow).join('');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();

    URL.revokeObjectURL(url);
}

function flattenFormField(field: formField): any {
    let flatObj: any = {
        FieldId: field.FieldId,
        Value: field.Value,
        highLights: field.highLights.join('|')
    };

    field.TrustCount.forEach((count, index) => {
        flatObj[`TrustCount-${index + 1}`] = count;
    });

    field.Verified.forEach((verified, index) => {
        flatObj[`Verified-${index + 1}`] = verified;
    });

    field.Edited.forEach((edited, index) => {
        flatObj[`Edited-${index + 1}`] = edited;
    });

    return flatObj;
}

function objectToCsvRow(obj: any): string {
    const values = Object.keys(obj).map(key => obj[key]);
    return values.join(',') + '\n';
}


function highlightText(start: number, length: number) {
    quill.setSelection(start, length);
    scrollToHighlight(start, length);
}

// Smoothly scrolls the discharge letter so the highlighted passage is centred in the letter pane
function scrollToHighlight(start: number, length: number) {
    const scroller = document.querySelector('#note-body .note-body') as HTMLElement;
    if (!scroller) return;
    const bounds = quill.getBounds(start, length);
    const editorTop = quill.root.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
    const highlightTop = editorTop + bounds.top;
    // Passages taller than the pane are aligned to the top so their start stays visible
    const offset = bounds.height < scroller.clientHeight ? (scroller.clientHeight - bounds.height) / 2 : 20;
    scroller.scrollTo({
        top: Math.max(0, highlightTop - offset),
        behavior: 'smooth'
    });
}

function highLight(id: string) {
    const highLights = formFields.find(o => o.FieldId == id).highLights;
    if (highLights.length != 0) {
        if (fieldId == id) {
            index++
            if (index >= highLights.length) {
                index = 0
            }
        } else {
            index = 0;
            fieldId = id;
        }
        const focusedElement = document.activeElement;
        highlightText(highLights[index].index, highLights[index].length);

        if (highLights.length == 1) {
            highLightIterator(index, id);
        } else if (highLights.length <= index + 1) {
            highLightIterator(0, id);
        } else {
            highLightIterator(index + 1, id);
        }
    }
}

function highLightIterators(index: number = 0) {
    formFields.forEach(o => {
        const element = document.getElementById(o.FieldId + 'Iterator');
        try {
            if (o.highLights.length != 0) {
                element.innerText = (index + 1).toString() + '/' + o.highLights.length.toString();
            }
            if (o.Value && o.highLights.length == 0) {
                element.innerText = 'Not found';
            }
            if (!o.Value) {
                element.innerText = 'Missing';
            }

        } catch {
        }
    });
}

function highLightIterator(index: number = 0, id: string) {
    const highLights = formFields.find(o => o.FieldId == id).highLights;
    const element = document.getElementById(id + 'Iterator');
    try {
        if (highLights.length != 0) {
            element.innerText = (index + 1).toString() + '/' + highLights.length.toString();
        }

    } catch {
    }
}

function closeForm() {
    let button = document.getElementById('submitForm');
    button.click();
}

function initialiseForm() {
    const textarea = document.getElementById('note-editor-textarea');

    formFields.forEach(field => {
        let formFieldElement = document.getElementById(field.FieldId) as HTMLInputElement | HTMLSelectElement;
        if (formFieldElement) {
            const regex: RegExp = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/;
            if (regex.test(field.Value)) {
                if (formFieldElement.type == "date" ) {
                    formFieldElement.value = field.Value.split('T')[0];
                } else {
                    const timeArray = field.Value.split('T')[1].split(':'); // will return ['HH', 'MM', 'SS']
                    formFieldElement.value = `${timeArray[0]}:${timeArray[1]}`;
                }
            } else {
                if (formFieldElement.type === 'radio') {
                    if ("checked" in formFieldElement) {
                        if (field.FieldId.endsWith('UnCheck')) {
                            formFieldElement.checked = field.Value == "false";
                        } else if (field.FieldId.endsWith('No')) {
                            formFieldElement.checked = field.Value == "false";
                        } else if (field.FieldId.endsWith('None')) {
                            formFieldElement.checked = field.Value == "false";
                        } else if (field.FieldId.endsWith('Unknown')) {
                            formFieldElement.checked = field.Value != "false" && field.Value != "true";
                        } else {
                            formFieldElement.checked = field.Value === "true";
                        }                    }
                }
                else if (formFieldElement.type === 'checkbox') {
                    if ("checked" in formFieldElement) {
                        formFieldElement.checked = field.Value === 'true';
                    }
                } else {
                    formFieldElement.value = field.Value;
                }
            }
        }
    });

    formFields.forEach(field => {
        let formFieldElement = document.getElementById(field.FieldId) as HTMLInputElement | HTMLSelectElement;
        if (formFieldElement) {
            formFieldElement.addEventListener('change', (event) => {
                let changedValue = (event.target as HTMLInputElement | HTMLSelectElement).value;

                if (formFieldElement.type === 'radio') {
                    if ("checked" in (event.target as HTMLInputElement)) {
                        field.Value = (event.target as HTMLInputElement).checked.toString();
                        formFieldElement.value = field.Value;

                        formFields.forEach(otherField => {
                            if (
                                otherField.FieldId !== field.FieldId &&
                                otherField.FieldId.startsWith(formFieldElement.name)
                            ) {
                                otherField.Value = 'false';
                                let otherFormFieldElement = document.getElementById(otherField.FieldId) as HTMLInputElement;
                                otherFormFieldElement.value = otherField.Value;
                            }
                        });
                    }
                }
                else if (formFieldElement.type === 'checkbox') {
                    if ("checked" in formFieldElement) {
                        field.Value = formFieldElement.checked.toString();
                    }
                }
                else {
                    field.Value = changedValue;
                }
            });
        }
    });

    formSwitch();
    highLightIterators();

    const divWakeUp = document.getElementById("wakeUpDiv");

    const radioWakeUpStrokeCheck = document.getElementById("wakeUpStrokeCheck") as HTMLInputElement;
    const radioWakeUpDateVerification = document.getElementById("wakeUpDateVerification") as HTMLInputElement;
    radioWakeUpStrokeCheck.addEventListener("change", function() {
        if (this.checked) {
            divWakeUp.style.display = "grid";
            radioWakeUpDateVerification.style.display = 'flex';
        }
    });

    const radioWakeUpStrokeUnChecked = document.getElementById("wakeUpStrokeUnCheck") as HTMLInputElement;
    radioWakeUpStrokeUnChecked.addEventListener("change", function() {
        if (this.checked) {
            divWakeUp.style.display = "none";
            radioWakeUpDateVerification.style.display = 'none';
        }
    });

    const radioButtonsMedicalHistory = document.querySelectorAll<HTMLInputElement>('input[name="radioMedicalHistory"]');
    const divMedicalHistory = document.getElementById('checkBoxMedicalHistory') as HTMLDivElement;

    radioButtonsMedicalHistory.forEach((radioButton) => {
        radioButton.addEventListener("change", function() {
            if ((this.id === 'radioMedicalHistoryNone' || this.id === 'radioMedicalHistoryUnknown') && this.value === 'true') {
                divMedicalHistory.style.display = 'none';
            } else if (this.value === 'true') {
                divMedicalHistory.style.display = 'flex';
            }
        });
    });

    const radioButtonsTreatment = document.querySelectorAll<HTMLInputElement>('input[name="radioTreatmentEvent"]');
    const divTreatment = document.getElementById('checkBoxTreatment') as HTMLDivElement;

    radioButtonsTreatment.forEach((radioButton) => {
        radioButton.addEventListener("change", function() {
            if ((this.id === 'radioTreatmentEventNone' || this.id === 'radioTreatmentEventUnknown') && this.value === 'true') {
                divTreatment.style.display = 'none';
            } else if (this.value === 'true') {
                divTreatment.style.display = 'flex';
            }
        });
    });

    const glucoseInput = document.getElementById('glucose') as HTMLInputElement;
    const nullButtonGlucose = document.getElementById('nullButtonGlucose') as HTMLButtonElement;

    nullButtonGlucose.addEventListener('click', () => {
        glucoseInput.value = '';
        const fieldToUpdate = formFields.find(field => field.FieldId === glucoseInput.id);

        if (fieldToUpdate) {
            fieldToUpdate.Value = '';
        }
    });

    const cholesterolInput = document.getElementById('cholesterol') as HTMLInputElement;
    const nullButtonholeCholesterol = document.getElementById('nullButtonCholesterol') as HTMLButtonElement;

    nullButtonholeCholesterol.addEventListener('click', () => {
        cholesterolInput.value = '';

        const fieldToUpdate = formFields.find(field => field.FieldId === cholesterolInput.id);

        if (fieldToUpdate) {
            fieldToUpdate.Value = '';
        }
    });

    const nihssInput = document.getElementById('nihss') as HTMLInputElement;
    const nullButtonholeNihss = document.getElementById('nullButtonNihss') as HTMLButtonElement;

    nullButtonholeNihss.addEventListener('click', () => {
        nihssInput.value = '';

        const fieldToUpdate = formFields.find(field => field.FieldId === nihssInput.id);

        if (fieldToUpdate) {
            fieldToUpdate.Value = '';
        }
    });

    const radioButtonsInfarcts = document.querySelectorAll<HTMLInputElement>('input[name="radioInfarcts"]');
    const divInfarcts = document.getElementById('checkBoxInfarcts') as HTMLDivElement;

    radioButtonsInfarcts.forEach((radioButton) => {
        radioButton.addEventListener("change", function() {
            if ((this.id === 'radioInfarctsNo') && this.value === 'true') {
                divInfarcts.style.display = 'none';
            } else if (this.value === 'true') {
                divInfarcts.style.display = 'flex';
            }
        });
    });

    const radioButtonsArterial = document.querySelectorAll<HTMLInputElement>('input[name="radioArterial"]');
    const divArterial = document.getElementById('checkBoxArterial') as HTMLDivElement;

    radioButtonsArterial.forEach((radioButton) => {
        radioButton.addEventListener("change", function() {
            if ((this.id === 'radioArterialNo') && this.value === 'true') {
                divArterial.style.display = 'none';
            } else if (this.value === 'true') {
                divArterial.style.display = 'flex';
            }
        });
    });

    const divThrombolysisSelect = document.getElementById("thrombolysisSelectDiv");
    const divThrombolysis = document.getElementById("thrombolysisDiv");
    const thrombolysisCheckDiv = document.getElementById("thrombolysisCheckDiv");
    const radioThrombolysisCheck = document.getElementById("radioThrombolysisCheck") as HTMLInputElement;
    radioThrombolysisCheck.addEventListener("change", function() {
        if (this.checked) {
            divThrombolysisSelect.style.display = "none";
            divThrombolysis.style.display = "none";
            thrombolysisCheckDiv.style.display = "flex";
        }
    });

    const radioThrombolysisUnChecked = document.getElementById("radioThrombolysisUnCheck") as HTMLInputElement;
    radioThrombolysisUnChecked.addEventListener("change", function() {
        if (this.checked) {
            divThrombolysisSelect.style.display = "grid";
            divThrombolysis.style.display = "flex";
            thrombolysisCheckDiv.style.display = "none";
        }
    });

    const divThrombectomy = document.getElementById("thrombectomyDiv");
    const divThrombectomyTime = document.getElementById("thrombectomyTimeDiv");
    const thrombectomyDiv = document.getElementById("thrombectomyCheckDiv");
    const radioThrombectomyCheck = document.getElementById("thrombectomyCheck") as HTMLInputElement;
    radioThrombectomyCheck.addEventListener("change", function() {
        if (this.checked) {
            divThrombectomy.style.display = "none";
            divThrombectomyTime.style.display = "none";
            thrombectomyDiv.style.display = "flex";
        }
    });

    const radioThrombectomyUnCheck = document.getElementById("thrombectomyUnCheck") as HTMLInputElement;
    radioThrombectomyUnCheck.addEventListener("change", function() {
        if (this.checked) {
            divThrombectomy.style.display = "grid";
            divThrombectomyTime.style.display = "block";
            thrombectomyDiv.style.display = "none";
        }
    });

    const radioButtonsThrombectomy = document.querySelectorAll<HTMLInputElement>('input[name="radioComplicationThrombectomy"]');
    const divThrombectomys = document.getElementById('checkBoxThrombectomy') as HTMLDivElement;

    radioButtonsThrombectomy.forEach((radioButton) => {
        radioButton.addEventListener("change", function() {
            if ((this.id === 'radioComplicationThrombectomyNo') && this.value === 'true') {
                divThrombectomys.style.display = 'none';
            } else if (this.value === 'true') {
                divThrombectomys.style.display = 'flex';
            }
        });
    });

    const radioButtonsBleedingReason = document.querySelectorAll<HTMLInputElement>('input[name="radioBleedingReason"]');
    const divBleedingReason = document.getElementById('checkBoxBleedingReason') as HTMLDivElement;

    radioButtonsBleedingReason.forEach((radioButton) => {
        radioButton.addEventListener("change", function() {
            if ((this.id === 'radioBleedingReasonNo') && this.value === 'true') {
                divBleedingReason.style.display = 'none';
            } else if (this.value === 'true') {
                divBleedingReason.style.display = 'flex';
            }
        });
    });

    const radioButtonsNeurosurgery = document.querySelectorAll<HTMLInputElement>('input[name="radioNeurosurgery"]');
    const divNeurosurgery = document.getElementById('checkBoxNeurosurgery') as HTMLDivElement;

    radioButtonsNeurosurgery.forEach((radioButton) => {
        radioButton.addEventListener("change", function() {
            if ((this.id === 'radioNeurosurgeryNo') && this.value === 'true') {
                divNeurosurgery.style.display = 'none';
            } else if (this.value === 'true') {
                divNeurosurgery.style.display = 'flex';
            }
        });
    });

    const radioButtonsIntervention = document.querySelectorAll<HTMLInputElement>('input[name="radioIntervention"]');
    const divIntervention = document.getElementById('checkBoxIntervention') as HTMLDivElement;

    radioButtonsIntervention.forEach((radioButton) => {
        radioButton.addEventListener("change", function() {
            if ((this.id === 'radioInterventionNo') && this.value === 'true') {
                divIntervention.style.display = 'none';
            } else if (this.value === 'true') {
                divIntervention.style.display = 'flex';
            }
        });
    });

    const radioButtonsTreatmentPerformed = document.querySelectorAll<HTMLInputElement>('input[name="radioTreatmentPerformed"]');
    const divTreatmentPerformed = document.getElementById('checkBoxTreatmentPerformed') as HTMLDivElement;

    radioButtonsTreatmentPerformed.forEach((radioButton) => {
        radioButton.addEventListener("change", function() {
            if ((this.id === 'radioTreatmentPerformedNo') && this.value === 'true') {
                divTreatmentPerformed.style.display = 'none';
            } else if (this.value === 'true') {
                divTreatmentPerformed.style.display = 'flex';
            }
        });
    });

    const divThrombolysisMimic = document.getElementById("strokeMimicDiv");
    const radioThrombolysisMimicCheck = document.getElementById("radioThrombolysisMimicCheck") as HTMLInputElement;
    radioThrombolysisMimicCheck.addEventListener("change", function() {
        if (this.checked) {
            divThrombolysisMimic.style.display = "flex";
        }
    });

    const radioThrombolysisMimicUnChecked = document.getElementById("radioThrombolysisMimicUnCheck") as HTMLInputElement;
    radioThrombolysisMimicUnChecked.addEventListener("change", function() {
        if (this.checked) {
            divThrombolysisMimic.style.display = "none";
        }
    });

    const radioButtonsTreatmentPrescribed = document.querySelectorAll<HTMLInputElement>('input[name="radioTreatmentPrescribed"]');
    const divTreatmentPrescribed = document.getElementById('checkBoxTreatmentPrescribed') as HTMLDivElement;

    radioButtonsTreatmentPrescribed.forEach((radioButton) => {
        radioButton.addEventListener("change", function() {
            if ((this.id === 'radioTreatmentPrescribedNo') && this.value === 'true') {
                divTreatmentPrescribed.style.display = 'none';
            } else if (this.value === 'true') {
                divTreatmentPrescribed.style.display = 'flex';
            }
        });
    });

    const radioButtonsThromboemolism = document.querySelectorAll<HTMLInputElement>('input[name="radioThromboembolism"]');
    const divThromboemolism = document.getElementById('checkBoxThromboembolism') as HTMLDivElement;

    radioButtonsThromboemolism.forEach((radioButton) => {
        radioButton.addEventListener("change", function() {
            if ((this.id === 'radioThromboembolismNo') && this.value === 'true') {
                divThromboemolism.style.display = 'none';
            } else if (this.value === 'true') {
                divThromboemolism.style.display = 'flex';
            }
        });
    });

    const radioButtonsComplications = document.querySelectorAll<HTMLInputElement>('input[name="radioStrokeComp"]');
    const divComplications = document.getElementById('checkBoxStrokeComp') as HTMLDivElement;

    radioButtonsComplications.forEach((radioButton) => {
        radioButton.addEventListener("change", function() {
            if ((this.id === 'radioStrokeCompNo' || this.id === 'radioStrokeCompUnknown') && this.value === 'true') {
                divComplications.style.display = 'none';
            } else if (this.value === 'true') {
                divComplications.style.display = 'flex';
            }
        });
    });
    const checkboxNames: string[] = ['Arterial','MedicalHistory','TreatmentEvent', 'Infarcts','Thrombectomy', 'BleedingReason', 'Neurosurgery', 'Intervention', 'TreatmentPerformed', 'TreatmentPrescribed']
    const inputs = document.querySelectorAll('input:not([type="checkbox"]), select');

    inputs.forEach((input) => {
        input.addEventListener('input', () => {
            const editedSpan = document.getElementById(input.id.replace(/(Check|UnCheck|Yes|None|Unknown|No)$/, '') + 'Edited');
            const percentageSpan = document.getElementById(input.id.replace(/(Check|UnCheck|Yes|None|Unknown|No)$/, '') + 'Percentage');
            editedSpan.style.display = 'inline';
            percentageSpan.style.display = 'none';
            editedSpan.parentElement.style.backgroundColor = '';
            if (input.id.includes("radio")) {
                checkboxNames.forEach((name) => {
                    if (input.id.includes(name)) {
                        document.getElementById('radio' + name + 'Yes' + 'Percentage').innerText = '';
                        document.getElementById('radio' + name + 'Yes' + 'Percentage').style.backgroundColor = '';
                        document.getElementById('radio' + name + 'No' + 'Percentage') != null ? document.getElementById('radio' + name + 'No' + 'Percentage').innerText = '' : null;
                        document.getElementById('radio' + name + 'No' + 'Percentage') != null ? document.getElementById('radio' + name + 'No' + 'Percentage').style.backgroundColor = '' : null;
                        document.getElementById('radio' + name + 'None' + 'Percentage') != null ? document.getElementById('radio' + name + 'None' + 'Percentage').innerText = '' : null;
                        document.getElementById('radio' + name + 'None' + 'Percentage') != null ? document.getElementById('radio' + name + 'None' + 'Percentage').style.backgroundColor = '' : null;
                        document.getElementById('radio' + name + 'Unknown' + 'Percentage') != null ? document.getElementById('radio' + name + 'Unknown' + 'Percentage').innerText = '' : null;
                        document.getElementById('radio' + name + 'Unknown' + 'Percentage') != null ? document.getElementById('radio' + name + 'Unknown' + 'Percentage').style.backgroundColor = '' : null;
                    }
                });
            }
        });
    });

    const checkboxes = document.querySelectorAll('input[type="checkbox"]');

    checkboxes.forEach((checkbox) => {
        checkbox.addEventListener('input', () => {
            checkboxNames.forEach((name) => {
                if (checkbox.id.includes(name)) {
                    const editedSpan = document.getElementById('radio' + name + 'Edited');
                    const percentageSpan = document.getElementById('radio' + name + 'Percentage');
                    editedSpan.style.display = 'inline';
                    percentageSpan.style.display = 'none';
                    editedSpan.style.backgroundColor = '';
                    document.getElementById(checkbox.id + 'Percentage').innerText = '';
                    document.getElementById(checkbox.id + 'Percentage').style.backgroundColor = '';
                    document.getElementById('radio' + name + 'Yes' + 'Percentage').innerText = '';
                    document.getElementById('radio' + name + 'Yes' + 'Percentage').style.backgroundColor = '';

                    document.getElementById('radio' + name + 'No' + 'Percentage') != null ? document.getElementById('radio' + name + 'No' + 'Percentage').innerText = '' : null;
                    document.getElementById('radio' + name + 'No' + 'Percentage') != null ? document.getElementById('radio' + name + 'No' + 'Percentage').style.backgroundColor = '' : null;
                    document.getElementById('radio' + name + 'None' + 'Percentage') != null ? document.getElementById('radio' + name + 'None' + 'Percentage').innerText = '' : null;
                    document.getElementById('radio' + name + 'None' + 'Percentage') != null ? document.getElementById('radio' + name + 'None' + 'Percentage').style.backgroundColor = '' : null;
                    document.getElementById('radio' + name + 'Unknown' + 'Percentage') != null ? document.getElementById('radio' + name + 'Unknown' + 'Percentage').innerText = '' : null;
                    document.getElementById('radio' + name + 'Unknown' + 'Percentage') != null ? document.getElementById('radio' + name + 'Unknown' + 'Percentage').style.backgroundColor = '' : null;
                }
            });
        });
    });

    const allFormFields = document.querySelectorAll<HTMLInputElement | HTMLSelectElement>('input, select');
    allFormFields.forEach((field) => {
        triggerChangeEvent(field);
    });

}