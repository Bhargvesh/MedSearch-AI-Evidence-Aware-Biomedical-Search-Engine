// Complete Human Body Anatomical Database
// The most comprehensive collection of human anatomy data

export const COMPLETE_HUMAN_BODY_DATABASE = {
    
    //  CARDIOVASCULAR SYSTEM (Heart & Blood Vessels)
    cardiovascular: {
        organs: {
            heart: {
                chambers: ['left atrium', 'right atrium', 'left ventricle', 'right ventricle'],
                valves: ['tricuspid', 'pulmonary', 'mitral', 'aortic'],
                layers: ['epicardium', 'myocardium', 'endocardium'],
                conduction: ['sa node', 'av node', 'bundle of his', 'purkinje fibers'],
                coronaryArteries: ['left anterior descending', 'right coronary', 'left circumflex']
            }
        },
        vessels: {
            arteries: [
                'aorta', 'carotid', 'subclavian', 'brachial', 'radial', 'ulnar', 
                'femoral', 'popliteal', 'tibial', 'coronary', 'renal', 'hepatic',
                'splenic', 'mesenteric', 'iliac', 'cerebral', 'vertebral'
            ],
            veins: [
                'vena cava superior', 'vena cava inferior', 'jugular', 'subclavian',
                'basilic', 'cephalic', 'femoral', 'saphenous', 'portal', 'hepatic',
                'renal', 'pulmonary', 'cerebral', 'coronary sinus'
            ],
            capillaries: ['systemic', 'pulmonary', 'portal', 'glomerular']
        },
        blood: {
            components: ['plasma', 'red blood cells', 'white blood cells', 'platelets'],
            proteins: ['albumin', 'immunoglobulins', 'fibrinogen', 'transferrin'],
            cells: ['erythrocytes', 'leukocytes', 'thrombocytes'],
            types: ['A', 'B', 'AB', 'O', 'Rh positive', 'Rh negative']
        }
    },

    // 🫁 RESPIRATORY SYSTEM (Breathing & Gas Exchange)
    respiratory: {
        upperAirway: {
            nose: ['nostrils', 'nasal cavity', 'turbinates', 'sinuses'],
            throat: ['pharynx', 'larynx', 'vocal cords', 'epiglottis'],
            sinuses: ['frontal', 'maxillary', 'ethmoid', 'sphenoid']
        },
        lowerAirway: {
            trachea: ['cartilage rings', 'carina', 'mucosa'],
            bronchi: ['main bronchi', 'lobar bronchi', 'segmental bronchi'],
            bronchioles: ['terminal', 'respiratory'],
            alveoli: ['type I cells', 'type II cells', 'surfactant']
        },
        lungs: {
            rightLung: ['upper lobe', 'middle lobe', 'lower lobe'],
            leftLung: ['upper lobe', 'lower lobe', 'lingula'],
            pleura: ['visceral', 'parietal', 'pleural space'],
            hilum: ['pulmonary vessels', 'bronchi', 'lymphatics']
        },
        muscles: ['diaphragm', 'intercostals', 'scalenes', 'sternocleidomastoid']
    },

    // 🧠 NERVOUS SYSTEM (Brain, Spinal Cord & Nerves)
    nervous: {
        brain: {
            cerebrum: {
                frontal: ['motor cortex', 'prefrontal cortex', 'broca area'],
                parietal: ['sensory cortex', 'association areas'],
                temporal: ['auditory cortex', 'hippocampus', 'wernicke area'],
                occipital: ['visual cortex', 'visual association areas']
            },
            brainstem: {
                midbrain: ['tectum', 'tegmentum', 'cerebral peduncles'],
                pons: ['pontine nuclei', 'facial nerve', 'trigeminal'],
                medulla: ['cardiac center', 'respiratory center', 'pyramids']
            },
            cerebellum: ['vermis', 'hemispheres', 'deep nuclei'],
            diencephalon: ['thalamus', 'hypothalamus', 'pituitary', 'pineal']
        },
        spinalCord: {
            cervical: ['C1-C8 segments'],
            thoracic: ['T1-T12 segments'],
            lumbar: ['L1-L5 segments'],
            sacral: ['S1-S5 segments'],
            structures: ['gray matter', 'white matter', 'central canal']
        },
        peripheralNerves: {
            cranial: [
                'olfactory', 'optic', 'oculomotor', 'trochlear', 'trigeminal',
                'abducens', 'facial', 'vestibulocochlear', 'glossopharyngeal',
                'vagus', 'accessory', 'hypoglossal'
            ],
            spinal: ['motor', 'sensory', 'mixed', 'autonomic'],
            plexuses: ['cervical', 'brachial', 'lumbar', 'sacral']
        },
        cells: ['neurons', 'astrocytes', 'oligodendrocytes', 'microglia']
    },

    // 🍽️ DIGESTIVE SYSTEM (Nutrition & Waste Processing)
    digestive: {
        oralCavity: ['teeth', 'tongue', 'salivary glands', 'palate'],
        esophagus: ['upper sphincter', 'body', 'lower sphincter'],
        stomach: {
            regions: ['fundus', 'body', 'antrum', 'pylorus'],
            layers: ['mucosa', 'submucosa', 'muscularis', 'serosa'],
            cells: ['parietal', 'chief', 'mucous', 'g cells']
        },
        smallIntestine: {
            duodenum: ['bulb', 'descending', 'horizontal', 'ascending'],
            jejunum: ['proximal', 'distal'],
            ileum: ['proximal', 'distal', 'terminal'],
            structures: ['villi', 'microvilli', 'peyer patches']
        },
        largeIntestine: {
            cecum: ['appendix', 'ileocecal valve'],
            colon: ['ascending', 'transverse', 'descending', 'sigmoid'],
            rectum: ['upper', 'middle', 'lower'],
            anus: ['internal sphincter', 'external sphincter']
        },
        accessoryOrgans: {
            liver: ['right lobe', 'left lobe', 'hepatocytes', 'bile ducts'],
            gallbladder: ['fundus', 'body', 'neck', 'cystic duct'],
            pancreas: ['head', 'body', 'tail', 'islets of langerhans']
        }
    },

    // 🦴 MUSCULOSKELETAL SYSTEM (Movement & Support)
    musculoskeletal: {
        skeleton: {
            axial: {
                skull: [
                    'frontal', 'parietal', 'temporal', 'occipital', 'sphenoid',
                    'ethmoid', 'maxilla', 'mandible', 'nasal', 'lacrimal'
                ],
                vertebrae: ['cervical', 'thoracic', 'lumbar', 'sacral', 'coccygeal'],
                ribs: ['true ribs', 'false ribs', 'floating ribs'],
                sternum: ['manubrium', 'body', 'xiphoid']
            },
            appendicular: {
                upperLimb: [
                    'clavicle', 'scapula', 'humerus', 'radius', 'ulna',
                    'carpals', 'metacarpals', 'phalanges'
                ],
                lowerLimb: [
                    'pelvis', 'femur', 'patella', 'tibia', 'fibula',
                    'tarsals', 'metatarsals', 'phalanges'
                ]
            }
        },
        muscles: {
            head: ['masseter', 'temporalis', 'facial muscles'],
            neck: ['sternocleidomastoid', 'scalenes', 'platysma'],
            trunk: {
                chest: ['pectoralis major', 'pectoralis minor', 'intercostals'],
                back: ['latissimus dorsi', 'trapezius', 'rhomboids', 'erector spinae'],
                abdomen: ['rectus abdominis', 'obliques', 'transversus abdominis']
            },
            upperLimb: ['deltoid', 'biceps', 'triceps', 'forearm muscles', 'hand muscles'],
            lowerLimb: ['gluteals', 'quadriceps', 'hamstrings', 'calf muscles', 'foot muscles']
        },
        joints: {
            types: ['synovial', 'cartilaginous', 'fibrous'],
            major: ['shoulder', 'elbow', 'wrist', 'hip', 'knee', 'ankle'],
            components: ['cartilage', 'synovial fluid', 'ligaments', 'menisci']
        }
    },

    // 🧪 ENDOCRINE SYSTEM (Hormone Regulation)
    endocrine: {
        glands: {
            pituitary: {
                anterior: ['growth hormone', 'prolactin', 'ACTH', 'TSH', 'FSH', 'LH'],
                posterior: ['ADH', 'oxytocin']
            },
            thyroid: ['T3', 'T4', 'calcitonin', 'follicular cells', 'parafollicular cells'],
            parathyroid: ['PTH', 'chief cells', 'oxyphil cells'],
            adrenals: {
                cortex: ['aldosterone', 'cortisol', 'androgens'],
                medulla: ['epinephrine', 'norepinephrine']
            },
            pancreas: ['insulin', 'glucagon', 'somatostatin', 'beta cells', 'alpha cells'],
            gonads: {
                ovaries: ['estrogen', 'progesterone', 'follicles', 'corpus luteum'],
                testes: ['testosterone', 'seminiferous tubules', 'leydig cells']
            },
            pineal: ['melatonin', 'circadian rhythm'],
            thymus: ['thymosin', 'T cell maturation']
        }
    },

    // 🚰 URINARY SYSTEM (Filtration & Excretion)
    urinary: {
        kidneys: {
            structure: ['cortex', 'medulla', 'pelvis', 'calyces'],
            nephron: ['glomerulus', 'bowman capsule', 'proximal tubule', 'loop of henle', 'distal tubule'],
            functions: ['filtration', 'reabsorption', 'secretion', 'concentration']
        },
        ureters: ['muscular tubes', 'peristalsis'],
        bladder: ['detrusor muscle', 'trigone', 'sphincters'],
        urethra: ['prostatic', 'membranous', 'penile', 'female']
    },

    // 👥 REPRODUCTIVE SYSTEM (Continuation of Species)
    reproductive: {
        male: {
            external: ['penis', 'scrotum', 'testes'],
            internal: ['epididymis', 'vas deferens', 'seminal vesicles', 'prostate', 'bulbourethral glands'],
            gametes: ['spermatozoa', 'spermatogenesis'],
            hormones: ['testosterone', 'FSH', 'LH', 'inhibin']
        },
        female: {
            external: ['vulva', 'labia', 'clitoris', 'vaginal opening'],
            internal: ['ovaries', 'fallopian tubes', 'uterus', 'cervix', 'vagina'],
            gametes: ['ova', 'oogenesis', 'menstrual cycle'],
            hormones: ['estrogen', 'progesterone', 'FSH', 'LH'],
            pregnancy: ['implantation', 'placenta', 'fetal development', 'parturition']
        }
    },

    // 🛡️ IMMUNE/LYMPHATIC SYSTEM (Defense & Fluid Balance)
    immuneLymphatic: {
        organs: {
            primary: ['bone marrow', 'thymus'],
            secondary: ['spleen', 'lymph nodes', 'tonsils', 'peyer patches']
        },
        vessels: ['lymphatic capillaries', 'lymphatic vessels', 'thoracic duct', 'right lymphatic duct'],
        cells: {
            innate: ['neutrophils', 'macrophages', 'dendritic cells', 'natural killer cells'],
            adaptive: ['T cells', 'B cells', 'plasma cells', 'memory cells']
        },
        molecules: ['antibodies', 'complement', 'cytokines', 'interferons']
    },

    // 🎭 INTEGUMENTARY SYSTEM (Protection & Sensation)
    integumentary: {
        skin: {
            layers: {
                epidermis: ['stratum corneum', 'stratum lucidum', 'stratum granulosum', 'stratum spinosum', 'stratum basale'],
                dermis: ['papillary layer', 'reticular layer'],
                hypodermis: ['adipose tissue', 'connective tissue']
            },
            cells: ['keratinocytes', 'melanocytes', 'langerhans cells', 'merkel cells']
        },
        appendages: {
            hair: ['follicle', 'shaft', 'root', 'sebaceous gland'],
            nails: ['matrix', 'bed', 'plate', 'cuticle'],
            glands: ['sweat glands', 'sebaceous glands', 'mammary glands']
        }
    },

    // 👁️ SENSORY SYSTEMS (Perception & Information Processing)
    sensory: {
        vision: {
            eye: ['cornea', 'lens', 'retina', 'vitreous', 'aqueous humor'],
            retina: ['rods', 'cones', 'ganglion cells', 'bipolar cells'],
            muscles: ['extraocular muscles', 'ciliary muscle', 'iris'],
            pathway: ['optic nerve', 'optic chiasm', 'visual cortex']
        },
        hearing: {
            ear: {
                outer: ['auricle', 'external auditory canal', 'tympanic membrane'],
                middle: ['ossicles', 'eustachian tube', 'mastoid air cells'],
                inner: ['cochlea', 'vestibule', 'semicircular canals']
            },
            pathway: ['auditory nerve', 'brainstem nuclei', 'auditory cortex']
        },
        balance: ['semicircular canals', 'otolith organs', 'vestibular nerve'],
        smell: ['olfactory epithelium', 'olfactory bulb', 'olfactory cortex'],
        taste: ['taste buds', 'taste nerves', 'gustatory cortex'],
        touch: ['mechanoreceptors', 'thermoreceptors', 'nociceptors', 'proprioceptors']
    },

    // 🧬 CELLULAR & MOLECULAR LEVEL (Microscopic Structures)
    cellularMolecular: {
        cellTypes: {
            epithelial: ['simple squamous', 'simple cuboidal', 'simple columnar', 'stratified squamous'],
            connective: ['loose', 'dense', 'adipose', 'cartilage', 'bone', 'blood'],
            muscle: ['skeletal', 'cardiac', 'smooth'],
            nervous: ['neurons', 'neuroglia']
        },
        organelles: ['nucleus', 'mitochondria', 'endoplasmic reticulum', 'golgi apparatus', 'ribosomes', 'lysosomes'],
        molecules: {
            proteins: ['enzymes', 'structural proteins', 'transport proteins', 'hormones'],
            lipids: ['phospholipids', 'cholesterol', 'triglycerides', 'steroids'],
            carbohydrates: ['glucose', 'glycogen', 'cellulose', 'glycoproteins'],
            nucleicAcids: ['DNA', 'RNA', 'nucleotides', 'genes']
        }
    },

    // 📊 PHYSIOLOGICAL PROCESSES (Body Functions)
    physiology: {
        metabolism: {
            catabolism: ['glycolysis', 'krebs cycle', 'electron transport'],
            anabolism: ['protein synthesis', 'gluconeogenesis', 'lipogenesis']
        },
        homeostasis: {
            mechanisms: ['negative feedback', 'positive feedback', 'feedforward'],
            regulation: ['temperature', 'pH', 'blood pressure', 'glucose']
        },
        transport: {
            passive: ['diffusion', 'osmosis', 'filtration'],
            active: ['primary active transport', 'secondary active transport', 'vesicular transport']
        }
    },

    // 📏 MEASUREMENTS & REFERENCE VALUES
    referenceValues: {
        vital signs: {
            'heart rate': '60-100 bpm',
            'blood pressure': '120/80 mmHg',
            'respiratory rate': '12-20 breaths/min',
            'body temperature': '37°C (98.6°F)'
        },
        laboratory: {
            'hemoglobin': '12-16 g/dL',
            'glucose': '70-100 mg/dL',
            'cholesterol': '<200 mg/dL',
            'creatinine': '0.6-1.2 mg/dL'
        }
    }
};

