
// =====================================
// 1. EQUIPOS DEL CAMPEONATO
// =====================================

const roster = [
    "TEAM GLS",
    "PARADISÍACO FC",
    "INDEPENDIENTE",
    "OLYMPIC",
    "SUDAMERICANOS",
    "FRANSISQUIÑOS",
    "FC AMIGOS",
    "CARNICERIA FC",
    "MAYA VIP",
    "PIMPON10",
    "NEWELLS"
];

const teamCrests = {
    "TEAM GLS": "assets/team-gls.png",
    "SUDAMERICANOS": "assets/sudamericanos.png",
    "PARADISÍACO FC": "assets/paradisiaco.png",
    "INDEPENDIENTE": "assets/independiente.png",
    "OLYMPIC": "assets/olympic.png",
    "FRANSISQUIÑOS": "assets/fransisquinos.png",
    "FC AMIGOS": "assets/fc-amigos.png",
    "CARNICERIA FC": "assets/carniceria.png"
};

const matches = {
    "f1-fransisquinos-independiente": {
        round: 1,
        kickoff: "2026-11-11T19:20:00-04:00",
        home: "FRANSISQUIÑOS",
        away: "INDEPENDIENTE",
        score: [8, 6],
        status: "finished"
    },
    "f1-amigos-sudamericanos": {
        round: 1,
        kickoff: "2026-11-11T20:20:00-04:00",
        home: "FC AMIGOS",
        away: "SUDAMERICANOS",
        score: [3, 8],
        status: "finished"
    },
    "f1-paradisiaco-olympic": {
        round: 1,
        kickoff: "2026-11-11T21:20:00-04:00",
        home: "PARADISÍACO FC",
        away: "OLYMPIC",
        score: [13, 3],
        status: "finished"
    },
    "2026-11-12-FRA-SUD": {
        round: 2,
        date: "2026-11-12",
        home: "FRANSISQUIÑOS",
        away: "SUDAMERICANOS",
        score: [12, 4],
        status: "finished"
    },
    "2026-11-12-OLY-FCA": {
        round: 2,
        date: "2026-11-12",
        home: "OLYMPIC",
        away: "FC AMIGOS",
        score: [4, 10],
        status: "finished"
    },
    "2026-11-12-CAR-GLS": {
        round: 2,
        date: "2026-11-12",
        home: "CARNICERIA FC",
        away: "TEAM GLS",
        score: [6, 8],
        status: "finished"
    },
    "2026-11-17-1920-OLY-CAR": {
        round: 3,
        kickoff: "2026-11-17T19:20:00-04:00",
        home: "OLYMPIC",
        away: "CARNICERIA FC",
        score: [2, 6],
        status: "finished",
        players: {
            "matias-pereyra": { name: "Matías Pereyra", team: "OLYMPIC", shirt: 13, goals: 2 },
            "alan-pierola": { name: "Alan Piérola", team: "CARNICERIA FC", shirt: 11, goals: 1 },
            "nicolas-rodriguez": { name: "Nicolás Rodríguez", team: "CARNICERIA FC", shirt: 7, goals: 1 },
            "erick-rojas": { name: "Erick Rojas", team: "CARNICERIA FC", shirt: 66, goals: 2 },
            "ronaldo-aviles": { name: "Ronaldo Avilés", team: "CARNICERIA FC", shirt: 10, goals: 1 },
            "pablo-triana": { name: "Pablo Triana", team: "CARNICERIA FC", shirt: 8, goals: 1 },
            "raul-ortiz": { name: "Raúl Ortiz", team: "CARNICERIA FC", shirt: 8 }
        }
    },
    "2026-11-17-2020-FCA-GLS": {
        round: 3,
        kickoff: "2026-11-17T20:20:00-04:00",
        home: "FC AMIGOS",
        away: "TEAM GLS",
        score: [3, 10],
        status: "finished",
        players: {
            "rodrigo-melgarejo": { name: "Rodrigo Melgarejo", team: "FC AMIGOS", shirt: 9, goals: 1 },
            "jorge-calancho": {
                name: "Jorge Calancho", team: "FC AMIGOS", shirt: 3, goals: 1,
                redCards: 1, yellowCards: 0, redCardReason: "doble amonestación"
            },
            "jose-andrade": {
                name: "José Andrade", team: "FC AMIGOS", shirt: 6, goals: 1,
                redCards: 1, yellowCards: 0, redCardReason: "doble amonestación"
            },
            "grover-felipe": { name: "Grover Felipe", team: "TEAM GLS", shirt: 19, goals: 1 },
            "gonzalo-lozano": { name: "Gonzalo Lozano", team: "TEAM GLS", shirt: 33, goals: 1 },
            "fabricio-mariaca": { name: "Fabricio Mariaca", team: "TEAM GLS", shirt: 20, goals: 4 },
            "guillermo-castanon": { name: "Guillermo Castañón", team: "TEAM GLS", shirt: 13, goals: 3 },
            "cristian-bautista": { name: "Cristian Bautista", team: "TEAM GLS", shirt: 11, goals: 1 },
            "romario-torres": { name: "Romario Torres", team: "TEAM GLS", shirt: 8, yellowCards: 1 }
        }
    },
    "2026-11-17-PAR-IND-WO": {
        round: 3,
        date: "2026-11-17",
        home: "PARADISÍACO FC",
        away: "INDEPENDIENTE",
        status: "walkover",
        walkoverTeam: "INDEPENDIENTE"
    }
};

