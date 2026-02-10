// Comprehensive Human Anatomy Database
// Complete collection of anatomical entities for biomedical search

export const ANATOMY_ENTITIES = {
    // Major Body Systems
    organs: [
        "brain", "heart", "lungs", "liver", "kidneys", "stomach", "pancreas", 
        "spleen", "gallbladder", "bladder", "intestines", "colon", "rectum",
        "esophagus", "trachea", "larynx", "pharynx", "thyroid", "adrenals",
        "ovaries", "testes", "prostate", "uterus", "fallopian tubes", "cervix",
        "vagina", "penis", "scrotum", "mammary glands", "lymph nodes", "tonsils",
        "appendix", "diaphragm", "pituitary", "hypothalamus", "pineal gland",
        "thymus", "parathyroid", "medulla", "cerebellum", "brainstem", "spine"
    ],

    tissues: [
        "epithelial tissue", "connective tissue", "muscle tissue", "nervous tissue",
        "adipose tissue", "cartilage", "bone tissue", "blood", "lymph", "synovial fluid",
        "cerebrospinal fluid", "interstitial fluid", "mucous membrane", "serous membrane",
        "basement membrane", "extracellular matrix", "collagen", "elastin", "keratin",
        "myelin", "sebaceous glands", "sweat glands", "hair follicles", "nail matrix",
        "dental tissue", "periodontal tissue", "retinal tissue", "corneal tissue"
    ],

    bones: [
        "skull", "cranium", "mandible", "maxilla", "vertebrae", "ribs", "sternum",
        "clavicle", "scapula", "humerus", "radius", "ulna", "carpals", "metacarpals",
        "phalanges", "pelvis", "sacrum", "coccyx", "femur", "tibia", "fibula",
        "patella", "tarsals", "metatarsals", "calcaneus", "talus", "hyoid bone",
        "temporal bone", "occipital bone", "parietal bone", "frontal bone", "sphenoid",
        "ethmoid", "nasal bone", "zygomatic", "palatine", "lacrimal", "vomer", "turbinates",
        "atlas", "axis", "cervical vertebrae", "thoracic vertebrae", "lumbar vertebrae"
    ],

    muscles: [
        "cardiac muscle", "skeletal muscle", "smooth muscle", "diaphragm muscle",
        "intercostal muscles", "abdominal muscles", "pectorals", "deltoids", 
        "biceps", "triceps", "quadriceps", "hamstrings", "gastrocnemius", "soleus",
        "gluteus maximus", "latissimus dorsi", "trapezius", "rhomboids", "serratus",
        "obliques", "rectus abdominis", "erector spinae", "psoas", "masseter",
        "temporalis", "sternocleidomastoid", "scalenes", "rotator cuff", "piriformis",
        "sartorius", "tibialis", "peroneus", "flexors", "extensors", "adductors"
    ],

    blood_vessels: [
        "arteries", "veins", "capillaries", "aorta", "vena cava", "pulmonary artery",
        "pulmonary veins", "carotid arteries", "jugular veins", "subclavian vessels",
        "brachial artery", "radial artery", "ulnar artery", "femoral artery",
        "popliteal artery", "coronary arteries", "cerebral arteries", "renal arteries",
        "hepatic vessels", "portal vein", "saphenous vein", "basilic vein", "cephalic vein",
        "lymphatic vessels", "thoracic duct", "lymphatic capillaries", "venules", "arterioles",
        "mesenteric arteries", "iliac vessels", "splenic vessels", "celiac trunk"
    ],

    nervous_system: [
        "central nervous system", "peripheral nervous system", "autonomic nervous system",
        "sympathetic nervous system", "parasympathetic nervous system", "somatic nervous system",
        "cranial nerves", "spinal nerves", "neurons", "axons", "dendrites", "synapses",
        "neurotransmitters", "myelin sheath", "schwann cells", "oligodendrocytes",
        "astrocytes", "microglia", "blood-brain barrier", "cerebrospinal fluid",
        "meninges", "dura mater", "arachnoid mater", "pia mater", "gray matter", "white matter",
        "ganglia", "plexus", "reflex arc", "motor neurons", "sensory neurons", "interneurons"
    ],

    body_regions: [
        "head", "neck", "thorax", "abdomen", "pelvis", "upper extremity", "lower extremity",
        "axilla", "groin", "perineum", "lumbar region", "cervical region", "thoracic region",
        "sacral region", "coccygeal region", "shoulder", "arm", "forearm", "hand", "wrist",
        "thigh", "leg", "foot", "ankle", "hip", "knee", "elbow", "back", "chest", "flank",
        "face", "scalp", "forehead", "temple", "cheek", "jaw", "chin", "ear", "nose", "mouth"
    ],

    cellular_components: [
        "cells", "nucleus", "cytoplasm", "mitochondria", "endoplasmic reticulum",
        "golgi apparatus", "ribosomes", "lysosomes", "peroxisomes", "centrosomes",
        "cell membrane", "nuclear membrane", "chromosomes", "DNA", "RNA", "proteins",
        "enzymes", "hormones", "receptors", "ion channels", "gap junctions",
        "tight junctions", "desmosomes", "cytoskeleton", "microtubules", "actin filaments",
        "intermediate filaments", "centrioles", "nucleolus", "chromatin", "histones"
    ]
};

