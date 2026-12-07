// Network Compliance Utility: copy AW-CS-08 (generated from the Word doc Aripra-CS08-NetworkComplianceUtility.docx, text as supplied;
// em dashes as a normal dash). Client name withheld pending permission.
// Published on the Our Work page (user, 2026-12-07), not a private preview.
// TODO (from the doc, not published): Deployment numbers (machines or organisations); Customer example / industry vertical; Testimonial; Engagement type; Confirm naming and sharing permission with client.
const networkCompliance = {
  "slug": "network-compliance-utility",
  "name": "Network Compliance Utility",
  "badge": "Client Story - Network Compliance Utility",
  "title": "From unenforceable policy to automatic network compliance, without touching a single user.",
  "subtitle": "A specialist IT services company needed a tool that enforced single-network policies on managed devices automatically. We built a background utility for Windows and macOS that removes the security risk of unintended network bridging without depending on users to do anything.",
  "description": "A specialist IT services company needed a tool that enforced single-network policies on managed devices automatically. We built a background utility for Windows and macOS that removes the security risk of unintended network bridging without depending on users to do anything.",
  "stats": [
    {
      "text": "Windows + macOS",
      "label": "one product, both platforms"
    },
    {
      "text": "Zero",
      "label": "user action required: protection is automatic and cannot be bypassed by accident"
    },
    {
      "text": "All connection types",
      "label": "Ethernet, Wi-Fi, USB adapters, mobile data cards, modems, virtual adapters"
    }
  ],
  "client": [
    "A specialist IT services and software company serving enterprise, government and education clients. The tool was built to close a compliance and security gap no existing product handled: automatic enforcement of single-network policies on managed Windows and macOS devices."
  ],
  "problem": [
    "Modern laptops have multiple ways to connect to a network. A staff member can be plugged into the office Ethernet with Wi-Fi still running. A contractor can attach a USB adapter and create a secondary connection nobody knows about. A remote worker can be on the corporate VPN while their machine is also on a home network.",
    "Each of these creates a bridge between networks. For security and compliance teams, that is not a theoretical risk. It is a live path between a trusted internal network and an untrusted one.",
    "The standard response was policy: tell users to turn off Wi-Fi when they plug in. That approach has a track record. Users forget, users do not know how, and IT teams cannot check every device every day. In regulated environments like government, finance, healthcare and education, that gap is a compliance failure waiting to happen.",
    "What was missing was something that enforced the rule automatically, every time, on every machine, without depending on the user."
  ],
  "builtIntro": "The utility runs as a background process on Windows and macOS, watching every network adapter on the device. When a connection changes, it applies the administrator’s policy and brings the machine back into compliance within moments.",
  "features": [
    {
      "title": "Automatic switching.",
      "body": [
        "When a wired connection is detected, wireless is disabled automatically. When the wired connection drops, wireless is re-enabled so the user stays online. Only one network is active at any time."
      ]
    },
    {
      "title": "USB adapter blocking.",
      "body": [
        "Any USB network adapter not on the approved list is disabled the moment it is plugged in. No side doors."
      ]
    },
    {
      "title": "Enterprise deployment.",
      "body": [
        "The tool installs silently via standard deployment tools. License key, password, adapter roles and policies can all be set in a single command. No cloud account, no server, no ongoing configuration."
      ]
    },
    {
      "title": "Tamper resistance.",
      "body": [
        "Regular users cannot change the policy. Only password-protected administrators can modify the setup. On Windows, settings survive OS updates and are restored automatically."
      ]
    },
    {
      "title": "macOS support.",
      "body": [
        "The macOS version runs from the menu bar, handles personal hotspot connections, and loads at startup with no user input."
      ]
    }
  ],
  "outcome": [
    "IT teams get a consistent, enforceable network policy across every managed device without depending on user behavior. The security risk of unintended network bridging is removed automatically. Compliance audits have a clear, demonstrable control to point to.",
    "Users stay connected through automatic switching. If the main connection drops, the backup comes on without any action from them."
  ],
  "facts": [
    [
      "Product",
      "Automatic Network Connection Control Utility"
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
      "C#, .NET Framework 4.5+, Windows Services, MSI installer"
    ]
  ]
};

export default networkCompliance;
