cat << 'EOF' > data.js
window.equipmentData = {
  "E-501": {
    name: "Condenseur de tête",
    unit: "Décarbonatation",
    service: "MEA / Gaz Acide",
    volume: "N/A",
    bolts: "3/4\"",
    wrench: "1-1/4\"",
    lifting: "Light (Webbing Slings + 2T Shackles)",
    insulation: "Standard Protection",
    pid_link: "./assets/pids/E-501.pdf",
    dcs_link: "./assets/dcs/decarbonation-01.jpg"
  },
  "E-502": {
    name: "Rebouilleur MEA",
    unit: "Décarbonatation",
    service: "MEA / Vapeur",
    volume: "N/A",
    bolts: "7/8\"",
    wrench: "1-7/16\"",
    lifting: "Medium (Wire Rope Slings)",
    insulation: "Hot Insulation (Mineral Wool + SS Cladding)",
    pid_link: "./assets/pids/E-502.pdf",
    dcs_link: "./assets/dcs/decarbonation-2.jpg"
  },
  "X04-E-05.24": {
    name: "Réfrigérant MCR du propane",
    unit: "Propane",
    service: "Hydrocarbure Propane",
    volume: 6.5,
    bolts: "1-1/8\"",
    wrench: "1-13/16\"",
    lifting: "Heavy Lift (Spreader Beam)",
    insulation: "Cold Insulation (Cellular Glass)",
    pid_link: "./assets/pids/X04-E-05.24.pdf",
    dcs_link: "./assets/dcs/propane-1.jpg"
  },
  "E-07.39": {
    name: "Rebouilleur du Dépropaniseur",
    unit: "Fractionnement",
    service: "Hydrocarbure",
    volume: "N/A",
    bolts: "3/4\"",
    wrench: "1-1/4\"",
    lifting: "Medium Lift",
    insulation: "Cold Insulation (Polyurethane)",
    pid_link: "./assets/pids/E-07.39.pdf",
    dcs_link: "./assets/dcs/depropanisation.jpg"
  },
  "X06-E-05.30": {
    name: "Feed Reject Gas Exchanger",
    unit: "Liquéfaction",
    service: "GN-MCR",
    volume: 31,
    bolts: "1-1/4\"",
    wrench: "2\"",
    lifting: "Critical Lift (Dual Crane)",
    insulation: "Cold Insulation (Cellular Glass + Al Cladding)",
    pid_link: "./assets/pids/X06-E-05.30.pdf",
    dcs_link: "./assets/dcs/liquefaction-1.jpg"
  },
  "E-506": {
    name: "Surchauffeur",
    unit: "Décarbonatation",
    service: "Vapeur",
    volume: 15.5,
    bolts: "1-1/8\"",
    wrench: "1-13/16\"",
    lifting: "Medium (Wire Rope Slings)",
    insulation: "Hot Insulation (Mineral Wool + SS Cladding)",
    pid_link: "./assets/pids/E-506.pdf",
    dcs_link: "./assets/dcs/decarbonation-01.jpg"
  }
};
EOF