export const BODY_SYSTEMS = {
    all_systems: [
        "circulatory system", "respiratory system", "digestive system", "nervous system",
        "muscular system", "skeletal system", "endocrine system", "immune system",
        "lymphatic system", "urinary system", "reproductive system", "integumentary system",
        "excretory system", "sensory system", "cardiovascular system", "pulmonary system",
        "renal system", "hepatic system", "gastrointestinal system", "genitourinary system",
        "hematopoietic system", "vestibular system", "olfactory system", "gustatory system"
    ],

    system_functions: {
        "circulatory": ["blood circulation", "oxygen transport", "nutrient delivery", "waste removal"],
        "respiratory": ["gas exchange", "oxygen intake", "carbon dioxide elimination", "pH regulation"],
        "digestive": ["nutrient absorption", "food breakdown", "metabolism", "waste elimination"],
        "nervous": ["signal transmission", "coordination", "reflexes", "consciousness"],
        "muscular": ["movement", "posture", "heat production", "circulation support"],
        "skeletal": ["structural support", "protection", "blood cell production", "mineral storage"],
        "endocrine": ["hormone production", "growth regulation", "metabolism control", "homeostasis"],
        "immune": ["pathogen defense", "inflammation response", "adaptive immunity", "memory formation"],
        "lymphatic": ["fluid balance", "immune surveillance", "fat absorption", "toxin removal"],
        "urinary": ["waste filtration", "electrolyte balance", "blood pressure regulation", "pH control"],
        "reproductive": ["gamete production", "fertilization", "pregnancy", "hormone regulation"],
        "integumentary": ["protection", "temperature regulation", "sensation", "vitamin D synthesis"]
    }
};

export const MEDICAL_SPECIALTIES = {
    specialties: [
        "cardiology", "pulmonology", "neurology", "gastroenterology", "nephrology",
        "endocrinology", "hematology", "oncology", "immunology", "dermatology",
        "orthopedics", "ophthalmology", "otolaryngology", "urology", "gynecology",
        "obstetrics", "pediatrics", "geriatrics", "psychiatry", "radiology",
        "pathology", "anesthesiology", "emergency medicine", "family medicine",
        "internal medicine", "surgery", "plastic surgery", "neurosurgery",
        "cardiac surgery", "thoracic surgery", "vascular surgery", "transplant surgery",
        "rheumatology", "infectious diseases", "critical care", "sports medicine"
    ],

    diagnostic_procedures: [
        "blood test", "urine test", "biopsy", "x-ray", "ct scan", "mri", "ultrasound",
        "pet scan", "bone scan", "mammography", "colonoscopy", "endoscopy", "bronchoscopy",
        "echocardiogram", "electrocardiogram", "electroencephalogram", "electromyography",
        "lumbar puncture", "bone marrow biopsy", "genetic testing", "allergy testing",
        "stress test", "pulmonary function test", "nerve conduction study", "angiography",
        "arthroscopy", "laparoscopy", "cytology", "histology", "immunohistochemistry"
    ],

    therapeutic_procedures: [
        "surgery", "chemotherapy", "radiation therapy", "immunotherapy", "gene therapy",
        "physical therapy", "occupational therapy", "speech therapy", "dialysis",
        "transfusion", "transplantation", "angioplasty", "stent placement", "pacemaker",
        "defibrillator", "joint replacement", "cataract surgery", "laser therapy",
        "cryotherapy", "radiofrequency ablation", "lithotripsy", "arthroscopy",
        "bypass surgery", "valve replacement", "organ transplant", "stem cell therapy"
    ]
};

