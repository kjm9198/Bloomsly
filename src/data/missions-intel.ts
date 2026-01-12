export interface MissionIntel {
  id: string;
  title: string;
  callsign: string;
  content: {
    briefing: string;
    tactical_data: string;
    syntax_intel: string;
  };
}

export const MISSIONS_INTEL: MissionIntel[] = [
  {
    id: "py-01",
    title: "Operation: Variable Injection",
    callsign: "PYTHON_BASICS",
    content: {
      briefing: "Python is the language of the modern operative. Every data point starts as a variable.",
      tactical_data: "Learn how Python handles strings, integers, and floats without the need for complex declarations.",
      syntax_intel: "user_id = 'Specter_01'\naccess_level = 5\nstatus_active = True"
    }
  },
  {
    id: "py-02",
    title: "Operation: Data Arrays",
    callsign: "LIST_PROCESSING",
    content: {
      briefing: "Data rarely comes alone. We store multiple signals in Lists.",
      tactical_data: "Lists allow us to store, sort, and filter massive amounts of information efficiently.",
      syntax_intel: "coordinates = [12.5, 45.2, 33.1]\n# Adding a new signal\ncoordinates.append(99.0)"
    }
  },
  {
    id: "py-03",
    title: "Operation: Visual Mapping",
    callsign: "DATA_VISUALIZATION",
    content: {
      briefing: "Raw data is noise. Visualizations are clarity. Introduction to plotting trends.",
      tactical_data: "Data visualization turns thousands of rows into a single, actionable chart (Line charts, Bar graphs).",
      syntax_intel: "import matplotlib.pyplot as plt\nx = [1, 2, 3]\ny = [10, 20, 15]\nplt.plot(x, y)"
    }
  },
  {
    "id": "py-04",
    "title": "Operation: Signal Noise",
    "callsign": "DATA_CLEANING",
    "content": {
      "briefing": "Incoming data is often corrupted. Learn to filter out the noise before analysis.",
      "tactical_data": "Use conditional logic to remove null values and outliers from your dataset.",
      "syntax_intel": "data = [10, 20, None, 40]\nclean_data = [x for x in data if x is not None]"
    }
  },
  {
    "id": "py-05",
    "title": "Operation: Pattern Recon",
    "callsign": "LOOP_ITERATION",
    "content": {
      "briefing": "Analyzing single points is inefficient. Master loops to process entire datasets instantly.",
      "tactical_data": "For-loops allow you to iterate through thousands of records in milliseconds.",
      "syntax_intel": "signals = [0, 1, 0, 1, 1]\nfor signal in signals:\n    if signal == 1: \n        print('Active')"
    }
  },
  {
    "id": "py-06",
    "title": "Operation: Dictionary Vaults",
    "callsign": "KEY_VALUE_STORE",
    "content": {
      "briefing": "Structured data requires labels. Dictionaries map keys to values for precise retrieval.",
      "tactical_data": "Store complex entity data like user profiles or server configs in Key-Value pairs.",
      "syntax_intel": "agent = {\n    'codename': 'Falcon',\n    'status': 'Active',\n    'clearance': 5\n}"
    }
  }
];
