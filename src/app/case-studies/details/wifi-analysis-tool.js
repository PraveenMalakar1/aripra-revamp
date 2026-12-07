// Wi-Fi Analysis Tool: copy AW-CS-10 (generated from the Word doc Aripra-CS10-WiFiAnalysisTool.docx, text as supplied;
// em dashes as a normal dash). Client name withheld pending permission.
// Published on the Our Work page (user, 2026-12-07), not a private preview.
// TODO (from the doc, not published): Install or download numbers; Customer example from MSP, IT team or installer; Testimonial; Engagement type; Confirm naming and sharing permission with client.
const wifiAnalysis = {
  "slug": "wifi-analysis-tool",
  "name": "Wi-Fi Analysis Tool",
  "badge": "Client Story - Wi-Fi Analysis Tool",
  "title": "From “the Wi-Fi is slow” to a precise diagnosis in minutes.",
  "subtitle": "A specialist network tools company needed a professional Wi-Fi analysis tool that worked on hardware IT teams already owned. We built a cross-platform desktop application that makes wireless problems visible, provable and fixable, without expensive dedicated equipment.",
  "description": "A specialist network tools company needed a professional Wi-Fi analysis tool that worked on hardware IT teams already owned. We built a cross-platform desktop application that makes wireless problems visible, provable and fixable, without expensive dedicated equipment.",
  "stats": [
    {
      "text": "Windows + macOS",
      "label": "one license, both platforms"
    },
    {
      "text": "Wi-Fi 4 through Wi-Fi 7",
      "label": "all current standards including Wi-Fi 6E and 802.11be, across 2.4 / 5 / 6 GHz"
    },
    {
      "value": 30,
      "suffix": "+",
      "label": "data columns per network: signal, noise, channel, width, vendor, security, clients, uptime and more"
    }
  ],
  "client": [
    "A software development company building specialist tools for IT and network professionals. The tool was built for IT administrators, network engineers, Wi-Fi installers and managed service providers who needed professional wireless analysis on hardware they already had."
  ],
  "problem": [
    "Wi-Fi problems are invisible by default. A user reports that the connection is slow or keeps dropping. The IT team or installer comes out, checks the signal bars, and either finds nothing obvious or spends hours trying to reproduce an intermittent issue.",
    "The underlying causes - a crowded channel, a neighbour’s network bleeding into the same frequency, an access point in the wrong position, a device that doesn’t support the band it’s on - don’t show up without the right tools.",
    "Existing options were either too basic (the built-in network view on Windows or macOS shows almost nothing useful) or too expensive and complex, designed for large enterprise deployments with dedicated hardware. There was no professional-grade tool that ran on a standard laptop, covered the full range of modern Wi-Fi standards, and was accessible to an IT generalist, a smaller MSP, or a network installer.",
    "The result was slower troubleshooting, return visits, and reports to clients that described symptoms rather than causes."
  ],
  "builtIntro": "A desktop application for Windows and macOS, one license covering both platforms, combining a live network scanner, signal and channel graphs, a speed test, floor plan surveys with heat maps, AI-powered diagnostics and a browser-based wireless planner. No additional hardware required.",
  "features": [
    {
      "title": "Complete network discovery.",
      "body": [
        "A live scan view shows every network and access point in range across the 2.4, 5 and 6 GHz bands, with 30+ data columns: signal strength, noise, channel, channel width, security type, Wi-Fi generation, vendor, station count, uptime and more."
      ]
    },
    {
      "title": "Channel and spectrum graphs.",
      "body": [
        "Visual graphs show how channels in each band overlap and compete, including dedicated adjacent-channel and co-channel interference charts. Crowded channels are obvious at a glance."
      ]
    },
    {
      "title": "Signal over time.",
      "body": [
        "Follow the strength of selected networks over time to spot instability, interference and the effect of moving around a building. The difference between proving a problem and describing it."
      ]
    },
    {
      "title": "Floor plan survey and heat maps.",
      "body": [
        "Walk a floor plan in active or passive survey mode and see signal, SNR and throughput heat maps across the actual space. Per-AP overlays show exactly where each access point reaches."
      ]
    },
    {
      "title": "AI-powered diagnostics.",
      "body": [
        "An analysis engine surfaces prioritised recommendations across security, connectivity, performance and configuration. Users get a clear action list rather than raw data to interpret."
      ]
    },
    {
      "title": "Wireless Planner.",
      "body": [
        "A browser-based tool for designing new deployments before any hardware is bought. Place access points on a floor plan and preview predictive coverage. Export a bill of materials."
      ]
    },
    {
      "title": "Remote scanning.",
      "body": [
        "Collect data from a device placed in another location and view it in the same application. Scan distributed sites without travelling."
      ]
    }
  ],
  "outcome": [
    "IT teams and installers find the cause of a Wi-Fi problem in minutes rather than hours. Problems that were previously described in vague terms become specific and provable: a crowded channel, a coverage gap, a security misconfiguration, an access point in the wrong position.",
    "MSPs and consultants produce charts and heat maps that make technical problems clear to clients and management without requiring them to interpret raw data. The first visit becomes a diagnosis, not a check."
  ],
  "facts": [
    [
      "Product",
      "Wi-Fi Analysis, Troubleshooting and Site Survey Tool"
    ],
    [
      "Client",
      "Withheld pending permission"
    ],
    [
      "Platform",
      "Windows and macOS"
    ],
    [
      "Status",
      "Live"
    ],
    [
      "Core stack",
      "C#, .NET Framework, Windows wireless APIs"
    ]
  ]
};

export default wifiAnalysis;