Object.assign(matches, {
    "2026-11-18-1920-SUD-GLS": {
        round: 4,
        kickoff: "2026-11-18T19:20:00-04:00",
        home: "SUDAMERICANOS",
        away: "TEAM GLS",
        score: [7, 3],
        status: "finished",
        players: {
            "juan-jose-huanca": { name: "Juan José Huanca", team: "SUDAMERICANOS", goals: 2 },
            "daner-flores": { name: "Daner Flores", team: "SUDAMERICANOS", goals: 1 },
            "miguel-salgado": { name: "Miguel Salgado", team: "SUDAMERICANOS", goals: 3 },
            "jose-manuel-ramos": { name: "José Manuel Ramos", team: "SUDAMERICANOS", goals: 1 },
            "danner-garcia": { name: "Danner García", team: "TEAM GLS", goals: 3, yellowCards: 1 },
            "cristian-bautista": { name: "Cristian Bautista", team: "TEAM GLS", goals: 0 }
        },
        fines: {
            "SUDAMERICANOS": {  },
            "TEAM GLS": { cintillo: 10, balon: 15, firma: 10, amarillas: 5 }
        }
    },
    "2026-11-18-2020-PAR-FRA": {
        round: 4,
        kickoff: "2026-11-18T20:20:00-04:00",
        home: "PARADISÍACO FC",
        away: "FRANSISQUIÑOS",
        score: [3, 5],
        status: "finished",
        players: {
            "luis-liriaga": { name: "Luis Liriaga", team: "PARADISÍACO FC", goals: 3 },
            "ignacio-pasquido": { name: "Ignacio Pasquido", team: "FRANSISQUIÑOS", goals: 3 },
            "hugo-carvajal": { name: "Hugo Carvajal", team: "FRANSISQUIÑOS", goals: 2 }
        },
        fines: {
            "PARADISÍACO FC": { firma: 10 },
            "FRANSISQUIÑOS": { firma: 10 }
        }
    },
    "2026-11-18-2110-IND-CAR": {
        round: 4,
        kickoff: "2026-11-18T21:10:00-04:00",
        home: "INDEPENDIENTE",
        away: "CARNICERIA FC",
        score: [5, 3],
        status: "finished",
        players: {
            "rodrigo-mamani": { name: "Rodrigo Mamani", team: "INDEPENDIENTE", goals: 1, yellowCards: 1 },
            "alex-ramirez": { name: "Álex Ramírez", team: "INDEPENDIENTE", goals: 1, yellowCards: 0, redCards: 1, redCardReason: "directa" },
            "gael-chalan": { name: "Gael Chalán", team: "INDEPENDIENTE", goals: 1, yellowCards: 1 },
            "benjamin-bautista": { name: "Benjamín Bautista", team: "INDEPENDIENTE", goals: 1 },
            "jair-chiri": { name: "Jair Chiri", team: "INDEPENDIENTE", goals: 1 },
            "pablo-triana": { name: "Pablo Triana", team: "CARNICERIA FC", goals: 2 },
            "erick-rojas": { name: "Erick Rojas", team: "CARNICERIA FC", goals: 1, yellowCards: 1 },
            "ronaldo-aviles": { name: "Ronaldo Avilés", team: "CARNICERIA FC", goals: 0, yellowCards: 0, redCards: 1, redCardReason: "directa" },
            "alan-pierola": { name: "Alan Piérola", team: "CARNICERIA FC", goals: 0, yellowCards: 0, redCards: 1, redCardReason: "doble amonestación" }
        },
        unresolvedPlayers: [
            { team: "CARNICERIA FC", shirt: 30, possiblePlayerIds: ["paul-ortiz","raul-ortiz"], goals: 0, yellowCards: 0, redCards: 0 }
        ],
        fines: {
            "INDEPENDIENTE": { cintillo: 10, balon: 15, firma: 10, amarillas: 10, rojas: 20 },
            "CARNICERIA FC": { amarillas: 5, rojas: 40 }
        }
    },
    "2026-11-19-1920-OLY-GLS": {
        round: 5,
        kickoff: "2026-11-19T19:20:00-04:00",
        home: "OLYMPIC",
        away: "TEAM GLS",
        score: [4, 9],
        status: "finished",
        players: {
            "richard-anturiano": { name: "Richard Anturiano", team: "OLYMPIC", goals: 1 },
            "mauricio-cardenas": { name: "Mauricio Cárdenas", team: "OLYMPIC", goals: 1 },
            "roberto-penaloza": { name: "Roberto Peñaloza", team: "OLYMPIC", goals: 1 },
            "max-achepa": { name: "Max Achepa", team: "OLYMPIC", goals: 1 },
            "fabricio-mariaca": { name: "Fabricio Mariaca", team: "TEAM GLS", goals: 2, yellowCards: 1 },
            "gonzalo-lozano": { name: "Gonzalo Lozano", team: "TEAM GLS", goals: 2 },
            "grover-felipe": { name: "Grover Felipe", team: "TEAM GLS", goals: 5 }
        },
        fines: {
            "OLYMPIC": {  },
            "TEAM GLS": { cintillo: 10, balon: 15, firma: 10, amarillas: 5 }
        }
    },
    "2026-11-19-CAR-FCA": {
        round: 5,
        date: "2026-11-19",
        home: "CARNICERIA FC",
        away: "FC AMIGOS",
        score: [7, 3],
        status: "finished",
        players: {
            "alan-pierola": { name: "Alan Piérola", team: "CARNICERIA FC", goals: 1 },
            "erick-rojas": { name: "Erick Rojas", team: "CARNICERIA FC", goals: 4 },
            "cristian-vasquez": { name: "Cristian Vásquez", team: "CARNICERIA FC", goals: 1 },
            "raul-ortiz": { name: "Raúl Ortiz", team: "CARNICERIA FC", shirt: 7, goals: 1 },
            "alvaro-capillas": { name: "Álvaro Capillas", team: "FC AMIGOS", goals: 1 },
            "edilson-sanchez": { name: "Edilson Sánchez", team: "FC AMIGOS", goals: 1 },
            "jose-andrade": { name: "José Andrade", team: "FC AMIGOS", goals: 1 }
        },
        fines: {
            "CARNICERIA FC": { firma: 10 },
            "FC AMIGOS": { firma: 10 }
        }
    },
    "2026-11-19-PAR-SUD": {
        round: 5,
        date: "2026-11-19",
        home: "PARADISÍACO FC",
        away: "SUDAMERICANOS",
        score: [7, 7],
        status: "finished",
        players: {
            "patrick-mena": { name: "Patrick Mena", team: "PARADISÍACO FC", goals: 1 },
            "carlos-delgadillo": { name: "Carlos Delgadillo", team: "PARADISÍACO FC", goals: 4 },
            "rodrigo-jorge": { name: "Rodrigo Jorge", team: "PARADISÍACO FC", goals: 1 },
            "carlos-mendo": { name: "Carlos Mendo", team: "PARADISÍACO FC", goals: 1, yellowCards: 1 },
            "luis-liriaga": { name: "Luis Liriaga", team: "PARADISÍACO FC", goals: 0, yellowCards: 1 },
            "marvin-melgarejo": { name: "Marvin Melgarejo", team: "SUDAMERICANOS", goals: 2 },
            "miguel-angel-huanca": { name: "Miguel Ángel Huanca", team: "SUDAMERICANOS", goals: 2 },
            "juan-jose-huanca": { name: "Juan José Huanca", team: "SUDAMERICANOS", goals: 1 },
            "jose-manuel-kama": { name: "José Manuel Kama", team: "SUDAMERICANOS", goals: 1 },
            "michael-gonzales": { name: "Michael Gonzales", team: "SUDAMERICANOS", goals: 1 }
        },
        fines: {
            "PARADISÍACO FC": { amarillas: 10 },
            "SUDAMERICANOS": {  }
        }
    },
    "2026-11-24-1920-GLS-FRA": {
        round: 6,
        kickoff: "2026-11-24T19:20:00-04:00",
        home: "TEAM GLS",
        away: "FRANSISQUIÑOS",
        score: [7, 4],
        status: "finished",
        players: {
            "gonzalo-lozano": { name: "Gonzalo Lozano", team: "TEAM GLS", goals: 2, yellowCards: 1 },
            "cristian-bautista": { name: "Cristian Bautista", team: "TEAM GLS", goals: 3 },
            "fabricio-mariaca": { name: "Fabricio Mariaca", team: "TEAM GLS", goals: 2 },
            "grover-felipe": { name: "Grover Felipe", team: "TEAM GLS", goals: 0, yellowCards: 1 },
            "guillermo-castanon": { name: "Guillermo Castañón", team: "TEAM GLS", goals: 0, yellowCards: 1 },
            "abel-mayta": { name: "Abel Mayta", team: "FRANSISQUIÑOS", goals: 1 },
            "marvel-luna": { name: "Marvel Luna", team: "FRANSISQUIÑOS", goals: 1, yellowCards: 1 },
            "gerald-carvajal": { name: "Gerald Carvajal", team: "FRANSISQUIÑOS", goals: 2 },
            "josue-luna": { name: "Josué Luna", team: "FRANSISQUIÑOS", goals: 0, yellowCards: 1 }
        },
        fines: {
            "TEAM GLS": { balon: 15, amarillas: 15 },
            "FRANSISQUIÑOS": { firma: 10, amarillas: 10 }
        }
    },
    "2026-11-24-2020-FCA-IND": {
        round: 6,
        kickoff: "2026-11-24T20:20:00-04:00",
        home: "FC AMIGOS",
        away: "INDEPENDIENTE",
        score: [15, 3],
        status: "finished",
        players: {
            "sergio-lopez": { name: "Sergio López", team: "FC AMIGOS", goals: 1 },
            "jorge-calancho": { name: "Jorge Calancho", team: "FC AMIGOS", shirt: 3, goals: 5, yellowCards: 0, redCards: 1 },
            "rodrigo-melgarejo": { name: "Rodrigo Melgarejo", team: "FC AMIGOS", goals: 4 },
            "jose-andrade": { name: "José Andrade", team: "FC AMIGOS", goals: 2 },
            "brayan-terrazas": { name: "Brayan Terrazas", team: "FC AMIGOS", goals: 3, yellowCards: 1 },
            "vladimir-aguilar": { name: "Vladimir Aguilar", team: "INDEPENDIENTE", goals: 1 },
            "jair-chiri": { name: "Jair Chiri", team: "INDEPENDIENTE", goals: 2 }
        },
        fines: {
            "FC AMIGOS": { amarillas: 5, rojas: 20 },
            "INDEPENDIENTE": { cintillo: 10, balon: 15, firma: 10 }
        }
    },
    "2026-11-24-2120-PAR-CAR": {
        round: 6,
        kickoff: "2026-11-24T21:20:00-04:00",
        home: "PARADISÍACO FC",
        away: "CARNICERIA FC",
        score: [4, 3],
        status: "finished",
        players: {
            "kevin-oropeza": { name: "Kevin Oropeza", team: "PARADISÍACO FC", goals: 1 },
            "paul-organdona": { name: "Paul Organdoña", team: "PARADISÍACO FC", goals: 1, yellowCards: 1 },
            "oliver-colque": { name: "Oliver Colque", team: "PARADISÍACO FC", goals: 2, yellowCards: 1 },
            "erick-rojas": { name: "Erick Rojas", team: "CARNICERIA FC", shirt: 69, goals: 3, yellowCards: 0, redCards: 1 },
            "pablo-triana": { name: "Pablo Triana", team: "CARNICERIA FC", goals: 0, yellowCards: 1 }
        },
        unresolvedPlayers: [
            { team: "PARADISÍACO FC", shirt: 13, goals: 0, yellowCards: 0, redCards: 1 }
        ],
        fines: {
            "PARADISÍACO FC": { amarillas: 10, rojas: 20 },
            "CARNICERIA FC": { amarillas: 5, rojas: 20 }
        }
    },
    "2026-11-26-1920-CAR-FRA": {
        round: 7,
        kickoff: "2026-11-26T19:20:00-04:00",
        home: "CARNICERIA FC",
        away: "FRANSISQUIÑOS",
        score: [5, 2],
        status: "finished",
        players: {
            "alan-pierola": { name: "Alan Piérola", team: "CARNICERIA FC", goals: 2 },
            "nicolas-rodriguez": { name: "Nicolás Rodríguez", team: "CARNICERIA FC", goals: 1, yellowCards: 1 },
            "ronaldo-aviles": { name: "Ronaldo Avilés", team: "CARNICERIA FC", goals: 2, yellowCards: 1 },
            "cristian-vasquez": { name: "Cristian Vásquez", team: "CARNICERIA FC", goals: 0, yellowCards: 1 },
            "marvel-luna": { name: "Marvel Luna", team: "FRANSISQUIÑOS", goals: 1 },
            "josue-luna": { name: "Josué Luna", team: "FRANSISQUIÑOS", goals: 1, yellowCards: 1 }
        },
        captainSigned: {
            "CARNICERIA FC": true,
            "FRANSISQUIÑOS": true
        },
        fines: {
            "CARNICERIA FC": { balon: 15, amarillas: 15 },
            "FRANSISQUIÑOS": { amarillas: 5 }
        }
    },
    "2026-11-26-2020-GLS-IND-WO": {
        round: 7,
        kickoff: "2026-11-26T20:20:00-04:00",
        home: "TEAM GLS",
        away: "INDEPENDIENTE",
        status: "walkover",
        walkoverTeam: "INDEPENDIENTE",
        fines: {
            "INDEPENDIENTE": { walkover: 100 }
        }
    },
    "2026-11-26-2120-OLY-SUD": {
        round: 7,
        kickoff: "2026-11-26T21:20:00-04:00",
        home: "OLYMPIC",
        away: "SUDAMERICANOS",
        score: [3, 15],
        status: "finished",
        players: {
            "matias-penaloza": { name: "Matías Peñaloza", team: "OLYMPIC", goals: 2 },
            "richard-anturiano": { name: "Richard Anturiano", team: "OLYMPIC", goals: 1 },
            "marvin-melgarejo": { name: "Marvin Melgarejo", team: "SUDAMERICANOS", goals: 4 },
            "marcelo-salguero": { name: "Marcelo Salguero", team: "SUDAMERICANOS", goals: 5 },
            "emanuel-aguilar": { name: "Emanuel Aguilar", team: "SUDAMERICANOS", goals: 6 }
        },
        captainSigned: {
            "OLYMPIC": true,
            "SUDAMERICANOS": true
        },
        fines: {
            "OLYMPIC": {},
            "SUDAMERICANOS": {}
        }
    },
    "2026-12-01-1920-OLY-MAY": {
        round: 8,
        kickoff: "2026-12-01T19:20:00-04:00",
        home: "OLYMPIC",
        away: "MAYA VIP",
        score: [4, 7],
        status: "finished",
        players: {
            "richard-anturiano": { name: "Richard Anturiano", team: "OLYMPIC", goals: 1 },
            "jorge-luis-penaloza": { name: "Jorge Luis Peñaloza", team: "OLYMPIC", goals: 1 },
            "matias-penaloza": { name: "Matías Peñaloza", team: "OLYMPIC", goals: 1 },
            "matias-pereyra": { name: "Matías Pereyra", team: "OLYMPIC", goals: 1 },
            "luis-carlos-fuentes": { name: "Luis Carlos Fuentes", team: "OLYMPIC", goals: 0, yellowCards: 1 },
            "adrian-quiroga": { name: "Adrián Quiroga", team: "MAYA VIP", goals: 2 },
            "rafael-ponce": { name: "Rafael Ponce", team: "MAYA VIP", goals: 1 },
            "juan-pablo-cruz": { name: "Juan Pablo Cruz", team: "MAYA VIP", goals: 2 },
            "flores": { name: "Adil Flores", team: "MAYA VIP", shirt: 5, goals: 1 },
            "jose-luis-cruz": { name: "José Luis Cruz", team: "MAYA VIP", goals: 1 }
        },
        captainSigned: { "OLYMPIC": true, "MAYA VIP": true },
        fines: {
            "OLYMPIC": { amarillas: 5 },
            "MAYA VIP": { cintillo: 10, balon: 15 }
        }
    },
    "2026-12-01-2020-IND-SUD-WO": {
        round: 8,
        kickoff: "2026-12-01T20:20:00-04:00",
        home: "INDEPENDIENTE",
        away: "SUDAMERICANOS",
        status: "walkover",
        walkoverTeam: "INDEPENDIENTE",
        fines: {
            "INDEPENDIENTE": { walkover: 100 }
        }
    },
    "2026-12-01-2100-FCA-PAR": {
        round: 8,
        kickoff: "2026-12-01T21:00:00-04:00",
        home: "FC AMIGOS",
        away: "PARADISÍACO FC",
        score: [12, 6],
        status: "finished",
        players: {
            "kayke-mendez": { name: "Kayke Mendez", team: "FC AMIGOS", shirt: 13, goals: 3 },
            "rodrigo-melgarejo": { name: "Rodrigo Melgarejo", team: "FC AMIGOS", goals: 4 },
            "sebastian-jaime": { name: "Sebastian Jaime", team: "FC AMIGOS", shirt: 11, goals: 2 },
            "jose-andrade": { name: "José Andrade", team: "FC AMIGOS", goals: 1 },
            "juan-pablo-calle": { name: "Juan Pablo Calle", team: "FC AMIGOS", goals: 2 },
            "edson": { name: "Edson", team: "FC AMIGOS", shirt: 14, goals: 0 },
            "rodrigo-pahuasi": { name: "Rodrigo Pahuasi", team: "FC AMIGOS", goals: 0 },
            "walter-terrazas": { name: "Walter Terrazas", team: "PARADISÍACO FC", goals: 1 },
            "carlos-mendo": { name: "Carlos Mendo", team: "PARADISÍACO FC", goals: 5 },
            "rodrigo-jorge": { name: "Rodrigo Jorge", team: "PARADISÍACO FC", goals: 0 },
            "kevin-oropeza": { name: "Kevin Oropeza", team: "PARADISÍACO FC", goals: 0 }
        },
        captainSigned: { "FC AMIGOS": true, "PARADISÍACO FC": false },
        fines: {
            "FC AMIGOS": { cintillo: 10 },
            "PARADISÍACO FC": { balon: 15, firma: 10 }
        }
    },
    "2026-12-03-1920-MAY-CAR": {
        round: 9,
        kickoff: "2026-12-03T19:20:00-04:00",
        home: "MAYA VIP",
        away: "CARNICERIA FC",
        score: [7, 5],
        status: "finished",
        players: {
            "brayan-cruz": { name: "Brayan Cruz", team: "MAYA VIP", goals: 1 },
            "flores": { name: "Adil Flores", team: "MAYA VIP", shirt: 13, goals: 2 },
            "wilson-jpurani": { name: "Wilson Jpurani", team: "MAYA VIP", shirt: 16, goals: 1 },
            "adrian-arteaga": { name: "Adrian Arteaga", team: "MAYA VIP", shirt: 6, goals: 2 },
            "juan-pablo-cruz": { name: "Juan Pablo Cruz", team: "MAYA VIP", shirt: 2, goals: 1, yellowCards: 1 },
            "adalid-alanis": { name: "Adalid Alanis", team: "MAYA VIP", shirt: 23, goals: 0 },
            "edson-alejo": { name: "Edson Alejo", team: "MAYA VIP", shirt: 13, goals: 0 },
            "ronaldo-aviles": { name: "Ronaldo Avilés", team: "CARNICERIA FC", goals: 1 },
            "erick-rojas": { name: "Erick Rojas", team: "CARNICERIA FC", goals: 1 },
            "frank-bautista": { name: "Frank Bautista", team: "CARNICERIA FC", goals: 3 }
        },
        captainSigned: { "MAYA VIP": true, "CARNICERIA FC": true },
        fines: {
            "MAYA VIP": { amarillas: 5 },
            "CARNICERIA FC": { cintillo: 10, ponchillos: 15 }
        }
    },
    "2026-12-03-2010-OLY-FRA": {
        round: 9,
        kickoff: "2026-12-03T20:10:00-04:00",
        home: "OLYMPIC",
        away: "FRANSISQUIÑOS",
        score: [4, 14],
        status: "finished",
        players: {
            "cristian-pereyra": { name: "Cristian Pereyra", team: "OLYMPIC", goals: 1 },
            "jorge-luis-penaloza": { name: "Jorge Luis Peñaloza", team: "OLYMPIC", goals: 2 },
            "richard-anturiano": { name: "Richard Anturiano", team: "OLYMPIC", goals: 1 },
            "josue-luna": { name: "Josué Luna", team: "FRANSISQUIÑOS", goals: 5 },
            "roamy-fernandez": { name: "Roamy Fernandez", team: "FRANSISQUIÑOS", goals: 2 },
            "ignacio-pasquido": { name: "Ignacio Pasquido", team: "FRANSISQUIÑOS", goals: 7 }
        },
        captainSigned: { "OLYMPIC": true, "FRANSISQUIÑOS": true },
        fines: {
            "OLYMPIC": {},
            "FRANSISQUIÑOS": {}
        }
    },
    "2026-12-03-2100-FCA-MAY": {
        round: 9,
        kickoff: "2026-12-03T21:00:00-04:00",
        home: "FC AMIGOS",
        away: "MAYA VIP",
        score: [8, 11],
        status: "finished",
        players: {
            "sebastian-jaime": { name: "Sebastian Jaime", team: "FC AMIGOS", goals: 3 },
            "kayke-mendez": { name: "Kayke Mendez", team: "FC AMIGOS", shirt: 36, goals: 1 },
            "jose-andrade": { name: "José Andrade", team: "FC AMIGOS", goals: 3, yellowCards: 1 },
            "rodrigo-melgarejo": { name: "Rodrigo Melgarejo", team: "FC AMIGOS", goals: 1 },
            "adrian-arteaga": { name: "Adrian Arteaga", team: "MAYA VIP", goals: 2 },
            "rafael-ponce": { name: "Rafael Ponce", team: "MAYA VIP", goals: 2 },
            "flores": { name: "Adil Flores", team: "MAYA VIP", goals: 2 },
            "juan-pablo-cruz": { name: "Juan Pablo Cruz", team: "MAYA VIP", goals: 2 },
            "wilson-jpurani": { name: "Wilson Jpurani", team: "MAYA VIP", goals: 3 }
        },
        captainSigned: { "FC AMIGOS": true, "MAYA VIP": true },
        fines: {
            "FC AMIGOS": { amarillas: 5 },
            "MAYA VIP": { cintillo: 10 }
        }
    },
    "2026-12-08-1920-PAR-MAY": {
        round: 10,
        kickoff: "2026-12-08T19:20:00-04:00",
        home: "PARADISÍACO FC",
        away: "MAYA VIP",
        score: [0, 2],
        status: "finished",
        players: {
            "carlos-mendo": { name: "Carlos Mendo", team: "PARADISÍACO FC", goals: 0, yellowCards: 1 },
            "jose-herrera": { name: "José Herrera", team: "PARADISÍACO FC", shirt: 77, goals: 0 },
            "adrian-arteaga": { name: "Adrian Arteaga", team: "MAYA VIP", goals: 1 },
            "juan-pablo-cruz": { name: "Juan Pablo Cruz", team: "MAYA VIP", goals: 1 }
        },
        captainSigned: { "PARADISÍACO FC": true, "MAYA VIP": true },
        fines: {
            "PARADISÍACO FC": { amarillas: 5, cintillo: 10 },
            "MAYA VIP": { cintillo: 10, balon: 15, ponchillos: 15 }
        }
    },
    "2026-12-08-2010-CAR-SUD": {
        round: 10,
        kickoff: "2026-12-08T20:10:00-04:00",
        home: "CARNICERIA FC",
        away: "SUDAMERICANOS",
        score: [8, 10],
        status: "finished",
        players: {
            "frank-bautista": { name: "Frank Bautista", team: "CARNICERIA FC", goals: 1, yellowCards: 1 },
            "ronaldo-aviles": { name: "Ronaldo Avilés", team: "CARNICERIA FC", goals: 2 },
            "erick-rojas": { name: "Erick Rojas", team: "CARNICERIA FC", goals: 5 },
            "cristian-vasquez": { name: "Cristian Vásquez", team: "CARNICERIA FC", shirt: 7, goals: 0, yellowCards: 1 },
            "daner-flores": { name: "Daner Flores", team: "SUDAMERICANOS", goals: 2 },
            "jose-manuel-kama": { name: "José Manuel Kama", team: "SUDAMERICANOS", goals: 3 },
            "miguel-angel-huanca": { name: "Miguel Ángel Huanca", team: "SUDAMERICANOS", goals: 2 },
            "emanuel-aguilar": { name: "Emanuel Aguilar", team: "SUDAMERICANOS", goals: 3 }
        },
        captainSigned: { "CARNICERIA FC": true, "SUDAMERICANOS": true },
        fines: {
            "CARNICERIA FC": { amarillas: 10, cintillo: 10 },
            "SUDAMERICANOS": {}
        }
    },
    "2026-12-08-2100-MAY-PIM": {
        round: 10,
        kickoff: "2026-12-08T21:00:00-04:00",
        home: "MAYA VIP",
        away: "PIMPON10",
        score: [12, 4],
        status: "finished",
        players: {
            "rafael-ponce": { name: "Rafael Ponce", team: "MAYA VIP", goals: 2 },
            "juan-pablo-cruz": { name: "Juan Pablo Cruz", team: "MAYA VIP", goals: 6 },
            "adrian-arteaga": { name: "Adrian Arteaga", team: "MAYA VIP", goals: 2 },
            "wilson-jpurani": { name: "Wilson Jpurani", team: "MAYA VIP", goals: 2 },
            "adalid-alanis": { name: "Adalid Alanis", team: "MAYA VIP", shirt: 23, goals: 0 },
            "jorge-salamanca": { name: "Jorge Salamanca", team: "PIMPON10", shirt: 24, goals: 1 },
            "ruben-vargas": { name: "Ruben Vargas", team: "PIMPON10", shirt: 7, goals: 1, yellowCards: 1 },
            "miguel-mamani": { name: "Miguel Mamani", team: "PIMPON10", shirt: 13, goals: 1 },
            "jeferson-huanca": { name: "Jeferson Huanca", team: "PIMPON10", shirt: 9, goals: 1 },
            "reynaldo-bustamante": { name: "Reynaldo Bustamante", team: "PIMPON10", shirt: 14, goals: 0 },
            "eddy-beltran": { name: "Eddy Beltrán", team: "PIMPON10", shirt: 6, goals: 0 },
            "luis-alberto-donaire": { name: "Luis Alberto Donaire", team: "PIMPON10", shirt: 4, goals: 0 },
            "rodrigo-candia": { name: "Rodrigo Candia", team: "PIMPON10", shirt: 5, goals: 0 },
            "jonas-tumiri": { name: "Jonas Tumiri", team: "PIMPON10", shirt: 10, goals: 0 },
            "miguel-fuentes": { name: "Miguel Fuentes", team: "PIMPON10", shirt: 8, goals: 0 }
        },
        captainSigned: { "MAYA VIP": true, "PIMPON10": true },
        fines: {
            "MAYA VIP": { cintillo: 10, balon: 15, ponchillos: 15 },
            "PIMPON10": { cintillo: 10, amarillas: 5 }
        }
    },
    "2026-12-10-1920-PIM-FRA": {
        round: 11,
        kickoff: "2026-12-10T19:20:00-04:00",
        home: "PIMPON10",
        away: "FRANSISQUIÑOS",
        score: [1, 7],
        status: "finished",
        players: {
            "abel-yucra": { name: "Abel Yucra", team: "PIMPON10", shirt: 7, goals: 1 },
            "juan-candia": { name: "Juan Candia", team: "PIMPON10", shirt: 10, goals: 0 },
            "josue-luna": { name: "Josué Luna", team: "FRANSISQUIÑOS", goals: 2 },
            "daniel-quiroga": { name: "Daniel Quiroga", team: "FRANSISQUIÑOS", goals: 1 },
            "ignacio-pasquido": { name: "Ignacio Pasquido", team: "FRANSISQUIÑOS", goals: 3 },
            "camilo-perez": { name: "Camilo Pérez", team: "FRANSISQUIÑOS", shirt: 5, goals: 1 }
        },
        captainSigned: { "PIMPON10": true, "FRANSISQUIÑOS": true },
        fines: {
            "PIMPON10": { cintillo: 10, balon: 15 },
            "FRANSISQUIÑOS": {}
        }
    },
    "2026-12-10-2010-GLS-MAY": {
        round: 11,
        kickoff: "2026-12-10T20:10:00-04:00",
        home: "TEAM GLS",
        away: "MAYA VIP",
        score: [3, 5],
        status: "finished",
        players: {
            "gonzalo-lozano": { name: "Gonzalo Lozano", team: "TEAM GLS", goals: 1 },
            "cristian-bautista": { name: "Cristian Bautista", team: "TEAM GLS", goals: 1 },
            "juan-ledezma": { name: "Juan Ledezma", team: "TEAM GLS", goals: 1 },
            "ariel-cruz": { name: "Ariel Cruz", team: "MAYA VIP", shirt: 5, goals: 3 },
            "juan-pablo-cruz": { name: "Juan Pablo Cruz", team: "MAYA VIP", goals: 1 },
            "wilson-jpurani": { name: "Wilson Jpurani", team: "MAYA VIP", goals: 1 },
            "kevin-medina": { name: "Kevin Medina", team: "MAYA VIP", shirt: null, goals: 0 }
        },
        captainSigned: { "TEAM GLS": true, "MAYA VIP": true },
        fines: {
            "TEAM GLS": {},
            "MAYA VIP": {}
        }
    },
    "2026-12-10-2110-FCA-PIM": {
        round: 11,
        kickoff: "2026-12-10T21:10:00-04:00",
        home: "FC AMIGOS",
        away: "PIMPON10",
        score: [10, 4],
        status: "finished",
        players: {
            "sebastian-jaime": { name: "Sebastian Jaime", team: "FC AMIGOS", goals: 3 },
            "hector-caballero": { name: "Héctor Caballero", team: "FC AMIGOS", shirt: 8, goals: 4 },
            "sergio-lopez": { name: "Sergio López", team: "FC AMIGOS", shirt: 6, goals: 1 },
            "jose-andrade": { name: "José Andrade", team: "FC AMIGOS", goals: 2 },
            "ruben-vargas": { name: "Ruben Vargas", team: "PIMPON10", shirt: 4, goals: 1 },
            "abel-yucra": { name: "Abel Yucra", team: "PIMPON10", shirt: 7, goals: 1 },
            "rodrigo-candia": { name: "Rodrigo Candia", team: "PIMPON10", shirt: 8, goals: 1 },
            "miguel-angel-cuenca": { name: "Miguel Ángel Cuenca", team: "PIMPON10", shirt: 3, goals: 1 }
        },
        captainSigned: { "FC AMIGOS": true, "PIMPON10": true },
        fines: {
            "FC AMIGOS": {},
            "PIMPON10": { cintillo: 10, balon: 15 }
        }
    },
    "2026-12-15-1920-PAR-GLS": {
        round: 12,
        kickoff: "2026-12-15T19:20:00-04:00",
        home: "PARADISÍACO FC",
        away: "TEAM GLS",
        score: [7, 2],
        status: "finished",
        players: {
            "oliver-colque": { name: "Oliver Colque", team: "PARADISÍACO FC", shirt: 17, goals: 2, yellowCards: 1 },
            "jose-herrera": { name: "José Herrera", team: "PARADISÍACO FC", shirt: 77, goals: 5 },
            "luis-pabon": { name: "Luis Pabón", team: "PARADISÍACO FC", shirt: 12, goals: 0 },
            "junior-rocha": { name: "Junior Rocha", team: "TEAM GLS", goals: 1 },
            "juan-ledezma": { name: "Juan Ledezma", team: "TEAM GLS", goals: 1 },
            "gonzalo-lozano": { name: "Gonzalo Lozano", team: "TEAM GLS", shirt: 33, goals: 0, yellowCards: 1 },
            "romario-torres": { name: "Romario Torres", team: "TEAM GLS", shirt: null, goals: 0 }
        },
        captainSigned: { "PARADISÍACO FC": true, "TEAM GLS": false },
        fines: {
            "PARADISÍACO FC": { amarillas: 5 },
            "TEAM GLS": { amarillas: 5, balon: 15, firma: 10 }
        }
    },
    "2026-12-15-2010-CAR-NEW": {
        round: 12,
        kickoff: "2026-12-15T20:10:00-04:00",
        home: "CARNICERIA FC",
        away: "NEWELLS",
        score: [6, 4],
        status: "finished",
        players: {
            "frank-bautista": { name: "Frank Bautista", team: "CARNICERIA FC", goals: 2 },
            "erick-rojas": { name: "Erick Rojas", team: "CARNICERIA FC", goals: 1, yellowCards: 1 },
            "ronaldo-aviles": { name: "Ronaldo Avilés", team: "CARNICERIA FC", goals: 2 },
            "paul-vidal": { name: "Paul Vidal", team: "CARNICERIA FC", shirt: null, goals: 1, yellowCards: 1 },
            "juan-carlos-rodriguez": { name: "Juan Carlos Rodríguez", team: "NEWELLS", shirt: 9, goals: 1, yellowCards: 1 },
            "andy-garcia": { name: "Andy García", team: "NEWELLS", shirt: 7, goals: 2 },
            "jose-miguel-garcia": { name: "José Miguel García", team: "NEWELLS", shirt: null, goals: 1 }, // Dorsal ilegible.
            "nelson-garcia": { name: "Nelson García", team: "NEWELLS", shirt: 4, goals: 0, yellowCards: 1 },
            "jair-garcia": { name: "Jair García", team: "NEWELLS", shirt: 13, goals: 0, yellowCards: 1 },
            "gabriel-rivas": { name: "Gabriel Rivas", team: "NEWELLS", shirt: 23, goals: 0 },
            "kevin-llusco": { name: "Kevin Llusco", team: "NEWELLS", shirt: 11, goals: 0 },
            "santiago-medrano": { name: "Santiago Medrano", team: "NEWELLS", shirt: 14, goals: 0 },
            "juan-medrano": { name: "Juan Medrano", team: "NEWELLS", shirt: 8, goals: 0 },
            "luis-daniel-jeronimo": { name: "Luis Daniel Jerónimo", team: "NEWELLS", shirt: 3, goals: 0 }
        },
        captainSigned: { "CARNICERIA FC": true, "NEWELLS": true },
        fines: {
            "CARNICERIA FC": { amarillas: 10, cintillo: 10 },
            "NEWELLS": { amarillas: 15 }
        }
    },
    "2026-12-15-2100-OLY-PIM": {
        round: 12,
        kickoff: "2026-12-15T21:00:00-04:00",
        home: "OLYMPIC",
        away: "PIMPON10",
        score: [6, 8],
        status: "finished",
        players: {
            "jorge-luis-penaloza": { name: "Jorge Luis Peñaloza", team: "OLYMPIC", goals: 3 },
            "cristian-pereyra": { name: "Cristian Pereyra", team: "OLYMPIC", goals: 1 },
            "richard-anturiano": { name: "Richard Anturiano", team: "OLYMPIC", goals: 1 },
            "aldo-penaloza": { name: "Aldo Peñaloza", team: "OLYMPIC", goals: 1 },
            "luis-alberto-donaire": { name: "Luis Alberto Donaire", team: "PIMPON10", goals: 5 },
            "eddy-beltran": { name: "Eddy Beltrán", team: "PIMPON10", goals: 1, yellowCards: 1 },
            "ruben-vargas": { name: "Ruben Vargas", team: "PIMPON10", goals: 1 },
            "jonas-tumiri": { name: "Jonas Tumiri", team: "PIMPON10", goals: 1 },
            "miguel-mamani": { name: "Miguel Mamani", team: "PIMPON10", goals: 0, yellowCards: 1 }
        },
        captainSigned: { "OLYMPIC": true, "PIMPON10": true },
        fines: {
            "OLYMPIC": {},
            "PIMPON10": { amarillas: 10 }
        }
    },
    "2026-12-16-1920-NEW-PIM": {
        round: 13,
        kickoff: "2026-12-16T19:20:00-04:00",
        home: "NEWELLS",
        away: "PIMPON10",
        score: [8, 3],
        status: "finished",
        players: {
            "nelson-garcia": { name: "Nelson García", team: "NEWELLS", goals: 2 },
            "jose-miguel-garcia": { name: "José Miguel García", team: "NEWELLS", goals: 3, yellowCards: 1 },
            "andy-garcia": { name: "Andy García", team: "NEWELLS", goals: 2 },
            "santiago-medrano": { name: "Santiago Medrano", team: "NEWELLS", goals: 1 },
            "luis-daniel-jeronimo": { name: "Luis Daniel Jerónimo", team: "NEWELLS", goals: 0 },
            "eddy-beltran": { name: "Eddy Beltrán", team: "PIMPON10", goals: 2, yellowCards: 1 },
            "abel-yucra": { name: "Abel Yucra", team: "PIMPON10", goals: 1 },
            "jeferson-huanca": { name: "Jeferson Huanca", team: "PIMPON10", goals: 0, yellowCards: 1 },
            "cristian-rocha": { name: "Cristian Rocha", team: "PIMPON10", shirt: 5, goals: 0 }
        },
        captainSigned: { "NEWELLS": false, "PIMPON10": false },
        fines: {
            "NEWELLS": { amarillas: 5, firma: 10 },
            "PIMPON10": { amarillas: 10, firma: 10 }
        }
    },
    "2026-12-16-2010-FRA-MAY": {
        round: 13,
        kickoff: "2026-12-16T20:10:00-04:00",
        home: "FRANSISQUIÑOS",
        away: "MAYA VIP",
        score: [9, 6],
        status: "finished",
        players: {
            "josue-luna": { name: "Josué Luna", team: "FRANSISQUIÑOS", goals: 3, yellowCards: 1 },
            "roamy-fernandez": { name: "Roamy Fernandez", team: "FRANSISQUIÑOS", goals: 2 },
            "marvel-luna": { name: "Marvel Luna", team: "FRANSISQUIÑOS", goals: 4, yellowCards: 1 },
            "kevin-medina": { name: "Kevin Medina", team: "MAYA VIP", goals: 1 },
            "rafael-ponce": { name: "Rafael Ponce", team: "MAYA VIP", goals: 3 },
            "diego-quintero": { name: "Diego Quintero", team: "MAYA VIP", goals: 1 },
            "brayan-cruz": { name: "Brayan Cruz", team: "MAYA VIP", goals: 1 }
        },
        captainSigned: { "FRANSISQUIÑOS": true, "MAYA VIP": true },
        fines: {
            "FRANSISQUIÑOS": { amarillas: 10 },
            "MAYA VIP": { cintillo: 10 }
        }
    },
    "2026-12-16-2100-SUD-NEW": {
        round: 13,
        kickoff: "2026-12-16T21:00:00-04:00",
        home: "SUDAMERICANOS",
        away: "NEWELLS",
        score: [5, 5],
        status: "finished",
        players: {
            "jairo-flores": { name: "Jairo Flores", team: "SUDAMERICANOS", goals: 2, yellowCards: 1 },
            "daner-flores": { name: "Daner Flores", team: "SUDAMERICANOS", goals: 2 },
            "miguel-angel-huanca": { name: "Miguel Ángel Huanca", team: "SUDAMERICANOS", goals: 1 },
            "jose-armando-angulo": { name: "José Armando Angulo", team: "SUDAMERICANOS", shirt: 5, goals: 0 },
            "andy-garcia": { name: "Andy García", team: "NEWELLS", goals: 1 },
            "jose-miguel-garcia": { name: "José Miguel García", team: "NEWELLS", goals: 2, yellowCards: 1 },
            "alex-ramos": { name: "Alex Ramos", team: "NEWELLS", shirt: 8, goals: 2 },
            "nelson-garcia": { name: "Nelson García", team: "NEWELLS", goals: 0, yellowCards: 1 }
        },
        captainSigned: { "SUDAMERICANOS": true, "NEWELLS": false },
        fines: {
            "SUDAMERICANOS": { amarillas: 5 },
            "NEWELLS": { amarillas: 10, firma: 10 }
        }
    },
    "2026-12-17-1920-SUD-MAY-WO": {
        round: 14,
        kickoff: "2026-12-17T19:20:00-04:00",
        home: "SUDAMERICANOS",
        away: "MAYA VIP",
        status: "walkover",
        walkoverTeam: "MAYA VIP",
        hasArmband: { "SUDAMERICANOS": true, "MAYA VIP": true },
        hasBall: { "SUDAMERICANOS": true, "MAYA VIP": true },
        captainSigned: { "SUDAMERICANOS": true, "MAYA VIP": true },
        fines: { "MAYA VIP": { walkover: 100 } },
        refereeFeeDue: { "MAYA VIP": 50 }
    },
    "2026-12-17-2010-FCA-NEW": {
        round: 14,
        kickoff: "2026-12-17T20:10:00-04:00",
        home: "FC AMIGOS",
        away: "NEWELLS",
        score: [5, 3],
        status: "finished",
        players: {
            "rodrigo-melgarejo": { name: "Rodrigo Melgarejo", team: "FC AMIGOS", goals: 1, yellowCards: 1 },
            "kayke-mendez": { name: "Kayke Méndez", team: "FC AMIGOS", goals: 2 },
            "sebastian-jaime": { name: "Sebastián Jaime", team: "FC AMIGOS", goals: 0, yellowCards: 1 },
            "jose-andrade": { name: "José Andrade", team: "FC AMIGOS", goals: 0, redCards: 1 },
            "jorge-calancho": { name: "Jorge Calancha", team: "FC AMIGOS", goals: 1 },
            "belmer-mendoza": { name: "Belmer Mendoza", team: "FC AMIGOS", goals: 1 },
            "rodrigo-pahuasi": { name: "Rodrigo Pahuasi", team: "FC AMIGOS", goals: 0 },
            "jair-garcia": { name: "Jair García", team: "NEWELLS", goals: 1, yellowCards: 1 },
            "jose-miguel-garcia": { name: "José Miguel García", team: "NEWELLS", goals: 0, yellowCards: 1, redCards: 1 },
            "juan-carlos-rodriguez": { name: "Juan Carlos Rodríguez", team: "NEWELLS", goals: 1 },
            "andy-garcia": { name: "Andy García", team: "NEWELLS", goals: 1 },
            "nelson-garcia": { name: "Nelson García", team: "NEWELLS", goals: 0 },
            "luis-daniel-jeronimo": { name: "Luis Daniel Jerónimo", team: "NEWELLS", shirt: null, goals: 0 },
            "gabriel-rivas": { name: "Gabriel Rivas", team: "NEWELLS", goals: 0 }
        },
        hasArmband: { "FC AMIGOS": true, "NEWELLS": false },
        hasBall: { "FC AMIGOS": true, "NEWELLS": true },
        captainSigned: { "FC AMIGOS": true, "NEWELLS": true },
        fines: {
            "FC AMIGOS": { amarillas: 10, rojas: 20 },
            // La planilla cobra el balón aunque registra que NEWELLS lo llevó.
            "NEWELLS": { amarillas: 10, rojas: 20, cintillo: 10, balon: 15 }
        }
    },
    "2026-12-17-2100-PIM-CAR": {
        round: 14,
        kickoff: "2026-12-17T21:00:00-04:00",
        home: "PIMPON10",
        away: "CARNICERIA FC",
        score: [10, 13],
        status: "finished",
        players: {
            "eddy-beltran": { name: "Eddy Beltrán", team: "PIMPON10", goals: 4 },
            "ruben-vargas": { name: "Rubén Vargas", team: "PIMPON10", shirt: null, goals: 4 },
            "cristian-rocha": { name: "Cristian Rocha", team: "PIMPON10", goals: 2 },
            "luis-alberto-donaire": { name: "Luis Alberto Donaire", team: "PIMPON10", goals: 0 },
            "miguel-fuentes": { name: "Miguel Fuentes", team: "PIMPON10", goals: 0 },
            "jeferson-huanca": { name: "Jeferson Huanca", team: "PIMPON10", goals: 0 },
            "jonas-tumiri": { name: "Jonas Tumiri", team: "PIMPON10", goals: 0 },
            "miguel-mamani": { name: "Miguel Mamani", team: "PIMPON10", goals: 0 },
            "ronaldo-aviles": { name: "Ronaldo Avilés", team: "CARNICERIA FC", shirt: null, goals: 3 },
            "erick-rojas": { name: "Erick Rojas", team: "CARNICERIA FC", goals: 5, yellowCards: 1 },
            "frank-bautista": { name: "Frank Bautista", team: "CARNICERIA FC", goals: 4 },
            "randy-rocha": { name: "Randy Rocha", team: "CARNICERIA FC", goals: 1 },
            "jerson-vargas": { name: "Jerson Vargas", team: "CARNICERIA FC", goals: 0 },
            "paul-ortiz": { name: "Paul Ortiz", team: "CARNICERIA FC", goals: 0 },
            "nicolas-rodriguez": { name: "Nicolás Rodríguez", team: "CARNICERIA FC", goals: 0 }
        },
        hasArmband: { "PIMPON10": false, "CARNICERIA FC": true },
        hasBall: { "PIMPON10": true, "CARNICERIA FC": true },
        captainSigned: { "PIMPON10": true, "CARNICERIA FC": false },
        fines: {
            "PIMPON10": { cintillo: 10 },
            "CARNICERIA FC": { amarillas: 5, firma: 10 }
        }
    }
});

