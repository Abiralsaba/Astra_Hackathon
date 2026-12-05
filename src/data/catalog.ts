export type VisualInstrumentKind = 'forceps' | 'scalpel' | 'scissors' | 'needle_holder' | 'probe';

export type SpecialtyId =
  | 'basic-skills'
  | 'laparoscopic'
  | 'general'
  | 'cardiovascular'
  | 'neurosurgery'
  | 'orthopedic'
  | 'dental'
  | 'ophthalmology'
  | 'emergency-trauma';

export type PrototypeModuleStatus = 'ui_preview' | 'in_design' | 'planned';
export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
export type TrainingMode = 'guided' | 'practice' | 'examination';

export interface MockStagePreview {
  stage: string;
  label: string;
  instrument: string;
  mockAccuracy: string;
  mockStability: string;
  mockMetricLabel: string;
  mockMetricValue: string;
  summary: string;
}

export interface ModulePreviewSpec {
  id: string;
  specialtyId: SpecialtyId;
  title: string;
  subtitle: string;
  status: PrototypeModuleStatus;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  plannedArchitecture: string;
  description: string;
  scenario: string;
  previewAnatomy: 'tray' | 'pegboard' | 'tissue-pad' | 'heart' | 'brain' | 'bone' | 'eye';
  learningObjectives: string[];
  requiredSkills: string[];
  instruments: Array<{
    type: VisualInstrumentKind;
    name: string;
    role: string;
    plannedGesture: string;
  }>;
  gestureConceptNotes: Array<{
    gesture: string;
    action: string;
  }>;
  successCriteria: string[];
  safetyNotes: string[];
  mockStages: MockStagePreview[];
}

export interface SurgicalSpecialtySpec {
  id: SpecialtyId;
  name: string;
  shortName: string;
  description: string;
  accentHex: string;
  difficultyRange: string;
}

export const SURGICAL_SPECIALTIES: SurgicalSpecialtySpec[] = [
  {
    id: 'basic-skills',
    name: 'Basic Surgical Skills',
    shortName: 'Basic Skills',
    description:
      'Foundational psychomotor coordination, instrument identification, sterile tray manipulation, and pinch-grasp ergonomics.',
    accentHex: '#00E5FF',
    difficultyRange: 'Beginner – Intermediate',
  },
  {
    id: 'laparoscopic',
    name: 'Laparoscopic Surgery',
    shortName: 'Laparoscopic',
    description:
      'Minimally invasive bimanual dexterity under fixed trocar fulcrum inversion, ring transfers, and depth judgment.',
    accentHex: '#14B8A6',
    difficultyRange: 'Intermediate – Advanced',
  },
  {
    id: 'general',
    name: 'General Surgery',
    shortName: 'General',
    description:
      'Controlled scalpel incision tracing, vascular boundary awareness, wound closure fundamentals, and abdominal dissection.',
    accentHex: '#38BDF8',
    difficultyRange: 'Beginner – Advanced',
  },
  {
    id: 'cardiovascular',
    name: 'Cardiovascular Surgery',
    shortName: 'Cardiovascular',
    description:
      'High-resolution 3D cardiac and vascular anatomy inspection, vessel mapping, and delicate micro-instrument concepts.',
    accentHex: '#F43F5E',
    difficultyRange: 'Intermediate – Expert',
  },
  {
    id: 'neurosurgery',
    name: 'Neurosurgery',
    shortName: 'Neurosurgery',
    description:
      'Compliant soft-tissue retraction concepts, gentle parenchymal indentation, strain-limited handling, and cranial anatomy.',
    accentHex: '#A78BFA',
    difficultyRange: 'Advanced – Expert',
  },
  {
    id: 'orthopedic',
    name: 'Orthopedic Surgery',
    shortName: 'Orthopedic',
    description:
      'Skeletal alignment, cortical drilling orientation, and rigid fracture-fixation spatial planning.',
    accentHex: '#94A3B8',
    difficultyRange: 'Intermediate – Advanced',
  },
  {
    id: 'dental',
    name: 'Dental Surgery',
    shortName: 'Dental',
    description:
      'High-precision micro-margin tracing, oral cavity angulation, and steady wrist-rotation control.',
    accentHex: '#2DD4BF',
    difficultyRange: 'Beginner – Intermediate',
  },
  {
    id: 'ophthalmology',
    name: 'Ophthalmology',
    shortName: 'Ophthalmology',
    description:
      'Sub-millimeter tremor suppression, ophthalmic micro-navigation, and delicate anterior-segment paths.',
    accentHex: '#60A5FA',
    difficultyRange: 'Advanced – Expert',
  },
  {
    id: 'emergency-trauma',
    name: 'Emergency & Trauma Training',
    shortName: 'Emergency & Trauma',
    description:
      'Time-critical foreign body extraction, vessel clamping under pressure, and rapid spatial triage.',
    accentHex: '#F59E0B',
    difficultyRange: 'Intermediate – Expert',
  },
];

