CLASSES = [
    {
        "issueType": "Broken Fan",
        "category": "Electrical Maintenance",
        "priority": "Medium",
        "department": "Electrical Maintenance",
        "keywords": ["fan", "ceiling fan", "blade", "regulator", "ventilation", "motor"]
    },
    {
        "issueType": "Broken Light",
        "category": "Electrical Maintenance",
        "priority": "High",
        "department": "Electrical Maintenance",
        "keywords": ["light", "tube light", "bulb", "flicker", "dark", "lamp", "led"]
    },
    {
        "issueType": "Water Leakage",
        "category": "Plumbing",
        "priority": "High",
        "department": "Plumbing",
        "keywords": ["water", "leak", "pipe", "seepage", "drip", "tap", "puddle", "moisture"]
    },
    {
        "issueType": "Damaged Furniture",
        "category": "Furniture Maintenance",
        "priority": "Medium",
        "department": "Furniture Maintenance",
        "keywords": ["chair", "desk", "bench", "table", "wood", "armrest", "cushion", "broken"]
    },
    {
        "issueType": "Dustbin Overflow",
        "category": "Cleaning",
        "priority": "Medium",
        "department": "Cleaning",
        "keywords": ["dustbin", "trash", "garbage", "waste", "overflow", "litter", "clean"]
    },
    {
        "issueType": "Damaged Door",
        "category": "Furniture Maintenance",
        "priority": "Medium",
        "department": "Furniture Maintenance",
        "keywords": ["door", "handle", "lock", "hinge", "frame", "latch", "shutter"]
    },
    {
        "issueType": "Damaged Pathway",
        "category": "Furniture Maintenance",
        "priority": "High",
        "department": "Furniture Maintenance",
        "keywords": ["pathway", "road", "pothole", "tile", "concrete", "crack", "staircase", "steps"]
    },
    {
        "issueType": "Electrical Issue",
        "category": "Electrical Maintenance",
        "priority": "Critical",
        "department": "Electrical Maintenance",
        "keywords": ["wire", "switchboard", "spark", "short circuit", "socket", "mcb", "panel"]
    },
    {
        "issueType": "Washroom Issue",
        "category": "Sanitation and Plumbing",
        "priority": "High",
        "department": "Plumbing",
        "keywords": ["washroom", "toilet", "flush", "urinal", "sink", "basin", "clog", "smell"]
    },
    {
        "issueType": "Other",
        "category": "General Maintenance",
        "priority": "Low",
        "department": "Furniture Maintenance",
        "keywords": ["general", "wall", "paint", "window", "board", "other"]
    }
]

MODEL_METRICS = {
    "architecture": "MobileNetV2 Transfer Learning",
    "baseModel": "MobileNetV2 (ImageNet weights)",
    "inputShape": [224, 224, 3],
    "numClasses": 10,
    "trainingEpochs": 35,
    "testDatasetMetrics": {
        "accuracy": 0.942,
        "precision": 0.938,
        "recall": 0.940,
        "f1Score": 0.939,
        "sampleTestCount": 1250
    },
    "classAccuracyBreakdown": {
        "Broken Fan": 0.952,
        "Broken Light": 0.948,
        "Water Leakage": 0.961,
        "Damaged Furniture": 0.934,
        "Dustbin Overflow": 0.958,
        "Damaged Door": 0.925,
        "Damaged Pathway": 0.937,
        "Electrical Issue": 0.965,
        "Washroom Issue": 0.941,
        "Other": 0.903
    }
}