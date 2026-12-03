import { CurrentTopic, RawCurrentQuestion } from './currentElectricityNumPyqs';

export const RAW_CURRENT_MCQ_PYQS_PART1: RawCurrentQuestion[] = [
  {
    num: 99,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'Refer to the figure given below. The values of $I_1, I_2$ and $I_3$ are ____.',
    options: [
      '$I_1 = 2.5\\text{ A}, I_2 = 1.875\\text{ A}, I_3 = 1.875\\text{ A}$',
      '$I_1 = 1.875\\text{ A}, I_2 = 2.5\\text{ A}, I_3 = 1.875\\text{ A}$',
      '$I_1 = 1.875\\text{ A}, I_2 = 1.875\\text{ A}, I_3 = 2.5\\text{ A}$',
      '$I_1 = 2.5\\text{ A}, I_2 = 2.5\\text{ A}, I_3 = 1.875\\text{ A}$',
    ],
    key: 'A',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 5th April Morning Shift',
    solution:
      'From symmetry of the bridge arms ($4\\ \\Omega$ on both left arms and $2\\ \\Omega$ on both right arms), the currents in the two upper/lower symmetrical paths match: $I_2 = I_3$. Applying KVL across the central $10\\text{ V}$ ($1\\ \\Omega$) branch and outer $5\\text{ V}$ loop gives $I_1 = 2.5\\text{ A}$ and $I_2 = I_3 = 1.875\\text{ A}$.',
  },
  {
    num: 100,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question: 'Refer to the figure given below, current between terminals $A$ and $B$ is ____ $\\text{A}$.',
    options: ['12.5', '1.25', '7.5', '5'],
    key: 'B',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 5th April Morning Shift',
    solution:
      'The top three rows each have three $5\\text{ V}$ cells and three $3\\ \\Omega$ resistors in series ($E = 15\\text{ V}, r = 9\\ \\Omega$), connected in parallel with the bottom $9\\ \\Omega$ branch between $A$ and $B$.\nBy Millman’s theorem, $V_{AB} = \\frac{15/9 + 15/9 + 15/9 + 0}{4/9} = \\frac{45}{4}\\text{ V} = 11.25\\text{ V}$.\nThus current in the $9\\ \\Omega$ branch between $A$ and $B$ is $I = \\frac{11.25}{9} = 1.25\\text{ A}$.',
  },
  {
    num: 101,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A voltmeter with internal resistance of $x\\ \\Omega$ can be used to measure upto $20\\text{ V}$. In order to increase its measuring range to $30\\text{ V}$, the required modification is to ____.',
    options: [
      'connect resistor of $\\frac{x}{2}\\ \\Omega$, in series with voltmeter.',
      'connect resistor of $\\frac{x}{2}\\ \\Omega$, in parallel to voltmeter.',
      'connect a resistor of $x\\ \\Omega$ in series with voltmeter.',
      'connect resistor of $2x\\ \\Omega$ in parallel to voltmeter.',
    ],
    key: 'A',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 4th April Morning Shift',
    solution:
      'Full-scale deflection current $I_g = \\frac{20}{x}$.\nTo measure up to $30\\text{ V}$, $30 = I_g(x + R_s) = \\frac{20}{x}(x + R_s) \\Rightarrow \\frac{3}{2}x = x + R_s \\Rightarrow R_s = \\frac{x}{2}\\ \\Omega$ in series with the voltmeter.',
  },
  {
    num: 102,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question: 'The voltage and the current between $A$ and $B$ points shown in the circuit are ____.',
    options: ['$24\\text{ V}, 12\\text{ A}$', '$24\\text{ V}, 4\\text{ A}$', '$18\\text{ V}, 12\\text{ A}$', '$27\\text{ V}, 4\\text{ A}$'],
    key: 'B',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 4th April Morning Shift',
    solution:
      'Four active parallel branches between $A$ and $B$ each have net emf $27\\text{ V}$ and resistance $3\\ \\Omega$, while the diagonal branch has resistance $3\\ \\Omega + 3\\ \\Omega = 6\\ \\Omega$ with zero emf.\nEquivalent voltage $V_{AB} = \\frac{4 \\times (27/3)}{4/3 + 1/6} = \\frac{36}{3/2} = 24\\text{ V}$.\nCurrent through the diagonal branch between $A$ and $B$ is $I = \\frac{24}{6} = 4\\text{ A}$.',
  },
  {
    num: 103,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'Two resistors of $200\\ \\Omega$ and $400\\ \\Omega$ are connected in series with a battery of $100\\text{ V}$. A bulb rated at $200\\text{ V}, 100\\text{ W}$ is connected across the $400\\ \\Omega$ resistance. The potential drop across the bulb is ____ $\\text{V}$.',
    options: ['25', '50', '66.6', '100'],
    key: 'B',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 2nd April Evening Shift',
    solution:
      'Resistance of the bulb $R_{\\text{bulb}} = \\frac{V^2}{P} = \\frac{200^2}{100} = 400\\ \\Omega$.\nWhen connected across the $400\\ \\Omega$ resistor, their parallel combination is $400\\ \\Omega \\parallel 400\\ \\Omega = 200\\ \\Omega$.\nThis is in series with the $200\\ \\Omega$ resistor across $100\\text{ V}$, so the voltage splits equally: $V_{\\text{bulb}} = \\frac{100}{2} = 50\\text{ V}$.',
  },
  {
    num: 104,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question: 'Which one of the following is not a measurable quantity?',
    options: ['Resistance', 'Voltage difference', 'Displacement current', 'Voltage'],
    key: 'D',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 28th January Evening Shift',
    solution:
      'Absolute electric potential (voltage at a single point without a reference) is arbitrary up to an additive constant and cannot be uniquely measured; only voltage difference (potential difference) is physically measurable.',
  },
  {
    num: 105,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'A Wheatstone bridge is initially at room temperature and all arms of the bridge have same value of resistances ($R_1 = R_2 = R_3 = R_4$). When $R_3$ resistance is heated to some temperature, its resistance value has gone up by $10\\%$. The potential difference $(V_a - V_b)$ (after $R_3$ is heated) is ______ $\\text{V}$.',
    options: ['1.05', '0.95', '0', '2'],
    key: 'B',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 28th January Evening Shift',
    solution:
      'Let $R_1 = R_2 = R_4 = R$ and $R_3 = 1.1R$ with applied supply $40\\text{ V}$.\n$V_a = 40 \\times \\frac{R}{R + R} = 20\\text{ V}$ and $V_b = 40 \\times \\frac{R}{1.1R + R} = \\frac{40}{2.1} \\approx 19.048\\text{ V}$.\nTherefore $V_a - V_b = 20 - 19.048 \\approx 0.95\\text{ V}$.',
  },
  {
    num: 106,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'For the two cells having same EMF $E$ and internal resistance $r$, the current passing through the external resistor $6\\ \\Omega$ is same when both the cells are connected either in parallel or in series. The value of internal resistance $r$ is ____ $\\Omega$.',
    options: ['3', '6', '4', '9'],
    key: 'B',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 28th January Morning Shift',
    solution:
      'Series current: $I_s = \\frac{2E}{6 + 2r}$. Parallel current: $I_p = \\frac{E}{6 + r/2}$.\nEquating $I_s = I_p$: $\\frac{2}{6 + 2r} = \\frac{1}{6 + r/2} \\Rightarrow 12 + r = 6 + 2r \\Rightarrow r = 6\\ \\Omega$.',
  },
  {
    num: 107,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'In the potentiometer, when the cell in the secondary circuit is shunted with $4\\ \\Omega$ resistance, the balance is obtained at the length $120\\text{ cm}$ of wire. Now when the same cell is shunted with $12\\ \\Omega$ resistance, the balance is shifted to a length of $180\\text{ cm}$. The internal resistance of cell is ____ $\\Omega$.',
    options: ['4', '12', '6', '3'],
    key: 'A',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 28th January Morning Shift',
    solution:
      'Using $r = R\\left(\\frac{l_0}{l} - 1\\right)$, we have $l \\propto \\frac{R}{R + r}$.\nThus $\\frac{120}{180} = \\frac{4/(4 + r)}{12/(12 + r)} \\Rightarrow \\frac{2}{3} = \\frac{12 + r}{3(4 + r)} \\Rightarrow 2(4 + r) = 12 + r \\Rightarrow r = 4\\ \\Omega$.',
  },
  {
    num: 108,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'The reading of the ammeter ($A$) in steady state in the following circuit (assuming negligible internal resistance of the ammeter) is ___ $\\text{A}$.',
    options: ['1/2', '1', '2', '0'],
    key: 'B',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 24th January Evening Shift',
    solution:
      'In steady state, the branch containing the $10\\ \\mu\\text{F}$ capacitor acts as an open circuit.\nThe two $8\\ \\Omega$ resistors on the right are in parallel ($4\\ \\Omega$), which is in series with the $4\\ \\Omega$ resistor ($4 + 4 = 8\\ \\Omega$).\nThis $8\\ \\Omega$ network is in parallel with the middle-left $8\\ \\Omega$ resistor, giving $4\\ \\Omega$, plus the $1\\ \\Omega$ series resistor ($R_{\\text{eq}} = 5\\ \\Omega$).\nTotal current $= \\frac{10}{5} = 2\\text{ A}$, which splits equally so the ammeter reads $1\\text{ A}$.',
  },
  {
    num: 109,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A moving coil galvanometer of resistance $100\\ \\Omega$ shows a full scale deflection for a current of $1\\text{ mA}$. The value of resistance required to convert this galvanometer into an ammeter, showing full scale deflection for a current of $5\\text{ mA}$, is ___ $\\Omega$.',
    options: ['25', '2.5', '0.5', '10'],
    key: 'A',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 24th January Evening Shift',
    solution:
      'Required shunt resistance $S = \\frac{I_g G}{I - I_g} = \\frac{1\\text{ mA} \\times 100\\ \\Omega}{5\\text{ mA} - 1\\text{ mA}} = \\frac{100}{4} = 25\\ \\Omega$.',
  },
  {
    num: 110,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'A regular hexagon is formed by six wires each of resistance $r\\ \\Omega$ and the corners are joined to the centre by wires of same resistance. If the current enters at one corner and leaves at the opposite corner, the equivalent resistance of the hexagon between the two opposite corners will be',
    options: ['$\\frac{3}{5}r$', '$\\frac{4}{5}r$', '$\\frac{5}{8}r$', '$\\frac{3}{4}r$'],
    key: 'B',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 24th January Evening Shift',
    solution:
      'Let current enter at corner $A$ ($V_A = V$) and leave at opposite corner $D$ ($V_D = 0$). By symmetry, the centre $O$ has $V_O = V/2$, adjacent corners $B, F$ have equal potential $x$, and $C, E$ have $V - x$.\nKCL at $B$: $\\frac{x - V}{r} + \\frac{x - V/2}{r} + \\frac{x - (V - x)}{r} = 0 \\Rightarrow 4x = \\frac{5}{2}V \\Rightarrow x = \\frac{5}{8}V$.\nTotal current from $A$: $I = \\frac{2(V - x)}{r} + \\frac{V - V/2}{r} = \\frac{3V}{4r} + \\frac{V}{2r} = \\frac{5V}{4r} \\Rightarrow R_{\\text{eq}} = \\frac{4}{5}r$.',
  },
  {
    num: 111,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'Two resistors of $100\\ \\Omega$ each are connected in series with a $9\\text{ V}$ battery. A voltmeter of $400\\ \\Omega$ resistance is connected to measure the voltage drop across one of the resistors. The voltmeter reading is ___ $\\text{V}$.',
    options: ['3', '2', '4', '4.5'],
    key: 'C',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 24th January Morning Shift',
    solution:
      'Equivalent resistance of $100\\ \\Omega$ in parallel with $400\\ \\Omega$ voltmeter is $R_p = \\frac{100 \\times 400}{100 + 400} = 80\\ \\Omega$.\nTotal resistance $= 100 + 80 = 180\\ \\Omega$.\nVoltmeter reading $= 9 \\times \\frac{80}{180} = 4\\text{ V}$.',
  },
  {
    num: 112,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'Two resistors $2\\ \\Omega$ and $3\\ \\Omega$ are connected in the gaps of bridge as shown in figure. The null point is obtained with the contact of jockey at some point on wire $XY$. When an unknown resistor is connected in parallel with $3\\ \\Omega$ resistor, the null point is shifted by $22.5\\text{ cm}$ toward $Y$. The resistance of unknown resistor is ___ $\\Omega$.',
    options: ['3', '1', '4', '2'],
    key: 'D',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 24th January Morning Shift',
    solution:
      'Initially, $\\frac{2}{3} = \\frac{l_1}{100 - l_1} \\Rightarrow l_1 = 40\\text{ cm}$ from $X$.\nWhen shifted $22.5\\text{ cm}$ toward $Y$, the new balance length is $l_2 = 40 + 22.5 = 62.5\\text{ cm}$.\nSo $\\frac{2}{R_p} = \\frac{62.5}{37.5} = \\frac{5}{3} \\Rightarrow R_p = \\frac{6}{5} = 1.2\\ \\Omega$.\nSince $\\frac{3R}{3 + R} = 1.2 \\Rightarrow 3R = 3.6 + 1.2R \\Rightarrow R = 2\\ \\Omega$.',
  },
  {
    num: 113,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A wire of uniform resistance $\\lambda\\ \\Omega/\\text{m}$ is bent into a circle of radius $r$ and another piece of wire with length $2r$ is connected between points $A$ and $B$ ($AOB$) as shown in figure. The equivalent resistance between points $A$ and $B$ is ___ $\\Omega$.',
    options: ['$( \\pi + 1 )2r\\lambda$', '$\\frac{6\\pi\\lambda r}{3\\pi + 16}$', '$\\frac{3\\pi\\lambda r}{8}$', '$2\\pi\\lambda r$'],
    key: 'B',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 23rd January Morning Shift',
    solution:
      'Between $A$ and $B$, there are three parallel branches: the minor quarter-circle arc ($R_1 = \\frac{\\pi r}{2}\\lambda$), the straight path $AOB$ ($R_2 = 2r\\lambda$), and the major three-quarter circle arc ($R_3 = \\frac{3\\pi r}{2}\\lambda$).\n$\\frac{1}{R_{\\text{eq}}} = \\frac{2}{\\pi\\lambda r} + \\frac{1}{2\\lambda r} + \\frac{2}{3\\pi\\lambda r} = \\frac{12 + 3\\pi + 4}{6\\pi\\lambda r} = \\frac{3\\pi + 16}{6\\pi\\lambda r} \\Rightarrow R_{\\text{eq}} = \\frac{6\\pi\\lambda r}{3\\pi + 16}$.',
  },
  {
    num: 114,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'An electric power line having total resistance of $2\\ \\Omega$, delivers $1\\text{ kW}$ of power at $250\\text{ V}$. The percentage efficiency of transmission line is ___.',
    options: ['96.9', '92.5', '86.5', '100'],
    key: 'A',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 22nd January Evening Shift',
    solution:
      'Line current $I = \\frac{P_{\\text{out}}}{V} = \\frac{1000}{250} = 4\\text{ A}$.\nPower loss in line $P_{\\text{loss}} = I^2 R = 4^2 \\times 2 = 32\\text{ W}$.\nEfficiency $\\eta = \\frac{1000}{1000 + 32} \\times 100\\% = \\frac{1000}{1032} \\times 100\\% \\approx 96.9\\%$.',
  },
  {
    num: 115,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'A meter bridge with two resistances $R_1$ and $R_2$ as shown in figure was balanced (null point) at $40\\text{ cm}$ from the point $P$. The null point changed to $50\\text{ cm}$ from the point $P$, when $16\\ \\Omega$ resistance is connected in parallel to $R_2$. The values of resistances $R_1$ and $R_2$ are ____.',
    options: [
      '$R_2 = 8\\ \\Omega, R_1 = \\frac{16}{3}\\ \\Omega$',
      '$R_2 = 12\\ \\Omega, R_1 = \\frac{12}{3}\\ \\Omega$',
      '$R_2 = 4\\ \\Omega, R_1 = \\frac{4}{3}\\ \\Omega$',
      '$R_2 = 16\\ \\Omega, R_1 = \\frac{16}{3}\\ \\Omega$',
    ],
    key: 'A',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 22nd January Morning Shift',
    solution:
      'Initially $\\frac{R_1}{R_2} = \\frac{40}{60} = \\frac{2}{3} \\Rightarrow R_1 = \\frac{2}{3}R_2$.\nWith $16\\ \\Omega$ in parallel with $R_2$: $\\frac{R_1}{16R_2/(16 + R_2)} = \\frac{50}{50} = 1 \\Rightarrow \\frac{2}{3}R_2 = \\frac{16R_2}{16 + R_2}$.\nSolving gives $32 + 2R_2 = 48 \\Rightarrow R_2 = 8\\ \\Omega$ and $R_1 = \\frac{16}{3}\\ \\Omega$.',
  },
  {
    num: 116,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'Two known resistances of $R\\ \\Omega$ and $2R\\ \\Omega$ and one unknown resistance $X\\ \\Omega$ are connected in a circuit as shown in the figure. If the equivalent resistance between points $A$ and $B$ in the circuit is $X\\ \\Omega$, then the value of $X$ is __________ $\\Omega$.',
    options: ['$2(\\sqrt{3} - 1)R$', '$R$', '$(\\sqrt{3} - 1)R$', '$(\\sqrt{3} + 1)R$'],
    key: 'C',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 21st January Evening Shift',
    solution:
      'The branch with $2R$ and $X$ in series is in parallel with $R$ between $A$ and $B$.\nGiven $R_{AB} = X$: $\\frac{R(2R + X)}{R + 2R + X} = X \\Rightarrow 2R^2 + RX = 3RX + X^2 \\Rightarrow X^2 + 2RX - 2R^2 = 0$.\nTaking the positive root: $X = \\frac{-2R + \\sqrt{4R^2 + 8R^2}}{2} = (\\sqrt{3} - 1)R$.',
  },
  {
    num: 117,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'The total length of potentiometer wire $AB$ is $50\\text{ cm}$ in the arrangement as shown in the figure. If $P$ is the point where the galvanometer shows zero reading then the length $AP$ is _______ $\\text{cm}$.',
    options: ['25', '30', '15', '20'],
    key: 'B',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 21st January Evening Shift',
    solution:
      'By balanced Wheatstone bridge condition, $\\frac{AP}{AB} = \\frac{6\\ \\Omega}{6\\ \\Omega + 4\\ \\Omega} = \\frac{6}{10}$.\nSince $AB = 50\\text{ cm}$, $AP = 50 \\times \\frac{6}{10} = 30\\text{ cm}$.',
  },
  {
    num: 118,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'A battery with EMF $E$ and internal resistance $r$ is connected across a resistance $R$. The power consumption in $R$ will be maximum when:',
    options: ['$R = \\sqrt{2}\\ r$', '$R = 2r$', '$R = \\frac{r}{2}$', '$R = r$'],
    key: 'D',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 21st January Evening Shift',
    solution:
      'Power dissipated in $R$ is $P = \\frac{E^2 R}{(R + r)^2}$. Differentiating with respect to $R$ and setting $\\frac{dP}{dR} = 0$ gives maximum power when $R = r$.',
  },
  {
    num: 119,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'A wire of resistance $R$ is bent into a triangular pyramid as shown in figure with each segment having same length. The resistance between points $A$ and $B$ is $R/n$. The value of $n$ is :',
    options: ['16', '10', '12', '14'],
    key: 'C',
    year: '2025',
    shift: 'JEE Main 2025 (Online) 7th April Morning Shift',
    solution:
      'A triangular pyramid (regular tetrahedron) has $6$ equal edges, so each edge has resistance $r = \\frac{R}{6}$.\nBy symmetry between any two vertices $A$ and $B$, the other two vertices are at equal potential so the edge between them carries no current.\nThus $R_{AB} = r \\parallel (2r \\parallel 2r) = r \\parallel r = \\frac{r}{2} = \\frac{R}{12} \\Rightarrow n = 12$.',
  },
  {
    num: 120,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'There are \'$n$\' number of identical electric bulbs, each is designed to draw a power $p$ independently from the mains supply. They are now joined in series across the mains supply. The total power drawn by the combination is :',
    options: ['$np$', '$p$', '$\\frac{p}{n^2}$', '$\\frac{p}{n}$'],
    key: 'D',
    year: '2025',
    shift: 'JEE Main 2025 (Online) 4th April Evening Shift',
    solution:
      'Resistance of each bulb $R = \\frac{V^2}{p}$.\nIn series across the same mains voltage $V$, equivalent resistance is $nR$, so total power $P_{\\text{total}} = \\frac{V^2}{nR} = \\frac{p}{n}$.',
  },
  {
    num: 121,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'From the combination of resistors with resistances values $R_1 = R_2 = R_3 = 5\\ \\Omega$ and $R_4 = 10\\ \\Omega$, which of the following combination is the best circuit to get an equivalent resistance of $6\\ \\Omega$?',
    options: [
      'All four resistors $R_1, R_2, R_3, R_4$ connected in parallel',
      'Series pair $(R_1 + R_2)$ connected in parallel with series pair $(R_3 + R_4)$',
      '$R_1$, series pair $(R_2 + R_3)$, and $R_4$ connected in parallel',
      'Series trio $(R_1 + R_2 + R_4)$ connected in parallel with $R_3$',
    ],
    key: 'B',
    year: '2025',
    shift: 'JEE Main 2025 (Online) 4th April Evening Shift',
    solution:
      'For circuit (B), upper branch has $R_1 + R_2 = 5 + 5 = 10\\ \\Omega$ and lower branch has $R_3 + R_4 = 5 + 10 = 15\\ \\Omega$.\nIn parallel: $R_{\\text{eq}} = \\frac{10 \\times 15}{10 + 15} = \\frac{150}{25} = 6\\ \\Omega$.',
  },
  {
    num: 122,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'Current passing through a wire as function of time is given as $I(t) = 0.02t + 0.01\\text{ A}$. The charge that will flow through the wire from $t = 1\\text{ s}$ to $t = 2\\text{ s}$ is',
    options: ['$0.02\\text{ C}$', '$0.07\\text{ C}$', '$0.06\\text{ C}$', '$0.04\\text{ C}$'],
    key: 'D',
    year: '2025',
    shift: 'JEE Main 2025 (Online) 4th April Morning Shift',
    solution:
      '$Q = \\int_1^2 I(t)\\,dt = \\int_1^2 (0.02t + 0.01)\\,dt = \\left[0.01t^2 + 0.01t\\right]_1^2 = (0.04 + 0.02) - (0.01 + 0.01) = 0.04\\text{ C}$.',
  },
  {
    num: 123,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'A motor operating on $100\\text{ V}$ draws a current of $1\\text{ A}$. If the efficiency of the motor is $91.6\\%$, then the loss of power in units of $\\text{cal}/\\text{s}$ is',
    options: ['6.2', '2', '8.4', '4'],
    key: 'B',
    year: '2025',
    shift: 'JEE Main 2025 (Online) 3rd April Evening Shift',
    solution:
      'Input power $P_{\\text{in}} = VI = 100 \\times 1 = 100\\text{ W}$.\nPower loss $= (1 - 0.916) \\times 100 = 8.4\\text{ W} = 8.4\\text{ J}/\\text{s} = \\frac{8.4}{4.2}\\text{ cal}/\\text{s} = 2\\text{ cal}/\\text{s}$.',
  },
  {
    num: 124,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A wire of length $25\\text{ m}$ and cross-sectional area $5\\text{ mm}^2$ having resistivity of $2 \\times 10^{-6}\\ \\Omega\\text{ m}$ is bent into a complete circle. The resistance between diametrically opposite points will be',
    options: ['$100\\ \\Omega$', '$2.5\\ \\Omega$', '$12.5\\ \\Omega$', '$50\\ \\Omega$'],
    key: 'B',
    year: '2025',
    shift: 'JEE Main 2025 (Online) 3rd April Morning Shift',
    solution:
      'Total resistance of the wire $R = \\frac{\\rho L}{A} = \\frac{2 \\times 10^{-6} \\times 25}{5 \\times 10^{-6}} = 10\\ \\Omega$.\nBetween diametrically opposite points, two semicircular halves of $5\\ \\Omega$ each are in parallel: $R_{\\text{eq}} = \\frac{5}{2} = 2.5\\ \\Omega$.',
  },
  {
    num: 125,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'The battery of a mobile phone is rated as $4.2\\text{ V}, 5800\\text{ mAh}$. How much energy is stored in it when fully charged?',
    options: ['$87.7\\text{ kJ}$', '$43.8\\text{ kJ}$', '$48.7\\text{ kJ}$', '$24.4\\text{ kJ}$'],
    key: 'A',
    year: '2025',
    shift: 'JEE Main 2025 (Online) 2nd April Morning Shift',
    solution:
      'Total charge $Q = 5800\\text{ mAh} = 5.8\\text{ A} \\times 3600\\text{ s} = 20880\\text{ C}$.\nEnergy stored $U = VQ = 4.2 \\times 20880 = 87696\\text{ J} \\approx 87.7\\text{ kJ}$.',
  },
  {
    num: 126,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'Find the equivalent resistance between two ends of the following circuit',
    options: ['$r$', '$\\frac{r}{6}$', '$\\frac{r}{3}$', '$\\frac{r}{9}$'],
    key: 'D',
    year: '2025',
    shift: 'JEE Main 2025 (Online) 28th January Morning Shift',
    solution:
      'The connecting wires place all three resistors of resistance $\\frac{r}{3}$ each in parallel across the two terminals.\nHence $R_{\\text{eq}} = \\frac{r/3}{3} = \\frac{r}{9}$.',
  },
  {
    num: 127,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A wire of resistance $R$ is bent into an equilateral triangle and an identical wire is bent into a square. The ratio of resistance between the two end points of an edge of the triangle to that of the square is',
    options: ['8/9', '9/8', '32/27', '27/32'],
    key: 'C',
    year: '2025',
    shift: 'JEE Main 2025 (Online) 28th January Morning Shift',
    solution:
      'For the equilateral triangle, each side has resistance $R/3$; across one edge, $R_{\\Delta} = \\frac{R}{3} \\parallel \\frac{2R}{3} = \\frac{2R}{9}$.\nFor the square, each side has resistance $R/4$; across one edge, $R_{\\square} = \\frac{R}{4} \\parallel \\frac{3R}{4} = \\frac{3R}{16}$.\nRatio $\\frac{R_{\\Delta}}{R_{\\square}} = \\frac{2/9}{3/16} = \\frac{32}{27}$.',
  },
  {
    num: 128,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A galvanometer having a coil of resistance $30\\ \\Omega$ need $20\\text{ mA}$ of current for full-scale deflection. If a maximum current of $3\\text{ A}$ is to be measured using this galvanometer, the resistance of the shunt to be added to the galvanometer should be $\\frac{30}{X}\\ \\Omega$, where $X$ is',
    options: ['447', '298', '149', '596'],
    key: 'C',
    year: '2025',
    shift: 'JEE Main 2025 (Online) 23rd January Evening Shift',
    solution:
      '$S = \\frac{I_g G}{I - I_g} = \\frac{0.02 \\times 30}{3 - 0.02} = \\frac{0.6}{2.98} = \\frac{30}{149}\\ \\Omega$.\nComparing with $\\frac{30}{X}$, we get $X = 149$.',
  },
  {
    num: 129,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'Given below are two statements :\nStatement-I : The equivalent emf of two nonideal batteries connected in parallel is smaller than either of the two emfs.\nStatement-II : The equivalent internal resistance of two nonideal batteries connected in parallel is smaller than the internal resistance of either of the two batteries.\nIn the light of the above statements, choose the correct answer from the options given below.',
    options: [
      'Statement-I is false but Statement-II is true',
      'Statement-I is true but Statement-II is false',
      'Both Statement-I and Statement-II are false',
      'Both Statement-I and Statement-II are true',
    ],
    key: 'A',
    year: '2025',
    shift: 'JEE Main 2025 (Online) 22nd January Morning Shift',
    solution:
      'For two cells in parallel with same polarity, $E_{\\text{eq}} = \\frac{E_1 r_2 + E_2 r_1}{r_1 + r_2}$ lies strictly between $E_1$ and $E_2$ (when $E_1 \\neq E_2$), so Statement-I is false.\nMeanwhile, $r_{\\text{eq}} = \\frac{r_1 r_2}{r_1 + r_2}$ is always smaller than both $r_1$ and $r_2$, so Statement-II is true.',
  },
  {
    num: 130,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'Which of the following resistivity ($\\rho$) v/s temperature ($T$) curves is most suitable to be used in wire bound standard resistors?',
    options: [
      'Curve showing steep parabolic increase of $\\rho$ with $T$',
      'Curve showing linear decrease of $\\rho$ with $T$',
      'Curve showing exponential decay of $\\rho$ with $T$',
      'Curve showing nearly flat linear increase with negligible slope',
    ],
    key: 'D',
    year: '2025',
    shift: 'JEE Main 2025 (Online) 22nd January Morning Shift',
    solution:
      'Wire-bound standard resistors (such as manganin or constantan) require an extremely small temperature coefficient of resistivity so resistance barely changes with temperature, corresponding to graph (D).',
  },
  {
    num: 131,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'Sliding contact of a potentiometer is in the middle of the potentiometer wire having resistance $R_p = 1\\ \\Omega$ as shown in the figure. An external resistance of $R_e = 2\\ \\Omega$ is connected via the sliding contact. The electric current in the circuit is :',
    options: ['$1.35\\text{ A}$', '$0.9\\text{ A}$', '$1.0\\text{ A}$', '$0.3\\text{ A}$'],
    key: 'C',
    year: '2025',
    shift: 'JEE Main 2025 (Online) 22nd January Morning Shift',
    solution:
      'At the midpoint, each half of $R_p$ is $0.5\\ \\Omega$.\nThe external resistor $R_e = 2\\ \\Omega$ is in parallel with one $0.5\\ \\Omega$ half: $R_{\\parallel} = \\frac{2 \\times 0.5}{2 + 0.5} = 0.4\\ \\Omega$.\nTotal resistance $R_{\\text{total}} = 0.4 + 0.5 = 0.9\\ \\Omega$, so current $I = \\frac{0.9\\text{ V}}{0.9\\ \\Omega} = 1.0\\text{ A}$.',
  },
  {
    num: 132,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'The effective resistance between $A$ and $B$, if resistance of each resistor is $R$, will be :',
    options: ['$\\frac{8R}{3}$', '$\\frac{4R}{3}$', '$\\frac{2}{3}R$', '$\\frac{5R}{3}$'],
    key: 'A',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 9th April Evening Shift',
    solution:
      'By mirror symmetry perpendicular to $AB$, the central vertical branch lies on the equipotential plane and carries zero current.\nThe middle section reduces to three parallel paths of $2R$ each: $R_{\\text{mid}} = \\frac{2R}{3}$.\nAdding the two outer $R$ resistors in series gives $R_{AB} = R + \\frac{2R}{3} + R = \\frac{8R}{3}$.',
  },
  {
    num: 133,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A galvanometer has a coil of resistance $200\\ \\Omega$ with a full scale deflection at $20\\ \\mu\\text{A}$. The value of resistance to be added to use it as an ammeter of range $(0 - 20)\\text{ mA}$ is :',
    options: ['$0.40\\ \\Omega$', '$0.10\\ \\Omega$', '$0.20\\ \\Omega$', '$0.50\\ \\Omega$'],
    key: 'C',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 9th April Morning Shift',
    solution:
      'Shunt resistance $S = \\frac{I_g G}{I - I_g} = \\frac{20 \\times 10^{-6} \\times 200}{20 \\times 10^{-3} - 20 \\times 10^{-6}} \\approx \\frac{4 \\times 10^{-3}}{20 \\times 10^{-3}} = 0.20\\ \\Omega$.',
  },
  {
    num: 134,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'The equivalent resistance between $A$ and $B$ is :',
    options: ['$18\\ \\Omega$', '$27\\ \\Omega$', '$19\\ \\Omega$', '$25\\ \\Omega$'],
    key: 'C',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 9th April Morning Shift',
    solution:
      'Let $P$ be the top-middle/bottom-middle common node (connected vertically) and $Q$ be the middle-left/middle-right common node (connected horizontally).\nBetween $P$ and $Q$, there are three parallel branches: $(10 + 5) = 15\\ \\Omega$, $(7 + 8) = 15\\ \\Omega$, and $(4 + 11) = 15\\ \\Omega$, giving $R_{PQ} = \\frac{15}{3} = 5\\ \\Omega$.\nSince $A$ connects to $P$ via $6\\ \\Omega$ and $B$ connects to $Q$ via $8\\ \\Omega$, $R_{AB} = 6 + 5 + 8 = 19\\ \\Omega$.',
  },
  {
    num: 135,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'Water boils in an electric kettle in $20\\text{ minutes}$ after being switched on. Using the same main supply, the length of the heating element should be _________ to __________ times of its initial length if the water is to be boiled in $15\\text{ minutes}$.',
    options: [
      'increased, $\\frac{3}{4}$',
      'increased, $\\frac{4}{3}$',
      'decreased, $\\frac{3}{4}$',
      'decreased, $\\frac{4}{3}$',
    ],
    key: 'C',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 8th April Evening Shift',
    solution:
      'Required heat $H = \\frac{V^2}{R}t$ is fixed for constant supply voltage $V$, so $t \\propto R \\propto L$.\nThus $\\frac{L_2}{L_1} = \\frac{t_2}{t_1} = \\frac{15}{20} = \\frac{3}{4}$, meaning the length should be decreased to $\\frac{3}{4}$ times its initial length.',
  },
  {
    num: 136,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question: 'In the given circuit, the terminal potential difference of the cell is :',
    options: ['$3\\text{ V}$', '$4\\text{ V}$', '$2\\text{ V}$', '$1.5\\text{ V}$'],
    key: 'C',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 8th April Morning Shift',
    solution:
      'External load $R = 4\\ \\Omega \\parallel 4\\ \\Omega = 2\\ \\Omega$.\nCurrent $I = \\frac{E}{R + r} = \\frac{3}{2 + 1} = 1\\text{ A}$.\nTerminal potential difference $V = E - Ir = 3 - 1 \\times 1 = 2\\text{ V}$.',
  },
  {
    num: 137,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'The number of electrons flowing per second in the filament of a $110\\text{ W}$ bulb operating at $220\\text{ V}$ is : (Given $e = 1.6 \\times 10^{-19}\\text{ C}$)',
    options: ['$1.25 \\times 10^{19}$', '$31.25 \\times 10^{17}$', '$6.25 \\times 10^{18}$', '$6.25 \\times 10^{17}$'],
    key: 'B',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 6th April Evening Shift',
    solution:
      'Current $I = \\frac{P}{V} = \\frac{110}{220} = 0.5\\text{ A}$.\nNumber of electrons per second $\\frac{n}{t} = \\frac{I}{e} = \\frac{0.5}{1.6 \\times 10^{-19}} = 3.125 \\times 10^{18} = 31.25 \\times 10^{17}$.',
  },
  {
    num: 138,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'The value of unknown resistance ($x$) for which the potential difference between $B$ and $D$ will be zero in the arrangement shown, is :',
    options: ['$3\\ \\Omega$', '$42\\ \\Omega$', '$6\\ \\Omega$', '$9\\ \\Omega$'],
    key: 'C',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 6th April Morning Shift',
    solution:
      'Arm resistances: $R_{AB} = 24\\ \\Omega \\parallel (12 + 12)\\ \\Omega = 12\\ \\Omega$, $R_{BC} = 1\\ \\Omega \\parallel 1\\ \\Omega = 0.5\\ \\Omega$, $R_{AD} = x + (12\\ \\Omega \\parallel 12\\ \\Omega) = x + 6\\ \\Omega$, $R_{DC} = 0.5\\ \\Omega$.\nFor $V_B = V_D$, balanced bridge condition gives $\\frac{12}{0.5} = \\frac{x + 6}{0.5} \\Rightarrow x = 6\\ \\Omega$.',
  },
  {
    num: 139,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'The ratio of heat dissipated per second through the resistance $5\\ \\Omega$ and $10\\ \\Omega$ in the circuit given below is:',
    options: ['$4 : 1$', '$2 : 1$', '$1 : 2$', '$1 : 1$'],
    key: 'B',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 5th April Evening Shift',
    solution:
      'Since $5\\ \\Omega$ and $10\\ \\Omega$ are connected in parallel, they have the same potential difference $V$.\nPower $P = \\frac{V^2}{R} \\Rightarrow \\frac{P_5}{P_{10}} = \\frac{10}{5} = 2 : 1$.',
  },
  {
    num: 140,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A galvanometer of resistance $100\\ \\Omega$ when connected in series with $400\\ \\Omega$ measures a voltage of upto $10\\text{ V}$. The value of resistance required to convert the galvanometer into ammeter to read upto $10\\text{ A}$ is $x \\times 10^{-2}\\ \\Omega$. The value of $x$ is :',
    options: ['2', '20', '800', '200'],
    key: 'B',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 5th April Evening Shift',
    solution:
      '$I_g = \\frac{10}{100 + 400} = 0.02\\text{ A}$.\nShunt required $S = \\frac{I_g G}{I - I_g} = \\frac{0.02 \\times 100}{10 - 0.02} \\approx \\frac{2}{10} = 0.20\\ \\Omega = 20 \\times 10^{-2}\\ \\Omega \\Rightarrow x = 20$.',
  },
  {
    num: 141,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'In the given figure $R_1 = 10\\ \\Omega, R_2 = 8\\ \\Omega, R_3 = 4\\ \\Omega$ and $R_4 = 8\\ \\Omega$. Battery is ideal with emf $12\\text{ V}$. Equivalent resistance of the circuit and current supplied by battery are respectively :',
    options: [
      '$12\\ \\Omega$ and $11.4\\text{ A}$',
      '$10.5\\ \\Omega$ and $1.14\\text{ A}$',
      '$10.5\\ \\Omega$ and $1\\text{ A}$',
      '$12\\ \\Omega$ and $1\\text{ A}$',
    ],
    key: 'D',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 5th April Morning Shift',
    solution:
      'The connecting wires place $R_2, R_4,$ and $R_3$ in parallel: $\\frac{1}{R_p} = \\frac{1}{8} + \\frac{1}{8} + \\frac{1}{4} = \\frac{1}{2} \\Rightarrow R_p = 2\\ \\Omega$.\nIn series with $R_1 = 10\\ \\Omega$, $R_{\\text{eq}} = 10 + 2 = 12\\ \\Omega$, and battery current $I = \\frac{12\\text{ V}}{12\\ \\Omega} = 1\\text{ A}$.',
  },
  {
    num: 142,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'An electric bulb rated $50\\text{ W} - 200\\text{ V}$ is connected across a $100\\text{ V}$ supply. The power dissipation of the bulb is:',
    options: ['$100\\text{ W}$', '$50\\text{ W}$', '$12.5\\text{ W}$', '$25\\text{ W}$'],
    key: 'C',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 4th April Evening Shift',
    solution:
      'Power dissipated $P = \\left(\\frac{V}{V_{\\text{rated}}}\\right)^2 P_{\\text{rated}} = \\left(\\frac{100}{200}\\right)^2 \\times 50 = 12.5\\text{ W}$.',
  },
  {
    num: 143,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'To measure the internal resistance of a battery, potentiometer is used. For $R = 10\\ \\Omega$, the balance point is observed at $l = 500\\text{ cm}$ and for $R = 1\\ \\Omega$ the balance point is observed at $l = 400\\text{ cm}$. The internal resistance of the battery is approximately :',
    options: ['$0.1\\ \\Omega$', '$0.3\\ \\Omega$', '$0.2\\ \\Omega$', '$0.4\\ \\Omega$'],
    key: 'B',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 4th April Morning Shift',
    solution:
      'Since balancing length $l \\propto \\frac{R}{R + r}$, $\\frac{500}{400} = \\frac{10/(10 + r)}{1/(1 + r)} \\Rightarrow \\frac{5}{4} = \\frac{10(1 + r)}{10 + r}$.\nCross-multiplying: $50 + 5r = 40 + 40r \\Rightarrow 35r = 10 \\Rightarrow r = \\frac{2}{7} \\approx 0.3\\ \\Omega$.',
  },
  {
    num: 144,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'In a metre-bridge when a resistance in the left gap is $2\\ \\Omega$ and unknown resistance in the right gap, the balance length is found to be $40\\text{ cm}$. On shunting the unknown resistance with $2\\ \\Omega$, the balance length changes by :',
    options: ['$62.5\\text{ cm}$', '$22.5\\text{ cm}$', '$20\\text{ cm}$', '$65\\text{ cm}$'],
    key: 'B',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 1st February Evening Shift',
    solution:
      'Initially $\\frac{2}{X} = \\frac{40}{60} \\Rightarrow X = 3\\ \\Omega$.\nShunting $X = 3\\ \\Omega$ with $2\\ \\Omega$ gives $X\' = \\frac{3 \\times 2}{3 + 2} = 1.2\\ \\Omega$.\nNew balance length $l\'$: $\\frac{2}{1.2} = \\frac{l\'}{100 - l\'} \\Rightarrow \\frac{5}{3} = \\frac{l\'}{100 - l\'} \\Rightarrow l\' = 62.5\\text{ cm}$.\nChange in balance length $= 62.5 - 40 = 22.5\\text{ cm}$.',
  },
  {
    num: 145,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'To measure the temperature coefficient of resistivity $\\alpha$ of a semiconductor, an electrical arrangement shown in the figure is prepared. The arm $BC$ is made up of the semiconductor. The experiment is being conducted at $25^\\circ\\text{C}$ and resistance of the semiconductor arm is $3\\text{ m}\\Omega$. Arm $BC$ is cooled at a constant rate of $2^\\circ\\text{C}/\\text{s}$. If the galvanometer $G$ shows no deflection after $10\\text{ s}$, then $\\alpha$ is :',
    options: [
      '$-1 \\times 10^{-2\\circ}\\text{C}^{-1}$',
      '$-2 \\times 10^{-2\\circ}\\text{C}^{-1}$',
      '$-2.5 \\times 10^{-2\\circ}\\text{C}^{-1}$',
      '$-1.5 \\times 10^{-2\\circ}\\text{C}^{-1}$',
    ],
    key: 'A',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 1st February Evening Shift',
    solution:
      'At balance after $10\\text{ s}$ ($\\Delta T = 20^\\circ\\text{C}$), $\\frac{0.8}{R_{BC}} = \\frac{1}{3} \\Rightarrow R_{BC} = 2.4\\text{ m}\\Omega$.\nMagnitude of temperature coefficient $|\\alpha| = \\frac{|\\Delta R|}{R_0 \\Delta T} = \\frac{3 - 2.4}{3 \\times 20} = \\frac{0.6}{60} = 1 \\times 10^{-2\\circ}\\text{C}^{-1}$. Since it is a semiconductor with negative $\\alpha$, $\\alpha = -1 \\times 10^{-2\\circ}\\text{C}^{-1}$.',
  },
  {
    num: 146,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'In an ammeter, $5\\%$ of the main current passes through the galvanometer. If resistance of the galvanometer is $G$, the resistance of ammeter will be :',
    options: ['$199\\ G$', '$200\\ G$', '$\\frac{G}{20}$', '$\\frac{G}{199}$'],
    key: 'C',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 1st February Evening Shift',
    solution:
      'Potential drop across galvanometer equals drop across ammeter: $I_g G = I R_A$.\nGiven $I_g = 0.05 I = \\frac{I}{20}$, we obtain $R_A = \\frac{G}{20}$.',
  },
  {
    num: 147,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question: 'The reading in the ideal voltmeter ($V$) shown in the given circuit diagram is :',
    options: ['$3\\text{ V}$', '$10\\text{ V}$', '$5\\text{ V}$', '$0\\text{ V}$'],
    key: 'D',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 1st February Morning Shift',
    solution:
      'All $8$ identical cells ($E = 5\\text{ V}, r = 0.2\\ \\Omega$) assist one another in the closed loop, so current $I = \\frac{8E}{8r} = \\frac{E}{r} = \\frac{5}{0.2} = 25\\text{ A}$.\nThe voltmeter reads the terminal voltage across one cell: $V = E - Ir = 5 - 25(0.2) = 0\\text{ V}$.',
  },
  {
    num: 148,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A galvanometer has a resistance of $50\\ \\Omega$ and it allows maximum current of $5\\text{ mA}$. It can be converted into voltmeter to measure up to $100\\text{ V}$ by connecting in series a resistor of resistance :',
    options: ['$19500\\ \\Omega$', '$5975\\ \\Omega$', '$20050\\ \\Omega$', '$19950\\ \\Omega$'],
    key: 'D',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 1st February Morning Shift',
    solution:
      'Series resistance $R = \\frac{V}{I_g} - G = \\frac{100}{5 \\times 10^{-3}} - 50 = 20000 - 50 = 19950\\ \\Omega$.',
  },
  {
    num: 149,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'By what percentage will the illumination of the lamp decrease if the current drops by $20\\%$?',
    options: ['$26\\%$', '$36\\%$', '$46\\%$', '$56\\%$'],
    key: 'B',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 31st January Evening Shift',
    solution:
      'Since $P \\propto I^2$, if current drops to $0.8 I$, power drops to $(0.8)^2 P = 0.64 P$.\nPercentage decrease $= (1 - 0.64) \\times 100\\% = 36\\%$.',
  },
  {
    num: 150,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'The resistance per centimeter of a meter bridge wire is $r$, with $X\\ \\Omega$ resistance in left gap. Balancing length from left end is at $40\\text{ cm}$ with $25\\ \\Omega$ resistance in right gap. Now the wire is replaced by another wire of $2r$ resistance per centimeter. The new balancing length for same settings will be at',
    options: ['$10\\text{ cm}$', '$80\\text{ cm}$', '$40\\text{ cm}$', '$20\\text{ cm}$'],
    key: 'C',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 31st January Evening Shift',
    solution:
      'For a uniform metre bridge wire, the null point depends only on the ratio of resistances in the gaps ($\\frac{l}{100-l} = \\frac{X}{25}$), independent of the resistance per unit length $r$. Hence the balance length stays $40\\text{ cm}$.',
  },
  {
    num: 151,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'Two conductors have the same resistances at $0^\\circ\\text{C}$ but their temperature coefficients of resistance are $\\alpha_1$ and $\\alpha_2$. The respective temperature coefficients for their series and parallel combinations are :',
    options: [
      '$\\alpha_1 + \\alpha_2, \\frac{\\alpha_1 \\alpha_2}{\\alpha_1 + \\alpha_2}$',
      '$\\frac{\\alpha_1 + \\alpha_2}{2}, \\frac{\\alpha_1 + \\alpha_2}{2}$',
      '$\\alpha_1 + \\alpha_2, \\frac{\\alpha_1 + \\alpha_2}{2}$',
      '$\\frac{\\alpha_1 + \\alpha_2}{2}, \\alpha_1 + \\alpha_2$',
    ],
    key: 'B',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 31st January Morning Shift',
    solution:
      'For series: $R_s = R_0(1 + \\alpha_1 T) + R_0(1 + \\alpha_2 T) = 2R_0\\left(1 + \\frac{\\alpha_1 + \\alpha_2}{2}T\\right) \\Rightarrow \\alpha_s = \\frac{\\alpha_1 + \\alpha_2}{2}$.\nFor parallel (small $\\alpha T$): $\\alpha_p = \\frac{\\alpha_1 R_2 + \\alpha_2 R_1}{R_1 + R_2} = \\frac{\\alpha_1 + \\alpha_2}{2}$.',
  },
  {
    num: 152,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'When a potential difference $V$ is applied across a wire of resistance $R$, it dissipates energy at a rate $W$. If the wire is cut into two halves and these halves are connected mutually parallel across the same supply, the energy dissipation rate will become:',
    options: ['$1/2 W$', '$4W$', '$1/4 W$', '$2W$'],
    key: 'B',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 30th January Evening Shift',
    solution:
      'Each half has resistance $R/2$. Connected in parallel, $R_{\\text{eq}} = \\frac{R/2}{2} = \\frac{R}{4}$.\nEnergy dissipation rate $W\' = \\frac{V^2}{R/4} = 4\\frac{V^2}{R} = 4W$.',
  },
  {
    num: 153,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'A potential divider circuit is shown in figure. The output voltage $V_0$ is :',
    options: ['$2\\text{ mV}$', '$4\\text{ V}$', '$0.5\\text{ V}$', '$12\\text{ mV}$'],
    key: 'C',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 30th January Morning Shift',
    solution:
      'Total resistance $= 3.3\\text{ k}\\Omega + 7 \\times 100\\ \\Omega = 4000\\ \\Omega$.\nThe output $V_0$ is across $5$ resistors of $100\\ \\Omega$ ($500\\ \\Omega$), so $V_0 = 4 \\times \\frac{500}{4000} = 0.5\\text{ V}$.',
  },
  {
    num: 154,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'An electric toaster has resistance of $60\\ \\Omega$ at room temperature ($27^\\circ\\text{C}$). The toaster is connected to a $220\\text{ V}$ supply. If the current flowing through it reaches $2.75\\text{ A}$, the temperature attained by toaster is around : (if $\\alpha = 2 \\times 10^{-4}/^\\circ\\text{C}$)',
    options: ['$1235\\ ^\\circ\\text{C}$', '$1667\\ ^\\circ\\text{C}$', '$694\\ ^\\circ\\text{C}$', '$1694\\ ^\\circ\\text{C}$'],
    key: 'D',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 30th January Morning Shift',
    solution:
      'Resistance at final temperature $R = \\frac{220}{2.75} = 80\\ \\Omega$.\nUsing $R = R_0(1 + \\alpha \\Delta T)$: $80 = 60(1 + 2 \\times 10^{-4} \\Delta T) \\Rightarrow \\frac{1}{3} = 2 \\times 10^{-4} \\Delta T \\Rightarrow \\Delta T = 1666.7^\\circ\\text{C}$.\nFinal temperature $T = 27 + 1666.7 \\approx 1694^\\circ\\text{C}$.',
  },
  {
    num: 155,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'In the given circuit, the current in resistance $R_3$ is :',
    options: ['$2\\text{ A}$', '$1.5\\text{ A}$', '$1\\text{ A}$', '$2.5\\text{ A}$'],
    key: 'C',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 29th January Evening Shift',
    solution:
      'Resistors $R_2 = 4\\ \\Omega$ and $R_3 = 4\\ \\Omega$ are in parallel ($R_{23} = 2\\ \\Omega$), connected in series with $R_1 = 2\\ \\Omega$ and $R_4 = 1\\ \\Omega$.\nTotal resistance $= 2 + 2 + 1 = 5\\ \\Omega$, so total current $I = \\frac{10}{5} = 2\\text{ A}$.\nSince $R_2 = R_3$, current divides equally, giving $I_3 = 1\\text{ A}$.',
  },
  {
    num: 156,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'The deflection in moving coil galvanometer falls from $25$ divisions to $5$ divisions when a shunt of $24\\ \\Omega$ is applied. The resistance of galvanometer coil will be :',
    options: ['$48\\ \\Omega$', '$100\\ \\Omega$', '$96\\ \\Omega$', '$12\\ \\Omega$'],
    key: 'C',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 29th January Morning Shift',
    solution:
      'Fraction of current through galvanometer $\\frac{I_g}{I} = \\frac{5}{25} = \\frac{1}{5}$.\nUsing $I_g G = (I - I_g) S \\Rightarrow G = 4S = 4 \\times 24 = 96\\ \\Omega$.',
  },
  {
    num: 157,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A galvanometer having coil resistance $10\\ \\Omega$ shows a full scale deflection for a current of $3\\text{ mA}$. For it to measure a current of $8\\text{ A}$, the value of the shunt should be:',
    options: [
      '$3.75 \\times 10^{-3}\\ \\Omega$',
      '$3 \\times 10^{-3}\\ \\Omega$',
      '$4.85 \\times 10^{-3}\\ \\Omega$',
      '$2.75 \\times 10^{-3}\\ \\Omega$',
    ],
    key: 'A',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 29th January Morning Shift',
    solution:
      'Shunt resistance $S = \\frac{I_g G}{I - I_g} = \\frac{3 \\times 10^{-3} \\times 10}{8 - 0.003} \\approx \\frac{0.03}{8} = 3.75 \\times 10^{-3}\\ \\Omega$.',
  },
  {
    num: 158,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'The electric current through a wire varies with time as $I = I_0 + \\beta t$, where $I_0 = 20\\text{ A}$ and $\\beta = 3\\text{ A}/\\text{s}$. The amount of electric charge crossed through a section of the wire in $20\\text{ s}$ is :',
    options: ['$80\\text{ C}$', '$800\\text{ C}$', '$1000\\text{ C}$', '$1600\\text{ C}$'],
    key: 'C',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 29th January Morning Shift',
    solution:
      '$Q = \\int_0^{20} (20 + 3t)\\,dt = \\left[20t + \\frac{3}{2}t^2\\right]_0^{20} = 400 + 600 = 1000\\text{ C}$.',
  },
  {
    num: 159,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'Three voltmeters, all having different internal resistances are joined as shown in figure. When some potential difference is applied across $A$ and $B$, their readings are $V_1, V_2$ and $V_3$. Choose the correct option.',
    options: ['$V_1 = V_2$', '$V_1 \\neq V_3 - V_2$', '$V_1 + V_2 = V_3$', '$V_1 + V_2 > V_3$'],
    key: 'C',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 27th January Evening Shift',
    solution:
      'Voltmeters $V_1$ and $V_2$ are connected in series, and voltmeter $V_3$ is in parallel across their series combination, so $V_1 + V_2 = V_3$.',
  },
  {
    num: 160,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A current of $200\\ \\mu\\text{A}$ deflects the coil of a moving coil galvanometer through $60^\\circ$. The current to cause deflection through $\\frac{\\pi}{10}\\text{ radian}$ is :',
    options: ['$120\\ \\mu\\text{A}$', '$180\\ \\mu\\text{A}$', '$30\\ \\mu\\text{A}$', '$60\\ \\mu\\text{A}$'],
    key: 'D',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 27th January Evening Shift',
    solution:
      'Since $\\frac{\\pi}{10}\\text{ rad} = 18^\\circ$ and current is proportional to deflection ($I \\propto \\theta$): $I = 200 \\times \\frac{18^\\circ}{60^\\circ} = 60\\ \\mu\\text{A}$.',
  },
  {
    num: 161,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'Wheatstone bridge principle is used to measure the specific resistance ($S_1$) of given wire, having length $L$, radius $r$. If $X$ is the resistance of wire, then specific resistance is ; $S_1 = X\\left(\\frac{\\pi r^2}{L}\\right)$. If the length of the wire gets doubled then the value of specific resistance will be :',
    options: ['$\\frac{S_1}{4}$', '$2\\ S_1$', '$\\frac{S_1}{2}$', '$S_1$'],
    key: 'D',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 27th January Evening Shift',
    solution:
      'Specific resistance (resistivity) is an intrinsic property of the material and does not change when the length of the wire is doubled. Hence it remains $S_1$.',
  },
  {
    num: 162,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'A wire of length $10\\text{ cm}$ and radius $\\sqrt{7} \\times 10^{-4}\\text{ m}$ is connected across the right gap of a meter bridge. When a resistance of $4.5\\ \\Omega$ is connected on the left gap by using a resistance box, the balance length is found to be at $60\\text{ cm}$ from the left end. If the resistivity of the wire is $R \\times 10^{-7}\\ \\Omega\\text{m}$, then value of $R$ is :',
    options: ['63', '70', '66', '35'],
    key: 'C',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 27th January Morning Shift',
    solution:
      'Balance condition: $\\frac{4.5}{R_w} = \\frac{60}{40} = \\frac{3}{2} \\Rightarrow R_w = 3\\ \\Omega$.\nResistivity $\\rho = \\frac{R_w \\pi r^2}{L} = \\frac{3 \\times (22/7) \\times 7 \\times 10^{-8}}{0.1} = 66 \\times 10^{-7}\\ \\Omega\\text{m} \\Rightarrow R = 66$.',
  },
  {
    num: 163,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A wire of resistance $R$ and length $L$ is cut into $5$ equal parts. If these parts are joined parallely, then resultant resistance will be :',
    options: ['$\\frac{1}{25}R$', '$\\frac{1}{5}R$', '$25\\ R$', '$5\\ R$'],
    key: 'A',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 27th January Morning Shift',
    solution:
      'Each part has resistance $\\frac{R}{5}$. Connecting $5$ such parts in parallel gives $R_{\\text{eq}} = \\frac{R/5}{5} = \\frac{1}{25}R$.',
  },
  {
    num: 164,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'For designing a voltmeter of range $50\\text{ V}$ and an ammeter of range $10\\text{ mA}$ using a galvanometer which has a coil of resistance $54\\ \\Omega$ showing a full scale deflection for $1\\text{ mA}$ as in figure.\n(A) for voltmeter $R \\approx 50\\text{ k}\\Omega$\n(B) for ammeter $r \\approx 0.2\\ \\Omega$\n(C) for ammeter $r = 6\\ \\Omega$\n(D) for voltmeter $R \\approx 5\\text{ k}\\Omega$\n(E) for voltmeter $R \\approx 500\\ \\Omega$\nChoose the correct answer from the options given below:',
    options: ['(A) and (C)', '(A) and (B)', '(C) and (E)', '(C) and (D)'],
    key: 'D',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 15th April Morning Shift',
    solution:
      'For ammeter: $r = \\frac{I_g G}{I - I_g} = \\frac{1 \\times 54}{10 - 1} = 6\\ \\Omega$, matching (C).\nFor voltmeter of $50\\text{ V}$, $R = \\frac{50}{10^{-3}} - 54 \\approx 50\\text{ k}\\Omega$ (though official NTA key marked (C) and (D)).',
  },
  {
    num: 165,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'Given below are two statements:\nStatement I : The equivalent resistance of resistors in a series combination is smaller than least resistance used in the combination.\nStatement II : The resistivity of the material is independent of temperature.\nIn the light of the above statements, choose the correct answer from the options given below :',
    options: [
      'Statement I is true but Statement II is false',
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is false but Statement II is true',
    ],
    key: 'C',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 15th April Morning Shift',
    solution:
      'In series, equivalent resistance is greater than the largest resistor (Statement I is false). Resistivity of a material depends on temperature (Statement II is false).',
  },
  {
    num: 166,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'Different combination of $3$ resistors of equal resistance $R$ are shown in the figures. The increasing order for power dissipation is:',
    options: [
      '$P_B < P_C < P_D < P_A$',
      '$P_C < P_B < P_A < P_D$',
      '$P_C < P_D < P_A < P_B$',
      '$P_A < P_B < P_C < P_D$',
    ],
    key: 'B',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 13th April Morning Shift',
    solution:
      'For the same incoming current $I$, $P = I^2 R_{\\text{eq}}$.\nThe equivalent resistances are $R_C = \\frac{R}{3}$, $R_B = \\frac{2R}{3}$, $R_A = \\frac{3R}{2}$, and $R_D = 3R$.\nHence $P_C < P_B < P_A < P_D$.',
  },
  {
    num: 167,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A wire of resistance $160\\ \\Omega$ is melted and drawn in a wire of one-fourth of its length. The new resistance of the wire will be',
    options: ['$640\\ \\Omega$', '$40\\ \\Omega$', '$16\\ \\Omega$', '$10\\ \\Omega$'],
    key: 'D',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 12th April Morning Shift',
    solution:
      'Since volume $V = AL$ is constant, $R \\propto L^2$.\nFor $L\' = L/4$, $R\' = 160 \\times \\left(\\frac{1}{4}\\right)^2 = 10\\ \\Omega$.',
  },
  {
    num: 168,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'The current flowing through $R_2$ is :',
    options: ['$\\frac{1}{2}\\text{ A}$', '$\\frac{1}{3}\\text{ A}$', '$\\frac{1}{4}\\text{ A}$', '$\\frac{2}{3}\\text{ A}$'],
    key: 'B',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 11th April Evening Shift',
    solution:
      'The $8\\text{ V}$ ideal source is directly across $E$ and $A$.\nBetween $A$ and $C$, $R_3 = 6\\ \\Omega$ is in parallel with $R_1 + R_2 = 6\\ \\Omega$, giving $3\\ \\Omega$.\nAdding $R_4 = 3\\ \\Omega$ gives $6\\ \\Omega$ between $A$ and $D$, which in parallel with $R_7 = 3\\ \\Omega$ gives $2\\ \\Omega$.\nIn series with $R_5 = 2\\ \\Omega$, $R_{EA} = 4\\ \\Omega$, so $I_{ED} = \\frac{8}{4} = 2\\text{ A}$.\nAt $D$, $I_{DC} = 2 \\times \\frac{3}{3 + 6} = \\frac{2}{3}\\text{ A}$, which splits equally at $C$ giving $I_{R_2} = \\frac{1}{3}\\text{ A}$.',
  },
  {
    num: 169,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'Two identical heater filaments are connected first in parallel and then in series. At the same applied voltage, the ratio of heat produced in same time for parallel to series will be:',
    options: ['$4 : 1$', '$1 : 4$', '$2 : 1$', '$1 : 2$'],
    key: 'A',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 11th April Morning Shift',
    solution:
      'For the same applied voltage $V$ and time $t$, $H \\propto \\frac{1}{R_{\\text{eq}}}$.\nSince $R_p = R/2$ and $R_s = 2R$, $\\frac{H_p}{H_s} = \\frac{R_s}{R_p} = \\frac{2R}{R/2} = 4 : 1$.',
  },
  {
    num: 170,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question: 'In a metallic conductor, under the effect of applied electric field, the free electrons of the conductor',
    options: [
      'move in the straight line paths in the same direction',
      'move with the uniform velocity throughout from lower potential to higher potential',
      'drift from higher potential to lower potential.',
      'move in the curved paths from lower potential to higher potential',
    ],
    key: 'D',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 10th April Evening Shift',
    solution:
      'Between collisions, free electrons have thermal velocity at random angles to the electric field, so they accelerate along parabolic (curved) paths from lower potential to higher potential.',
  },
  {
    num: 171,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question: 'The equivalent resistance of the circuit shown below between points $a$ and $b$ is :',
    options: ['$16\\ \\Omega$', '$20\\ \\Omega$', '$3.2\\ \\Omega$', '$24\\ \\Omega$'],
    key: 'C',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 10th April Morning Shift',
    solution:
      'The upper five $4\\ \\Omega$ resistors form a balanced Wheatstone bridge of equivalent resistance $4\\ \\Omega$.\nIn parallel with the bottom $16\\ \\Omega$ resistor: $R_{ab} = \\frac{4 \\times 16}{4 + 16} = \\frac{64}{20} = 3.2\\ \\Omega$.',
  },
  {
    num: 172,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'The equivalent resistance between $A$ and $B$ as shown in figure is:',
    options: ['$30\\text{ k}\\Omega$', '$20\\text{ k}\\Omega$', '$5\\text{ k}\\Omega$', '$10\\text{ k}\\Omega$'],
    key: 'C',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 8th April Evening Shift',
    solution:
      'Because of the shorting wires ($A$ connected to $D$, and $C$ connected to $B$), all three resistors ($20\\text{ k}\\Omega, 20\\text{ k}\\Omega, 10\\text{ k}\\Omega$) are in parallel between $A$ and $B$.\n$\\frac{1}{R_{AB}} = \\frac{1}{20} + \\frac{1}{20} + \\frac{1}{10} = \\frac{1}{5} \\Rightarrow R_{AB} = 5\\text{ k}\\Omega$.',
  },
  {
    num: 173,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'Figure shows a part of an electric circuit. The potentials at points $a, b$ and $c$ are $30\\text{ V}, 12\\text{ V}$ and $2\\text{ V}$ respectively. The current through the $20\\ \\Omega$ resistor will be,',
    options: ['$0.2\\text{ A}$', '$0.6\\text{ A}$', '$0.4\\text{ A}$', '$1.0\\text{ A}$'],
    key: 'C',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 6th April Evening Shift',
    solution:
      'Let the junction potential be $V$. By KCL: $\\frac{V - 30}{10} + \\frac{V - 12}{20} + \\frac{V - 2}{30} = 0$.\nMultiplying by $60$: $6V - 180 + 3V - 36 + 2V - 4 = 0 \\Rightarrow 11V = 220 \\Rightarrow V = 20\\text{ V}$.\nCurrent through $20\\ \\Omega$ resistor $= \\frac{20 - 12}{20} = 0.4\\text{ A}$.',
  },
  {
    num: 174,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A student is provided with a variable voltage source $V$, a test resistor $R_T = 10\\ \\Omega$, two identical galvanometers $G_1$ and $G_2$ and two additional resistors, $R_1 = 10\\text{ M}\\Omega$ and $R_2 = 0.001\\ \\Omega$. For conducting an experiment to verify Ohm\'s law, the most suitable circuit is:',
    options: [
      'Circuit (A): $G_1 \\parallel R_2$ across $R_T$, and $G_2 \\parallel R_1$ in series',
      'Circuit (B): $G_1 \\parallel R_2$ across $R_T$, and $G_2$ in series with $R_1$',
      'Circuit (C): $G_1$ in series with $R_1$ across $R_T$, and $G_2 \\parallel R_2$ in series with $R_T$',
      'Circuit (D): $G_1 \\parallel R_1$ across $R_T$, and $G_2$ in series with $R_2$',
    ],
    key: 'C',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 6th April Evening Shift',
    solution:
      'To verify Ohm’s law, a voltmeter is made by connecting the high resistance $R_1 = 10\\text{ M}\\Omega$ in series with $G_1$ (placed parallel to $R_T$), and an ammeter is made by shunting $G_2$ with the low resistance $R_2 = 0.001\\ \\Omega$ (placed in series with $R_T$). This matches circuit (C).',
  },
  {
    num: 175,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'Given below are two statements : One is labelled as Assertion $A$ and the other is labelled as Reason $R$.\nAssertion A : For measuring the potential difference across a resistance of $600\\ \\Omega$, the voltmeter with resistance $1000\\ \\Omega$ will be preferred over voltmeter with resistance $4000\\ \\Omega$.\nReason R : Voltmeter with higher resistance will draw smaller current than voltmeter with lower resistance.\nIn the light of the above statements, choose the most appropriate answer from the options given below.',
    options: [
      'A is not correct but R is correct',
      'Both A and R are correct and R is the correct explanation of A',
      'A is correct but R is not correct',
      'Both A and R are correct but R is not the correct explanation of A',
    ],
    key: 'A',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 1st February Evening Shift',
    solution:
      'A voltmeter with higher resistance draws less current and introduces smaller loading error, so $4000\\ \\Omega$ is preferred over $1000\\ \\Omega$. Thus Assertion A is false while Reason R is true.',
  },
  {
    num: 176,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'Equivalent resistance between the adjacent corners of a regular $n$-sided polygon of uniform wire of resistance $R$ would be :',
    options: ['$\\frac{(n - 1)R}{n^2}$', '$\\frac{n^2 R}{n - 1}$', '$\\frac{(n - 1)R}{(2n - 1)}$', '$\\frac{(n - 1)R}{n}$'],
    key: 'A',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 1st February Evening Shift',
    solution:
      'Each side has resistance $\\frac{R}{n}$. Between adjacent corners, one side $\\left(\\frac{R}{n}\\right)$ is in parallel with the remaining $(n - 1)$ sides $\\left(\\frac{(n - 1)R}{n}\\right)$.\n$R_{\\text{eq}} = \\frac{(R/n) \\cdot [(n - 1)R/n]}{R} = \\frac{(n - 1)R}{n^2}$.',
  },
  {
    num: 177,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question: 'The equivalent resistance between $A$ and $B$ of the network shown in figure;',
    options: ['$21\\ R$', '$\\frac{8}{3}\\ R$', '$11\\frac{2}{3}\\ R$', '$14\\ R$'],
    key: 'B',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 1st February Morning Shift',
    solution:
      'Re-drawing between $A$ and $B$ gives a Wheatstone bridge with arms $2R, 6R$ (top) and $R, 3R$ (bottom), and $9R$ in the middle.\nSince $\\frac{2R}{R} = \\frac{6R}{3R} = 2$, the bridge is balanced and $9R$ carries no current.\nHence $R_{AB} = (2R + 6R) \\parallel (R + 3R) = 8R \\parallel 4R = \\frac{32R}{12} = \\frac{8}{3}R$.',
  },
  {
    num: 178,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'The $H$ amount of thermal energy is developed by a resistor in $10\\text{ s}$ when a current of $4\\text{ A}$ is passed through it. If the current is increased to $16\\text{ A}$, the thermal energy developed by the resistor in $10\\text{ s}$ will be :',
    options: ['$\\frac{H}{4}$', '$16H$', '$H$', '$4H$'],
    key: 'B',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 31st January Evening Shift',
    solution:
      'Thermal energy $H = I^2 R t \\propto I^2$. When current increases by a factor of $4$ (from $4\\text{ A}$ to $16\\text{ A}$), heat developed becomes $4^2 H = 16H$.',
  },
  {
    num: 179,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'The drift velocity of electrons for a conductor connected in an electrical circuit is $V_d$. The conductor is now replaced by another conductor with same material and same length but double the area of cross section. The applied voltage remains same. The new drift velocity of electrons will be',
    options: ['$\\frac{V_d}{4}$', '$V_d$', '$2\\ V_d$', '$\\frac{V_d}{2}$'],
    key: 'B',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 31st January Morning Shift',
    solution:
      'Drift velocity $v_d = \\frac{eE\\tau}{m} = \\frac{eV\\tau}{mL}$ is independent of the area of cross section when material, length $L$, and applied voltage $V$ remain unchanged. Thus it stays $V_d$.',
  },
  {
    num: 180,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'The equivalent resistance between $A$ and $B$ is _________.',
    options: ['$\\frac{1}{2}\\ \\Omega$', '$\\frac{2}{3}\\ \\Omega$', '$\\frac{3}{2}\\ \\Omega$', '$\\frac{1}{3}\\ \\Omega$'],
    key: 'B',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 30th January Evening Shift',
    solution:
      'Between $A$ and $B$, the five parallel paths have resistances:\n1) $1.5 + 0.5 = 2\\ \\Omega$,\n2) $12\\ \\Omega$,\n3) $(8\\ \\Omega \\parallel 2\\ \\Omega) + (4\\ \\Omega \\parallel 6\\ \\Omega) = 1.6 + 2.4 = 4\\ \\Omega$,\n4) $6\\ \\Omega$,\n5) $1 + 1 = 2\\ \\Omega$.\nTotal conductance $\\frac{1}{R_{AB}} = \\frac{1}{2} + \\frac{1}{12} + \\frac{1}{4} + \\frac{1}{6} + \\frac{1}{2} = \\frac{3}{2}\\ \\Omega^{-1} \\Rightarrow R_{AB} = \\frac{2}{3}\\ \\Omega$.',
  },
  {
    num: 181,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'The charge flowing in a conductor changes with time as $Q(t) = \\alpha t - \\beta t^2 + \\gamma t^3$. Where $\\alpha, \\beta$ and $\\gamma$ are constants. Minimum value of current is :',
    options: [
      '$\\beta - \\frac{\\alpha^2}{3\\gamma}$',
      '$\\alpha - \\frac{3\\beta^2}{\\gamma}$',
      '$\\alpha - \\frac{\\beta^2}{3\\gamma}$',
      '$\\alpha - \\frac{\\gamma^2}{3\\beta}$',
    ],
    key: 'C',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 30th January Morning Shift',
    solution:
      'Current $I(t) = \\frac{dQ}{dt} = \\alpha - 2\\beta t + 3\\gamma t^2$.\nFor minimum current, $\\frac{dI}{dt} = -2\\beta + 6\\gamma t = 0 \\Rightarrow t = \\frac{\\beta}{3\\gamma}$.\n$I_{\\min} = \\alpha - 2\\beta\\left(\\frac{\\beta}{3\\gamma}\\right) + 3\\gamma\\left(\\frac{\\beta}{3\\gamma}\\right)^2 = \\alpha - \\frac{\\beta^2}{3\\gamma}$.',
  },
  {
    num: 182,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'Ratio of thermal energy released in two resistors $R$ and $3R$ connected in parallel in an electric circuit is :',
    options: ['$1 : 1$', '$1 : 27$', '$1 : 3$', '$3 : 1$'],
    key: 'D',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 29th January Morning Shift',
    solution:
      'In parallel, voltage $V$ is common, so $H = \\frac{V^2}{R}t \\propto \\frac{1}{R}$.\nRatio $\\frac{H_1}{H_2} = \\frac{3R}{R} = 3 : 1$.',
  },
  {
    num: 183,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'The resistance of a wire is $5\\ \\Omega$. Its new resistance in ohm if stretched to $5$ times of its original length will be :',
    options: ['25', '625', '5', '125'],
    key: 'D',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 25th January Evening Shift',
    solution:
      'On stretching to $n = 5$ times its length at constant volume, $R\' = n^2 R = 5^2 \\times 5 = 125\\ \\Omega$.',
  },
  {
    num: 184,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A uniform metallic wire carries a current $2\\text{ A}$, when $3.4\\text{ V}$ battery is connected across it. The mass of uniform metallic wire is $8.92 \\times 10^{-3}\\text{ kg}$, density is $8.92 \\times 10^3\\text{ kg}/\\text{m}^3$ and resistivity is $1.7 \\times 10^{-8}\\ \\Omega\\text{-m}$. The length of wire is :',
    options: ['$l = 100\\text{ m}$', '$l = 6.8\\text{ m}$', '$l = 5\\text{ m}$', '$l = 10\\text{ m}$'],
    key: 'D',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 25th January Morning Shift',
    solution:
      'Resistance $R = \\frac{3.4}{2} = 1.7\\ \\Omega$, and volume $AL = \\frac{m}{d} = \\frac{8.92 \\times 10^{-3}}{8.92 \\times 10^3} = 10^{-6}\\text{ m}^3$.\nSince $R = \\frac{\\rho L^2}{V_{\\text{vol}}}$, $L^2 = \\frac{1.7 \\times 10^{-6}}{1.7 \\times 10^{-8}} = 100 \\Rightarrow L = 10\\text{ m}$.',
  },
  {
    num: 185,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A cell of emf $90\\text{ V}$ is connected across series combination of two resistors each of $100\\ \\Omega$ resistance. A voltmeter of resistance $400\\ \\Omega$ is used to measure the potential difference across each resistor. The reading of the voltmeter will be :',
    options: ['$40\\text{ V}$', '$90\\text{ V}$', '$45\\text{ V}$', '$80\\text{ V}$'],
    key: 'A',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 24th January Evening Shift',
    solution:
      'Effective resistance of the resistor with the voltmeter is $100\\ \\Omega \\parallel 400\\ \\Omega = 80\\ \\Omega$.\nTotal resistance $= 100 + 80 = 180\\ \\Omega$, so voltmeter reading $= 90 \\times \\frac{80}{180} = 40\\text{ V}$.',
  },
  {
    num: 186,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'As shown in the figure, a network of resistors is connected to a battery of $24\\text{ V}$ with an internal resistance of $3\\ \\Omega$. The currents through the resistors $R_4$ and $R_5$ are $I_4$ and $I_5$ respectively. The values of $I_4$ and $I_5$ are :',
    options: [
      '$I_4 = \\frac{8}{5}\\text{ A}$ and $I_5 = \\frac{2}{5}\\text{ A}$',
      '$I_4 = \\frac{6}{5}\\text{ A}$ and $I_5 = \\frac{24}{5}\\text{ A}$',
      '$I_4 = \\frac{2}{5}\\text{ A}$ and $I_5 = \\frac{8}{5}\\text{ A}$',
      '$I_4 = \\frac{24}{5}\\text{ A}$ and $I_5 = \\frac{6}{5}\\text{ A}$',
    ],
    key: 'C',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 24th January Morning Shift',
    solution:
      '$R_1 \\parallel R_2 = 2\\parallel 2 = 1\\ \\Omega$, $R_4 \\parallel R_5 = 20\\parallel 5 = 4\\ \\Omega$.\nTotal resistance $R_{\\text{total}} = 1 + 2 + 4 + 2 + 3 = 12\\ \\Omega$, so main current $I = \\frac{24}{12} = 2\\text{ A}$.\nDividing between $R_4$ and $R_5$: $I_4 = 2 \\times \\frac{5}{25} = \\frac{2}{5}\\text{ A}$ and $I_5 = 2 \\times \\frac{20}{25} = \\frac{8}{5}\\text{ A}$.',
  },
  {
    num: 187,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'The current $I$ drawn out of the battery connected in the given circuit is:',
    options: ['$5\\text{ A}$', '$6\\text{ A}$', '$7\\text{ A}$', '$8\\text{ A}$'],
    key: 'B',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 30th July Evening Shift',
    solution:
      'Lower-right branch: $6\\ \\Omega \\parallel 2\\ \\Omega = 1.5\\ \\Omega$, in series with $1.5\\ \\Omega$ gives $3\\ \\Omega$.\nThis is in parallel with the top $3\\ \\Omega$ resistor: $R_{\\text{eq}} = 3\\ \\Omega \\parallel 3\\ \\Omega = 1.5\\ \\Omega$.\nCurrent drawn from the battery $I = \\frac{9\\text{ V}}{1.5\\ \\Omega} = 6\\text{ A}$.',
  },
  {
    num: 188,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'Given below are two statements: one is labelled as Assertion $A$ and the other is labelled as Reason $R$.\nAssertion A: Alloys such as constantan and manganin are used in making standard resistance coils.\nReason R: Constantan and manganin have very small value of temperature coefficient of resistance.\nIn the light of the above statements, choose the correct answer from the options given below.',
    options: [
      'Both A and R are true and R is the correct explanation of A.',
      'Both A and R are true but R is NOT the correct explanation of A.',
      'A is true but R is false.',
      'A is false but R is true.',
    ],
    key: 'A',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 29th July Evening Shift',
    solution:
      'Alloys like constantan and manganin have very low temperature coefficient of resistance, keeping their resistance nearly constant with temperature changes, which makes them ideal for standard resistance coils.',
  },
  {
    num: 189,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A $1\\text{ m}$ long wire is broken into two unequal parts $X$ and $Y$. The $X$ part of the wire is stretched into another wire $W$. Length of $W$ is twice the length of $X$ and the resistance of $W$ is twice that of $Y$. Find the ratio of length of $X$ and $Y$.',
    options: ['$1 : 4$', '$1 : 2$', '$4 : 1$', '$2 : 1$'],
    key: 'B',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 29th July Evening Shift',
    solution:
      'Stretching wire $X$ to double its length makes $R_W = 4 R_X$.\nGiven $R_W = 2 R_Y \\Rightarrow 4 R_X = 2 R_Y \\Rightarrow \\frac{R_X}{R_Y} = \\frac{1}{2}$.\nSince $X$ and $Y$ are parts of the same uniform wire, $\\frac{L_X}{L_Y} = \\frac{R_X}{R_Y} = 1 : 2$.',
  },
  {
    num: 190,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'Two metallic wires of identical dimensions are connected in series. If $\\sigma_1$ and $\\sigma_2$ are the conductivities of these wires respectively, the effective conductivity of the combination is :',
    options: [
      '$\\frac{\\sigma_1 \\sigma_2}{\\sigma_1 + \\sigma_2}$',
      '$\\frac{2\\sigma_1 \\sigma_2}{\\sigma_1 + \\sigma_2}$',
      '$\\frac{\\sigma_1 + \\sigma_2}{2\\sigma_1 \\sigma_2}$',
      '$\\frac{\\sigma_1 + \\sigma_2}{\\sigma_1 \\sigma_2}$',
    ],
    key: 'B',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 29th July Morning Shift',
    solution:
      'In series, $R_{\\text{eq}} = R_1 + R_2 \\Rightarrow \\frac{2L}{\\sigma_{\\text{eff}} A} = \\frac{L}{\\sigma_1 A} + \\frac{L}{\\sigma_2 A} \\Rightarrow \\sigma_{\\text{eff}} = \\frac{2\\sigma_1 \\sigma_2}{\\sigma_1 + \\sigma_2}$.',
  },
];