const reportedMatches = Object.values(matches)
    .filter(match => match.status === "finished" || match.status === "walkover")
    .sort((first, second) =>
        matchDate(first).localeCompare(matchDate(second)) ||
        (first.kickoff ?? "z").localeCompare(second.kickoff ?? "z")
    );

const finishedMatches = reportedMatches.filter(match => match.status === "finished");

function matchDate(match) {
    return match.date ?? match.kickoff.slice(0, 10);
}

const standings = new Map(roster.map(name => [name, {
    name,
    played: 0,
    wins: 0,
    draws: 0,
    losses: 0,
    gf: 0,
    ga: 0,
    gd: 0,
    points: 0,
    next: "-",
    form: []
}]));

function recordOutcome(team, outcome) {
    team.played++;
    team.form.push(outcome);

    if (outcome === "W") {
        team.wins++;
        team.points += 3;
    } else if (outcome === "D") {
        team.draws++;
        team.points++;
    } else {
        team.losses++;
    }
}

function recordGoals(team, goalsFor, goalsAgainst) {
    team.gf += goalsFor;
    team.ga += goalsAgainst;
    team.gd = team.gf - team.ga;
}

for (const { home, away, score, walkoverTeam, status } of reportedMatches) {
    const homeTeam = standings.get(home);
    const awayTeam = standings.get(away);

    if (status === "walkover") {
        const homeLost = walkoverTeam === home;
        recordOutcome(homeTeam, homeLost ? "L" : "W");
        recordOutcome(awayTeam, homeLost ? "W" : "L");
        continue;
    }

    const [homeGoals, awayGoals] = score;
    recordGoals(homeTeam, homeGoals, awayGoals);
    recordGoals(awayTeam, awayGoals, homeGoals);
    recordOutcome(homeTeam, homeGoals > awayGoals ? "W" : homeGoals === awayGoals ? "D" : "L");
    recordOutcome(awayTeam, awayGoals > homeGoals ? "W" : homeGoals === awayGoals ? "D" : "L");
}

