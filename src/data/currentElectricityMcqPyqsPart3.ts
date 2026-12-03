import { CurrentTopic, RawCurrentQuestion } from './currentElectricityNumPyqs';

// JEE Main Current Electricity Chapter-Wise PYQs (MCQ Q283–Q372)
export const RAW_CURRENT_MCQ_PYQS_PART3: RawCurrentQuestion[] = [
  {
    num: 283,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A heating element has a resistance of $100\\ \\Omega$ at room temperature. When it is connected to a supply of $220\\text{ V}$, a steady current of $2\\text{ A}$ passes in it and temperature is $500^\\circ\\text{C}$ more than room temperature. What is the temperature coefficient of resistance of the heating element ?',
    options: [
      '$0.5 \\times 10^{-4}\\ ^\\circ\\text{C}^{-1}$',
      '$5 \\times 10^{-4}\\ ^\\circ\\text{C}^{-1}$',
      '$1 \\times 10^{-4}\\ ^\\circ\\text{C}^{-1}$',
      '$2 \\times 10^{-4}\\ ^\\circ\\text{C}^{-1}$',
    ],
    key: 'D',
    year: '2018',
    shift: 'JEE Main 2018 (Online) 16th April Morning Slot',
    solution:
      'At steady state, $R = \\frac{V}{I} = \\frac{220}{2} = 110\\ \\Omega$.\nUsing $R = R_0(1 + \\alpha \\Delta T)$: $110 = 100(1 + \\alpha \\times 500) \\Rightarrow 500\\alpha = 0.1 \\Rightarrow \\alpha = 2 \\times 10^{-4}\\ ^\\circ\\text{C}^{-1}$.',
  },
  {
    num: 284,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A galvanometer with its coil resistance $25\\ \\Omega$ requires a current of $1\\text{ mA}$ for its full deflection. In order to construct an ammeter to read upto a current of $2\\text{ A}$, the approximate value of the shunt resistance should be :',
    options: [
      '$2.5 \\times 10^{-3}\\ \\Omega$',
      '$1.25 \\times 10^{-2}\\ \\Omega$',
      '$1.25 \\times 10^{-3}\\ \\Omega$',
      '$2.5 \\times 10^{-2}\\ \\Omega$',
    ],
    key: 'B',
    year: '2018',
    shift: 'JEE Main 2018 (Online) 16th April Morning Slot',
    solution:
      'Shunt resistance $S = \\frac{I_g G}{I - I_g} = \\frac{10^{-3} \\times 25}{2 - 10^{-3}} \\approx \\frac{0.025}{2} = 1.25 \\times 10^{-2}\\ \\Omega$.',
  },
  {
    num: 285,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'In a circuit for finding the resistance of a galvanometer by half deflection method, a $6\\text{ V}$ battery and a high resistance of $11\\text{ k}\\Omega$ are used. The figure of merit of the galvanometer is $60\\ \\mu\\text{A/division}$. In the absence of shunt resistance, the galvanometer produces a deflection of $\\theta = 9$ divisions when current flows in the circuit. The value of the shunt resistance that can cause the deflection of $\\theta/2$, is closest to :',
    options: ['$500\\ \\Omega$', '$220\\ \\Omega$', '$55\\ \\Omega$', '$110\\ \\Omega$'],
    key: 'D',
    year: '2018',
    shift: 'JEE Main 2018 (Online) 16th April Morning Slot',
    solution:
      'Current in galvanometer without shunt $I_g = 9 \\times 60\\ \\mu\\text{A} = 540\\ \\mu\\text{A}$.\nFrom $I_g = \\frac{E}{R + G}$, $11000 + G = \\frac{6}{540 \\times 10^{-6}} \\approx 11111\\ \\Omega \\Rightarrow G \\approx 111\\ \\Omega$.\nIn half-deflection method, $S \\approx G \\approx 110\\ \\Omega$.',
  },
  {
    num: 286,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'Two batteries with e.m.f $12\\text{ V}$ and $13\\text{ V}$ are connected in parallel across a load resistor of $10\\ \\Omega$. The internal resistances of the two batteries are $1\\ \\Omega$ and $2\\ \\Omega$ respectively. The voltage across the load lies between :',
    options: [
      '$11.7\\text{ V}$ and $11.8\\text{ V}$',
      '$11.6\\text{ V}$ and $11.7\\text{ V}$',
      '$11.5\\text{ V}$ and $11.6\\text{ V}$',
      '$11.4\\text{ V}$ and $11.5\\text{ V}$',
    ],
    key: 'C',
    year: '2018',
    shift: 'JEE Main 2018 (Offline)',
    solution:
      'By Millman’s theorem, $E_{\\text{eq}} = \\frac{12/1 + 13/2}{1/1 + 1/2} = \\frac{37}{3}\\text{ V}$ and $r_{\\text{eq}} = \\frac{1 \\times 2}{1 + 2} = \\frac{2}{3}\\ \\Omega$.\nLoad voltage $V = E_{\\text{eq}} \\frac{R}{R + r_{\\text{eq}}} = \\frac{37}{3} \\times \\frac{10}{10 + 2/3} = \\frac{370}{32} = 11.5625\\text{ V}$, which lies between $11.5\\text{ V}$ and $11.6\\text{ V}$.',
  },
  {
    num: 287,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'On interchanging the resistances, the balance point of a meter bridge shifts to the left by $10\\text{ cm}$. The resistance of their series combination is $1\\text{ k}\\Omega$. How much was the resistance on the left slot before interchanging the resistances?',
    options: ['$910\\ \\Omega$', '$990\\ \\Omega$', '$505\\ \\Omega$', '$550\\ \\Omega$'],
    key: 'D',
    year: '2018',
    shift: 'JEE Main 2018 (Offline)',
    solution:
      'Let initial balance point be $l$. On interchanging, new balance point is $100 - l = l - 10 \\Rightarrow 2l = 110 \\Rightarrow l = 55\\text{ cm}$.\nSince $R_1 + R_2 = 1000\\ \\Omega$ and $\\frac{R_1}{R_2} = \\frac{55}{45}$, we get $R_1 = \\frac{55}{100} \\times 1000 = 550\\ \\Omega$.',
  },
  {
    num: 288,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A copper rod of cross-sectional area $A$ carries a uniform current $I$ through it. At temperature $T$, if the volume charge density of the rod is $\\rho$, how long will the charges take to travel a distance $d$ ?',
    options: [
      '$\\frac{2\\rho d A}{I}$',
      '$\\frac{2\\rho d A}{I T}$',
      '$\\frac{\\rho d A}{I}$',
      '$\\frac{\\rho d A}{I T}$',
    ],
    key: 'C',
    year: '2018',
    shift: 'JEE Main 2018 (Online) 15th April Evening Slot',
    solution:
      'Current $I = \\rho A v_d$, where $v_d$ is the drift speed.\nTime taken to travel distance $d$ is $t = \\frac{d}{v_d} = \\frac{\\rho d A}{I}$.',
  },
  {
    num: 289,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'A constant voltages is applied between two ends of a metallic wire. If the length is halved and the radius of the wire is doubled, the rate of heat developed in the wire will be :',
    options: ['Doubled', 'Halved', 'Unchanged', 'Increased $8$ times'],
    key: 'D',
    year: '2018',
    shift: 'JEE Main 2018 (Online) 15th April Evening Slot',
    solution:
      'Resistance $R = \\frac{\\rho l}{\\pi r^2}$. When $l \\to l/2$ and $r \\to 2r$, $R\' = \\frac{R}{2 \\times 4} = \\frac{R}{8}$.\nRate of heat developed $P = \\frac{V^2}{R} \\Rightarrow P\' = 8P$ (increased $8$ times).',
  },
  {
    num: 290,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'In a meter bridge, as shown in the figure, it is given that resistance $Y = 12.5\\ \\Omega$ and that the balance is obtained at a distance $39.5\\text{ cm}$ from end $A$ (by Jockey $J$). After interchanging the resistances $X$ and $Y$, a new balance point is found at a distance $l_2$ from end $A$. What are the value of $X$ and $l_2$ ?',
    options: [
      '$8.16\\ \\Omega$ and $60.5\\text{ cm}$',
      '$19.15\\ \\Omega$ and $39.5\\text{ cm}$',
      '$8.16\\ \\Omega$ and $39.5\\text{ cm}$',
      '$19.15\\ \\Omega$ and $60.5\\text{ cm}$',
    ],
    key: 'A',
    year: '2018',
    shift: 'JEE Main 2018 (Online) 15th April Morning Slot',
    solution:
      'Initially $\\frac{X}{Y} = \\frac{39.5}{100 - 39.5} = \\frac{39.5}{60.5} \\Rightarrow X = 12.5 \\times \\frac{39.5}{60.5} \\approx 8.16\\ \\Omega$.\nAfter interchanging $X$ and $Y$, the new balance length from $A$ is $l_2 = 100 - 39.5 = 60.5\\text{ cm}$.',
  },
  {
    num: 291,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'In the given circuit all resistances are of value $R\\text{ ohm}$ each. The equivalent resistance between $A$ and $B$ is :',
    options: ['$2R$', '$3R$', '$\\frac{5R}{3}$', '$\\frac{5R}{2}$'],
    key: 'A',
    year: '2018',
    shift: 'JEE Main 2018 (Online) 15th April Morning Slot',
    solution:
      'Starting from the rightmost end, the two resistors in series/parallel reduce successively (since rightmost loops reduce to $R$ in parallel with $R$ until the leftmost branch), leaving $R_{AB} = R + R = 2R$.',
  },
  {
    num: 292,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A uniform wire of length $l$ and radius $r$ has a resistance of $100\\ \\Omega$. It is recast into a wire of radius $\\frac{r}{2}$. The resistance of new wire will be :',
    options: ['$1600\\ \\Omega$', '$400\\ \\Omega$', '$200\\ \\Omega$', '$100\\ \\Omega$'],
    key: 'A',
    year: '2017',
    shift: 'JEE Main 2017 (Online) 9th April Morning Slot',
    solution:
      'Since volume is conserved, $R \\propto \\frac{1}{r^4}$.\nWhen radius becomes $r/2$, $R\' = 100 \\times 2^4 = 1600\\ \\Omega$.',
  },
  {
    num: 293,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'The figure shows three circuits I, II and III which are connected to a $3\\text{ V}$ battery. If the powers dissipated by the configurations I, II and III are $P_1, P_2$ and $P_3$ respectively, then :',
    options: ['$P_1 > P_2 > P_3$', '$P_1 > P_3 > P_2$', '$P_2 > P_1 > P_3$', '$P_3 > P_2 > P_1$'],
    key: 'C',
    year: '2017',
    shift: 'JEE Main 2017 (Online) 9th April Morning Slot',
    solution:
      'Calculating equivalent resistances of the $1\\ \\Omega$ networks: $R_{\\text{I}} = 1\\ \\Omega$ (balanced Wheatstone bridge), $R_{\\text{II}} = 0.5\\ \\Omega$ (two $1\\ \\Omega$ branches in parallel with the central $1\\ \\Omega$ shorted out? More precisely, $R_{\\text{II}} = 0.5\\ \\Omega$), and $R_{\\text{III}} = 2\\ \\Omega$.\nSince $P = \\frac{V^2}{R}$, $P_2 > P_1 > P_3$.',
  },
  {
    num: 294,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'In a meter bridge experiment resistances are connected as shown in the figure. Initially resistance $P = 4\\ \\Omega$ and the neutral point $N$ is at $60\\text{ cm}$ from $A$. Now an unknown resistance $R$ is connected in series to $P$ and the new position of the neutral point is at $80\\text{ cm}$ from $A$. The value of unknown resistance $R$ is :',
    options: ['$\\frac{33}{5}\\ \\Omega$', '$6\\ \\Omega$', '$7\\ \\Omega$', '$\\frac{20}{3}\\ \\Omega$'],
    key: 'D',
    year: '2017',
    shift: 'JEE Main 2017 (Online) 9th April Morning Slot',
    solution:
      'Initially $\\frac{4}{Q} = \\frac{60}{40} = \\frac{3}{2} \\Rightarrow Q = \\frac{8}{3}\\ \\Omega$.\nAfter connecting $R$ in series with $P$, $\\frac{4 + R}{Q} = \\frac{80}{20} = 4 \\Rightarrow 4 + R = \\frac{32}{3} \\Rightarrow R = \\frac{20}{3}\\ \\Omega$.',
  },
  {
    num: 295,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'A $9\\text{ V}$ battery with internal resistance of $0.5\\ \\Omega$ is connected across an infinite network as shown in the figure. All ammeters $A_1, A_2, A_3$ and voltmeter $V$ are ideal.\nChoose correct statement.',
    options: [
      'Reading of $A_1$ is $2\\text{ A}$',
      'Reading of $A_1$ is $18\\text{ A}$',
      'Reading of $V$ is $9\\text{ V}$',
      'Reading of $V$ is $7\\text{ V}$',
    ],
    key: 'A',
    year: '2017',
    shift: 'JEE Main 2017 (Online) 8th April Morning Slot',
    solution:
      'Let $R_{\\text{eq}}$ be the equivalent resistance of the infinite ladder. Then $R_{\\text{eq}} = 1 + 1 + \\frac{4 R_{\\text{eq}}}{4 + R_{\\text{eq}}} \\Rightarrow R_{\\text{eq}}^2 - 2R_{\\text{eq}} - 8 = 0 \\Rightarrow R_{\\text{eq}} = 4\\ \\Omega$.\nCurrent $I_1 = \\frac{9}{4 + 0.5} = 2\\text{ A}$ (and voltmeter reading $V = 9 - 2 \\times 0.5 = 8\\text{ V}$).',
  },
  {
    num: 296,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'In the given circuit, the current in each resistance is:',
    options: ['$0\\text{ A}$', '$1\\text{ A}$', '$0.25\\text{ A}$', '$0.5\\text{ A}$'],
    key: 'A',
    year: '2017',
    shift: 'JEE Main 2017 (Offline)',
    solution:
      'The top and bottom branches both contain identical $2\\text{ V}$ cells oriented symmetrically, making the potential difference across every $1\\ \\Omega$ vertical resistor zero.\nHence current in each resistance is $0\\text{ A}$.',
  },
  {
    num: 297,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question: 'Which of the following statements is false?',
    options: [
      'Kirchhoff\'s second law represents energy conservation.',
      'Wheatstone bridge is the most sensitive when all the four resistances are of the same order of magnitude.',
      'In a balanced wheatstone bridge if the cell and the galvanometer are exchanged, the null point is disturbed.',
      'A rheostat can be used as a potential divider.',
    ],
    key: 'C',
    year: '2017',
    shift: 'JEE Main 2017 (Offline)',
    solution:
      'In a balanced Wheatstone bridge ($P/Q = R/S$), interchanging the cell and the galvanometer yields the condition $P/R = Q/S$, which is still satisfied—so the null point is not disturbed. Thus statement (C) is false.',
  },
  {
    num: 298,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'When a current of $5\\text{ mA}$ is passed through a galvanometer having a coil of resistance $15\\ \\Omega$, it shows full scale deflection. The value of the resistance to be put in series with the galvanometer to convert it into a voltmeter of range $0 - 10\\text{ V}$ is:',
    options: [
      '$4.005 \\times 10^3\\ \\Omega$',
      '$1.985 \\times 10^3\\ \\Omega$',
      '$2.535 \\times 10^3\\ \\Omega$',
      '$2.045 \\times 10^3\\ \\Omega$',
    ],
    key: 'B',
    year: '2017',
    shift: 'JEE Main 2017 (Offline)',
    solution:
      'Series resistance $R = \\frac{V}{I_g} - G = \\frac{10}{5 \\times 10^{-3}} - 15 = 2000 - 15 = 1985\\ \\Omega = 1.985 \\times 10^3\\ \\Omega$.',
  },
  {
    num: 299,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'The resistance of an electrical toaster has a temperature dependence given by $R(T) = R_0[1 + \\alpha(T - T_0)]$ in its range of operation. At $T_0 = 300\\text{ K}, R = 100\\ \\Omega$ and at $T = 500\\text{ K}, R = 120\\ \\Omega$. The toaster is connected to a voltage source at $200\\text{ V}$ and its temperature is raised at a constant rate from $300$ to $500\\text{ K}$ in $30\\text{ s}$. The total work done in raising the temperature is :',
    options: [
      '$400\\ln\\frac{1.5}{1.3}\\text{ J}$',
      '$200\\ln\\frac{2}{3}\\text{ J}$',
      '$60000\\ln\\frac{6}{5}\\text{ J}$',
      '$300\\text{ J}$',
    ],
    key: 'C',
    year: '2016',
    shift: 'JEE Main 2016 (Online) 10th April Morning Slot',
    solution:
      'From $120 = 100[1 + \\alpha(500 - 300)]$, $\\alpha = 10^{-3}\\text{ K}^{-1}$.\nSince $\\frac{dT}{dt} = \\frac{200}{30} = \\frac{20}{3}\\text{ K/s}$, total electrical work $W = \\int_0^{30} \\frac{V^2}{R(T)}\\,dt = \\frac{3}{20} \\int_{300}^{500} \\frac{200^2}{100[1 + 10^{-3}(T - 300)]}\\,dT = 60 \\times 10^3 \\ln\\left(\\frac{1.2}{1}\\right) = 60000\\ln\\frac{6}{5}\\text{ J}$.',
  },
  {
    num: 300,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A galvanometer has a $50$ division scale. Battery has no internal resistance. It is found that there is deflection of $40$ divisions when $R = 2400\\ \\Omega$. Deflection becomes $20$ divisions when resistance taken from resistance box is $4900\\ \\Omega$. Then we can conclude :',
    options: [
      'Resistance of galvanometer is $200\\ \\Omega$',
      'Full scale deflection current is $2\\text{ mA}$.',
      'Current sensitivity of galvanometer is $20\\ \\mu\\text{A/division}$.',
      'Resistance required on R.B. for a deflection of $10$ divisions is $9800\\ \\Omega$.',
    ],
    key: 'C',
    year: '2016',
    shift: 'JEE Main 2016 (Online) 10th April Morning Slot',
    solution:
      'Since current $I \\propto \\theta$, $\\frac{40}{20} = \\frac{4900 + G}{2400 + G} \\Rightarrow G = 100\\ \\Omega$.\nFor $40$ divisions, $I = \\frac{2}{2400 + 100} = 0.8\\text{ mA} = 800\\ \\mu\\text{A}$.\nHence current sensitivity $= \\frac{800\\ \\mu\\text{A}}{40\\text{ divisions}} = 20\\ \\mu\\text{A/division}$.',
  },
  {
    num: 301,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A $50\\ \\Omega$ resistance is connected to a battery of $5\\text{ V}$. A galvanometer of resistance $100\\ \\Omega$ is to be used as an ammeter to measure current through the resistance, for this a resistance $r_s$ is connected to the galvanometer. Which of the following connections should be employed if the measured current is within $1\\%$ of the current without the ammeter in the circuit ?',
    options: [
      '$r_s = 0.5\\ \\Omega$ in parallel with the galvanometer',
      '$r_s = 0.5\\ \\Omega$ in series with the galvanometer',
      '$r_s = 1\\ \\Omega$ in series with galvanometer',
      '$r_s = 1\\ \\Omega$ in parallel with galvanometer',
    ],
    key: 'A',
    year: '2016',
    shift: 'JEE Main 2016 (Online) 9th April Morning Slot',
    solution:
      'To limit the fractional drop in current to $\\le 1\\%$, ammeter resistance $R_A$ must satisfy $\\frac{R_A}{50 + R_A} \\le 0.01 \\Rightarrow R_A \\le 0.505\\ \\Omega$.\nConnecting $r_s = 0.5\\ \\Omega$ in parallel with $G = 100\\ \\Omega$ gives $R_A = \\frac{100 \\times 0.5}{100.5} \\approx 0.498\\ \\Omega < 0.505\\ \\Omega$.',
  },
  {
    num: 302,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'To know the resistance $G$ of a galvanometer by half deflection method, a battery of emf $V_E$ and resistance $R$ is used to deflect the galvanometer by angle $\\theta$. If a shunt of resistance $S$ is needed to get half deflection then $G, R$ and $S$ are related by the equation :',
    options: ['$2S(R + G) = RG$', '$S(R + G) = RG$', '$2S = G$', '$2G = S$'],
    key: 'B',
    year: '2016',
    shift: 'JEE Main 2016 (Online) 9th April Morning Slot',
    solution:
      'With shunt $S$ closed, galvanometer current is $\\frac{V_E}{R + \\frac{GS}{G + S}} \\cdot \\frac{S}{G + S} = \\frac{1}{2} \\frac{V_E}{R + G}$.\nSimplifying: $2S(R + G) = R(G + S) + GS \\Rightarrow RG = S(R + G)$.',
  },
  {
    num: 303,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'In the circuit shown, the resistance $r$ is a variable resistance. If for $r = fR$, the heat generation in $r$ is maximum then the value of $f$ is :',
    options: ['$\\frac{1}{4}$', '$\\frac{1}{2}$', '$\\frac{3}{4}$', '$1$'],
    key: 'B',
    year: '2016',
    shift: 'JEE Main 2016 (Online) 9th April Morning Slot',
    solution:
      'By Thevenin’s theorem, the equivalent internal resistance of the network across variable resistor $r$ is $R_{\\text{th}} = R \\parallel R = \\frac{R}{2}$.\nBy the maximum power transfer theorem, heat generation in $r$ is maximum when $r = R_{\\text{th}} = \\frac{R}{2}$, so $f = \\frac{1}{2}$.',
  },
  {
    num: 304,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A galvanometer having a coil resistance of $100\\ \\Omega$ gives a full scale deflection, when a current of $1\\text{ mA}$ is passed through it. The value of the resistance, which can convert this galvanometer into ammeter giving a full scale deflection for a current of $10\\text{ A}$, is :',
    options: ['$0.1\\ \\Omega$', '$3\\ \\Omega$', '$0.01\\ \\Omega$', '$2\\ \\Omega$'],
    key: 'C',
    year: '2016',
    shift: 'JEE Main 2016 (Offline)',
    solution:
      'Shunt resistance $S = \\frac{I_g G}{I - I_g} = \\frac{10^{-3} \\times 100}{10 - 10^{-3}} \\approx 0.01\\ \\Omega$.',
  },
  {
    num: 305,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'In the electric network shown, when no current flows through the $4\\ \\Omega$ resistor in the arm $EB$, the potential difference between the points $A$ and $D$ will be :',
    options: ['$3\\text{ V}$', '$4\\text{ V}$', '$5\\text{ V}$', '$6\\text{ V}$'],
    key: 'C',
    year: '2015',
    shift: 'JEE Main 2015 (Online) 11th April Morning Slot',
    solution:
      'Since no current flows through arm $EB$, $V_E - V_B = 4\\text{ V}$.\nTaking $V_B = 0\\text{ V}$, the $9\\text{ V}$ cell sets $V_A = 9\\text{ V}$ and $V_E = 4\\text{ V}$. Since $ED$ is a connecting wire, $V_D = V_E = 4\\text{ V}$.\nHence $V_A - V_D = 9 - 4 = 5\\text{ V}$.',
  },
  {
    num: 306,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'Suppose the drift velocity $v_d$ in a material varied with the applied electric field $E$ as $v_d \\propto \\sqrt{E}$. Then $V - I$ graph for a wire made of such a material is best given by :',
    options: [
      'Graph (A): Straight line ($V \\propto I$)',
      'Graph (B): Concave downward curve',
      'Graph (C): Concave upward parabola ($V \\propto I^2$)',
      'Graph (D): Bell-shaped curve',
    ],
    key: 'C',
    year: '2015',
    shift: 'JEE Main 2015 (Online) 10th April Morning Slot',
    solution:
      'Since $I = neAv_d \\propto \\sqrt{E} \\propto \\sqrt{V}$, we have $V \\propto I^2$.\nThus the $V$–$I$ curve is an upward-opening parabola passing through the origin, matching graph (C).',
  },
  {
    num: 307,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A $10\\text{ V}$ battery with internal resistance $1\\ \\Omega$ and a $15\\text{ V}$ battery with internal resistance $0.6\\ \\Omega$ are connected in parallel to a voltmeter (see figure). The reading in the voltmeter will be close to :',
    options: ['$11.9\\text{ V}$', '$12.5\\text{ V}$', '$13.1\\text{ V}$', '$24.5\\text{ V}$'],
    key: 'C',
    year: '2015',
    shift: 'JEE Main 2015 (Online) 10th April Morning Slot',
    solution:
      'For the two cells in parallel, $V = \\frac{E_1/r_1 + E_2/r_2}{1/r_1 + 1/r_2} = \\frac{10/1 + 15/0.6}{1/1 + 1/0.6} = \\frac{35}{8/3} = 13.125\\text{ V} \\approx 13.1\\text{ V}$.',
  },
  {
    num: 308,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'When $5\\text{ V}$ potential difference is applied across a wire of length $0.1\\text{ m}$, the drift speed of electrons is $2.5 \\times 10^{-4}\\text{ m s}^{-1}$. If the electron density in the wire is $8 \\times 10^{28}\\text{ m}^{-3}$, the resistivity of the material is close to :',
    options: [
      '$1.6 \\times 10^{-6}\\ \\Omega\\text{m}$',
      '$1.6 \\times 10^{-5}\\ \\Omega\\text{m}$',
      '$1.6 \\times 10^{-8}\\ \\Omega\\text{m}$',
      '$1.6 \\times 10^{-7}\\ \\Omega\\text{m}$',
    ],
    key: 'B',
    year: '2015',
    shift: 'JEE Main 2015 (Offline)',
    solution:
      'Using $\\rho = \\frac{E}{n e v_d} = \\frac{V / L}{n e v_d} = \\frac{5 / 0.1}{8 \\times 10^{28} \\times 1.6 \\times 10^{-19} \\times 2.5 \\times 10^{-4}} = \\frac{50}{3.2 \\times 10^6} \\approx 1.6 \\times 10^{-5}\\ \\Omega\\text{m}$.',
  },
  {
    num: 309,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'In the circuit shown, the current in the $1\\ \\Omega$ resistor is :',
    options: [
      '$0.13\\text{ A}$, from $Q$ to $P$',
      '$0.13\\text{ A}$, from $P$ to $Q$',
      '$1.3\\text{ A}$ from $P$ to $Q$',
      '$0\\text{ A}$',
    ],
    key: 'A',
    year: '2015',
    shift: 'JEE Main 2015 (Offline)',
    solution:
      'Taking $V_Q = 0\\text{ V}$, KCL at node $P$ gives $\\frac{V_P + 6}{3} + \\frac{V_P}{1} + \\frac{V_P - 9}{2 + 3} = 0$.\nSolving: $\\frac{23}{15} V_P = \\frac{9}{5} - 2 = -0.2 \\Rightarrow V_P = -0.13\\text{ V}$.\nHence current through the $1\\ \\Omega$ resistor is $0.13\\text{ A}$ from $Q$ to $P$.',
  },
  {
    num: 310,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'Four bulbs $B_1, B_2, B_3$ and $B_4$ of $100\\text{ W}$ each are connected to $220\\text{ V}$ main as shown in the figure. The reading in an ideal ammeter will be :',
    options: ['$0.45\\text{ A}$', '$0.90\\text{ A}$', '$1.35\\text{ A}$', '$1.80\\text{ A}$'],
    key: 'C',
    year: '2014',
    shift: 'JEE Main 2014 (Online) 19th April Morning Slot',
    solution:
      'Current through each $100\\text{ W}$ bulb at $220\\text{ V}$ is $I_b = \\frac{100}{220} \\approx 0.45\\text{ A}$.\nThe ammeter carries the combined current of three bulbs ($B_2, B_3, B_4$): $I = 3 \\times 0.45 = 1.35\\text{ A}$.',
  },
  {
    num: 311,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'In the circuit shown, current (in A) through the $50\\text{ V}$ and $30\\text{ V}$ batteries are, respectively :',
    options: ['$2.5$ and $3$', '$3.5$ and $2$', '$4.5$ and $1$', '$3$ and $2.5$'],
    key: 'C',
    year: '2014',
    shift: 'JEE Main 2014 (Online) 11th April Morning Slot',
    solution:
      'Potential difference across the $20\\ \\Omega$ resistor is $50\\text{ V}$ ($I_{20} = 2.5\\text{ A}$) and across the $10\\ \\Omega$ resistor is $30\\text{ V}$ ($I_{10} = 3\\text{ A}$).\nCurrent through the connecting $5\\ \\Omega + 5\\ \\Omega = 10\\ \\Omega$ loop is $\\frac{50 - 30}{10} = 2\\text{ A}$ from left to right.\nThus $I_{50\\text{V}} = 2.5 + 2 = 4.5\\text{ A}$ and $I_{30\\text{V}} = 3 - 2 = 1\\text{ A}$.',
  },
  {
    num: 312,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'In the circuit diagrams (A, B, C and D) shown below, $R$ is a high resistance and $S$ is a resistance of the order of galvanometer resistance $G$. The correct circuit, corresponding to the half deflection method for finding the resistance and figure of merit of galvanometer, is the circuit labelled as :',
    options: [
      'Circuit (A)',
      'Circuit (B)',
      'Circuit (C)',
      'Circuit (D)',
    ],
    key: 'D',
    year: '2014',
    shift: 'JEE Main 2014 (Online) 11th April Morning Slot',
    solution:
      'In the half-deflection method, the high resistance $R$ is connected in series with the battery, key $K_1$, and galvanometer $G$, while the shunt $S$ and key $K_2$ are connected in parallel across $G$. This corresponds to Circuit (D).',
  },
  {
    num: 313,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'A d.c. main supply of e.m.f. $220\\text{ V}$ is connected across a storage battery of e.m.f. $200\\text{ V}$ through a resistance of $1\\ \\Omega$. The battery terminals are connected to an external resistance \'$R$\'. The minimum value of \'$R$\', so that a current passes through the battery to charge it is :',
    options: ['$7\\ \\Omega$', '$9\\ \\Omega$', '$11\\ \\Omega$', 'Zero'],
    key: 'C',
    year: '2014',
    shift: 'JEE Main 2014 (Online) 9th April Morning Slot',
    solution:
      'For charging current to enter the positive terminal of the $200\\text{ V}$ battery, the potential difference across $R$ must exceed $200\\text{ V}$:\n$\\frac{220 R}{R + 1} > 200 \\Rightarrow 220R > 200R + 200 \\Rightarrow R > 10\\ \\Omega$.\nAmong the given choices, the minimum value is $11\\ \\Omega$.',
  },
  {
    num: 314,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'In a large building, there are $15$ bulbs of $40\\text{ W}$, $5$ bulbs of $100\\text{ W}$, $5$ fans of $80\\text{ W}$ and $1$ heater of $1\\text{ kW}$. The voltage of electric mains is $220\\text{ V}$. The minimum capacity of the main fuse of the building will be:',
    options: ['$8\\text{ A}$', '$10\\text{ A}$', '$12\\text{ A}$', '$14\\text{ A}$'],
    key: 'C',
    year: '2014',
    shift: 'JEE Main 2014 (Offline)',
    solution:
      'Total power $P = 15(40) + 5(100) + 5(80) + 1000 = 2500\\text{ W}$.\nMaximum current $I = \\frac{2500}{220} \\approx 11.36\\text{ A}$, so minimum fuse capacity is $12\\text{ A}$.',
  },
  {
    num: 315,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'Six equal resistances are connected between points $P, Q$ and $R$ as shown in the figure. Then net resistance will be maximum between :',
    options: ['$P$ and $R$', '$P$ and $Q$', '$Q$ and $R$', 'Any two points'],
    key: 'B',
    year: '2013',
    shift: 'JEE Main 2013 (Online) 25th April Morning Slot',
    solution:
      'The delta network has $R_{PQ} = r$, $R_{QR} = r/2$, and $R_{PR} = r/3$.\nCalculating equivalent resistance across each pair gives $R_{\\text{net}}(PQ) = \\frac{5}{11}r$, $R_{\\text{net}}(QR) = \\frac{4}{11}r$, and $R_{\\text{net}}(PR) = \\frac{3}{11}r$.\nThus net resistance is maximum between $P$ and $Q$.',
  },
  {
    num: 316,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'Which of the four resistances $P, Q, R$ and $S$ generate the greatest amount of heat when a current flows from $A$ to $B$?',
    options: ['$Q$', '$S$', '$P$', '$R$'],
    key: 'B',
    year: '2013',
    shift: 'JEE Main 2013 (Online) 23th April Morning Slot',
    solution:
      'Top branch resistance $= P + Q = 6\\ \\Omega$ and bottom branch resistance $= R + S = 3\\ \\Omega$.\nFor the same potential difference $V$ across $AB$, currents are $I_{\\text{top}} = \\frac{V}{6}$ and $I_{\\text{bottom}} = \\frac{V}{3} = 2 I_{\\text{top}}$.\nHeat rates: $P_P = 2 I_{\\text{top}}^2$, $P_Q = 4 I_{\\text{top}}^2$, $P_R = 1(2I_{\\text{top}})^2 = 4 I_{\\text{top}}^2$, and $P_S = 2(2I_{\\text{top}})^2 = 8 I_{\\text{top}}^2$. Thus $S$ generates maximum heat.',
  },
  {
    num: 317,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question: 'Correct set up to verify Ohm\'s law is :',
    options: [
      'Circuit (A): Voltmeter in parallel with resistor and ammeter in series',
      'Circuit (B): Voltmeter across series ammeter-resistor branch',
      'Circuit (C): Voltmeter in series with main branch',
      'Circuit (D): Ammeter in parallel and voltmeter in series',
    ],
    key: 'A',
    year: '2013',
    shift: 'JEE Main 2013 (Online) 23th April Morning Slot',
    solution:
      'To verify Ohm’s law, the ammeter must be in series with the test resistor and the voltmeter in parallel across it, as shown in Circuit (A).',
  },
  {
    num: 318,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A dc source of emf $E_1 = 100\\text{ V}$ and internal resistance $r = 0.5\\ \\Omega$, a storage battery of emf $E_2 = 90\\text{ V}$ and an external resistance $R$ are connected as shown in figure. For what value of $R$ no current will pass through the battery?',
    options: ['$5.5\\ \\Omega$', '$3.5\\ \\Omega$', '$4.5\\ \\Omega$', '$2.5\\ \\Omega$'],
    key: 'C',
    year: '2013',
    shift: 'JEE Main 2013 (Online) 22th April Morning Slot',
    solution:
      'When no current passes through $E_2$, the terminal potential difference across $R$ equals $E_2 = 90\\text{ V}$.\nThus $\\frac{100 R}{R + 0.5} = 90 \\Rightarrow 100 R = 90 R + 45 \\Rightarrow R = 4.5\\ \\Omega$.',
  },
  {
    num: 319,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'To find the resistance of a galvanometer by the half deflection method, the following circuit is used with resistances $R_1 = 9970\\ \\Omega$, $R_2 = 30\\ \\Omega$ and $R_3 = 0$. The deflection in the galvanometer is $d$. With $R_3 = 107\\ \\Omega$, the deflection changed to $\\frac{d}{2}$. The galvanometer resistance is approximately:',
    options: ['$107\\ \\Omega$', '$137\\ \\Omega$', '$107/2\\ \\Omega$', '$77\\ \\Omega$'],
    key: 'D',
    year: '2013',
    shift: 'JEE Main 2013 (Online) 22th April Morning Slot',
    solution:
      'Using Thevenin’s theorem across the galvanometer branch, $R_{\\text{th}} = R_1 \\parallel R_2 = \\frac{9970 \\times 30}{9970 + 30} \\approx 30\\ \\Omega$.\nFor half deflection when $R_3$ changes from $0$ to $107\\ \\Omega$: $R_{\\text{th}} + G + 107 = 2(R_{\\text{th}} + G) \\Rightarrow G = 107 - 30 = 77\\ \\Omega$.',
  },
  {
    num: 320,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'In a metre bridge experiment null point is obtained at $40\\text{ cm}$ from one end of the wire when resistance $X$ is balanced against another resistance $Y$. If $X < Y$, then the new position of the null point from the same end, if one decides to balance a resistance of $3X$ against $Y$, will be close to :',
    options: ['$80\\text{ cm}$', '$75\\text{ cm}$', '$67\\text{ cm}$', '$50\\text{ cm}$'],
    key: 'C',
    year: '2013',
    shift: 'JEE Main 2013 (Online) 9th April Morning Slot',
    solution:
      'Initially $\\frac{X}{Y} = \\frac{40}{60} = \\frac{2}{3}$.\nWith $3X$ against $Y$, $\\frac{3X}{Y} = 2 = \\frac{l\'}{100 - l\'} \\Rightarrow l\' = \\frac{200}{3} \\approx 67\\text{ cm}$.',
  },
  {
    num: 321,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A letter \'A\' is constructed of a uniform wire with resistance $1.0\\ \\Omega$ per cm. The sides of the letter are $20\\text{ cm}$ and the cross piece in the middle is $10\\text{ cm}$ long. The apex angle is $60^\\circ$. The resistance between the ends of the legs is close to:',
    options: ['$50.0\\ \\Omega$', '$10\\ \\Omega$', '$36.7\\ \\Omega$', '$26.7\\ \\Omega$'],
    key: 'D',
    year: '2013',
    shift: 'JEE Main 2013 (Online) 9th April Morning Slot',
    solution:
      'The upper triangle has two $10\\ \\Omega$ sides in series ($20\\ \\Omega$) in parallel with the $10\\ \\Omega$ cross piece, giving $\\frac{20 \\times 10}{20 + 10} = \\frac{20}{3}\\ \\Omega$.\nAdding the two $10\\ \\Omega$ lower legs gives $R = 10 + \\frac{20}{3} + 10 = \\frac{80}{3} \\approx 26.7\\ \\Omega$.',
  },
  {
    num: 322,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A shunt of resistance $1\\ \\Omega$ is connected across a galvanometer of $120\\ \\Omega$ resistance. A current of $5.5$ ampere gives full scale deflection in the galvanometer. The current that will give full scale deflection in the absence of the shunt is nearly :',
    options: ['$5.5\\text{ ampere}$', '$0.5\\text{ ampere}$', '$0.004\\text{ ampere}$', '$0.045\\text{ ampere}$'],
    key: 'D',
    year: '2013',
    shift: 'JEE Main 2013 (Online) 9th April Morning Slot',
    solution:
      'Full-scale galvanometer current $I_g = \\frac{S}{S + G} I = \\frac{1}{1 + 120} \\times 5.5 = \\frac{5.5}{121} \\approx 0.045\\text{ A}$.',
  },
  {
    num: 323,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'The supply voltage to room is $120\\text{ V}$. The resistance of the lead wires is $6\\ \\Omega$. A $60\\text{ W}$ bulb is already switched on. What is the decrease of voltage across the bulb, when a $240\\text{ W}$ heater is switched on in parallel to the bulb?',
    options: ['zero', '$2.9\\text{ Volt}$', '$13.3\\text{ Volt}$', '$10.04\\text{ Volt}$'],
    key: 'D',
    year: '2013',
    shift: 'JEE Main 2013 (Offline)',
    solution:
      'Resistances: $R_{\\text{bulb}} = \\frac{120^2}{60} = 240\\ \\Omega$ and $R_{\\text{heater}} = \\frac{120^2}{240} = 60\\ \\Omega$.\nBefore switching on the heater: $V_1 = 120 \\times \\frac{240}{246} = 117.07\\text{ V}$.\nWith heater in parallel ($R_p = 240 \\parallel 60 = 48\\ \\Omega$): $V_2 = 120 \\times \\frac{48}{48 + 6} = 106.67\\text{ V}$.\nDecrease $\\Delta V = 117.07 - 106.67 \\approx 10.04\\text{ V}$ (official key D).',
  },
  {
    num: 324,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'This questions has Statement - I and Statement - II. Of the four choices given after the Statements, choose the one that best describes into two Statements.\nStatement - I : Higher the range, greater is the resistance of ammeter.\nStatement - II : To increase the range of ammeter, additional shunt needs to be used across it.',
    options: [
      'Statement - I is true, Statement - II is true, Statement - II is the correct explanation of statement - I.',
      'Statement - I is true, Statement - II is true, Statement - II is not the correct explanation of statement - I.',
      'Statement - I is true, Statement - II is false',
      'Statement - I is false, Statement - II is true',
    ],
    key: 'D',
    year: '2013',
    shift: 'JEE Main 2013 (Offline)',
    solution:
      'To increase the range of an ammeter, a smaller shunt resistance is placed across it, which reduces the net ammeter resistance. Hence Statement - I is false and Statement - II is true.',
  },
  {
    num: 325,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'The resistance of a wire is $R$. It is bent at the middle by $180^\\circ$ and both the ends are twisted together to make a shorter wire. The resistance of the new wire is',
    options: ['$2R$', '$R/2$', '$R/4$', '$R/8$'],
    key: 'C',
    year: '2012',
    shift: 'AIEEE 2012 (Online) 26th May',
    solution:
      'Each half has resistance $R/2$. When twisted together, they are in parallel, giving $R_{\\text{new}} = \\frac{R/2}{2} = \\frac{R}{4}$.',
  },
  {
    num: 326,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'A $6.0$ volt battery is connected to two light bulbs as shown in figure. Light bulb $1$ has resistance $3\\text{ ohm}$ while light bulb $2$ has resistance $6\\text{ ohm}$. Battery has negligible internal resistance. Which bulb will glow brighter?',
    options: [
      'Bulb $1$ will glow more first and then its brightness will become less than bulb $2$',
      'Bulb $1$',
      'Bulb $2$',
      'Both glow equally',
    ],
    key: 'B',
    year: '2012',
    shift: 'AIEEE 2012 (Online) 19th May',
    solution:
      'Both bulbs are connected in parallel across the $6.0\\text{ V}$ battery. Power dissipated $P = \\frac{V^2}{R}$, so Bulb $1$ ($3\\ \\Omega$) dissipates more power ($12\\text{ W}$ vs $6\\text{ W}$) and glows brighter.',
  },
  {
    num: 327,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'Three resistors of $4\\ \\Omega, 6\\ \\Omega$ and $12\\ \\Omega$ are connected in parallel and the combination is connected in series with a $1.5\\text{ V}$ battery of $1\\ \\Omega$ internal resistance. The rate of Joule heating in the $4\\ \\Omega$ resistor is',
    options: ['$0.55\\text{ W}$', '$0.33\\text{ W}$', '$0.25\\text{ W}$', '$0.86\\text{ W}$'],
    key: 'C',
    year: '2012',
    shift: 'AIEEE 2012 (Online) 12th May',
    solution:
      'Parallel combination: $\\frac{1}{R_p} = \\frac{1}{4} + \\frac{1}{6} + \\frac{1}{12} = \\frac{1}{2} \\Rightarrow R_p = 2\\ \\Omega$.\nTotal current $I = \\frac{1.5}{2 + 1} = 0.5\\text{ A}$, so voltage across parallel resistors is $V = 0.5 \\times 2 = 1.0\\text{ V}$.\nRate of heating in $4\\ \\Omega$ resistor $= \\frac{1^2}{4} = 0.25\\text{ W}$.',
  },
  {
    num: 328,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question: 'In a sensitive meter bridge apparatus the bridge wire should possess',
    options: [
      'high resistivity and low temperature coefficient.',
      'low resistivity and high temperature coefficient.',
      'low resistivity and low temperature coefficient.',
      'high resistivity and high temperature coefficient.',
    ],
    key: 'A',
    year: '2012',
    shift: 'AIEEE 2012 (Online) 12th May',
    solution:
      'A metre bridge wire should have high resistivity (to provide a measurable potential drop across $1\\text{ m}$) and a low temperature coefficient of resistance (so its resistance does not vary with Joule heating).',
  },
  {
    num: 329,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'This question has Statement 1 and Statement 2. Of the four choices given after the Statements, choose the one that best describes the two Statements.\nStatement 1: The possibility of an electric bulb fusing is higher at the time of switching ON.\nStatement 2: Resistance of an electric bulb when it is not lit up is much smaller than when it is lit up.',
    options: [
      'Statement 1 is true, Statement 2 is false',
      'Statement 1 is false, Statement 2 is true, Statement 2 is not a correct explanation of Statement 1.',
      'Statement 1 is true, Statement 2 is true, Statement 2 is a correct explanation of Statement 1.',
      'Statement 1 is false, Statement 2 is true.',
    ],
    key: 'C',
    year: '2012',
    shift: 'AIEEE 2012 (Online) 7th May',
    solution:
      'At switch-on, the cold tungsten filament has much lower resistance than when hot, allowing a large initial surge current ($P = V^2/R$) that raises the chance of fusing. Both statements are true and Statement 2 correctly explains Statement 1.',
  },
  {
    num: 330,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'Two electric bulbs marked $25\\text{ W} - 220\\text{ V}$ and $100\\text{ W} - 220\\text{ V}$ are connected in series to a $440\\text{ V}$ supply. Which of the bulbs will fuse?',
    options: ['Both', '$100\\text{ W}$', '$25\\text{ W}$', 'Neither'],
    key: 'C',
    year: '2012',
    shift: 'AIEEE 2012',
    solution:
      'Since $R = \\frac{V^2}{P}$, $R_{25} = 4 R_{100}$.\nIn series across $440\\text{ V}$, $V_{25} = \\frac{4}{5} \\times 440 = 352\\text{ V} > 220\\text{ V}$, while $V_{100} = 88\\text{ V} < 220\\text{ V}$. Hence the $25\\text{ W}$ bulb will fuse.',
  },
  {
    num: 331,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question: 'If a wire is stretched to make it $0.1\\%$ longer, its resistance will:',
    options: [
      'increase by $0.2\\%$',
      'decrease by $0.2\\%$',
      'decrease by $0.05\\%$',
      'increase by $0.05\\%$',
    ],
    key: 'A',
    year: '2011',
    shift: 'AIEEE 2011',
    solution:
      'For constant volume, $R \\propto l^2$, so $\\frac{\\Delta R}{R} = 2\\frac{\\Delta l}{l} = 2(0.1\\%) = 0.2\\%$ increase.',
  },
  {
    num: 332,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'Two conductors have the same resistance at $0^\\circ\\text{C}$ but their temperature coefficients of resistance are $\\alpha_1$ and $\\alpha_2$. The respective temperature coefficients of their series and parallel combinations are nearly',
    options: [
      '$\\frac{\\alpha_1 + \\alpha_2}{2},\\ \\alpha_1 + \\alpha_2$',
      '$\\alpha_1 + \\alpha_2,\\ \\frac{\\alpha_1 + \\alpha_2}{2}$',
      '$\\alpha_1 + \\alpha_2,\\ \\frac{\\alpha_1 \\alpha_2}{\\alpha_1 + \\alpha_2}$',
      '$\\frac{\\alpha_1 + \\alpha_2}{2},\\ \\frac{\\alpha_1 + \\alpha_2}{2}$',
    ],
    key: 'D',
    year: '2010',
    shift: 'AIEEE 2010',
    solution:
      'In series: $R_s = R_0(1 + \\alpha_1 t) + R_0(1 + \\alpha_2 t) = 2R_0\\left(1 + \\frac{\\alpha_1 + \\alpha_2}{2}t\\right)$.\nIn parallel: $\\frac{1}{R_p} = \\frac{1}{R_0(1 + \\alpha_1 t)} + \\frac{1}{R_0(1 + \\alpha_2 t)} \\approx \\frac{2}{R_0}\\left(1 - \\frac{\\alpha_1 + \\alpha_2}{2}t\\right)$, giving $R_p \\approx \\frac{R_0}{2}\\left(1 + \\frac{\\alpha_1 + \\alpha_2}{2}t\\right)$.\nThus both combinations have temperature coefficient $\\frac{\\alpha_1 + \\alpha_2}{2}$.',
  },
  {
    num: 333,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'Statement - 1: The temperature dependence of resistance is usually given as $R = R_0(1 + \\alpha \\Delta t)$. The resistance of wire changes from $100\\ \\Omega$ to $150\\ \\Omega$ when its temperature is increased from $27^\\circ\\text{C}$ to $227^\\circ\\text{C}$. This implies that $\\alpha = 2.5 \\times 10^{-3}/\\text{C}$.\nStatement - 2: $R = R_0(1 + \\alpha \\Delta t)$ is valid only when the change in the temperature $\\Delta T$ is small and $\\Delta T = (R - R_0) \\ll R_0$.',
    options: [
      'Statement - 1 is true, Statement - 2 is true; Statement - 2 is the correct explanation of Statement - 1',
      'Statement - 1 is true, Statement - 2 is true; Statement - 2 is not the correct explanation of Statement - 1',
      'Statement - 1 is false, Statement - 2 is true',
      'Statement - 1 is true, Statement - 2 is false',
    ],
    key: 'C',
    year: '2009',
    shift: 'AIEEE 2009',
    solution:
      'The linear formula $R = R_0(1 + \\alpha \\Delta t)$ is valid only for small changes where $R - R_0 \\ll R_0$ (and $R_0$ refers to $0^\\circ\\text{C}$, whereas here $R$ changes by $50\\%$ over $200^\\circ\\text{C}$ from $27^\\circ\\text{C}$). Thus Statement - 1 is false and Statement - 2 is true.',
  },
  {
    num: 334,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'Shown in the figure below is a meter-bridge set up with null deflection in the galvanometer.\nThe value of the unknown resistor $R$ is',
    options: ['$13.75\\ \\Omega$', '$220\\ \\Omega$', '$110\\ \\Omega$', '$55\\ \\Omega$'],
    key: 'B',
    year: '2008',
    shift: 'AIEEE 2008',
    solution:
      'At null point $l = 20\\text{ cm}$, $\\frac{55}{R} = \\frac{20}{100 - 20} = \\frac{20}{80} = \\frac{1}{4} \\Rightarrow R = 220\\ \\Omega$.',
  },
  {
    num: 335,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'Consider a block of conducting material of resistivity \'$\\rho$\' shown in the figure. Current \'$I$\' enters at \'$A$\' and leaves from \'$D$\'. We apply superposition principle to find voltage \'$\\Delta V$\' developed between \'$B$\' and \'$C$\'. The calculation is done in the following steps:\n(i) Take current \'$I$\' entering from \'$A$\' and assume it to spread over a hemispherical surface in the block.\n(ii) Calculate field $E(r)$ at distance \'$r$\' from $A$ by using Ohm\'s law $E = \\rho j$, where $j$ is the current per unit area at \'$r$\'.\n(iii) From the \'$r$\' dependence of $E(r)$, obtain the potential $V(r)$ at $r$.\n(iv) Repeat (i), (ii) and (iii) for current \'$I$\' leaving \'$D$\' and superpose results for \'$A$\' and \'$D$\'.\n$\\Delta V$ measured between $B$ and $C$ is',
    options: [
      '$\\frac{\\rho I}{\\pi a} - \\frac{\\rho I}{\\pi(a + b)}$',
      '$\\frac{\\rho I}{a} - \\frac{\\rho I}{(a + b)}$',
      '$\\frac{\\rho I}{2\\pi a} - \\frac{\\rho I}{2\\pi(a + b)}$',
      '$\\frac{\\rho I}{2\\pi(a - b)}$',
    ],
    key: 'A',
    year: '2008',
    shift: 'AIEEE 2008',
    solution:
      'For hemispherical spreading from a point, $E(r) = \\frac{\\rho I}{2\\pi r^2} \\Rightarrow V(r) = \\frac{\\rho I}{2\\pi r}$.\nBy superposition of $+I$ at $A$ and $-I$ at $D$:\n$V_B = \\frac{\\rho I}{2\\pi}\\left(\\frac{1}{a} - \\frac{1}{a + b}\\right)$ and $V_C = \\frac{\\rho I}{2\\pi}\\left(\\frac{1}{a + b} - \\frac{1}{a}\\right)$.\nHence $\\Delta V = V_B - V_C = \\frac{\\rho I}{\\pi a} - \\frac{\\rho I}{\\pi(a + b)}$.',
  },
  {
    num: 336,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'Consider a block of conducting material of resistivity \'$\\rho$\' shown in the figure. Current \'$I$\' enters at \'$A$\' and leaves from \'$D$\'. We apply superposition principle to find voltage \'$\\Delta V$\' developed between \'$B$\' and \'$C$\'. The calculation is done in the following steps:\n(i) Take current \'$I$\' entering from \'$A$\' and assume it to spread over a hemispherical surface in the block.\n(ii) Calculate field $E(r)$ at distance \'$r$\' from $A$ by using Ohm\'s law $E = \\rho j$, where $j$ is the current per unit area at \'$r$\'.\n(iii) From the \'$r$\' dependence of $E(r)$, obtain the potential $V(r)$ at $r$.\n(iv) Repeat (i), (ii) and (iii) for current \'$I$\' leaving \'$D$\' and superpose results for \'$A$\' and \'$D$\'.\nFor current entering at $A$, the electric field at a distance \'$r$\' from $A$ is',
    options: [
      '$\\frac{\\rho I}{8\\pi r^2}$',
      '$\\frac{\\rho I}{r^2}$',
      '$\\frac{\\rho I}{2\\pi r^2}$',
      '$\\frac{\\rho I}{4\\pi r^2}$',
    ],
    key: 'C',
    year: '2008',
    shift: 'AIEEE 2008',
    solution:
      'Current spreads over a hemispherical area $2\\pi r^2$, so current density $j = \\frac{I}{2\\pi r^2}$ and electric field $E(r) = \\rho j = \\frac{\\rho I}{2\\pi r^2}$.',
  },
  {
    num: 337,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A $5\\text{ V}$ battery with internal resistance $2\\ \\Omega$ and a $2\\text{ V}$ battery with internal resistance $1\\ \\Omega$ are connected to a $10\\ \\Omega$ resistor as shown in the figure.\nThe current in the $10\\ \\Omega$ resistor is',
    options: [
      '$0.27\\text{ A}$, $P_2$ to $P_1$',
      '$0.03\\text{ A}$, $P_1$ to $P_2$',
      '$0.03\\text{ A}$, $P_2$ to $P_1$',
      '$0.27\\text{ A}$, $P_1$ to $P_2$',
    ],
    key: 'C',
    year: '2008',
    shift: 'AIEEE 2008',
    solution:
      'Taking $V_{P_1} = 0$, the two opposing cells give $V_{P_2} = \\frac{5/2 - 2/1}{1/2 + 1/10 + 1/1} = \\frac{0.5}{1.6} = 0.3125\\text{ V}$.\nCurrent in the $10\\ \\Omega$ resistor $= \\frac{0.3125}{10} \\approx 0.03\\text{ A}$ from $P_2$ to $P_1$.',
  },
  {
    num: 338,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'The resistance of a wire is $5\\text{ ohm}$ at $50^\\circ\\text{C}$ and $6\\text{ ohm}$ at $100^\\circ\\text{C}$. The resistance of the wire at $0^\\circ\\text{C}$ will be',
    options: ['$3\\text{ ohm}$', '$2\\text{ ohm}$', '$1\\text{ ohm}$', '$4\\text{ ohm}$'],
    key: 'D',
    year: '2007',
    shift: 'AIEEE 2007',
    solution:
      'Under linear temperature variation, $R(100) - R(50) = 6 - 5 = 1\\ \\Omega$ for a $50^\\circ\\text{C}$ rise.\nHence $R(0) = R(50) - 1 = 5 - 1 = 4\\ \\Omega$.',
  },
  {
    num: 339,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'A thermocouple is made from two metals, Antimony and Bismuth. If one junction of the couple is kept hot and the other is kept cold, then, an electric current will',
    options: [
      'flow from Antimony to Bismuth at the hot junction',
      'flow from Bismuth to Antimony at the cold junction',
      'not flow through the thermocouple',
      'flow from Antimony to Bismuth at the cold junction',
    ],
    key: 'D',
    year: '2006',
    shift: 'AIEEE 2006',
    solution:
      'For an Antimony–Bismuth thermocouple, current flows from Antimony to Bismuth at the cold junction (and from Bismuth to Antimony at the hot junction).',
  },
  {
    num: 340,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'The resistance of bulb filament is $100\\ \\Omega$ at a temperature of $100^\\circ\\text{C}$. If its temperature coefficient of resistance be $0.005$ per $^\\circ\\text{C}$, its resistance will become $200\\ \\Omega$ at a temperature of',
    options: ['$300^\\circ\\text{C}$', '$400^\\circ\\text{C}$', '$500^\\circ\\text{C}$', '$200^\\circ\\text{C}$'],
    key: 'B',
    year: '2006',
    shift: 'AIEEE 2006',
    solution:
      '$\\frac{R_2}{R_1} = \\frac{1 + \\alpha T_2}{1 + \\alpha T_1} \\Rightarrow \\frac{200}{100} = \\frac{1 + 0.005 T_2}{1 + 0.005(100)} \\Rightarrow 1 + 0.005 T_2 = 3 \\Rightarrow T_2 = 400^\\circ\\text{C}$.',
  },
  {
    num: 341,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'In a Wheatstone\'s bridge, three resistance $P, Q$ and $R$ connected in the three arms and the fourth arm is formed by two resistances $S_1$ and $S_2$ connected in parallel. The condition for the bridge to be balanced will be',
    options: [
      '$\\frac{P}{Q} = \\frac{2R}{S_1 + S_2}$',
      '$\\frac{P}{Q} = \\frac{R(S_1 + S_2)}{S_1 S_2}$',
      '$\\frac{P}{Q} = \\frac{R(S_1 + S_2)}{2 S_1 S_2}$',
      '$\\frac{P}{Q} = \\frac{R}{S_1 + S_2}$',
    ],
    key: 'B',
    year: '2006',
    shift: 'AIEEE 2006',
    solution:
      'The fourth arm has equivalent resistance $S_{\\text{eq}} = \\frac{S_1 S_2}{S_1 + S_2}$.\nBalance condition $\\frac{P}{Q} = \\frac{R}{S_{\\text{eq}}} = \\frac{R(S_1 + S_2)}{S_1 S_2}$.',
  },
  {
    num: 342,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'An electric bulb is rated $220\\text{ volt} - 100\\text{ watt}$. The power consumed by it when operated on $110\\text{ volt}$ will be',
    options: ['$75\\text{ watt}$', '$40\\text{ watt}$', '$25\\text{ Watt}$', '$50\\text{ Watt}$'],
    key: 'C',
    year: '2006',
    shift: 'AIEEE 2006',
    solution:
      'Power consumed $P = \\left(\\frac{V}{V_{\\text{rated}}}\\right)^2 P_{\\text{rated}} = \\left(\\frac{110}{220}\\right)^2 \\times 100 = 25\\text{ W}$.',
  },
  {
    num: 343,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question: 'The current $I$ drawn from the $5\\text{ volt}$ source will be',
    options: ['$0.33\\text{ A}$', '$0.5\\text{ A}$', '$0.67\\text{ A}$', '$0.17\\text{ A}$'],
    key: 'B',
    year: '2006',
    shift: 'AIEEE 2006',
    solution:
      'Redrawing the circuit reveals a balanced Wheatstone bridge with ratio arms $\\frac{5}{10} = \\frac{10}{20}$ and the central $10\\ \\Omega$ galvanometer arm.\nHence $R_{\\text{eq}} = (5 + 10) \\parallel (10 + 20) = 15 \\parallel 30 = 10\\ \\Omega$, and $I = \\frac{5}{10} = 0.5\\text{ A}$.',
  },
  {
    num: 344,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A material \'B\' has twice the specific resistance of \'A\'. A circular wire made of \'B\' has twice the diameter of a wire made of \'A\'. Then for the two wires to have the same resistance, the ratio $\\ell_B / \\ell_A$ of their respective lengths must be',
    options: ['$2$', '$1$', '$\\frac{1}{2}$', '$\\frac{1}{4}$'],
    key: 'A',
    year: '2006',
    shift: 'AIEEE 2006',
    solution:
      'From $R = \\frac{\\rho \\ell}{\\pi d^2 / 4}$, equal resistance implies $\\frac{\\ell_B}{\\ell_A} = \\frac{\\rho_A}{\\rho_B} \\left(\\frac{d_B}{d_A}\\right)^2 = \\frac{1}{2} \\times 2^2 = 2$.',
  },
  {
    num: 345,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'The Kirchhoff\'s first law ($\\sum i = 0$) and second law ($\\sum iR = \\sum E$), where the symbols have their usual meanings, are respectively based on',
    options: [
      'conservation of charge, conservation of energy',
      'conservation of charge, conservation of momentum',
      'conservation of energy, conservation of charge',
      'conservation of momentum, conservation of charge',
    ],
    key: 'A',
    year: '2006',
    shift: 'AIEEE 2006',
    solution:
      'Kirchhoff’s junction rule ($\\sum i = 0$) expresses conservation of electric charge, and loop rule ($\\sum iR = \\sum E$) expresses conservation of energy.',
  },
  {
    num: 346,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'A heater coil is cut into two equal parts and only one part is now used in the heater. The heat generated will now be',
    options: ['four times', 'doubled', 'halved', 'one fourth'],
    key: 'B',
    year: '2005',
    shift: 'AIEEE 2005',
    solution:
      'Cutting the coil into two equal halves reduces resistance to $R/2$. At the same mains voltage, $P = \\frac{V^2}{R/2} = 2\\frac{V^2}{R}$, so heat generated is doubled.',
  },
  {
    num: 347,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'In the circuit, the galvanometer $G$ shows zero deflection. If the batteries $A$ and $B$ have negligible internal resistance, the value of the resistor $R$ will be -',
    options: ['$100\\ \\Omega$', '$200\\ \\Omega$', '$1000\\ \\Omega$', '$500\\ \\Omega$'],
    key: 'A',
    year: '2005',
    shift: 'AIEEE 2005',
    solution:
      'Zero deflection in $G$ means potential across $R$ equals $2\\text{ V}$.\nThus $12 \\times \\frac{R}{500 + R} = 2 \\Rightarrow 6R = 500 + R \\Rightarrow R = 100\\ \\Omega$.',
  },
  {
    num: 348,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A moving coil galvanometer has $150$ equal divisions. Its current sensitivity is $10$- divisions per milliampere and voltage sensitivity is $2$ divisions per millivolt. In order that each division reads $1$ volt, the resistance in ohms needed to be connected in series with the coil will be -',
    options: ['$10^5$', '$10^3$', '$9995$', '$99995$'],
    key: 'C',
    year: '2005',
    shift: 'AIEEE 2005',
    solution:
      'Full-scale current $I_g = \\frac{150}{10}\\text{ mA} = 15\\text{ mA}$ and full-scale voltage $V_g = \\frac{150}{2}\\text{ mV} = 75\\text{ mV}$, so $G = \\frac{75\\text{ mV}}{15\\text{ mA}} = 5\\ \\Omega$.\nFor $V = 150\\text{ V}$ full-scale range, $R = \\frac{150}{15 \\times 10^{-3}} - 5 = 10000 - 5 = 9995\\ \\Omega$.',
  },
  {
    num: 349,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'Two sources of equal emf are connected to an external resistance $R$. The internal resistances of the two sources are $R_1$ and $R_2$ ($R_2 > R_1$). If the potential difference across the source having internal resistance $R_2$ is zero, then',
    options: [
      '$R = R_2 - R_1$',
      '$R = R_2 \\times (R_1 + R_2)/(R_2 - R_1)$',
      '$R = R_1 R_2 / (R_2 - R_1)$',
      '$R = R_1 R_2 / (R_1 - R_2)$',
    ],
    key: 'A',
    year: '2005',
    shift: 'AIEEE 2005',
    solution:
      'Total current $I = \\frac{2E}{R + R_1 + R_2}$.\nTerminal voltage across the second source is $E - I R_2 = 0 \\Rightarrow \\frac{2 R_2}{R + R_1 + R_2} = 1 \\Rightarrow R = R_2 - R_1$.',
  },
  {
    num: 350,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'Two voltmeters, one of copper and another of silver, are joined in parallel. When a total charge $q$ flows through the voltmeters, equal amount of metals are deposited. If the electrochemical equivalents of copper and silver are $Z_1$ and $Z_2$ respectively the charge which flows through the silver voltmeter is',
    options: [
      '$\\frac{q}{1 + \\frac{Z_2}{Z_1}}$',
      '$\\frac{q}{1 + \\frac{Z_1}{Z_2}}$',
      '$q \\frac{Z_2}{Z_1}$',
      '$q \\frac{Z_1}{Z_2}$',
    ],
    key: 'A',
    year: '2005',
    shift: 'AIEEE 2005',
    solution:
      'By Faraday’s law, $m = Z_1 q_1 = Z_2 q_2$ and $q_1 + q_2 = q$.\nSubstituting $q_1 = q_2 \\frac{Z_2}{Z_1}$ gives $q_2\\left(1 + \\frac{Z_2}{Z_1}\\right) = q \\Rightarrow q_2 = \\frac{q}{1 + \\frac{Z_2}{Z_1}}$.',
  },
  {
    num: 351,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'The resistance of hot tungsten filament is about $10$ times the cold resistance. What will be resistance of $100\\text{ W}$ and $200\\text{ V}$ lamp when not in use ?',
    options: ['$20\\ \\Omega$', '$40\\ \\Omega$', '$200\\ \\Omega$', '$400\\ \\Omega$'],
    key: 'B',
    year: '2005',
    shift: 'AIEEE 2005',
    solution:
      'Hot resistance $R_{\\text{hot}} = \\frac{V^2}{P} = \\frac{200^2}{100} = 400\\ \\Omega$.\nCold resistance $R_{\\text{cold}} = \\frac{R_{\\text{hot}}}{10} = 40\\ \\Omega$.',
  },
  {
    num: 352,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question: 'An energy source will supply a constant current into the load if its internal resistance is',
    options: [
      'very large as compared to the load resistance',
      'equal to the resistance of the load',
      'non-zero but less than the resistance of the load',
      'zero',
    ],
    key: 'A',
    year: '2005',
    shift: 'AIEEE 2005',
    solution:
      'Load current $I = \\frac{E}{R + r}$. When internal resistance $r \\gg R$, $I \\approx \\frac{E}{r}$ remains practically independent of $R$ (constant current source).',
  },
  {
    num: 353,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'The total current supplied to the circuit by the battery is',
    options: ['$4\\text{ A}$', '$2\\text{ A}$', '$1\\text{ A}$', '$6\\text{ A}$'],
    key: 'A',
    year: '2004',
    shift: 'AIEEE 2004',
    solution:
      'From the circuit connections, the $2\\ \\Omega$ and $6\\ \\Omega$ resistors are in parallel ($R_1 = \\frac{2 \\times 6}{2 + 6} = 1.5\\ \\Omega$), which is in series with the $1.5\\ \\Omega$ resistor ($R_2 = 1.5 + 1.5 = 3\\ \\Omega$).\nThis $3\\ \\Omega$ branch is in parallel with the $3\\ \\Omega$ resistor across the $6\\text{ V}$ battery, giving $R_{\\text{eq}} = \\frac{3 \\times 3}{3 + 3} = 1.5\\ \\Omega$ and total current $I = \\frac{6}{1.5} = 4\\text{ A}$.',
  },
  {
    num: 354,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'The resistance of the series combination of two resistances is $S$. When they are joined in parallel the total resistance is $P$. If $S = nP$ then the minimum possible value of $n$ is',
    options: ['$2$', '$3$', '$4$', '$1$'],
    key: 'C',
    year: '2004',
    shift: 'AIEEE 2004',
    solution:
      '$n = \\frac{S}{P} = \\frac{(R_1 + R_2)^2}{R_1 R_2} = \\frac{(R_1 - R_2)^2}{R_1 R_2} + 4 \\ge 4$, with equality when $R_1 = R_2$. Thus $n_{\\min} = 4$.',
  },
  {
    num: 355,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'An electric current is passed through a circuit containing two wires of the same material, connected in parallel. If the lengths and radii are in the ratio of $\\frac{4}{3}$ and $\\frac{2}{3}$, then the ratio of the current passing through the wires will be',
    options: ['$8/9$', '$1/3$', '$3$', '$2$'],
    key: 'B',
    year: '2004',
    shift: 'AIEEE 2004',
    solution:
      'For parallel wires, $\\frac{I_1}{I_2} = \\frac{R_2}{R_1} = \\frac{l_2}{l_1}\\left(\\frac{r_1}{r_2}\\right)^2 = \\frac{3}{4} \\times \\left(\\frac{2}{3}\\right)^2 = \\frac{1}{3}$.',
  },
  {
    num: 356,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'In a meter bridge experiment null point is obtained at $20\\text{ cm}$, from one end of the wire when resistance $X$ is balanced against another resistance $Y$. If $X < Y$, then where will be the new position of the null point from the same end, if one decides to balance a resistance of $4X$ against $Y$',
    options: ['$40\\text{ cm}$', '$80\\text{ cm}$', '$50\\text{ cm}$', '$70\\text{ cm}$'],
    key: 'C',
    year: '2004',
    shift: 'AIEEE 2004',
    solution:
      'Initially $\\frac{X}{Y} = \\frac{20}{80} = \\frac{1}{4}$.\nWhen $4X$ is balanced against $Y$, $\\frac{4X}{Y} = 1 = \\frac{l\'}{100 - l\'} \\Rightarrow l\' = 50\\text{ cm}$.',
  },
  {
    num: 357,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question: 'Thermistors are usually made of',
    options: [
      'metal oxides with high temperature coefficient of resistivity',
      'metals with high temperature coefficient of resistivity',
      'metals with low temperature coefficient of resistivity',
      'semiconducting materials having low temperature coefficient of resistivity',
    ],
    key: 'A',
    year: '2004',
    shift: 'AIEEE 2004',
    solution:
      'Thermistors are temperature-sensitive resistors typically fabricated from semiconducting metal oxides possessing a very high negative temperature coefficient of resistivity.',
  },
  {
    num: 358,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'The thermo emf of a thermocouple varies with temperature $\\theta$ of the hot junction as $E = a\\theta + b\\theta^2$ in volts where the ratio $a/b$ is $700^\\circ\\text{C}$. If the cold junction is kept at $0^\\circ\\text{C}$, then the neutral temperature is',
    options: [
      '$1400^\\circ\\text{C}$',
      '$350^\\circ\\text{C}$',
      '$700^\\circ\\text{C}$',
      'No neutral temperature is possible for this thermocouple.',
    ],
    key: 'D',
    year: '2004',
    shift: 'AIEEE 2004',
    solution:
      'At neutral temperature $\\theta_n$, $\\frac{dE}{d\\theta} = a + 2b\\theta_n = 0 \\Rightarrow \\theta_n = -\\frac{a}{2b} = -\\frac{700}{2} = -350^\\circ\\text{C}$.\nSince $\\theta_n < 0^\\circ\\text{C}$ (below the cold junction temperature), no neutral temperature is possible.',
  },
  {
    num: 359,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'The electrochemical equivalent of a metal is $3.3 \\times 10^{-7}\\text{ kg}$ per Coulomb. The mass of the metal liberated at the cathode when a $3\\text{ A}$ current is passed for $2\\text{ seconds}$ will be',
    options: [
      '$6.6 \\times 10^{-7}\\text{ kg}$',
      '$9.9 \\times 10^{-7}\\text{ kg}$',
      '$19.8 \\times 10^{-7}\\text{ kg}$',
      '$1.1 \\times 10^{-7}\\text{ kg}$',
    ],
    key: 'C',
    year: '2004',
    shift: 'AIEEE 2004',
    solution:
      'By Faraday’s first law, $m = ZIt = 3.3 \\times 10^{-7} \\times 3 \\times 2 = 19.8 \\times 10^{-7}\\text{ kg}$.',
  },
  {
    num: 360,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'The Kirchhoff\'s first law ($\\sum i = 0$) and second law ($\\sum iR = \\sum E$), where the symbols have their usual meanings, are respectively based on',
    options: [
      'conservation of charge, conservation of momentum',
      'conservation of energy, conservation of charge',
      'conservation of momentum, conservation of charge',
      'conservation of charge, conservation of energy',
    ],
    key: 'D',
    year: '2004',
    shift: 'AIEEE 2004',
    solution:
      'Kirchhoff’s first law is based on conservation of charge and the second law is based on conservation of energy.',
  },
  {
    num: 361,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A material \'$B$\' has twice the specific resistance of \'$A$\'. A circular wire made of \'$B$\' has twice the diameter of a wire made of \'$A$\'. Then for the two wires to have the same resistance, the ratio $l_B / l_A$ of their respective lengths must be',
    options: ['$1$', '$\\frac{1}{2}$', '$\\frac{1}{4}$', '$2$'],
    key: 'D',
    year: '2004',
    shift: 'AIEEE 2004',
    solution:
      'From $R = \\frac{\\rho l}{\\pi d^2 / 4}$, same resistance gives $\\frac{l_B}{l_A} = \\frac{\\rho_A}{\\rho_B} \\left(\\frac{d_B}{d_A}\\right)^2 = \\frac{1}{2} \\times 4 = 2$.',
  },
  {
    num: 362,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'The length of a given cylindrical wire is increased by $100\\%$. Due to the consequent decrease in diameter the change in the resistance of the wire will be',
    options: ['$200\\%$', '$100\\%$', '$50\\%$', '$300\\%$'],
    key: 'D',
    year: '2003',
    shift: 'AIEEE 2003',
    solution:
      'Doubling length ($l\' = 2l$) at constant volume gives $R\' = 4R$.\nPercentage change in resistance $= \\frac{4R - R}{R} \\times 100\\% = 300\\%$.',
  },
  {
    num: 363,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'The thermo e.m.f. of a thermo-couple is $25\\ \\mu\\text{V}/^\\circ\\text{C}$ at room temperature. A galvanometer of $40\\text{ ohm}$ resistance, capable of detecting current as low as $10^{-5}\\text{ A}$, is connected with the thermo couple. The smallest temperature difference that can be detected by this system is',
    options: ['$16^\\circ\\text{C}$', '$12^\\circ\\text{C}$', '$8^\\circ\\text{C}$', '$20^\\circ\\text{C}$'],
    key: 'A',
    year: '2003',
    shift: 'AIEEE 2003',
    solution:
      'Minimum detectable emf $e = I R = 10^{-5} \\times 40 = 400\\ \\mu\\text{V}$.\nSmallest temperature difference $\\Delta T = \\frac{400\\ \\mu\\text{V}}{25\\ \\mu\\text{V}/^\\circ\\text{C}} = 16^\\circ\\text{C}$.',
  },
  {
    num: 364,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'The negative $Zn$ pole of a Daniell cell, sending a constant current through a circuit, decreases in mass by $0.13\\text{ g}$ in $30\\text{ minutes}$. If the electrochemical equivalents of $Zn$ and $Cu$ are $32.5$ and $31.5$ respectively, the increase in the mass of the positive $Cu$ pole in this time is',
    options: ['$0.180\\text{ g}$', '$0.141\\text{ g}$', '$0.126\\text{ g}$', '$0.242\\text{ g}$'],
    key: 'C',
    year: '2003',
    shift: 'AIEEE 2003',
    solution:
      'By Faraday’s second law, $\\frac{m_{Cu}}{m_{Zn}} = \\frac{E_{Cu}}{E_{Zn}} \\Rightarrow m_{Cu} = 0.13 \\times \\frac{31.5}{32.5} = 0.126\\text{ g}$.',
  },
  {
    num: 365,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'An ammeter reads upto $1\\text{ ampere}$. Its internal resistance is $0.81\\text{ ohm}$. To increase the range to $10\\text{ A}$ the value of the required shunt is',
    options: ['$0.03\\ \\Omega$', '$0.3\\ \\Omega$', '$0.9\\ \\Omega$', '$0.09\\ \\Omega$'],
    key: 'D',
    year: '2003',
    shift: 'AIEEE 2003',
    solution:
      'Required shunt $S = \\frac{I_a R_a}{I - I_a} = \\frac{1 \\times 0.81}{10 - 1} = 0.09\\ \\Omega$.',
  },
  {
    num: 366,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'A $3\\text{ volt}$ battery with negligible internal resistance is connected in a circuit as shown in the figure. The current $I$, in the circuit will be',
    options: ['$1\\text{ A}$', '$1.5\\text{ A}$', '$2\\text{ A}$', '$1/3\\text{ A}$'],
    key: 'B',
    year: '2003',
    shift: 'AIEEE 2003',
    solution:
      'Between the battery terminals, one $3\\ \\Omega$ side is in parallel with the other two $3\\ \\Omega$ sides in series ($6\\ \\Omega$).\nEquivalent resistance $R_{\\text{eq}} = \\frac{3 \\times 6}{3 + 6} = 2\\ \\Omega$, so current $I = \\frac{3}{2} = 1.5\\text{ A}$.',
  },
  {
    num: 367,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'A $220\\text{ volt}$, $1000\\text{ watt}$ bulb is connected across a $110\\text{ volt}$ mains supply. The power consumed will be',
    options: ['$750\\text{ watt}$', '$500\\text{ watt}$', '$250\\text{ watt}$', '$1000\\text{ watt}$'],
    key: 'C',
    year: '2003',
    shift: 'AIEEE 2003',
    solution:
      'Power consumed $P = \\left(\\frac{110}{220}\\right)^2 \\times 1000 = 250\\text{ watt}$.',
  },
  {
    num: 368,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'If an ammeter is to be used in place of a voltmeter, then we must connect with the ammeter a',
    options: [
      'low resistance in parallel',
      'high resistance in parallel',
      'high resistance in series',
      'low resistance in series',
    ],
    key: 'C',
    year: '2002',
    shift: 'AIEEE 2002',
    solution:
      'A voltmeter must have a very high resistance so it draws negligible current when placed in parallel; hence a high resistance is connected in series with the ammeter.',
  },
  {
    num: 369,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'A wire when connected to $220\\text{ V}$ mains supply has power dissipation $P_1$. Now the wire is cut into two equal pieces which are connected in parallel to the same supply. Power dissipation in this case is $P_2$. Then $P_2 : P_1$ is',
    options: ['$1$', '$4$', '$2$', '$3$'],
    key: 'B',
    year: '2002',
    shift: 'AIEEE 2002',
    solution:
      'Each half has resistance $R/2$. Connected in parallel, $R_{\\text{eq}} = R/4$.\nAt constant supply voltage $V$, $P_2 = \\frac{V^2}{R/4} = 4P_1 \\Rightarrow P_2 : P_1 = 4$.',
  },
  {
    num: 370,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'If in the circuit, power dissipation is $150\\text{ W}$, then $R$ is',
    options: ['$2\\ \\Omega$', '$6\\ \\Omega$', '$5\\ \\Omega$', '$4\\ \\Omega$'],
    key: 'B',
    year: '2002',
    shift: 'AIEEE 2002',
    solution:
      'From $P = \\frac{V^2}{R_{\\text{eq}}} = 150\\text{ W}$, $R_{\\text{eq}} = \\frac{15^2}{150} = 1.5\\ \\Omega$.\nFor $R$ in parallel with $2\\ \\Omega$: $\\frac{2R}{2 + R} = 1.5 \\Rightarrow 2R = 3 + 1.5R \\Rightarrow R = 6\\ \\Omega$.',
  },
  {
    num: 371,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'The mass of product liberated on anode in an electrochemical cell depends on (where $t$ is the time period for which the current is passed).',
    options: ['$(It)^{1/2}$', '$It$', '$I/t$', '$I^2 t$'],
    key: 'B',
    year: '2002',
    shift: 'AIEEE 2002',
    solution:
      'By Faraday’s first law of electrolysis, $m = ZIt$, so mass liberated is directly proportional to $It$.',
  },
  {
    num: 372,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'If $\\theta_i$ is the inversion temperature, $\\theta_n$ is the neutral temperature, $\\theta_c$ is the temperature of the cold junction, then',
    options: [
      '$\\theta_i + \\theta_c = \\theta_n$',
      '$\\theta_i - \\theta_c = 2\\theta_n$',
      '$\\frac{\\theta_i + \\theta_c}{2} = \\theta_n$',
      '$\\theta_c - \\theta_i = 2\\theta_n$',
    ],
    key: 'C',
    year: '2002',
    shift: 'AIEEE 2002',
    solution:
      'Neutral temperature lies midway between the cold junction temperature and the inversion temperature: $\\theta_n = \\frac{\\theta_i + \\theta_c}{2}$.',
  },
];
