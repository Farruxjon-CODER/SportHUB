/* ===========================
           LIGALAR / SPORTLAR KONFIGI
           - ranglar body class orqali (theme-*)
           - logo URL va hero matnlar
        =========================== */
const LEAGUES = {
    laliga: {
        theme: 'theme-laliga',
        title: 'La Liga — One League. One Passion.',
        sub: 'News, transfers, matches and standings.',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmLoyi1tfClmzsAw-n8thxmROR6bHbxp1V5A&s', // 👉 La Liga logosi URL (SVG/PNG) ni shu yerga qo‘y
        kpis: { teams: 20, round: 'Matchweek 1' },
        demo: {
            news: [
                { type: 'news',      title: 'Today match : Barcelona vs Mallorka', date: '2025-08-16', date: '10:30PM' },
                { type: 'transfers', title: 'Real Madrid sign Franko Mastantuno',  date: '2025-08-15' },
                { type: 'news',      title: 'Atleti prepare for derby',            date: '2025-09-29' }
            ],
            rounds: ['1', '2', '3', '4'],
            matches: [
                { time: '10:00 PM', home: 'Girona',    away: 'Rayo Vallecano', score: '1:3', venue: 'Estadi Montilivi',       status: 'finished', round: '1' },
                { time: '12:30 AM', home: 'Villareal', away: 'Real Oviedo',    score: '2:0', venue: 'Estadio de la Ceramica', status: 'finished', round: '1' },
                { time: '10:30 PM', home: 'Mallorca',  away: 'Barcelona',      score: '-:-', venue: 'Estadi de Son Moix',     status: 'upcoming', round: '1' }
            ],
            standings: [
                { team: 'Barcelona',      mp: 1, w: 1, d: 0, l: 0, ga:'3:0', pts: 3, form: 'W' },
                { team: 'Rayo Vallecano', mp: 1, w: 1, d: 0, l: 0, ga:'3:1', pts: 3, form: 'W' },
                { team: 'Villareal',      mp: 1, w: 1, d: 0, l: 0, ga:'2:0', pts: 3, form: 'W' },
                { team: 'Alaves',         mp: 1, w: 1, d: 0, l: 0, ga:'2:1', pts: 3, form: 'W' },
                { team: 'Real Sociedad',  mp: 1, w: 1, d: 0, l: 0, ga:'1:1', pts: 1, form: 'D' },
                { team: 'Valencia',       mp: 1, w: 1, d: 0, l: 0, ga:'1:1', pts: 1, form: 'D' },
                { team: 'Athletic Club',  mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Atl.Madrid',     mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Osasuna',        mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Elche',          mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Espanyol',       mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Getafe',         mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Celta',          mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Real Betis',     mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Real Madrid',    mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Sevilla',        mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Levante',        mp: 1, w: 0, d: 0, l: 1, ga:'1:2', pts:0, form: 'D' },
                { team: 'Girona',         mp: 1, w: 0, d: 0, l: 1, ga:'1:3', pts:0, form: 'D' },
                { team: 'Real Oviedo',    mp: 1, w: 0, d: 0, l: 1, ga:'0:2', pts:0, form: 'D' },
                { team: 'Mallorka',       mp: 1, w: 0, d: 0, l: 1, ga:'0:3', pts:0, form: 'D' },
            ],
            trends: ['Vini Jr', 'Pedri', 'Griezmann', 'La Liga schedule', 'El Clásico']
        }
    },

    seriea: {
        theme: 'theme-seriea',
        title: 'Serie A — Calcio is back!',
        sub: 'News, transfers va matchweeks.',
        logo: 'data:image/png;base64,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', // 👉 Serie A logosi URL
        kpis: { teams: 20, round: 'Matchday 1' },
        demo: {
            news: [
                { type: 'news',      title: 'Inter start strong at San Siro', date: '2025-08-11' },
                { type: 'transfers', title: 'Juve complete midfield signing', date: '2025-08-10' },
            ],
            rounds: ['1', '2', '3'],
            matches: [
                { time: '23.08.25; 9:30 PM',  home: 'Sassuolo', away: 'Napoli',    score: '-:-', venue: 'Mapei Stadium',               status: 'upcoming', round: '1' },
                { time: '23.08.25; 9:30 PM',  home: 'Genoa',    away: 'Lecce',     score: '-:-', venue: 'Luigi Ferraris',              status: 'upcoming', round: '1' },
                { time: '23.08.25; 11:45 PM', home: 'Milan',    away: 'Cremonese', score: '-:-', venue: 'San Siro',                    status: 'upcoming', round: '1' },
                { time: '23.08.25; 11:45 PM', home: 'Roma',     away: 'Bologna',   score: '-:-', venue: 'Satdio Olimpico',             status: 'upcoming', round: '1' },
                { time: '24.08.25; 9:30 PM',  home: 'Como',     away: 'Lazio',     score: '-:-', venue: 'Stadio Guiseppe Sinigaglia',  status: 'upcoming', round: '1' },

            ],
            standings: [
                { team: 'Milan',      mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Fiorentina', mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Roma',       mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Atalanta',   mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Bologna',    mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Cagliari',   mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Como',       mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Genoa',      mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Verona',     mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Inter',      mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Juventus',   mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Lazio',      mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Parma',      mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Pisa',       mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Sassuolo',   mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Napoli',     mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Torino',     mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Udinese',    mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Cremonese',  mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Lecce',      mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
            ],
            trends: ['Lautaro', 'Chiesa', 'Serie A fixtures']
        }
    },

    ucl: {
        theme: 'theme-ucl',
        title: 'UEFA Champions League — The Big Nights.',
        sub: 'Group stage & knockout drama.',
        logo: 'data:image/png;base64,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', // 👉 UCL logosi URL
        kpis: { teams: 32, round: 'Group A' },
        demo: {
            news: [
                { type: 'news',      title: 'Group stage draw reactions', date: '2025-08-05' },
                { type: 'transfers', title: 'Top striker to UCL club',    date: '2025-08-02' }
            ],
            rounds: ['Group A', 'Group B', 'Group C'],
            matches: [
                { time: '', home: '', away: '', score: '-:-', venue: '', status: '', round: 'Group A' },
                { time: '', home: '', away: '', score: '-:-', venue: '  ', status: '', round: 'Group B' }
            ],
            standings: [
                { team: '', mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: '', mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: '', mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: '', mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: '', mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: '', mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: '', mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: '', mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: '', mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: '', mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: '', mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: '', mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: '', mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: '', mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
            ],
            trends: ['UCL draw', 'Group stage', 'Champions League tickets']
        }
    },

    bundes: {
        theme: 'theme-bundes',
        title: 'Bundesliga — Fussball pur.',
        sub: 'News, Spiele, Tabelle.',
        logo: 'data:image/png;base64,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', // 👉 Bundesliga logosi URL
        kpis: { teams: 18, round: 'Spieltag 1' },
        demo: {
            news: [{ type: 'news', title: 'Leverkusen extend unbeaten run', date: '2025-08-10' }],
            rounds: ['1', '2','3',],
            matches: [
                { time: '22.08.25; 11:30 PM', home: 'Bayern', away: 'Leipzig', score: '-:-', venue: 'Allianz', status: 'upcoming', round: '1' },
                { time: '23.08.25; 6:30 PM', home: 'Leverkusen', away: 'Hoffenheim', score: '-:-', venue: 'BayArena', status: 'upcoming', round: '1' },
                { time: '23.08.25; 6:30 PM', home: 'Union Berlin', away: 'Stuttgart', score: '-:-', venue: 'An der alten Forsterei', status: 'upcoming', round: '1' },
            
            ],
            standings: [
                { team: 'Koln',          mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Heidenheim',    mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Leverkusen',    mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Bayern',        mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Dortmund',      mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'M`gladbach',    mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Frankfurt',     mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Augsburg',      mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'St.Pauli',      mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Mainz 05',      mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'HSV',           mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Leipzig',       mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Freiburg',      mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Hoffenheim',    mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Union Berlin',  mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Stuttgart',     mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Wolfsburg',     mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },
                { team: 'Bremen',        mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: '-' },

            ],


            trends: ['Bundesliga highlights', 'Wirtz']
        }
    },

    ligue1: {
        theme: 'theme-ligue1',
        title: 'Ligue 1 — Hexagoal vibes.',
        sub: 'Actus, matchs et classement.',
        logo: 'data:image/png;base64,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', // 👉 Ligue 1 logosi URL
        kpis: { teams: 18, round: 'Matchweek 1' },
        demo: {
            news: [
                { type: 'news',      title: 'PSG secure late winner',      date: '2025-08-09' },
                { type: 'news',      title: 'Ligue 1 fixtures released',   date: '2025-08-15' },
                { type: 'transfers', title: 'PSG sign new midfielder',     date: '2025-08-18' },
                { type: 'transfers', title: 'Marseille sign new defender', date: '2025-08-19' },
                { type: 'transfers', title: 'Lille sign new striker',      date: '2025-08-20' }

            ],
            rounds: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '32', '33', '34'],
            matches: [
                { time: '16.08.25; 10:00 PM', home: 'As Monaco',  away: 'Le havre',   score: '3:1', venue: 'Stade Louis II',            status: 'finished', round: '1' },
                { time: '12:05 AM',           home: 'Nice',       away: 'Toulouse',   score: '0:1', venue: 'Allianz Riviera',           status: 'finished', round: '1' },
                { time: '6:00 PM',            home: 'Brest',      away: 'Lille',      score: '-:-', venue: 'Stade Francis-Le Ble',      status: 'upcoming', round: '1' },
                { time: '8:15 PM',            home: 'Metz',       away: 'Strasbourg', score: '-:-', venue: 'Stade Saint Symphorien',    status: 'upcoming', round: '1' },
                { time: '8:15 PM',            home: 'Auxerre',    away: 'Lorient',    score: '-:-', venue: 'Stade de I`Abbe-deschamps', status: 'upcoming', round: '1' },
            ],
            standings: [
                { team: 'As Monaco',  mp: 1, w: 1, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Lyon',       mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Rennes',     mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' }, ,
                { team: 'Toulouse',   mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Auxerre',    mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' }, ,
                { team: 'Angers',     mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Lorient',    mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Metz',       mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Nantes',     mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Lille',      mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Paris ',     mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'PSG',        mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Brest',      mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Strasbourg', mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Nice',       mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Marseille',  mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Lens',       mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Le Havre',   mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' }
            ],
            trends: ['PSG', 'Ligue 1 schedule']
        }
    },

    epl: {
        theme: 'theme-apl',
        title: 'Premier League — It means more.',
        sub: 'Fixtures, transfers, table.',
        logo: 'data:image/png;base64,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', // 👉 APL logosi URL
        kpis: { teams: 20, round: 'Matchweek 1' },
        demo: {
            news: [
                { type: 'transfers', title: 'Arsenal complete record signing',                        date: '2025-08-13' },
                { type: 'news',      title: 'Liverpool secure late winner',                           date: '2025-08-16' },
                { type: 'news',      title: 'Tottenham start season with a win',                      date: '2025-08-16' },
                { type: 'news',      title: 'Manchester United held to a draw',                       date: '2025-08-17' },
                { type: 'news',      title: 'Manchester City thrash Wolves',                          date: '2025-08-16' },
                { type: 'news',      title: 'Brighton and Fulham share points',                       date: '2025-08-16' },
                { type: 'news',      title: 'Aston Villa and Newcastle play out a stalemate',         date: '2025-08-16' },
                { type: 'news',      title: 'Chelsea and Crystal Palace clash in London derby',       date: '2025-08-17' },
                { type: 'news',      title: 'Leeds vs Everton postponed due to weather conditions',   date: '2025-08-19' },


            ],
            rounds: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '32', '33', '34', '35', '36', '37', '38'],
            matches: [
                { time: '16.08.25; 9:30 PM',  home: 'Wolves',         away: 'Man.City',    score: '0:4', venue: 'Molineux Stadium',         status: 'finished', round: '1' },
                { time: '16.08.25; 12:00 AM', home: 'Liverpool',      away: 'Bournemouth', score: '4:2', venue: 'Anfield',                  status: 'finished', round: '1' },
                { time: '16.08.25; 7:00 PM',  home: 'Brighton',       away: 'Fulham',      score: '1:1', venue: 'American Express Stadium', status: 'finished', round: '1' },
                { time: '16.08.25; 4:30 PM',  home: 'Aston Villa',    away: 'Newcastle',   score: '0:0', venue: 'Villa Park',               status: 'finished', round: '1' },
                { time: '19.08.25; 12:00 AM', home: 'Leeds',          away: 'Everton',     score: '-:-', venue: 'Elland Road',              status: 'upcoming', round: '1' },
                { time: '17.08.25; 6:00 PM',  home: 'Crystal Palace', away: 'Chelsea',     score: '-:-', venue: 'Stadium of Light',         status: 'upcoming', round: '1' },
                { time: '17.08.25; 8:30 PM',  home: 'Arsenal',        away: 'Man Utd',     score: '-:-', venue: 'Emirates Stadium',         status: 'upcoming', round: '1' },
            ],
        
                
            standings: [
                { team: 'Man City',       mp: 1, w: 1, d: 0, l: 0, ga: '4:0', pts: 3, form: 'W' },
                { team: 'Sunderland',     mp: 1, w: 1, d: 0, l: 0, ga: '3:0', pts: 3, form: 'W' },
                { team: 'Totthenham',     mp: 1, w: 1, d: 0, l: 0, ga: '3:0', pts: 3, form: 'W' },
                { team: 'Liverpool',      mp: 1, w: 1, d: 0, l: 0, ga: '4:2', pts: 3, form: 'W' },
                { team: 'Brighton',       mp: 1, w: 0, d: 1, l: 0, ga: '1:1', pts: 1, form: 'D' },
                { team: 'Fulham',         mp: 1, w: 0, d: 1, l: 0, ga: '1:1', pts: 1, form: 'D' },
                { team: 'Aston Villa',    mp: 1, w: 0, d: 1, l: 0, ga: '0:0', pts: 1, form: 'D' },
                { team: 'Newcastle',      mp: 1, w: 0, d: 1, l: 0, ga: '0:0', pts: 1, form: 'D' },
                { team: 'Arsenal',        mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Brentford',      mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Chelsea',        mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Crystal Palace', mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Everton',        mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Leeds',          mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Man Utd',        mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'N.Forest',       mp: 0, w: 0, d: 0, l: 0, ga: 0, pts: 0, form: '-' },
                { team: 'Bournemouth',    mp: 1, w: 0, d: 0, l: 1, ga: '2:4', pts: 0, form: 'L' },
                { team: 'Burnley',        mp: 1, w: 0, d: 0, l: 1, ga: '0:3', pts: 0, form: 'L' },
                { team: 'West Ham',       mp: 1, w: 0, d: 0, l: 1, ga: '0:3', pts: 0, form: 'L' },
                { team: 'Wolves',         mp: 1, w: 0, d: 0, l: 1, ga: "0:4", pts: 0, form: 'L' },
            ],
            trends: ['Premier League table', 'Haaland', 'Wirtz', 'Arsenal transfers', 'Tottenham transfers', 'Chelsea transfers']
        }
    },

    pfl: {
        theme: 'theme-pfl',
        title: 'PFL — Super League & Pro League Competitions',
        sub: 'News, transfers, matches and standings.',
        logo: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAk1BMVEX///8BEisAAAAAABgAABwAACAAAA8AAB6lp6sAACN0d38ACCbKy84AACHs7e6DhYwAABYAABM0OkoAAAhbX2p6fYUAAA2cn6SPkpjr7O1laXIABybe3+EAAAbDxchUWGO0tropMEHV1tj19vaVl51DSFW7vMBQU16srrIRHDIzOUg9Q1G+wMNucXoZIjZITVogKDsBRqI7AAAPT0lEQVR4nO1dZ4OqOtfV0I0KDIIi2MA2ltH//+ve7HTROW3ujPi8WR/OHaWYRXZ2D7fTMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMPgu1GVV9ftVWT97IN+BcpkeMzTLMjfLZggd03357CH9l+inAYqcoqtQOBHy0v6zB/bfoF4Hidd9BCdzJq8vsMMUWZjywVYURZYXYJ2kjXrDZw/xa5ggMX14s18u9+Nw+o5cW2PpoMmzB/kF9ANLUQlWYzZddX+yEhMLsIqXXY8pupFIbKNpzg/l4/ckkAdQ+tRx/iuGHyh23cgONJIDFMrj/QuS2jU6vKDGmb+F+1N/vlwvUKzZiWiluFRviRThIP/FvVqP7SFR4hoEmvJcRo6Q1Oy1PYA5VhaxKHSJHCWS4kvPYqczlQLZHRz1Az4SFIMXXIs61khSdMf6gUqI8GDzrLH9G+aT6fFwOY8r8YWvKKKb2co9TtFd//ww/xXlmTguQYGDgZXYwvecxIKhHd6cPRTmH73MUkyR01WwEZ+bjTSNye35JZ/e4EXkNO9qvhpFzAz6UMppvLy9ZM6PoJfw38pbX41NjkXlb2KLz4vGRSF7KMXxwQ3bhlwjiOWfOAY7X8tJRE3L8MFORS9g97uCVeCi1VtXrMjiAw6GwvDH28ZlfUbeCx/csl0YCQ5oQddUfp6xzxbED7mYROfcvPDInNfgx0f8lzhxCjiSOsPnFKkA7oQ6jZtXbuPXEFOeo8BYc6/PTFCDEfn7lHGG2Z3WRI/Ft2UYR3z8uukW+oXacyHEzl3Qe6HTa42b37cLnCA63Xx7HnTl4KXBcJvXhnSq7XZnbfaxkkcNfIlRIyh1TbxvXMy4t5zhG9OHqJEgLHnklMEHoWvwe+NiZkks/4fG+k/g83NnCcS8UTM/F7ombnDZ0Mfjzn9qtP8C33qs8MUcstBBOjq3U8310Z2z0yqMqADiVfN7vg45Q5+ro25x1U9iy7DljimTP+sujp0Ouvr8yMjD0YIlLslU/zR1UGvAB5k0hVT62zwq3GeS4oew+zl3Zy34gH9uzH+Huas0po41n7Rgx784aNnuN7/K837IA5IEpq9sbajPFthd6CenULorucrYdAsrQyjjng7LRU1aGwd/YrJHA6E7pfjONYoa8IAu1Cxq60JMqdsVLW+/3c/EbGlqcv+IokgEWK31a3qUYSNoqCSXmW7LT6hoErSu1D4SEb73yluCaXCvSoeuXHCHm5PzQ3aTzpFVqRXuOr0fG/Pfgc3hjSKsVabmztNZfiCRCg4iWVlcEKUzmP7UkP8SbB3euF0f0i5EDxIwVfiGAMF0Ly5agGW5T3G0BEyX6gwPQo12iztXjqPOtTkvr9RstHYdMnuoSelCRLt/mK8Xdr+1upT5NErThK4iqLIv1dZfr/1lv9n6VYZIPJDWxojMVZHWoq9sXsTFrvY3KIktgshNELou0vV+XlXV3O9hpGqo8enT33gyqEctLb4accBtfYgivW2hiwOHUM2yzLUc3XTMWptRXATaIpqo8oxFBfLk2t0/A3omiV9iDKREGkqrh9Ii6eSxL9oA5FuL9tbYWBmQhngqkueV3XD2OS0Fa3TE7VWlBO+wmpjzIquhrOrp/9EMuqN89igd3h5Qm89iH1VHA3+6/BOCmLimkPC4K2m0CNRe0BC4EpmKiIa9byqSGFix68aWFzT5xd0+fRKt9WgoaLoX/LalWIa0WjYXixBn9nm8nc+3fnhJUCxpYi8JwMzDk0DVb37kqaBWPvJl6pS7JxfOxLrqMWK5DC8ummXJDH2whugx8YLw9eGdWwOoc8IYx5wh9cNFh0L2IO6D9n1h4OlqvatntAw0pE/6Yg6DC3y5ZyIb/W6B0WDS+YFRfgmQdyqOIs1tU1vIQuPfprOPEGs1qxntA5XI2bxkupTVWViJ/nf16xFM+11FqoXwCTfc7ej5b6pnirdfXzdl0WWLrb3EhQibl16wNPeMrfdrX2xHCTptzdDcoIZIyPlQqrRjqyX52TUrFmvZPzTGL0Jz0dgcHqiO/EWKsM/jxnYbew0nSZGtQ9apcNeaIBHy85PX6S+VSXvWHcMiKfuThq65aGWM2ppEfARB0aNGnteaHurJaiM6/axm0ardOPFxF/QT71lDdxmm0xEJ59va3d2k3SgduvhYNCsbZKe61e+HkSujKnf0yY3ai3oHHRi8r/nIZ2qA3ibbqqr6JKyQdVHKvf1dlw/gQ28pon6bqvoWdpwlmRvdRMDBvfy+BuopCjBrO9j+Ko2RbF53l2W5QxlbYJ+noqxm1fjFUKZ8iW1RMzMDwNZLbyHl8FnqIj/ecXQS3PJ20r/EfKf2rBdONIt6rxAr/R2Gy3QT0LLvJvVbW38xMDAwMDAw+B/DySeQGb45+UDcrHrsazh1+vLvLfdS9OMVO87cM3rplh4f8yapctybnsPxHP7ybyA9uiX5oKpyY18fFFz0lWJViSwLyRRfD1nwEpIcWQro3KnF5yhGBf21pTqDXF2jSAQQi8SKUEmPs7RUvkGWEww8C0HwYemQuVO4fxTJMYVwWtwV7JHlftYy90e4Ym0zWerQLZ56lzbN815UCRsjmhFUZ8DVo4C3V0AYnPnsuNunTxCijaKgLTTbWLtvF8t2VFpOTqQksfq5qDKSg/g3BZFfgwzuAUMO+GVolITimUc+Z7TEDSOHIzE7aU03NDGGkcjbxJzhAJPzrMsGIwTTAcDiUil7tA9J7Z7lD9j7RoadmoE+XCDUo9/XdTWyeZ+BB71p9KRhrRhOHVHI8BjDvUsmZwlf1ORfci656Rtml8q8Bm/1lxUNXlCO1t/IUPx0xmtFhCFv8jkWbFOFzeeIgTOElCKifMTx86DrNHNshKF7EzVCAflda7IRJfPk+xnClMzqG4YTjzV9PWRITnd4UpQf35G7NxXhHcMLOWntqR4UYPj+LooE38kQ2i5cWpJWDKcB2/X0iOGZiGZU3zAkd29uxrxjCEKK4R+hTYHhYGxzgf9Ohh9YtDZLhkCa/u49wzW0MCBh1fhx2FMZN8S0yZAIKZm+FZZiOqQ/gni57hsZriNZmScMg9Hen1wQsRZzzmDQWwOWjKEzIXZHNahzhrRxw7bXerdwk+EmAG5rS9YfKUNasIPO6u9jCL9j86UB1iKwLDvo4k0uGHQHNkFyZgxpV6XqIxFzPKJlN+JHKI4NhvA7MTMRrs4QvgAJJ0b0mxhCe5fVUQz5KzCc6VAwlA6BfFWEeqGJlOIzSzDarsxKNRj6fPJATOeKYU03+RO359sYQpU3EQMGhu/Xa4wsQini67DrUgM+5QxtMOWyCqzWabWg/d3YFbPYYEjsD12AY0sIOWcI/yGW6fRdDAf623JA04AGraHRxDt3HmmaMWgmT2h8/fiQ1rjlxtNbhkMhnSCVic6QPjdU9d3vYQhvk1E7KJS1WNusSfuRtaCKtrxnSEY/0BqmbhkSIQ2mwzzPh0RMWfuRYAjqNLiU2dcZqi6RnmAIzRaWKjcohuAVA/OHFp9oRdE1dHucNsENHjI8EKc8mAGIkA/OOkPaKh8Tw/g1hmTa1Dargwg03oou1vbq/iFDeC7Z8hHDeaze2nLD8CaM4T38kiH176/dLzKEpyv29cIIE/hx2KmMtEZRxRAU3OyOgfS8B0L/NhgS4Zb9+TcMoYfTnjGQW7unG4Y+C7e+xrBEcoNy+Y67GJ409bj1Rkqhacoz+Umvxxmo5h/BEGaEeZOcIWdycj/TNGTx2eOcQYiTYsjfXfA1hp0FWHM0CsMLqHsaGoTU2iVJwgLAmloLJ5mhxIEQGH6c7rvwwORHVy0+TD2ubDjDFL0fd5sItkehR9YCHol88UKVMDHVGC6z/4BhTVsqAo8WxVitM9XfxQZGaqHKgg7LPWgvEFxSf5wxpOpvoxjmCBdBQVMDUuh1hiC9avgO8xngFRTieVzx1xl26guyicuFC8flPknPdRSAEeJ/2zEa0Sd+Et84Hizimedk3Jok5Apyl8xzaC5gYWGMAy95VyK9shzZWUROm6kKauo6FvRXz8g9OMM5/JD1pTwNoJosVvhjk4oNdv65x5ACiGvIP6eTLf/hsCdw3rPjZ/ZwOvRU+p8zSGu5WF1Xu1D3tEN+iGAPp6l9ixV8PNFbTIVMp3C/l2xUMTAwMPj/g3o9HaX9jh+m1AyOU7+zD8Nwsh/C/zEgBEw69F+fKP26F1LjVrIjbOdIKo1QZ+j3RlNiOcR5dZqWHXbus3azVQji+LCzRSxWXKARiQK9GcqQD6Y7Ikc/OmHiIRTDN8eEebjIhrQ97Qg+IUtsIUlRnCXJjMQsixndS1Qj4umcMxtcw2fQIyiCw7zaL0nMxBiOrCnxqezxflUQV2fkXfa+vyTxQdD33zE5Zcr7nFfOaA9luQ6EG5hHxYvYe5/s/XNBuEb0SdSIhLwT64Oc+6SdQjnKmLN1yxDa8zMSKY8ilv4bWx6cEm8Vw0gG1ag4sFB6n3gsDq0bDKMv+2T/jhzxdx80GBLaB/usMbTJGps9ZLh1u8uYiuk1UCF1axh2BjihLuTdHNYzEu4xKS3ZHJ4dEgXdSikop1EcktVWAhstm34vpc/aaFIhywOFccvQ2i8/CvLFKBgQFXEiDPEqcxBRj5IhhmojPBuU9TuHCDIcM1aiGeZ5fcvQxqwI+RzU68CJRg2GXZdozjm8bvc4mYQwh90I0/FLhoMdOQIp+dij202UxJeIPIrGHJJzn/kuxVGAGgyL3XkMwY1ah4MODqBmfbcOR95ufvKtGcSYLJHWiSO/ResQ0I9RXSZMqR6slOtSwIhv8gFN40fJSWfI4mES8oNhDGAJXgKWrvAIw5DZSKq0nsqQRqFnJ4YJAE2/zZIl16WAG10awcuupxYrFoo5XMbWeL1eT50ACnP4Ay60CcOlm4GxnDrE0D93DtF1FXugQibIKxaHxDp0NIaLoPBsK2IM15a77EwD7NnxofOBA88mI98xxiWCS9YoyNxr0k3I/bCTHRaBDX7QxCPX2M1Xvv4UQiJiTEFMaNYN5myMRB+MaMV4oz4XeF7sm+2Q/5dolSU9M0Cw7uZXBDvzR0TIhzvaKA1H32V95yko5U56+WcuXmxV50MC8iGHf8AMDPk34shQncr+yKu+uF9dVbl2l1a/tdXAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwKBV+D/2cgoaYrdLvAAAAABJRU5ErkJggg==',// 👉 PFL logo URL
        kpis: { teams: '16', round: '19 & 20-turlar' },
        demo: {
            news: [
                { type: 'news',      title: 'Superleague. August Schedule Announced',                   date: '2025-08-17' },
                { type: 'transfers', title: 'Fighter signs with PFL',                                   date: '2025-08-16' },
                { type: 'news',      title: 'Superliga. Pakhtakor Sogdiana klubini mag`lub etdi (2:0)', date: '2025-08-16' }
            ],
            rounds: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20',],
            matches: [
                { time: '6:00 PM',           home: 'Kokand 1912',   away: 'Surkhon Termez', score: '-:-', venue: '', status: 'upcoming', round: '19' },
                { time: '7:00 PM',           home: 'Mash`al',       away: 'Andijon',        score: '-:-', venue: '', status: 'upcoming', round: '19' },
                { time: '8:15 PM',           home: 'Bunyodkor',     away: 'Buxoro',         score: '-:-', venue: '', status: 'upcoming', round: '19' },
                { time: '18.08.25; 7:00 PM', home: 'Xorazm',        away: 'Qizilqum',       score: '-:-', venue: '', status: 'upcoming', round: '19' },
                { time: '20.08.25; 7:00 PM', home: 'Shurtan',       away: 'Navbahor',       score: '-:-', venue: '', status: 'upcoming', round: '20' },
            ],
            standings: [
                { team: 'Nasaf',          mp: '19', w: '11', d: '7', l:'1',   ga: '34:15', pts: '40', form: 'D' },
                { team: 'Neftchi',        mp: '19', w: '11', d: '6', l: '2',  ga: '30:16', pts: '39', form: 'W' },
                { team: 'Dinamo',         mp: '19', w: '10', d: '7', l: '2',  ga: '29:22', pts: '37', form: 'D' },
                { team: 'OKMK',           mp: '19', w: '10', d: '4', l: '5',  ga: '26:19', pts: '34', form: 'W' },
                { team: 'Pakhtakor',      mp: '19', w: '10', d: '3', l: '6',  ga: '36:17', pts: '33', form: 'W' },
                { team: 'Navbahor',       mp: '19', w: '9',  d: '4', l: '6',  ga: '34:20', pts: '31', form: 'L' },
                { team: 'Bunyodkor',      mp: '18', w: '8',  d: '7', l: '3',  ga: '29:19', pts: '31', form: 'W' },
                { team: 'Surkhon Termez', mp: '18', w: '6',  d: '5', l: '7',  ga: '17:19', pts: '23', form: 'W' },
                { team: 'Qizilqum',       mp: '18', w: '5',  d: '7', l: '6',  ga: '16:25', pts: '22', form: 'D' },
                { team: 'Andijon',        mp: '18', w: '5',  d: '6', l: '7',  ga: '23:25', pts: '21', form: 'W' },
                { team: 'Sogdiana',       mp: '19', w: '5',  d: '5', l: '9',  ga: '21:24', pts: '20', form: 'W' },
                { team: 'Xorazm',         mp: '18', w: '5',  d: '4', l: '9',  ga: '22:22', pts: '19', form: 'L' },
                { team: 'Kokand 1912',    mp: '18', w: '4',  d: '3', l: '11', ga: '13:31', pts: '15', form: 'L' },
                { team: 'Mash`al',        mp: '18', w: '4',  d: '3', l: '11', ga: '15:35', pts: '15', form: 'L' },
                { team: 'Buxoro',         mp: '18', w: '3',  d: '5', l: '10', ga: '17:30', pts: '14', form: 'W' },
                { team: 'Shurtan',        mp: '19', w: '2',  d: '4', l: '13', ga: '11:34', pts: '10', form: 'L' },
            ],
            trends: ['']
        }
    },

    ufc: {
        theme: 'theme-ufc',
        title: 'UFC319 Fight Nights.',
        sub: 'Cards, results, rankings.',
        logo: 'data:image/png;base64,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', // 👉 UFC logo URL
        kpis: { teams: '-', round: 'UFC319'} , 
        demo: {
            news: [{ type: 'news', title: 'Main event confirmed', date: '2025-08-17' }],
            rounds: ['PPV', 'FN'],
            matches: [
                {time: 'Sun 9:00 AM', home: 'Du Plessis', away: 'K.Chimaev',     score: '0:5', venue: 'United Center', status: 'finished', round: 'MDW'},
                {time: 'Sun 8:44 AM', home: 'L.Murphy',   away: 'A.Pico',        score: '1:0', venue: 'United Center', status: 'finished', round: 'PPV'},
                {time: 'Sun 8:23 AM', home: 'G.Neal',     away: 'Carlos Prates', score: '0:1', venue: 'United Center', status: 'finished', round: 'PPV'},
                {time: 'Sun 7:46 AM', home: 'J.Cannoier', away: 'M.Page',        score: '0:3', venue: 'United Center', status: 'finished', round: 'PPV'}
            ],
            standings: [
                { team: 'Middleweight #1'},
                { team: 'Du Plessis',         mp: '26', w: '23', d: '0', l: '3', form: 'L' },
                { team: 'Nassourdine Imavov', mp: '23', w: '18', d: '1', l: '4', form: 'W' },
                { team: 'Sean Strickland',    mp: '36', w: '29', d: '0', l: '7', form: 'L' },
                { team: 'Khamzat Chimaev',    mp: '15', w: '15', d: '0', l: '0', form: 'W' },
                { team: 'Israel Adesanya',    mp: '31', w: '24', d: '0', l: '7', form: 'L' },

            ],
            trends: ['UFC319', 'P4P list']
        }
    }
};

/* ========= HELPERS ========= */
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const byId = id => document.getElementById(id);

function fadeReplace(el, html) {
    el.classList.add('fade-enter');
    el.innerHTML = html;
    requestAnimationFrame(() => {
        el.classList.add('fade-enter-active');
        setTimeout(() => el.classList.remove('fade-enter', 'fade-enter-active'), 380);
    });
}

/* ========= RENDERING ========= */
function renderHero(cfg) {
    byId('heroTitle').textContent = cfg.title;
    byId('heroSub').textContent = cfg.sub;
    byId('kpiTeams').textContent = cfg.kpis.teams;
    byId('kpiRound').textContent = cfg.kpis.round;
    byId('kpiToday').textContent = '—';
    const logo = byId('heroLogo');
    if (cfg.logo) { logo.src = cfg.logo; logo.style.opacity = 1; }
    else { logo.removeAttribute('src'); logo.style.opacity = .35; } // logo qo‘ymasangiz ham ishlaydi
}

function renderNews(cfg, filter = 'all') {
    const list = cfg.demo.news.filter(n => filter === 'all' ? true : n.type === filter);
    const html = list.map(n => `
    <article class="card">
      <div style="font-weight:800">${n.title}</div>
      <div class="meta"><span class="badge">${n.type}</span> <span>${n.date}</span></div>
    </article>
  `).join('') || `<div class="card">Hozircha ma’lumot yo‘q</div>`;
    fadeReplace(byId('newsGrid'), html);
}

function renderRounds(cfg) {
    const sel = byId('roundSelect');
    sel.innerHTML = cfg.demo.rounds.map(r => `<option>${r}</option>`).join('');
}

function renderMatches(cfg, status = 'all') {
    const body = byId('matchesTable').querySelector('tbody');
    const rows = cfg.demo.matches
        .filter(m => status === 'all' ? true : m.status === status)
        .map(m => `<tr>
      <td>${m.time}</td>
      <td>${m.home}</td>
      <td>${m.score}</td>
      <td>${m.away}</td>
      <td>${m.venue}</td>
      <td><span class="badge">${m.status}</span></td>
    </tr>`).join('') || `<tr><td colspan="6">Hozircha o‘yin yo‘q</td></tr>`;
    fadeReplace(body, rows);
}

function renderStandings(cfg, sort = 'pts') {
    const body = byId('standingsTable').querySelector('tbody');
    // futbol ligalarida real raqamlar bor; boks/ufc demo uchun matnli — o‘zgarishsiz chiqaramiz
    let arr = [...cfg.demo.standings];
    if (typeof arr[0]?.pts === 'number') {
        const key = sort;
        arr.sort((a, b) => (b[key] ?? 0) - (a[key] ?? 0));
    }
    const rows = arr.map((t, i) => `
    <tr>
      <td>${i + 1}</td>
      <td>${t.team}</td>
      <td>${t.mp ?? '—'}</td>
      <td>${t.w ?? '—'}</td>
      <td>${t.d ?? '—'}</td>
      <td>${t.l ?? '—'}</td>
      <td>${t.gf ?? '—'}</td>
      <td>${t.ga ?? '—'}</td>
      <td>${t.gd ?? '—'}</td>
      <td>${t.pts ?? '—'}</td>
      <td>${t.form ?? '—'}</td>
    </tr>
  `).join('');
    fadeReplace(body, rows);
}

function renderTrends(cfg) {
    const html = cfg.demo.trends.map((t, i) => `<span class="chip" style="opacity:.95">${t}</span>`).join('') || `<span class="chip">No trends</span>`;
    fadeReplace(byId('trendChips'), html);
}

/* ========= INIT + EVENTS ========= */
const leagueSelect = byId('leagueSelect');
const newsFilter = byId('newsFilter');
const matchFilter = byId('matchFilter');
const standingsSort = byId('standingsSort');
const themeBtn = byId('themeBtn');

function applyTheme(themeClass) {
    // body class-ni barcha theme-* dan tozalaymiz, keyin yangisini qo‘yamiz
    document.body.className = '';
    document.body.classList.add(themeClass);
}

function loadLeague(code) {
    const cfg = LEAGUES[code];
    if (!cfg) return;

    applyTheme(cfg.theme);
    renderHero(cfg);
    renderNews(cfg, newsFilter.value);
    renderRounds(cfg);
    renderMatches(cfg, matchFilter.value);
    renderStandings(cfg, standingsSort.value);
    renderTrends(cfg);
}

leagueSelect.addEventListener('change', e => loadLeague(e.target.value));
newsFilter.addEventListener('change', () => loadLeague(leagueSelect.value));
matchFilter.addEventListener('change', () => loadLeague(leagueSelect.value));
standingsSort.addEventListener('change', () => loadLeague(leagueSelect.value));

themeBtn.addEventListener('click', () => {
    // Faqat tekst rangini o‘zgartirish emas — foydalanuvchi xohishiga ko‘ra light/dark o‘rtasida aylantirishni ham qo‘shmoqchi bo‘lsang,
    // alohida light setini ham yasashing mumkin. Hozir oddiy ikon anim.
    themeBtn.classList.toggle('on');
    themeBtn.innerHTML = themeBtn.classList.contains('on') ? '<i class="bi bi-brightness-high"></i>' : '<i class="bi bi-moon-stars"></i>';
});

byId('year').textContent = new Date().getFullYear();

// Top nav active state (scrollda)
$$('#topNav a').forEach(a => {
    a.addEventListener('click', e => {
        $$('#topNav a').forEach(x => x.classList.remove('active'));
        a.classList.add('active');
    });
});

// START — default LaLiga
loadLeague('laliga');