const teams = [...standings.values()].sort((first, second) =>
    second.points - first.points || second.gd - first.gd || second.gf - first.gf
);

function getPlayerTotals() {
    const totals = new Map();

    for (const match of finishedMatches) {
        for (const [id, player] of Object.entries(match.players ?? {})) {
            const total = totals.get(id) ?? { name: player.name, goals: 0, yellowCards: 0, redCards: 0 };
            total.goals += player.goals ?? 0;
            total.yellowCards += player.yellowCards ?? 0;
            total.redCards += player.redCards ?? 0;
            totals.set(id, total);
        }
    }

    return totals;
}

function renderResults() {
    const results = document.getElementById("results");
    const rounds = new Map();

    for (const match of reportedMatches) {
        if (!rounds.has(match.round)) {
            rounds.set(match.round, []);
        }
        rounds.get(match.round).push(match);
    }

    const dateLabel = date => date.split("-").reverse().join("/");

    results.innerHTML = `
        <h2 class="results-phase">Ronda de ida</h2>
        ${Array.from(rounds, ([round, games]) => {
            const dates = [...new Set(games.map(matchDate))];
            const dateRange = dates.length === 1
                ? dateLabel(dates[0])
                : dateLabel(dates[0]) + " – " + dateLabel(dates[dates.length - 1]);

            return `
                <section class="results-round">
                    <header class="round-heading">
                        <h3>Fecha ${round}</h3>
                        <p>${dateRange}</p>
                    </header>
                    <ul class="round-matches">
                        ${games.map(({ kickoff, home, away, score, walkoverTeam }) => `
                            <li class="result-match">
                                <div class="result-team result-home">
                                    <span>${home}</span>
                                    ${renderTeamLogo(home)}
                                </div>
                                <div class="result-score">
                                    ${walkoverTeam
                                        ? `<abbr title="Walkover de ${walkoverTeam}" aria-label="Walkover de ${walkoverTeam}">WO</abbr>`
                                        : `<strong>${score.join("–")}</strong>`}
                                    ${kickoff ? `<time datetime="${kickoff}">${kickoff.slice(11, 16)}</time>` : ""}
                                </div>
                                <div class="result-team result-away">
                                    ${renderTeamLogo(away)}
                                    <span>${away}</span>
                                </div>
                            </li>
                        `).join("")}
                    </ul>
                </section>
            `;
        }).join("")}
    `;
}