export const PREVIEW_MODULES: ModulePreviewSpec[] = [
  {
    id: 'cardio-cabg-anastomosis',
    specialtyId: 'cardiovascular',
    title: 'CABG: LIMA-to-LAD Coronary Bypass',
    subtitle: 'Module 08 · 4-Stage Off-Pump Beating-Heart Revascularization UI Concept',
    status: 'ui_preview',
    difficulty: 'Advanced',
    estimatedMinutes: 10,
    plannedArchitecture:
      'Round 1 static UI mockup with mock telemetry. Live beating-heart physics, webcam hand tracking, and stage scoring are planned for Round 2.',
    description:
      'Preview the 4-stage off-pump coronary bypass interface: stabilize the anterior epicardial field, position proximal/distal micro-clamps, trace a longitudinal arteriotomy, and complete a 4-stitch LIMA-to-LAD anastomosis.',
    scenario:
      'Educational UI concept illustrating a mid-LAD stenosis workflow with static mock hemodynamic telemetry and clickable stage inspection.',
    previewAnatomy: 'heart',
    learningObjectives: [
      'Explore the planned 4-stage off-pump LIMA-to-LAD revascularization workflow.',
      'Inspect cardiac vessel landmarks using the interactive 3D HuBMAP visual heart preview.',
      'Review target ergonomics, mock ECG telemetry layout, and instrument selection HUD.',
    ],
    requiredSkills: ['Cardiac Anatomy', 'Micro-Instrument Control', 'Stage Sequencing'],
    instruments: [
      { type: 'forceps', name: 'Epicardial Stabilizer & Micro-Clamps', role: 'Stage 1 stabilization & Stage 2 clamping (planned)', plannedGesture: 'Planned pinch-hold lock' },
      { type: 'scalpel', name: 'Beaver Micro-Arteriotomy Blade', role: 'Stage 3 longitudinal LAD incision (planned)', plannedGesture: 'Planned precision path trace' },
      { type: 'needle_holder', name: 'Castroviejo Micro-Needle Driver', role: 'Stage 4 7-0 Prolene anastomosis (planned)', plannedGesture: 'Planned pinch + wrist roll' },
    ],
    gestureConceptNotes: [
      { gesture: 'Stage 1 · Stabilize', action: 'Conceptual epicardial stabilizer placement over mid-LAD window' },
      { gesture: 'Stage 2 · Micro-Clamp', action: 'Conceptual proximal and distal vessel isolation' },
      { gesture: 'Stage 3 · Arteriotomy', action: 'Conceptual millimeter-guided longitudinal vessel opening' },
      { gesture: 'Stage 4 · Anastomosis', action: 'Conceptual 4-stitch graft placement restoring mock LAD flow' },
    ],
    successCriteria: [
      'Complete all 4 planned CABG workflow stages in sequence.',
      'Keep planned arteriotomy trace aligned with the anterior LAD corridor.',
      'Restore mock distal LAD flow indicator from 22% baseline to 96%.',
    ],
    safetyNotes: [
      'Round 1 UI Mockup: telemetry values and stage states are static mock data for visual evaluation.',
      'Educational interface prototype — carries no clinical certification.',
    ],
    mockStages: [
      {
        stage: '01',
        label: 'Epicardial Stabilizer',
        instrument: 'Octopus Stabilizer',
        mockAccuracy: '94.2% (Mock)',
        mockStability: '91.8% (Mock)',
        mockMetricLabel: 'Mock LAD Flow',
        mockMetricValue: '22% Baseline',
        summary: 'UI mockup showing anterior mid-LAD target window alignment prior to vessel isolation.',
      },
      {
        stage: '02',
        label: 'Micro-Clamping',
        instrument: 'Bulldog Micro-Clamps',
        mockAccuracy: '96.0% (Mock)',
        mockStability: '93.4% (Mock)',
        mockMetricLabel: 'Clamp Isolation',
        mockMetricValue: '2 / 2 Mock Locks',
        summary: 'UI mockup demonstrating proximal and distal coronary occlusion HUD indicators.',
      },
      {
        stage: '03',
        label: 'LAD Arteriotomy',
        instrument: 'Beaver Micro-Blade',
        mockAccuracy: '92.8% (Mock)',
        mockStability: '90.5% (Mock)',
        mockMetricLabel: 'Mock Deviation',
        mockMetricValue: '1.4 mm',
        summary: 'UI mockup previewing longitudinal arteriotomy corridor telemetry and safety rings.',
      },
      {
        stage: '04',
        label: 'LIMA-LAD Anastomosis',
        instrument: 'Castroviejo Driver',
        mockAccuracy: '95.4% (Mock)',
        mockStability: '94.1% (Mock)',
        mockMetricLabel: 'Mock LAD Flow',
        mockMetricValue: '96% Restored',
        summary: 'UI mockup illustrating 4-stitch circumferential graft completion and mock perfusion recovery.',
      },
    ],
  },
  {
    id: 'cardio-vessel-id',
    specialtyId: 'cardiovascular',
    title: 'Coronary & Great Vessel Mapping',
    subtitle: 'Module 09 · Beating 3D Heart Surgical Landmark & Valve Atlas',
    status: 'ui_preview',
    difficulty: 'Intermediate',
    estimatedMinutes: 7,
    plannedArchitecture:
      'Includes live static 3D visual heart inspection (HuBMAP CC-BY-4.0). Hands-free raycast quiz scoring is planned for Round 2.',
    description:
      'Inspect major epicardial coronary and great-vessel surgical landmarks (LAD, Aortic Arch, Pulmonary Trunk, SVC, LV Apex) on an interactive 3D human heart preview with X-Ray valve cutaway shaders.',
    scenario:
      'Pre-operative cardiovascular anatomical rehearsal interface showcasing Clinical Tissue, X-Ray Valve Cutaway, and Crystal shading views.',
    previewAnatomy: 'heart',
    learningObjectives: [
      'Distinguish major epicardial arterial and venous landmarks on the 3D HuBMAP heart.',
      'Inspect internal valve plane positions using translucent X-Ray cutaway shaders.',
      'Preview the planned landmark-verification UI layout and clinical note cards.',
    ],
    requiredSkills: ['Cardiac Anatomy', 'Spatial Orientation', 'Landmark Identification'],
    instruments: [
      { type: 'probe', name: 'Virtual Anatomical Probe', role: 'Planned laser pointer for vessel tagging', plannedGesture: 'Planned index point & pinch select' },
    ],
    gestureConceptNotes: [
      { gesture: 'Orbit & Inspect', action: 'Drag with mouse/touch in Round 1 preview; hands-free orbit planned in Round 2' },
      { gesture: 'Mode Switching', action: 'Toggle between Clinical Tissue, X-Ray Valves, and Crystal visual presets' },
    ],
    successCriteria: [
      'Inspect all major coronary and great-vessel landmark callouts.',
      'Compare external epicardial anatomy against internal valve planes.',
    ],
    safetyNotes: [
      'Educational 3D visualization adapted from HuBMAP Human Reference Atlas (CC-BY-4.0).',
    ],
    mockStages: [
      {
        stage: '01',
        label: 'Coronary Sulcus',
        instrument: 'Anatomical Probe',
        mockAccuracy: '100% (Mock)',
        mockStability: '95.0% (Mock)',
        mockMetricLabel: 'Landmarks Mapped',
        mockMetricValue: '3 / 8 Mock',
        summary: 'Preview of anterior interventricular sulcus and LAD epicardial artery overlay.',
      },
      {
        stage: '02',
        label: 'Great Vessels',
        instrument: 'Anatomical Probe',
        mockAccuracy: '97.5% (Mock)',
        mockStability: '94.2% (Mock)',
        mockMetricLabel: 'Landmarks Mapped',
        mockMetricValue: '6 / 8 Mock',
        summary: 'Preview of Ascending Aorta, Pulmonary Trunk, and Superior Vena Cava callouts.',
      },
      {
        stage: '03',
        label: 'X-Ray Valve Plane',
        instrument: 'Anatomical Probe',
        mockAccuracy: '96.0% (Mock)',
        mockStability: '96.1% (Mock)',
        mockMetricLabel: 'Landmarks Mapped',
        mockMetricValue: '8 / 8 Mock',
        summary: 'Preview of translucent myocardium revealing Aortic, Mitral, Tricuspid, and Pulmonary rings.',
      },
    ],
  },
  {
    id: 'cardio-anatomy-lab',
    specialtyId: 'cardiovascular',
    title: 'Anatomy Interaction Lab',
    subtitle: 'Module 04 · Interactive 3D Organ Exploration Interface',
    status: 'ui_preview',
    difficulty: 'Beginner',
    estimatedMinutes: 7,
    plannedArchitecture:
      'Static 3D HuBMAP heart visual viewer in Round 1; multi-organ hands-free gesture navigation planned for Round 2.',
    description:
      'Explore high-resolution 3D anatomical assemblies with shader layer toggles, clinical corridor notes, and structured educational overlays.',
    scenario:
      'Foundational visual anatomy workstation designed to familiarize medical trainees with cardiac geometry prior to procedural drills.',
    previewAnatomy: 'heart',
    learningObjectives: [
      'Navigate 3D cardiac geometry across opaque, translucent X-Ray, and crystal views.',
      'Review concise anatomical corridor briefs for each key vascular landmark.',
    ],
    requiredSkills: ['3D Spatial Reasoning', 'Anatomical Terminology'],
    instruments: [
      { type: 'probe', name: 'Anatomical Pointer', role: 'Planned structure selection tool', plannedGesture: 'Planned point & pinch' },
    ],
    gestureConceptNotes: [
      { gesture: 'Mouse / Touch Orbit', action: 'Available now in Round 1 static 3D viewer' },
      { gesture: 'Touchless Hand Orbit', action: 'Planned for Round 2 vision engine integration' },
    ],
    successCriteria: [
      'Inspect all 5 featured cardiac surgical landmarks in the interactive viewer.',
    ],
    safetyNotes: [
      'Educational anatomical visualization — schematic proportions and shaders optimized for clarity.',
    ],
    mockStages: [
      {
        stage: '01',
        label: 'Surface Myocardium',
        instrument: 'Visual Inspector',
        mockAccuracy: '98.0% (Mock)',
        mockStability: '96.4% (Mock)',
        mockMetricLabel: 'Shader Mode',
        mockMetricValue: 'Clinical PBR',
        summary: 'Inspect segmented HuBMAP chambers and epicardial coronary vasculature.',
      },
      {
        stage: '02',
        label: 'Internal Valves',
        instrument: 'Visual Inspector',
        mockAccuracy: '95.5% (Mock)',
        mockStability: '95.2% (Mock)',
        mockMetricLabel: 'Shader Mode',
        mockMetricValue: 'X-Ray Cutaway',
        summary: 'Preview internal valve annuli orientation inside translucent cardiac chambers.',
      },
    ],
  },
  {
    id: 'lap-peg-transfer',
    specialtyId: 'laparoscopic',
    title: 'Laparoscopic Peg Transfer',
    subtitle: 'Module 02 · FLS-Inspired Bimanual Trocar Fulcrum UI Concept',
    status: 'ui_preview',
    difficulty: 'Intermediate',
    estimatedMinutes: 8,
    plannedArchitecture:
      'Round 1 clickable UI mockup with static 3D workspace preview and mock telemetry. Real fulcrum kinematics and dual-hand tracking are planned for Round 2.',
    description:
      'Preview the bimanual laparoscopic peg-transfer interface featuring dual trocar port ergonomics, ring transfer checklists, and mock economy-of-motion telemetry.',
    scenario:
      'Minimally invasive dexterity training interface concept modeled after standardized FLS bimanual peg transfer workflows.',
    previewAnatomy: 'pegboard',
    learningObjectives: [
      'Review bimanual trocar fulcrum ergonomics and ring-transfer sequencing.',
      'Preview the planned dual-hand HUD indicators and completion rubric.',
    ],
    requiredSkills: ['Bimanual Coordination', 'Fulcrum Awareness', 'Depth Judgment'],
    instruments: [
      { type: 'forceps', name: 'Left Maryland Grasper', role: 'Planned left-port donor grasper', plannedGesture: 'Planned left pinch aperture' },
      { type: 'forceps', name: 'Right Maryland Grasper', role: 'Planned right-port receiver grasper', plannedGesture: 'Planned right pinch aperture' },
    ],
    gestureConceptNotes: [
      { gesture: 'Fulcrum Pivot Concept', action: 'Planned trocar port inversion mapping in Round 2' },
      { gesture: 'Mid-Air Handoff Concept', action: 'Planned bimanual transfer state machine in Round 2' },
    ],
    successCriteria: [
      'Transfer all 6 conceptual rings from left source pegs to right target pegs.',
    ],
    safetyNotes: [
      'Round 1 UI Mockup only — no active physics solver or webcam input is executed.',
    ],
    mockStages: [
      {
        stage: '01',
        label: 'Left Grasp Pickup',
        instrument: 'Left Maryland Grasper',
        mockAccuracy: '93.1% (Mock)',
        mockStability: '89.6% (Mock)',
        mockMetricLabel: 'Rings Transferred',
        mockMetricValue: '2 / 6 Mock',
        summary: 'UI mockup previewing source peg acquisition and jaw-closure telemetry.',
      },
      {
        stage: '02',
        label: 'Mid-Air Handoff',
        instrument: 'Bimanual Graspers',
        mockAccuracy: '91.4% (Mock)',
        mockStability: '90.2% (Mock)',
        mockMetricLabel: 'Rings Transferred',
        mockMetricValue: '4 / 6 Mock',
        summary: 'UI mockup displaying synchronized dual-hand transfer status badges.',
      },
      {
        stage: '03',
        label: 'Target Peg Placement',
        instrument: 'Right Maryland Grasper',
        mockAccuracy: '95.8% (Mock)',
        mockStability: '93.7% (Mock)',
        mockMetricLabel: 'Rings Transferred',
        mockMetricValue: '6 / 6 Mock',
        summary: 'UI mockup presenting final mock completion and economy-of-motion summary.',
      },
    ],
  },
  {
    id: 'neuro-deformable-tissue',
    specialtyId: 'neurosurgery',
    title: 'Deformable Tissue Interaction',
    subtitle: 'Module 05 · Soft-Tissue Retraction & Strain HUD Concept',
    status: 'ui_preview',
    difficulty: 'Advanced',
    estimatedMinutes: 8,
    plannedArchitecture:
      'Round 1 UI mockup & static 3D visual preview only. Soft-body XPBD/FEM physics solvers are excluded from Round 1 and planned for Round 2.',
    description:
      'Preview the neurosurgical soft-tissue retraction workspace including elastic strain warning gauges, target lesion exposure checklists, and atraumatic forceps visuals.',
    scenario:
      'Interface concept demonstrating gentle parenchymal retraction ergonomics and visual strain safety indicators.',
    previewAnatomy: 'brain',
    learningObjectives: [
      'Review strain-limited soft-tissue retraction HUD layouts and safety thresholds.',
      'Inspect the planned 3-target exposure checklist and micro-forceps ergonomics.',
    ],
    requiredSkills: ['Controlled Traction', 'Strain Awareness', 'Micro-Instrument Control'],
    instruments: [
      { type: 'forceps', name: 'Micro-Atraumatic Forceps', role: 'Planned soft-tissue retractor', plannedGesture: 'Planned gentle pinch traction' },
      { type: 'probe', name: 'Micro-Dissector Probe', role: 'Planned surface palpation tool', plannedGesture: 'Planned hover contact' },
    ],
    gestureConceptNotes: [
      { gesture: 'Elastic Traction Concept', action: 'Planned compliant mesh solver in Round 2' },
      { gesture: 'Strain Safety Meter', action: 'Mock visual gauge demonstrating safe (< 75%) vs warning zones' },
    ],
    successCriteria: [
      'Expose all 3 planned deep targets while keeping mock tissue strain below 75%.',
    ],
    safetyNotes: [
      'Round 1 UI Mockup — zero physics engine or deformable solver executes in this prototype.',
    ],
    mockStages: [
      {
        stage: '01',
        label: 'Surface Palpation',
        instrument: 'Micro-Dissector',
        mockAccuracy: '94.0% (Mock)',
        mockStability: '92.5% (Mock)',
        mockMetricLabel: 'Mock Tissue Strain',
        mockMetricValue: '18% Safe',
        summary: 'UI mockup previewing gentle surface inspection and baseline strain telemetry.',
      },
      {
        stage: '02',
        label: 'Lesion Exposure',
        instrument: 'Atraumatic Forceps',
        mockAccuracy: '92.2% (Mock)',
        mockStability: '91.0% (Mock)',
        mockMetricLabel: 'Mock Tissue Strain',
        mockMetricValue: '54% Nominal',
        summary: 'UI mockup showing deep target exposure progress with safe mechanical strain bounds.',
      },
    ],
  },
  {
    id: 'basic-pick-place',
    specialtyId: 'basic-skills',
    title: 'Instrument Pick & Place',
    subtitle: 'Module 01 · Sterile Tray Organization UI Concept',
    status: 'ui_preview',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    plannedArchitecture:
      'Round 1 static UI mockup with mock tray preview. Rigid-body grabbing physics and hand tracking are planned for Round 2.',
    description:
      'Preview the foundational sterile Mayo stand organization workspace featuring forceps, scalpel, scissors, and needle driver target bays.',
    scenario:
      'Introductory psychomotor interface mockup introducing sterile field boundaries and instrument staging layouts.',
    previewAnatomy: 'tray',
    learningObjectives: [
      'Identify the four core surgical instruments on the sterile Mayo tray preview.',
      'Review the planned workspace boundary indicators and placement checklist.',
    ],
    requiredSkills: ['Instrument Recognition', 'Spatial Staging'],
    instruments: [
      { type: 'forceps', name: 'Adson Tissue Forceps', role: 'Tissue handling', plannedGesture: 'Planned pinch & hold' },
      { type: 'scalpel', name: 'No. 15 Surgical Scalpel', role: 'Precision incision', plannedGesture: 'Planned handle pinch' },
      { type: 'scissors', name: 'Metzenbaum Scissors', role: 'Delicate dissection', plannedGesture: 'Planned pinch & hold' },
      { type: 'needle_holder', name: 'Mayo-Hegar Needle Holder', role: 'Suture driving', plannedGesture: 'Planned pinch + wrist roll' },
    ],
    gestureConceptNotes: [
      { gesture: 'Target Acquisition Concept', action: 'Planned single-object grab ownership in Round 2' },
    ],
    successCriteria: [
      'Stage all 4 instruments cleanly inside color-coded sterile bays (planned Round 2).',
    ],
    safetyNotes: [
      'Round 1 UI Mockup — static preview data only.',
    ],
    mockStages: [
      {
        stage: '01',
        label: 'Sterile Tray Staging',
        instrument: 'Adson Forceps',
        mockAccuracy: '96.5% (Mock)',
        mockStability: '94.0% (Mock)',
        mockMetricLabel: 'Instruments Seated',
        mockMetricValue: '4 / 4 Mock',
        summary: 'UI mockup previewing sterile bay layout and completion scorecard.',
      },
    ],
  },
  {
    id: 'basic-needle-manipulation',
    specialtyId: 'basic-skills',
    title: 'Needle Manipulation',
    subtitle: 'Module 07 · Curved Suture Needle Arc Concept',
    status: 'ui_preview',
    difficulty: 'Intermediate',
    estimatedMinutes: 7,
    plannedArchitecture:
      'Round 1 UI mockup & static tissue pad preview. Curved needle pass kinematics are planned for Round 2.',
    description:
      'Preview the 5-bite dermal closure interface demonstrating curved 3/8-circle needle entry/exit rings and axial wrist-roll alignment indicators.',
    scenario:
      'Visual concept for practicing pronation-supination wrist rotation arcs across paired dermal incision margins.',
    previewAnatomy: 'tissue-pad',
    learningObjectives: [
      'Review curved needle entry/exit ring geometry and wrist-roll HUD ergonomics.',
    ],
    requiredSkills: ['Wrist Rotation', 'Alignment Precision'],
    instruments: [
      { type: 'needle_holder', name: 'Mayo-Hegar Needle Driver', role: 'Curved suture needle driver', plannedGesture: 'Planned pinch + wrist roll' },
    ],
    gestureConceptNotes: [
      { gesture: 'Pronation-Supination Arc', action: 'Previewed visually in the landing page 3D instrument studio' },
    ],
    successCriteria: [
      'Complete 5 evenly spaced curved suture passes (planned Round 2).',
    ],
    safetyNotes: [
      'Round 1 UI Mockup — no active simulation engine.',
    ],
    mockStages: [
      {
        stage: '01',
        label: 'Dermal Entry & Exit Arc',
        instrument: 'Mayo-Hegar Driver',
        mockAccuracy: '94.8% (Mock)',
        mockStability: '92.1% (Mock)',
        mockMetricLabel: 'Mock Suture Bites',
        mockMetricValue: '5 / 5 Mock',
        summary: 'UI mockup displaying paired entry/exit margins and mock alignment metrics.',
      },
    ],
  },
  {
    id: 'gen-incision-precision',
    specialtyId: 'general',
    title: 'Incision Precision Trainer',
    subtitle: 'Module 03 · Curvilinear Scalpel Corridor UI Concept',
    status: 'ui_preview',
    difficulty: 'Intermediate',
    estimatedMinutes: 6,
    plannedArchitecture:
      'Round 1 static UI mockup with vascularized tissue pad preview. Real path-deviation scoring is planned for Round 2.',
    description:
      'Preview the curvilinear dermal incision trainer featuring illuminated entry/exit markers, vascular no-cut warnings, and lateral deviation gauges.',
    scenario:
      'Interface concept highlighting deliberate cutting-gesture gating and superficial vessel avoidance.',
    previewAnatomy: 'tissue-pad',
    learningObjectives: [
      'Inspect incision trajectory cues and adjacent vascular boundary warnings.',
    ],
    requiredSkills: ['Path Tracking', 'Boundary Awareness'],
    instruments: [
      { type: 'scalpel', name: 'No. 15 Precision Scalpel', role: 'Curvilinear incision blade', plannedGesture: 'Planned deliberate pinch engage' },
    ],
    gestureConceptNotes: [
      { gesture: 'Deliberate Blade Gating', action: 'Planned safety disarm on open hand in Round 2' },
    ],
    successCriteria: [
      'Trace illuminated path with minimal lateral deviation and zero vascular contacts (planned Round 2).',
    ],
    safetyNotes: [
      'Round 1 UI Mockup — static preview only.',
    ],
    mockStages: [
      {
        stage: '01',
        label: 'Incision Path Preview',
        instrument: 'No. 15 Scalpel',
        mockAccuracy: '95.1% (Mock)',
        mockStability: '93.2% (Mock)',
        mockMetricLabel: 'Mock Deviation',
        mockMetricValue: '1.8 mm',
        summary: 'UI mockup illustrating curvilinear path checkpoints and vascular boundary indicators.',
      },
    ],
  },
  {
    id: 'trauma-foreign-body',
    specialtyId: 'emergency-trauma',
    title: 'Foreign Body Extraction',
    subtitle: 'Module 06 · Constrained Trauma Corridor UI Concept',
    status: 'ui_preview',
    difficulty: 'Intermediate',
    estimatedMinutes: 6,
    plannedArchitecture:
      'Round 1 static UI mockup only. Corridor collision physics and extraction scoring are planned for Round 2.',
    description:
      'Preview the emergency trauma retrieval workspace showing vertical extraction guidance, cavity clearance indicators, and specimen basin staging.',
    scenario:
      'Interface mockup for time-critical atraumatic retrieval of deeply lodged fragments.',
    previewAnatomy: 'tissue-pad',
    learningObjectives: [
      'Review vertical extraction corridor HUD cues and cavity safety boundaries.',
    ],
    requiredSkills: ['Corridor Awareness', 'Vertical Withdrawal'],
    instruments: [
      { type: 'forceps', name: 'Alligator Retrieval Forceps', role: 'Deep fragment extraction', plannedGesture: 'Planned pinch & vertical lift' },
    ],
    gestureConceptNotes: [
      { gesture: 'Vertical Clearance Cue', action: 'Planned cavity wall safety alert in Round 2' },
    ],
    successCriteria: [
      'Retrieve 3 conceptual fragments cleanly into the specimen basin (planned Round 2).',
    ],
    safetyNotes: [
      'Round 1 UI Mockup — static preview only.',
    ],
    mockStages: [
      {
        stage: '01',
        label: 'Corridor Extraction',
        instrument: 'Alligator Forceps',
        mockAccuracy: '93.7% (Mock)',
        mockStability: '91.4% (Mock)',
        mockMetricLabel: 'Specimens Cleared',
        mockMetricValue: '3 / 3 Mock',
        summary: 'UI mockup showing cavity clearance rings and mock extraction telemetry.',
      },
    ],
  },
  {
    id: 'ortho-pin-alignment',
    specialtyId: 'orthopedic',
    title: 'Fracture Pin Alignment',
    subtitle: 'Planned Module · Bi-Planar Cortical Trajectory Concept',
    status: 'planned',
    difficulty: 'Intermediate',
    estimatedMinutes: 9,
    plannedArchitecture: 'Planned for post-Round 2 expansion.',
    description: 'Concept workspace for aligning virtual guide wires across simulated long-bone fractures.',
    scenario: 'Planned Orthopedic curriculum module.',
    previewAnatomy: 'bone',
    learningObjectives: ['Explore multi-axis angular trajectory concepts.'],
    requiredSkills: ['Angular Alignment'],
    instruments: [{ type: 'probe', name: 'Guide Wire Driver', role: 'Angular alignment', plannedGesture: 'Planned tilt & hold' }],
    gestureConceptNotes: [{ gesture: 'Dual-Plane Alignment', action: 'Planned for future release' }],
    successCriteria: ['Planned module — UI concept preview only.'],
    safetyNotes: ['Planned roadmap concept.'],
    mockStages: [],
  },
  {
    id: 'dental-margin-trace',
    specialtyId: 'dental',
    title: 'Cavity Margin Tracing',
    subtitle: 'Planned Module · Micro-Scale Contour Precision',
    status: 'planned',
    difficulty: 'Intermediate',
    estimatedMinutes: 6,
    plannedArchitecture: 'Planned for post-Round 2 expansion.',
    description: 'Concept workspace for high-magnification restorative margin tracing.',
    scenario: 'Planned Dental Surgery psychomotor module.',
    previewAnatomy: 'bone',
    learningObjectives: ['Explore micro-scale angular steadiness concepts.'],
    requiredSkills: ['Micro-Scale Control'],
    instruments: [{ type: 'probe', name: 'Dental Handpiece', role: 'Contour tracing', plannedGesture: 'Planned micro-pinch' }],
    gestureConceptNotes: [{ gesture: 'Fine Contour Trace', action: 'Planned for future release' }],
    successCriteria: ['Planned module — UI concept preview only.'],
    safetyNotes: ['Planned roadmap concept.'],
    mockStages: [],
  },
  {
    id: 'ophth-capsulorhexis',
    specialtyId: 'ophthalmology',
    title: 'Capsulorhexis Micro-Path',
    subtitle: 'Planned Module · Circular Anterior Capsule Trace',
    status: 'planned',
    difficulty: 'Expert',
    estimatedMinutes: 8,
    plannedArchitecture: 'Planned for post-Round 2 expansion.',
    description: 'Concept workspace for continuous curvilinear anterior capsule tracing under virtual magnification.',
    scenario: 'Planned Ophthalmology fine-motor module.',
    previewAnatomy: 'eye',
    learningObjectives: ['Explore tremor-filtered circular path concepts.'],
    requiredSkills: ['Micro-Motor Precision'],
    instruments: [{ type: 'forceps', name: 'Utrata Micro-Forceps', role: 'Circular tear control', plannedGesture: 'Planned micro-pinch' }],
    gestureConceptNotes: [{ gesture: 'Concentric Ring Trace', action: 'Planned for future release' }],
    successCriteria: ['Planned module — UI concept preview only.'],
    safetyNotes: ['Planned roadmap concept.'],
    mockStages: [],
  },
];

export function getSpecialtyById(id: string): SurgicalSpecialtySpec | undefined {
  return SURGICAL_SPECIALTIES.find((s) => s.id === id);
}

export function getModulesBySpecialty(specialtyId: string): ModulePreviewSpec[] {
  return PREVIEW_MODULES.filter((m) => m.specialtyId === specialtyId);
}

export function getModuleById(moduleId: string): ModulePreviewSpec | undefined {
  return PREVIEW_MODULES.find((m) => m.id === moduleId);
}