// Export individual systems for modular access
export const CARDIOVASCULAR_SYSTEM = COMPLETE_HUMAN_BODY_DATABASE.cardiovascular;
export const RESPIRATORY_SYSTEM = COMPLETE_HUMAN_BODY_DATABASE.respiratory;
export const NERVOUS_SYSTEM = COMPLETE_HUMAN_BODY_DATABASE.nervous;
export const DIGESTIVE_SYSTEM = COMPLETE_HUMAN_BODY_DATABASE.digestive;
export const MUSCULOSKELETAL_SYSTEM = COMPLETE_HUMAN_BODY_DATABASE.musculoskeletal;
export const ENDOCRINE_SYSTEM = COMPLETE_HUMAN_BODY_DATABASE.endocrine;
export const URINARY_SYSTEM = COMPLETE_HUMAN_BODY_DATABASE.urinary;
export const REPRODUCTIVE_SYSTEM = COMPLETE_HUMAN_BODY_DATABASE.reproductive;
export const IMMUNE_LYMPHATIC_SYSTEM = COMPLETE_HUMAN_BODY_DATABASE.immuneLymphatic;
export const INTEGUMENTARY_SYSTEM = COMPLETE_HUMAN_BODY_DATABASE.integumentary;
export const SENSORY_SYSTEMS = COMPLETE_HUMAN_BODY_DATABASE.sensory;