// =====================================
// 2. REFERENCIAS HTML
// =====================================

const tableHead = document.getElementById("tableHead");

const tableBody = document.getElementById("tableBody");

const standingsTable = document.getElementById("standingsTable");

const tabs = document.querySelectorAll(".tab");


// =====================================
// 3. COLUMNAS DE CADA VISTA
// =====================================

const columns = {

    short: [
        "Pos.",
        "Equipo",
        "PJ",
        "V",
        "DG",
        "Pts."
    ],

    full: [
        "Pos.",
        "Equipo",
        "PJ",
        "V",
        "E",
        "D",
        "GF",
        "GC",
        "DG",
        "Pts.",
        "Próx."
    ],

    form: [
        "Pos.",
        "Equipo",
        "Racha"
    ]

};

const formLabels = { W: "V", D: "E", L: "D" };


// =====================================
// 4. GENERAR ENCABEZADO
// =====================================

function renderHeader(mode) {

    tableHead.innerHTML = `
        <tr>
            ${columns[mode].map(column => `
                <th>${column}</th>
            `).join("")}
        </tr>
    `;

}


// =====================================
// 5. OBTENER INICIALES
// =====================================

function getInitials(name) {

    return name
        .split(" ")
        .map(word => word[0])
        .slice(0, 2)
        .join("");

}