export const PATHOPHYSIOLOGY = {
    disease_mechanisms: [
        "inflammation", "infection", "autoimmune", "genetic mutation", "metabolic disorder",
        "neoplasia", "ischemia", "hypoxia", "oxidative stress", "apoptosis", "necrosis",
        "fibrosis", "atrophy", "hypertrophy", "hyperplasia", "metaplasia", "dysplasia",
        "thrombosis", "embolism", "stenosis", "obstruction", "perforation", "hemorrhage",
        "edema", "dehydration", "acidosis", "alkalosis", "electrolyte imbalance",
        "enzyme deficiency", "protein misfolding", "cellular senescence", "angiogenesis"
    ],

    clinical_signs: [
        "fever", "pain", "swelling", "redness", "heat", "loss of function", "fatigue",
        "weakness", "nausea", "vomiting", "diarrhea", "constipation", "dyspnea",
        "chest pain", "palpitations", "dizziness", "headache", "confusion", "seizure",
        "paralysis", "numbness", "tingling", "tremor", "rigidity", "ataxia", "aphasia",
        "diplopia", "hearing loss", "tinnitus", "vertigo", "syncope", "cyanosis", "jaundice",
        "pallor", "flushing", "rash", "bruising", "bleeding", "weight loss", "weight gain"
    ],

    vital_signs: [
        "blood pressure", "heart rate", "respiratory rate", "body temperature",
        "oxygen saturation", "pulse pressure", "mean arterial pressure", "cardiac output",
        "stroke volume", "ejection fraction", "tidal volume", "vital capacity",
        "peak flow", "blood glucose", "hemoglobin", "hematocrit", "white blood cell count",
        "platelet count", "erythrocyte sedimentation rate", "c-reactive protein",
        "pulse oximetry", "capnography", "central venous pressure", "intracranial pressure"
    ]
};

export const PHARMACOLOGY = {
    drug_categories: [
        "analgesics", "antibiotics", "antivirals", "antifungals", "antiparasitic",
        "anti-inflammatory", "antihistamines", "bronchodilators", "vasodilators",
        "vasoconstrictors", "diuretics", "antihypertensives", "antiarrhythmics",
        "anticoagulants", "antiplatelets", "thrombolytics", "anticonvulsants",
        "antidepressants", "antipsychotics", "anxiolytics", "hypnotics", "stimulants",
        "immunosuppressants", "corticosteroids", "hormones", "vitamins", "minerals",
        "chemotherapy agents", "targeted therapy", "biologics", "vaccines"
    ],

    administration_routes: [
        "oral", "intravenous", "intramuscular", "subcutaneous", "topical", "transdermal",
        "inhalation", "nasal", "rectal", "vaginal", "sublingual", "buccal", "intradermal",
        "intraosseous", "intrathecal", "epidural", "intraperitoneal", "intraocular",
        "otic", "ophthalmic", "intraarterial", "intraventricular", "intracardiac"
    ],

    pharmacokinetics: [
        "absorption", "distribution", "metabolism", "elimination", "bioavailability",
        "half-life", "clearance", "volume of distribution", "protein binding",
        "first-pass effect", "cytochrome p450", "drug interactions", "adverse effects",
        "contraindications", "therapeutic window", "loading dose", "maintenance dose",
        "steady state", "bioequivalence", "pharmacodynamics", "dose-response"
    ]
};

// Export all anatomy-related terms as a flat array for easy searching
export const ALL_ANATOMY_TERMS = [
    ...ANATOMY_ENTITIES.organs,
    ...ANATOMY_ENTITIES.tissues,
    ...ANATOMY_ENTITIES.bones,
    ...ANATOMY_ENTITIES.muscles,
    ...ANATOMY_ENTITIES.blood_vessels,
    ...ANATOMY_ENTITIES.nervous_system,
    ...ANATOMY_ENTITIES.body_regions,
    ...ANATOMY_ENTITIES.cellular_components,
    ...BODY_SYSTEMS.all_systems,
    ...MEDICAL_SPECIALTIES.specialties,
    ...MEDICAL_SPECIALTIES.diagnostic_procedures,
    ...MEDICAL_SPECIALTIES.therapeutic_procedures,
    ...PATHOPHYSIOLOGY.disease_mechanisms,
    ...PATHOPHYSIOLOGY.clinical_signs,
    ...PATHOPHYSIOLOGY.vital_signs,
    ...PHARMACOLOGY.drug_categories,
    ...PHARMACOLOGY.administration_routes,
    ...PHARMACOLOGY.pharmacokinetics
];

// Utility functions for anatomy lookups
export function findAnatomyCategory(term) {
    for (const [category, terms] of Object.entries(ANATOMY_ENTITIES)) {
        if (terms.some(t => t.toLowerCase().includes(term.toLowerCase()))) {
            return category;
        }
    }
    return null;
}

export function getRelatedTerms(term, limit = 5) {
    const category = findAnatomyCategory(term);
    if (category && ANATOMY_ENTITIES[category]) {
        return ANATOMY_ENTITIES[category]
            .filter(t => t !== term)
            .slice(0, limit);
    }
    return [];
}

export function isAnatomyTerm(term) {
    return ALL_ANATOMY_TERMS.some(t => 
        t.toLowerCase().includes(term.toLowerCase()) || 
        term.toLowerCase().includes(t.toLowerCase())
    );
}

console.log('[Anatomy.js] Loaded comprehensive anatomy database with', ALL_ANATOMY_TERMS.length, 'terms');