// Utility functions for searching the database
export function searchAnatomyDatabase(query, system = null) {
    const results = [];
    const searchTerm = query.toLowerCase();
    
    const systemsToSearch = system ? 
        { [system]: COMPLETE_HUMAN_BODY_DATABASE[system] } : 
        COMPLETE_HUMAN_BODY_DATABASE;
    
    for (const [systemName, systemData] of Object.entries(systemsToSearch)) {
        if (typeof systemData === 'object') {
            searchInObject(systemData, searchTerm, systemName, results);
        }
    }
    
    return results;
}

function searchInObject(obj, searchTerm, path, results) {
    for (const [key, value] of Object.entries(obj)) {
        const currentPath = `${path}.${key}`;
        
        if (typeof value === 'string' && value.toLowerCase().includes(searchTerm)) {
            results.push({ path: currentPath, value: value, type: 'string' });
        } else if (Array.isArray(value)) {
            value.forEach((item, index) => {
                if (typeof item === 'string' && item.toLowerCase().includes(searchTerm)) {
                    results.push({ path: `${currentPath}[${index}]`, value: item, type: 'array_item' });
                }
            });
        } else if (typeof value === 'object' && value !== null) {
            searchInObject(value, searchTerm, currentPath, results);
        }
    }
}

// Get all terms for a specific body system
export function getSystemTerms(systemName) {
    const system = COMPLETE_HUMAN_BODY_DATABASE[systemName];
    if (!system) return [];
    
    const terms = [];
    extractAllTerms(system, terms);
    return [...new Set(terms)]; // Remove duplicates
}

function extractAllTerms(obj, terms) {
    for (const value of Object.values(obj)) {
        if (typeof value === 'string') {
            terms.push(value);
        } else if (Array.isArray(value)) {
            terms.push(...value.filter(item => typeof item === 'string'));
        } else if (typeof value === 'object' && value !== null) {
            extractAllTerms(value, terms);
        }
    }
}

// Get total count of anatomical terms
export function getTotalTermCount() {
    const allTerms = [];
    extractAllTerms(COMPLETE_HUMAN_BODY_DATABASE, allTerms);
    return allTerms.length;
}

console.log(`[Complete Human Body Database] Loaded with ${getTotalTermCount()} anatomical terms across all body systems`);

export default COMPLETE_HUMAN_BODY_DATABASE;