// =====================================
// 6. GENERAR CELDA DEL EQUIPO
// =====================================

function renderTeamLogo(name) {
    const crest = teamCrests[name];
    return crest
        ? `<img class="team-logo team-crest" src="${crest}" alt="" decoding="async">`
        : `<div class="team-logo">${getInitials(name)}</div>`;
}

function renderTeamCell(team) {

    return `
        <div class="team-cell">

            ${renderTeamLogo(team.name)}

            <span class="team-name">
                ${team.name}
            </span>

        </div>
    `;

}


// =====================================
// 7. GENERAR TABLA DE EQUIPOS
// =====================================

function renderTeams(mode) {
    const mostPlayed = Math.max(0, ...teams.map(team => team.played));

    tableBody.innerHTML = "";

    teams.forEach((team, index) => {

        const position = index + 1;

        const formattedPosition = String(position).padStart(2, "0");

        const teamCell = renderTeamCell(team);

        let cells = "";


        // =================================
        // SHORT
        // =================================

        if (mode === "short") {

            cells = `

                <td>${formattedPosition}</td>

                <td>${teamCell}</td>

                <td>${team.played}</td>

                <td>${team.wins}</td>

                <td>${team.gd}</td>

                <td>
                    <strong>${team.points}</strong>
                </td>

            `;

        }


        // =================================
        // FULL
        // =================================

        else if (mode === "full") {

            cells = `

                <td>${formattedPosition}</td>

                <td>${teamCell}</td>

                <td>${team.played}</td>

                <td>${team.wins}</td>

                <td>${team.draws}</td>

                <td>${team.losses}</td>

                <td>${team.gf}</td>

                <td>${team.ga}</td>

                <td>${team.gd}</td>

                <td>
                    <strong>${team.points}</strong>
                </td>

                <td>${team.next}</td>

            `;

        }


        // =================================
        // FORM
        // =================================

        else if (mode === "form") {

            const missingMatches = mostPlayed - team.played;
            const formHTML = team.form.map(result => `
                <span class="form-badge form-${result}">${formLabels[result]}</span>
            `).join("") + `
                <span class="form-badge form-empty" aria-label="Partido por igualar">-</span>
            `.repeat(missingMatches);

            cells = `

                <td>${formattedPosition}</td>

                <td>${teamCell}</td>

                <td>

                    <div class="form-results">
                        ${formHTML}
                    </div>

                </td>

            `;

        }


        // Crear fila

        const row = document.createElement("tr");

        row.innerHTML = cells;

        tableBody.appendChild(row);

    });

}


// =====================================
// 8. CAMBIAR ENTRE SHORT, FULL Y FORM
// =====================================

function changeTab(mode) {

    if (!columns[mode]) {
        return;
    }

    // Actualizar pestaña seleccionada

    tabs.forEach(tab => {

        const isActive = tab.dataset.tab === mode;

        tab.classList.toggle("active", isActive);

    });


    // Actualizar modo de la tabla

    standingsTable.dataset.mode = mode;


    // Actualizar encabezados y filas

    renderHeader(mode);

    renderTeams(mode);

}


// =====================================
// 9. EVENTOS DE LAS PESTAÑAS
// =====================================

tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        const selectedMode = tab.dataset.tab;

        changeTab(selectedMode);

    });

});


// =====================================
// 10. MENÚ LATERAL
// =====================================

const menuButton = document.getElementById("menuButton");

const sidebar = document.getElementById("sidebar");

const overlay = document.getElementById("overlay");


function toggleMenu() {

    const isOpen = sidebar.classList.toggle("open");

    overlay.classList.toggle("show", isOpen);

    menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

}


// Abrir menú

menuButton.addEventListener("click", toggleMenu);


// Cerrar menú al tocar fuera

overlay.addEventListener("click", toggleMenu);
const viewLinks = sidebar.querySelectorAll('a[href="#standings"], a[href="#results"]');
const standingsView = document.getElementById("standings");
const resultsView = document.getElementById("results");
const viewTitle = document.getElementById("viewTitle");

function showView() {
    const showingResults = window.location.hash === "#results";
    standingsView.hidden = showingResults;
    resultsView.hidden = !showingResults;
    viewTitle.textContent = showingResults ? "Resultados" : "Tabla";

    for (const link of viewLinks) {
        const selected = link.hash === (showingResults ? "#results" : "#standings");
        link.classList.toggle("active", selected);
        if (selected) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    }
}

for (const link of viewLinks) {
    link.addEventListener("click", () => {
        if (sidebar.classList.contains("open")) {
            toggleMenu();
        }
    });
}

window.addEventListener("hashchange", showView);


// =====================================
// 11. INICIALIZAR SISTEMA
// =====================================

changeTab("short");
renderResults();
showView();
