import { CurrentTopic, RawCurrentQuestion } from './currentElectricityNumPyqs';

export const RAW_CURRENT_MCQ_PYQS_PART2: RawCurrentQuestion[] = [
  {
    num: 191,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'Given below are two statements :\nStatement I : A uniform wire of resistance $80\\ \\Omega$ is cut into four equal parts. These parts are now connected in parallel. The equivalent resistance of the combination will be $5\\ \\Omega$.\nStatement II: Two resistances $2R$ and $3R$ are connected in parallel in an electric circuit. The value of thermal energy developed in $3R$ and $2R$ will be in the ratio $3 : 2$.\nIn the light of the above statements, choose the most appropriate answer from the option given below',
    options: [
      'Both statement I and statement II are correct',
      'Both statement I and statement II are incorrect',
      'Statement I is correct but statement II is incorrect',
      'Statement I is incorrect but statement II is correct',
    ],
    key: 'C',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 28th July Evening Shift',
    solution:
      'Each cut piece has resistance $\\frac{80}{4} = 20\\ \\Omega$. Four such pieces in parallel give $R_{\\text{eq}} = \\frac{20}{4} = 5\\ \\Omega$ (Statement I is correct).\nIn parallel, thermal energy $H = \\frac{V^2}{R}t \\propto \\frac{1}{R}$, so $\\frac{H_{3R}}{H_{2R}} = \\frac{2R}{3R} = 2 : 3$ (Statement II is incorrect).',
  },
  {
    num: 192,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A wire of resistance $R_1$ is drawn out so that its length is increased by twice of its original length. The ratio of new resistance to original resistance is :',
    options: ['$9 : 1$', '$1 : 9$', '$4 : 1$', '$3 : 1$'],
    key: 'A',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 28th July Morning Shift',
    solution:
      'Increasing length by twice its original length means $L\' = L + 2L = 3L$.\nSince volume is conserved, $R \\propto L^2$, giving $\\frac{R_2}{R_1} = \\left(\\frac{3L}{L}\\right)^2 = 9 : 1$.',
  },
  {
    num: 193,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      '(A) The drift velocity of electrons decreases with the increase in the temperature of conductor.\n(B) The drift velocity is inversely proportional to the area of cross-section of given conductor.\n(C) The drift velocity does not depend on the applied potential difference to the conductor.\n(D) The drift velocity of electron is inversely proportional to the length of the conductor.\n(E) The drift velocity increases with the increase in the temperature of conductor.\nChoose the correct answer from the options given below :',
    options: ['(A) and (B) only', '(A) and (D) only', '(B) and (E) only', '(B) and (C) only'],
    key: 'B',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 27th July Evening Shift',
    solution:
      'Drift velocity $v_d = \\frac{eV\\tau}{mL}$. Increasing temperature decreases relaxation time $\\tau$, so $v_d$ decreases (A is true). Also $v_d \\propto \\frac{1}{L}$ (D is true), and it is independent of cross-sectional area while proportional to $V$.',
  },
  {
    num: 194,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'Two sources of equal emfs are connected in series. This combination is connected to an external resistance $R$. The internal resistances of the two sources are $r_1$ and $r_2$ ($r_1 > r_2$). If the potential difference across the source of internal resistance $r_1$ is zero, then the value of $R$ will be :',
    options: ['$r_1 - r_2$', '$\\frac{r_1 r_2}{r_1 + r_2}$', '$\\frac{r_1 + r_2}{2}$', '$r_2 - r_1$'],
    key: 'A',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 27th July Morning Shift',
    solution:
      'Current in the circuit $I = \\frac{2E}{R + r_1 + r_2}$.\nZero potential difference across the first cell: $E - I r_1 = 0 \\Rightarrow \\frac{2E r_1}{R + r_1 + r_2} = E \\Rightarrow R + r_1 + r_2 = 2r_1 \\Rightarrow R = r_1 - r_2$.',
  },
  {
    num: 195,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'A battery of $6\\text{ V}$ is connected to the circuit as shown below. The current $I$ drawn from the battery is :',
    options: ['$1\\text{ A}$', '$2\\text{ A}$', '$\\frac{6}{11}\\text{ A}$', '$\\frac{4}{3}\\text{ A}$'],
    key: 'A',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 26th July Evening Shift',
    solution:
      'The central $5\\ \\Omega$ resistor lies in a balanced Wheatstone bridge ($\\frac{3}{6} = \\frac{3}{6}$), so it carries no current.\nBridge equivalent resistance $= (3 + 3)\\ \\Omega \\parallel (6 + 6)\\ \\Omega = 6\\ \\Omega \\parallel 12\\ \\Omega = 4\\ \\Omega$.\nIn series with the $2\\ \\Omega$ resistor, total resistance $= 4 + 2 = 6\\ \\Omega$, so $I = \\frac{6\\text{ V}}{6\\ \\Omega} = 1\\text{ A}$.',
  },
  {
    num: 196,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question: 'The current $I$ in the given circuit will be :',
    options: ['$10\\text{ A}$', '$20\\text{ A}$', '$4\\text{ A}$', '$40\\text{ A}$'],
    key: 'A',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 26th July Morning Shift',
    solution:
      'The resistors form a balanced Wheatstone bridge of four $4\\ \\Omega$ outer arms with the $2\\ \\Omega$ resistor across the equipotential middle branch.\nIgnoring the $2\\ \\Omega$ resistor, $R_{\\text{eq}} = (4 + 4)\\ \\Omega \\parallel (4 + 4)\\ \\Omega = 4\\ \\Omega$.\nThus $I = \\frac{40\\text{ V}}{4\\ \\Omega} = 10\\text{ A}$.',
  },
  {
    num: 197,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'A current of $15\\text{ mA}$ flows in the circuit as shown in figure. The value of potential difference between the points $A$ and $B$ will be:',
    options: ['$50\\text{ V}$', '$75\\text{ V}$', '$150\\text{ V}$', '$275\\text{ V}$'],
    key: 'D',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 25th July Evening Shift',
    solution:
      'Equivalent resistance between $A$ and $B$ is $R_{AB} = 5\\text{ k}\\Omega + (5\\text{ k}\\Omega \\parallel 10\\text{ k}\\Omega) + 10\\text{ k}\\Omega = 15 + \\frac{10}{3} = \\frac{55}{3}\\text{ k}\\Omega$.\nPotential difference $V_{AB} = I R_{AB} = 15 \\times 10^{-3} \\times \\frac{55}{3} \\times 10^3 = 275\\text{ V}$.',
  },
  {
    num: 198,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'An electric cable of copper has just one wire of radius $9\\text{ mm}$. Its resistance is $14\\ \\Omega$. If this single copper wire of the cable is replaced by seven identical well insulated copper wires each of radius $3\\text{ mm}$ connected in parallel, then the new resistance of the combination will be :',
    options: ['$9\\ \\Omega$', '$18\\ \\Omega$', '$28\\ \\Omega$', '$126\\ \\Omega$'],
    key: 'B',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 30th June Morning Shift',
    solution:
      'Resistance of each $3\\text{ mm}$ wire is $R\' = 14 \\times \\left(\\frac{9}{3}\\right)^2 = 126\\ \\Omega$.\nWith $7$ such wires connected in parallel, $R_{\\text{new}} = \\frac{126}{7} = 18\\ \\Omega$.',
  },
  {
    num: 199,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'The combination of two identical cells, whether connected in series or parallel combination provides the same current through an external resistance of $2\\ \\Omega$. The value of internal resistance of each cell is',
    options: ['$2\\ \\Omega$', '$4\\ \\Omega$', '$6\\ \\Omega$', '$8\\ \\Omega$'],
    key: 'A',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 29th June Evening Shift',
    solution:
      'Series current $\\frac{2E}{R + 2r}$ equals parallel current $\\frac{E}{R + r/2}$ when $R = r$.\nThus internal resistance $r = 2\\ \\Omega$.',
  },
  {
    num: 200,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'Resistance of the wire is measured as $2\\ \\Omega$ and $3\\ \\Omega$ at $10^\\circ\\text{C}$ and $30^\\circ\\text{C}$ respectively. Temperature co-efficient of resistance of the material of the wire is :',
    options: ['$0.033\\ ^\\circ\\text{C}^{-1}$', '$-0.033\\ ^\\circ\\text{C}^{-1}$', '$0.011\\ ^\\circ\\text{C}^{-1}$', '$0.055\\ ^\\circ\\text{C}^{-1}$'],
    key: 'A',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 28th June Evening Shift',
    solution:
      'Using $\\frac{R_2}{R_1} = \\frac{1 + \\alpha T_2}{1 + \\alpha T_1}$: $\\frac{3}{2} = \\frac{1 + 30\\alpha}{1 + 10\\alpha} \\Rightarrow 3 + 30\\alpha = 2 + 60\\alpha \\Rightarrow \\alpha = \\frac{1}{30} \\approx 0.033\\ ^\\circ\\text{C}^{-1}$.',
  },
  {
    num: 201,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A $72\\ \\Omega$ galvanometer is shunted by a resistance of $8\\ \\Omega$. The percentage of the total current which passes through the galvanometer is :',
    options: ['$0.1\\%$', '$10\\%$', '$25\\%$', '$0.25\\%$'],
    key: 'B',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 27th June Morning Shift',
    solution:
      'Fraction through galvanometer $= \\frac{S}{G + S} = \\frac{8}{72 + 8} = \\frac{1}{10} = 10\\%$.',
  },
  {
    num: 202,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'The equivalent resistance between points $A$ and $B$ in the given network is :',
    options: ['$65\\ \\Omega$', '$20\\ \\Omega$', '$5\\ \\Omega$', '$2\\ \\Omega$'],
    key: 'C',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 26th June Evening Shift',
    solution:
      'Reducing the ladder from left to right towards $B$: the two leftmost $5\\ \\Omega$ resistors in series give $10\\ \\Omega$, in parallel with $10\\ \\Omega$ gives $5\\ \\Omega$.\nRepeating this step with each successive $5\\ \\Omega$ series and $10\\ \\Omega$ parallel branch yields $10\\ \\Omega$ in parallel with the bottom $10\\ \\Omega$ branch between $A$ and $B$, so $R_{AB} = 10 \\parallel 10 = 5\\ \\Omega$.',
  },
  {
    num: 203,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question: 'An aluminium wire is stretched to make its length, $0.4\\%$ larger. The percentage change in resistance is :',
    options: ['$0.4\\%$', '$0.2\\%$', '$0.8\\%$', '$0.6\\%$'],
    key: 'C',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 26th June Morning Shift',
    solution:
      'At constant volume, $R \\propto L^2$, so for small percentage change $\\frac{\\Delta R}{R} = 2\\frac{\\Delta L}{L} = 2 \\times 0.4\\% = 0.8\\%$.',
  },
  {
    num: 204,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'Two cells of same emf but different internal resistances $r_1$ and $r_2$ are connected in series with a resistance $R$. The value of resistance $R$, for which the potential difference across second cell is zero, is :',
    options: ['$r_2 - r_1$', '$r_1 - r_2$', '$r_1$', '$r_2$'],
    key: 'A',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 25th June Evening Shift',
    solution:
      'Circuit current $I = \\frac{2E}{R + r_1 + r_2}$.\nFor zero potential difference across the second cell: $E - I r_2 = 0 \\Rightarrow R + r_1 + r_2 = 2r_2 \\Rightarrow R = r_2 - r_1$.',
  },
  {
    num: 205,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'If $n$ represents the actual number of deflections in a converted galvanometer of resistance $G$ and shunt resistance $S$. Then the total current $I$ when its figure of merit is $K$ will be:',
    options: ['$\\frac{KS}{(S + G)}$', '$\\frac{(G + S)}{nKS}$', '$\\frac{nKS}{(G + S)}$', '$\\frac{nK(G + S)}{S}$'],
    key: 'D',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 25th June Evening Shift',
    solution:
      'Current through galvanometer $I_g = nK$.\nUsing $I_g G = (I - I_g) S \\Rightarrow I = I_g \\frac{G + S}{S} = \\frac{nK(G + S)}{S}$.',
  },
  {
    num: 206,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A teacher in his physics laboratory allotted an experiment to determine the resistance ($G$) of a galvanometer. Students took the observations for $\\frac{1}{3}$ deflection in the galvanometer. Which of the below is true for measuring value of $G$?',
    options: [
      '$\\frac{1}{3}$ deflection method cannot be used for determining the resistance of the galvanometer.',
      '$\\frac{1}{3}$ deflection method can be used and in this case the $G$ equals to twice the value of shunt resistances.',
      '$\\frac{1}{3}$ deflection method can be used and in this case, the $G$ equals to three times the value of shunt resistances.',
      '$\\frac{1}{3}$ deflection method can be used and in this case the $G$ value equals to the shunt resistances.',
    ],
    key: 'B',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 25th June Morning Shift',
    solution:
      'With a high series resistance keeping total current nearly constant, if the galvanometer carries $\\frac{1}{3}$ of the current ($I_g = \\frac{I}{3}$), the shunt carries $\\frac{2I}{3} = 2I_g$.\nEquating potential drops: $I_g G = (2I_g) S \\Rightarrow G = 2S$.',
  },
  {
    num: 207,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'What will be the most suitable combination of three resistors $A = 2\\ \\Omega, B = 4\\ \\Omega, C = 6\\ \\Omega$ so that $\\left(\\frac{22}{3}\\right)\\ \\Omega$ is equivalent resistance of combination?',
    options: [
      'Parallel combination of A and C connected in series with B.',
      'Parallel combination of A and B connected in series with C.',
      'Series combination of A and C connected in parallel with B.',
      'Series combination of B and C connected in parallel with A.',
    ],
    key: 'B',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 24th June Evening Shift',
    solution:
      'Combining $A = 2\\ \\Omega$ and $B = 4\\ \\Omega$ in parallel gives $\\frac{2 \\times 4}{2 + 4} = \\frac{4}{3}\\ \\Omega$.\nConnecting this in series with $C = 6\\ \\Omega$ yields $R_{\\text{eq}} = \\frac{4}{3} + 6 = \\frac{22}{3}\\ \\Omega$.',
  },
  {
    num: 208,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'Two identical cells each of emf $1.5\\text{ V}$ are connected in parallel across a parallel combination of two resistors each of resistance $20\\ \\Omega$. A voltmeter connected in the circuit measures $1.2\\text{ V}$. The internal resistance of each cell is :',
    options: ['$2.5\\ \\Omega$', '$4\\ \\Omega$', '$5\\ \\Omega$', '$10\\ \\Omega$'],
    key: 'C',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 24th June Morning Shift',
    solution:
      'External load $R = 20\\ \\Omega \\parallel 20\\ \\Omega = 10\\ \\Omega$, and parallel cells give $E_{\\text{eq}} = 1.5\\text{ V}, r_{\\text{eq}} = \\frac{r}{2}$.\nTerminal voltage $V = 1.2 = 1.5 \\times \\frac{10}{10 + r/2} \\Rightarrow 10 + \\frac{r}{2} = 12.5 \\Rightarrow r = 5\\ \\Omega$.',
  },
  {
    num: 209,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'Due to cold weather a $1\\text{ m}$ water pipe of cross-sectional area $1\\text{ cm}^2$ is filled with ice at $-10^\\circ\\text{C}$. Resistive heating is used to melt the ice. Current of $0.5\\text{ A}$ is passed through $4\\text{ k}\\Omega$ resistance. Assuming that all the heat produced is used for melting, what is the minimum time required? (Given latent heat of fusion for water/ice $= 3.33 \\times 10^5\\text{ J kg}^{-1}$, specific heat of ice $= 2 \\times 10^3\\text{ J kg}^{-1}$ and density of ice $= 10^3\\text{ kg}/\\text{m}^3$)',
    options: ['$0.353\\text{ s}$', '$35.3\\text{ s}$', '$3.53\\text{ s}$', '$70.6\\text{ s}$'],
    key: 'B',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 1st September Evening Shift',
    solution:
      'Mass of ice $m = \\rho A L = 10^3 \\times 10^{-4} \\times 1 = 0.1\\text{ kg}$.\nTotal heat required $Q = ms\\Delta T + mL = 0.1(2000)(10) + 0.1(3.33 \\times 10^5) = 2000 + 33300 = 35300\\text{ J}$.\nHeating power $P = I^2 R = (0.5)^2 \\times 4000 = 1000\\text{ W}$, so $t = \\frac{35300}{1000} = 35.3\\text{ s}$.',
  },
  {
    num: 210,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'The equivalent resistance of the given circuit between the terminals $A$ and $B$ is :',
    options: ['$0\\ \\Omega$', '$3\\ \\Omega$', '$\\frac{9}{2}\\ \\Omega$', '$1\\ \\Omega$'],
    key: 'D',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 31st August Evening Shift',
    solution:
      'The leftmost $5\\ \\Omega$ resistor is shorted by the outer loop.\nThe two $2\\ \\Omega$ resistors on the left are in parallel ($1\\ \\Omega$) and in series with the upper-middle $2\\ \\Omega$ resistor, giving $3\\ \\Omega$.\nThis $3\\ \\Omega$ path is in parallel with the two $3\\ \\Omega$ resistors on the right: $\\frac{1}{R_{AB}} = \\frac{1}{3} + \\frac{1}{3} + \\frac{1}{3} = 1 \\Rightarrow R_{AB} = 1\\ \\Omega$.',
  },
  {
    num: 211,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'Consider a galvanometer shunted with $5\\ \\Omega$ resistance and $2\\%$ of current passes through it. What is the resistance of the given galvanometer ?',
    options: ['$300\\ \\Omega$', '$344\\ \\Omega$', '$245\\ \\Omega$', '$226\\ \\Omega$'],
    key: 'C',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 31st August Morning Shift',
    solution:
      'Using $I_g G = (I - I_g) S$ with $I_g = 0.02 I$: $0.02 I \\cdot G = 0.98 I \\times 5 \\Rightarrow G = 49 \\times 5 = 245\\ \\Omega$.',
  },
  {
    num: 212,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'For full scale deflection of total $50$ divisions, $50\\text{ mV}$ voltage is required in galvanometer. The resistance of galvanometer if its current sensitivity is $2\\text{ div/mA}$ will be :',
    options: ['$1\\ \\Omega$', '$5\\ \\Omega$', '$4\\ \\Omega$', '$2\\ \\Omega$'],
    key: 'D',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 27th August Evening Shift',
    solution:
      'Full-scale deflection current $I_g = \\frac{50\\text{ div}}{2\\text{ div/mA}} = 25\\text{ mA}$.\nGalvanometer resistance $G = \\frac{V_g}{I_g} = \\frac{50\\text{ mV}}{25\\text{ mA}} = 2\\ \\Omega$.',
  },
  {
    num: 213,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'Five identical cells each of internal resistance $1\\ \\Omega$ and emf $5\\text{ V}$ are connected in series and in parallel with an external resistance \'$R$\'. For what value of \'$R$\', current in series and parallel combination will remain the same?',
    options: ['$1\\ \\Omega$', '$25\\ \\Omega$', '$5\\ \\Omega$', '$10\\ \\Omega$'],
    key: 'A',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 27th August Morning Shift',
    solution:
      'For $n$ identical cells, series and parallel currents are equal when $R = r$.\nHence $R = 1\\ \\Omega$.',
  },
  {
    num: 214,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'If you are provided a set of resistances $2\\ \\Omega, 4\\ \\Omega, 6\\ \\Omega$ and $8\\ \\Omega$. Connect these resistances so as to obtain an equivalent resistance of $\\frac{46}{3}\\ \\Omega$.',
    options: [
      '$4\\ \\Omega$ and $6\\ \\Omega$ are in parallel with $2\\ \\Omega$ and $8\\ \\Omega$ in series',
      '$6\\ \\Omega$ and $8\\ \\Omega$ are in parallel with $2\\ \\Omega$ and $4\\ \\Omega$ in series',
      '$2\\ \\Omega$ and $6\\ \\Omega$ are in parallel with $4\\ \\Omega$ and $8\\ \\Omega$ in series',
      '$2\\ \\Omega$ and $4\\ \\Omega$ are in parallel with $6\\ \\Omega$ and $8\\ \\Omega$ in series',
    ],
    key: 'D',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 26th August Evening Shift',
    solution:
      '$(2\\ \\Omega \\parallel 4\\ \\Omega) + 6\\ \\Omega + 8\\ \\Omega = \\frac{8}{6} + 14 = \\frac{4}{3} + 14 = \\frac{46}{3}\\ \\Omega$.',
  },
  {
    num: 215,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'An electric bulb of $500\\text{ watt}$ at $100\\text{ volt}$ is used in a circuit having a $200\\text{ V}$ supply. Calculate the resistance $R$ to be connected in series with the bulb so that the power delivered by the bulb is $500\\text{ W}$.',
    options: ['$20\\ \\Omega$', '$30\\ \\Omega$', '$5\\ \\Omega$', '$10\\ \\Omega$'],
    key: 'A',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 26th August Evening Shift',
    solution:
      'Rated current of the bulb $I = \\frac{500}{100} = 5\\text{ A}$ and bulb resistance $R_b = \\frac{100^2}{500} = 20\\ \\Omega$.\nFor $500\\text{ W}$ delivery from a $200\\text{ V}$ supply, the drop across $R$ must also be $100\\text{ V}$ at $5\\text{ A}$, so $R = \\frac{100}{5} = 20\\ \\Omega$.',
  },
  {
    num: 216,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'In the given figure, the emf of the cell is $2.2\\text{ V}$ and if internal resistance is $0.6\\ \\Omega$. Calculate the power dissipated in the whole circuit :',
    options: ['$1.32\\text{ W}$', '$0.65\\text{ W}$', '$2.2\\text{ W}$', '$4.4\\text{ W}$'],
    key: 'C',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 26th August Morning Shift',
    solution:
      'The central diamond reduces to $(4 \\parallel 2) + (4 \\parallel 8) = \\frac{4}{3} + \\frac{8}{3} = 4\\ \\Omega$.\nCombined in parallel with the top $4\\ \\Omega$ and bottom $8\\ \\Omega$ branches: $\\frac{1}{R_{\\text{ext}}} = \\frac{1}{4} + \\frac{1}{4} + \\frac{1}{8} = \\frac{5}{8} \\Rightarrow R_{\\text{ext}} = 1.6\\ \\Omega$.\nTotal resistance $R_{\\text{total}} = 1.6 + 0.6 = 2.2\\ \\Omega$, so total power $P = \\frac{2.2^2}{2.2} = 2.2\\text{ W}$.',
  },
  {
    num: 217,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'What equal length of an iron wire and a copper-nickel alloy wire, each of $2\\text{ mm}$ diameter connected parallel to give an equivalent resistance of $3\\ \\Omega$ ?\n(Given resistivities of iron and copper-nickel alloy wire are $12\\ \\mu\\Omega\\text{ cm}$ and $51\\ \\mu\\Omega\\text{ cm}$ respectively)',
    options: ['$82\\text{ m}$', '$97\\text{ m}$', '$110\\text{ m}$', '$90\\text{ m}$'],
    key: 'B',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 26th August Morning Shift',
    solution:
      'Equivalent resistance $R_{\\text{eq}} = \\frac{L}{\\pi r^2} \\cdot \\frac{\\rho_1 \\rho_2}{\\rho_1 + \\rho_2} = 3\\ \\Omega$.\nWith $r = 10^{-3}\\text{ m}$, $\\rho_1 = 12 \\times 10^{-8}\\ \\Omega\\text{m}$, $\\rho_2 = 51 \\times 10^{-8}\\ \\Omega\\text{m}$:\n$L = \\frac{3 \\times \\pi \\times 10^{-6} \\times 63}{12 \\times 51 \\times 10^{-8}} \\approx 97\\text{ m}$.',
  },
  {
    num: 218,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'The resistance of a conductor at $15^\\circ\\text{C}$ is $16\\ \\Omega$ and at $100^\\circ\\text{C}$ is $20\\ \\Omega$. What will be the temperature coefficient of resistance of the conductor?',
    options: ['$0.010^\\circ\\text{C}^{-1}$', '$0.033^\\circ\\text{C}^{-1}$', '$0.003^\\circ\\text{C}^{-1}$', '$0.042^\\circ\\text{C}^{-1}$'],
    key: 'C',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 27th July Evening Shift',
    solution:
      '$\\frac{20}{16} = \\frac{1 + 100\\alpha}{1 + 15\\alpha} \\Rightarrow 5 + 75\\alpha = 4 + 400\\alpha \\Rightarrow 325\\alpha = 1 \\Rightarrow \\alpha = \\frac{1}{325} \\approx 0.003^\\circ\\text{C}^{-1}$.',
  },
  {
    num: 219,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'In the given figure, a battery of emf $E$ is connected across a conductor $PQ$ of length \'$l$\' and different area of cross-sections having radii $r_1$ and $r_2$ ($r_2 < r_1$).\nChoose the correct option as one moves from $P$ to $Q$ :',
    options: [
      'Drift velocity of electron increases.',
      'Electric field decreases.',
      'Electron current decreases.',
      'All of these',
    ],
    key: 'A',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 27th July Morning Shift',
    solution:
      'In steady state, current $I = n e A v_d$ is uniform along the conductor. Moving from $P$ to $Q$, the cross-sectional area decreases ($r_2 < r_1$), so the drift velocity $v_d$ increases (and electric field $E = \\frac{I}{\\sigma A}$ also increases).',
  },
  {
    num: 220,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A Copper ($\\text{Cu}$) rod of length $25\\text{ cm}$ and cross-sectional area $3\\text{ mm}^2$ is joined with a similar Aluminium ($\\text{Al}$) rod as shown in figure. Find the resistance of the combination between the ends $A$ and $B$.\n(Take Resistivity of Copper $= 1.7 \\times 10^{-8}\\ \\Omega\\text{m}$ and Resistivity of Aluminium $= 2.6 \\times 10^{-8}\\ \\Omega\\text{m}$)',
    options: ['$0.0858\\text{ m}\\Omega$', '$1.420\\text{ m}\\Omega$', '$0.858\\text{ m}\\Omega$', '$2.170\\text{ m}\\Omega$'],
    key: 'C',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 22th July Evening Shift',
    solution:
      'The Cu and Al rods are connected in parallel between $A$ and $B$.\n$R_{\\text{Cu}} = \\frac{1.7 \\times 10^{-8} \\times 0.25}{3 \\times 10^{-6}} = 1.417\\text{ m}\\Omega$, $R_{\\text{Al}} = \\frac{2.6 \\times 10^{-8} \\times 0.25}{3 \\times 10^{-6}} = 2.167\\text{ m}\\Omega$.\nHence $R_{AB} = \\frac{R_{\\text{Cu}} R_{\\text{Al}}}{R_{\\text{Cu}} + R_{\\text{Al}}} = 0.858\\text{ m}\\Omega$.',
  },
  {
    num: 221,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A current of $5\\text{ A}$ is passing through a non-linear magnesium wire of cross-section $0.04\\text{ m}^2$. At every point the direction of current density is at an angle of $60^\\circ$ with the unit vector of area of cross-section. The magnitude of electric field at every point of the conductor is :\n(Resistivity of magnesium $\\rho = 44 \\times 10^{-8}\\ \\Omega\\text{m}$)',
    options: ['$11 \\times 10^{-5}\\text{ V/m}$', '$11 \\times 10^{-3}\\text{ V/m}$', '$11 \\times 10^{-7}\\text{ V/m}$', '$11 \\times 10^{-2}\\text{ V/m}$'],
    key: 'A',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 20th July Morning Shift',
    solution:
      '$I = J A \\cos 60^\\circ \\Rightarrow 5 = J \\times 0.04 \\times 0.5 \\Rightarrow J = 250\\text{ A/m}^2$.\nElectric field $E = \\rho J = 44 \\times 10^{-8} \\times 250 = 11 \\times 10^{-5}\\text{ V/m}$.',
  },
  {
    num: 222,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'The value of current in the $6\\ \\Omega$ resistance is :',
    options: ['$4\\text{ A}$', '$8\\text{ A}$', '$10\\text{ A}$', '$6\\text{ A}$'],
    key: 'C',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 20th July Morning Shift',
    solution:
      'Taking bottom rail as $0\\text{ V}$ and upper node above $6\\ \\Omega$ as $V$:\n$\\frac{V - 140}{20} + \\frac{V}{6} + \\frac{V - 90}{5} = 0 \\Rightarrow 3(V - 140) + 10V + 12(V - 90) = 0 \\Rightarrow 25V = 1500 \\Rightarrow V = 60\\text{ V}$.\nCurrent through $6\\ \\Omega$ resistor $= \\frac{60}{6} = 10\\text{ A}$.',
  },
  {
    num: 223,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'Two cells of emf $2E$ and $E$ with internal resistance $r_1$ and $r_2$ respectively are connected in series to an external resistor $R$ (see figure). The value of $R$, at which the potential difference across the terminals of the first cell becomes zero is',
    options: ['$r_1 - r_2$', '$\\frac{r_1}{2} - r_2$', '$\\frac{r_1}{2} + r_2$', '$r_1 + r_2$'],
    key: 'B',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 17th March Evening Shift',
    solution:
      'Current $I = \\frac{2E + E}{R + r_1 + r_2} = \\frac{3E}{R + r_1 + r_2}$.\nFor $V_1 = 2E - I r_1 = 0$: $2 = \\frac{3r_1}{R + r_1 + r_2} \\Rightarrow 2R + 2r_1 + 2r_2 = 3r_1 \\Rightarrow R = \\frac{r_1}{2} - r_2$.',
  },
  {
    num: 224,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'The four arms of a Wheatstone bridge have resistances as shown in the figure. A galvanometer of $15\\ \\Omega$ resistance is connected across $BD$. Calculate the current through the galvanometer when a potential difference of $10\\text{ V}$ is maintained across $AC$.',
    options: ['$4.87\\ \\mu\\text{A}$', '$4.87\\text{ mA}$', '$2.44\\text{ mA}$', '$2.44\\ \\mu\\text{A}$'],
    key: 'B',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 17th March Evening Shift',
    solution:
      'Setting $V_A = 10\\text{ V}$ and $V_C = 0\\text{ V}$, nodal equations at $B$ and $D$ give:\n$53V_B - 20V_D = 30$ and $17V_D - 4V_B = 10$, yielding $V_B = 0.8648\\text{ V}$ and $V_D = 0.7917\\text{ V}$.\nGalvanometer current $I_G = \\frac{V_B - V_D}{15} = \\frac{0.0731}{15} \\approx 4.87\\text{ mA}$.',
  },
  {
    num: 225,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A current of $10\\text{ A}$ exists in a wire of cross-sectional area of $5\\text{ mm}^2$ with a drift velocity of $2 \\times 10^{-3}\\text{ ms}^{-1}$. The number of free electrons in each cubic meter of the wire is __________.',
    options: ['$625 \\times 10^{25}$', '$1 \\times 10^{23}$', '$2 \\times 10^{25}$', '$2 \\times 10^6$'],
    key: 'A',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 17th March Morning Shift',
    solution:
      '$n = \\frac{I}{e A v_d} = \\frac{10}{1.6 \\times 10^{-19} \\times 5 \\times 10^{-6} \\times 2 \\times 10^{-3}} = \\frac{10}{1.6 \\times 10^{-27}} = 6.25 \\times 10^{27} = 625 \\times 10^{25}$.',
  },
  {
    num: 226,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'A resistor develops $500\\text{ J}$ of thermal energy in $20\\text{ s}$ when a current of $1.5\\text{ A}$ is passed through it. If the current is increased from $1.5\\text{ A}$ to $3\\text{ A}$, what will be the energy developed in $20\\text{ s}$.',
    options: ['$1000\\text{ J}$', '$2000\\text{ J}$', '$1500\\text{ J}$', '$500\\text{ J}$'],
    key: 'B',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 16th March Evening Shift',
    solution:
      'Since $H = I^2 R t \\propto I^2$ for fixed $R$ and $t$, doubling the current multiplies thermal energy by $4$: $H\' = 4 \\times 500 = 2000\\text{ J}$.',
  },
  {
    num: 227,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A conducting wire of length \'$l$\', area of cross-section $A$ and electric resistivity $\\rho$ is connected between the terminals of a battery. A potential difference $V$ is developed between its ends, causing an electric current.\nIf the length of the wire of the same material is doubled and the area of cross-section is halved, the resultant current would be :',
    options: ['$4\\frac{VA}{\\rho l}$', '$\\frac{3}{4}\\frac{VA}{\\rho l}$', '$\\frac{1}{4}\\frac{VA}{\\rho l}$', '$\\frac{1}{4}\\frac{\\rho l}{VA}$'],
    key: 'C',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 16th March Morning Shift',
    solution:
      'New resistance $R\' = \\rho \\frac{2l}{A/2} = \\frac{4\\rho l}{A}$.\nResultant current $I\' = \\frac{V}{R\'} = \\frac{1}{4}\\frac{VA}{\\rho l}$.',
  },
  {
    num: 228,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A wire of $1\\ \\Omega$ has a length of $1\\text{ m}$. It is stretched till its length increases by $25\\%$. The percentage change in resistance to the nearest integer is :',
    options: ['$76\\%$', '$12.5\\%$', '$25\\%$', '$56\\%$'],
    key: 'D',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 26th February Evening Shift',
    solution:
      '$L\' = 1.25 L \\Rightarrow R\' = (1.25)^2 R = 1.5625 R$.\nPercentage increase in resistance $= 56.25\\% \\approx 56\\%$.',
  },
  {
    num: 229,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'Five equal resistances are connected in a network as shown in figure. The net resistance between the points $A$ and $B$ is :',
    options: ['$\\frac{3R}{2}$', '$\\frac{R}{2}$', '$2R$', '$R$'],
    key: 'D',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 26th February Morning Shift',
    solution:
      'Point $B$ is directly shorted to $C$, so the five resistors form a balanced Wheatstone bridge between $A$ and $C$ ($B$) with $D-E$ as the middle arm.\nHence $R_{AB} = (R + R) \\parallel (R + R) = R$.',
  },
  {
    num: 230,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A current through a wire depends on time as\n$i = \\alpha_0 t + \\beta t^2$\nwhere $\\alpha_0 = 20\\text{ A/s}$ and $\\beta = 8\\text{ As}^{-2}$. Find the charge crossed through a section of the wire in $15\\text{ s}$.',
    options: ['$2250\\text{ C}$', '$2100\\text{ C}$', '$260\\text{ C}$', '$11250\\text{ C}$'],
    key: 'D',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 24th February Morning Shift',
    solution:
      '$Q = \\int_0^{15} (20t + 8t^2)\\,dt = \\left[10t^2 + \\frac{8}{3}t^3\\right]_0^{15} = 2250 + 9000 = 11250\\text{ C}$.',
  },
  {
    num: 231,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A cell $E_1$ of emf $6\\text{ V}$ and internal resistance $2\\ \\Omega$ is connected with another cell $E_2$ of emf $4\\text{ V}$ and internal resistance $8\\ \\Omega$ (as shown in the figure). The potential difference across points $X$ and $Y$ is :',
    options: ['$10.0\\text{ V}$', '$2.0\\text{ V}$', '$5.6\\text{ V}$', '$3.6\\text{ V}$'],
    key: 'C',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 24th February Morning Shift',
    solution:
      'The two cells are connected in opposition, so current $I = \\frac{6 - 4}{2 + 8} = 0.2\\text{ A}$ flows into the positive terminal of $E_2$.\nThus potential difference across $E_2$ ($X$ and $Y$) is $V_{XY} = E_2 + I r_2 = 4 + 0.2 \\times 8 = 5.6\\text{ V}$.',
  },
  {
    num: 232,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A circuit to verify Ohm\'s law uses ammeter and voltmeter in series or parallel connected correctly to the resistor. In the circuit :',
    options: [
      'Ammeter is always connected in series and voltmeter in parallel',
      'Both ammeter and voltmeter must be connected in series',
      'Both ammeter and voltmeter must be connected in parallel',
      'Ammeter is always used in parallel and voltmeter is series',
    ],
    key: 'A',
    year: '2020',
    shift: 'JEE Main 2020 (Online) 6th September Evening Slot',
    solution:
      'To measure current through a resistor without dropping voltage across the meter, an ammeter is connected in series; to measure potential difference across it, a voltmeter is connected in parallel.',
  },
  {
    num: 233,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'In the figure shown, the current in the $10\\text{ V}$ battery is close to :',
    options: [
      '$0.36\\text{ A}$ from negative to positive terminal',
      '$0.42\\text{ A}$ from positive to negative terminal',
      '$0.71\\text{ A}$ from positive to negative terminal',
      '$0.21\\text{ A}$ from positive to negative terminal',
    ],
    key: 'D',
    year: '2020',
    shift: 'JEE Main 2020 (Online) 6th September Evening Slot',
    solution:
      'Taking the bottom node as $0\\text{ V}$ and top node above $10\\ \\Omega$ as $V$, KCL gives:\n$\\frac{V - 20}{7} + \\frac{V}{10} + \\frac{V - 10}{4} = 0 \\Rightarrow 69V = 750 \\Rightarrow V \\approx 10.87\\text{ V}$.\nSince $V > 10\\text{ V}$, current flows from positive to negative terminal of the $10\\text{ V}$ battery with magnitude $I = \\frac{10.87 - 10}{4} \\approx 0.21\\text{ A}$.',
  },
  {
    num: 234,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'In the circuit, given in the figure currents in different branches and value of one resistor are shown. Then potential at point $B$ with respect to the point $A$ is :',
    options: ['$+2\\text{ V}$', '$-2\\text{ V}$', '$+1\\text{ V}$', '$-1\\text{ V}$'],
    key: 'C',
    year: '2020',
    shift: 'JEE Main 2020 (Online) 5th September Evening Slot',
    solution:
      'By KCL, $1\\text{ A}$ flows from $D$ to $C$ through the $2\\ \\Omega$ resistor.\nTracing potential from $A$ to $B$ along $A \\to C \\to D \\to B$:\n$V_B - V_A = (+1\\text{ V}) + (1\\text{ A} \\times 2\\ \\Omega) - (2\\text{ V}) = +1\\text{ V}$.',
  },
  {
    num: 235,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A galvanometer is used in laboratory for detecting the null point in electrical experiments. If, on passing a current of $6\\text{ mA}$ it produces a deflection of $2^\\circ$, its figure of merit is close to :',
    options: ['$6 \\times 10^{-3}\\text{ A/div}$', '$666^\\circ\\text{ A/div}$', '$3 \\times 10^{-3}\\text{ A/div}$', '$333^\\circ\\text{ A/div}$'],
    key: 'C',
    year: '2020',
    shift: 'JEE Main 2020 (Online) 5th September Evening Slot',
    solution:
      'Figure of merit $k = \\frac{I}{\\theta} = \\frac{6 \\times 10^{-3}\\text{ A}}{2\\text{ div}} = 3 \\times 10^{-3}\\text{ A/div}$.',
  },
  {
    num: 236,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'An electrical power line, having a total resistance of $2\\ \\Omega$, delivers $1\\text{ kW}$ at $220\\text{ V}$. The efficiency of the transmission line is approximately :',
    options: ['$85\\%$', '$96\\%$', '$72\\%$', '$91\\%$'],
    key: 'B',
    year: '2020',
    shift: 'JEE Main 2020 (Online) 5th September Morning Slot',
    solution:
      'Current $I = \\frac{1000}{220} = \\frac{50}{11}\\text{ A}$, and line loss $P_{\\text{loss}} = I^2 R = \\left(\\frac{50}{11}\\right)^2 \\times 2 \\approx 41.3\\text{ W}$.\nEfficiency $\\eta = \\frac{1000}{1000 + 41.3} \\times 100\\% \\approx 96\\%$.',
  },
  {
    num: 237,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A galvanometer of resistance $G$ is converted into a voltmeter of range $0 - 1\\text{ V}$ by connecting a resistance $R_1$ in series with it. The additional resistance that should be connected in series with $R_1$ to increase the range of the voltmeter to $0 - 2\\text{ V}$ will be :',
    options: ['$G$', '$R_1$', '$R_1 + G$', '$R_1 - G$'],
    key: 'C',
    year: '2020',
    shift: 'JEE Main 2020 (Online) 5th September Morning Slot',
    solution:
      'For $0 - 1\\text{ V}$: $1 = I_g (G + R_1)$. For $0 - 2\\text{ V}$: $2 = I_g (G + R_1 + R_{\\text{add}})$.\nDividing gives $G + R_1 + R_{\\text{add}} = 2(G + R_1) \\Rightarrow R_{\\text{add}} = R_1 + G$.',
  },
  {
    num: 238,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'The value of current $i_1$ flowing from $A$ to $C$ in the circuit diagram is :',
    options: ['$1\\text{ A}$', '$4\\text{ A}$', '$5\\text{ A}$', '$2\\text{ A}$'],
    key: 'A',
    year: '2020',
    shift: 'JEE Main 2020 (Online) 4th September Evening Slot',
    solution:
      'By symmetry between the upper and lower branches, nodes $B$, $D$, and the midpoint between the two $4\\ \\Omega$ resistors are at the same potential, so the two $5\\ \\Omega$ resistors carry no current.\nHence $i_1 = \\frac{8\\text{ V}}{4\\ \\Omega + 4\\ \\Omega} = 1\\text{ A}$.',
  },
  {
    num: 239,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'A battery of $3.0\\text{ V}$ is connected to a resistor dissipating $0.5\\text{ W}$ of power. If the terminal voltage of the battery is $2.5\\text{ V}$, the power dissipated within the internal resistance is :',
    options: ['$0.50\\text{ W}$', '$0.072\\text{ W}$', '$0.10\\text{ W}$', '$0.125\\text{ W}$'],
    key: 'C',
    year: '2020',
    shift: 'JEE Main 2020 (Online) 4th September Morning Slot',
    solution:
      'Circuit current $I = \\frac{P_R}{V} = \\frac{0.5}{2.5} = 0.2\\text{ A}$.\nPower dissipated in internal resistance $P_r = (E - V)I = (3.0 - 2.5) \\times 0.2 = 0.10\\text{ W}$.',
  },
  {
    num: 240,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'Two resistors $400\\ \\Omega$ and $800\\ \\Omega$ are connected in series across a $6\\text{ V}$ battery. The potential difference measured by a voltmeter of $10\\text{ k}\\Omega$ across $400\\ \\Omega$ resistor is close to :',
    options: ['$2.05\\text{ V}$', '$1.95\\text{ V}$', '$2\\text{ V}$', '$1.8\\text{ V}$'],
    key: 'B',
    year: '2020',
    shift: 'JEE Main 2020 (Online) 3rd September Evening Slot',
    solution:
      'Effective resistance of $400\\ \\Omega \\parallel 10\\text{ k}\\Omega$ is $R_p = \\frac{400 \\times 10000}{10400} \\approx 384.6\\ \\Omega$.\nVoltmeter reading $= 6 \\times \\frac{384.6}{800 + 384.6} \\approx 1.95\\text{ V}$.',
  },
  {
    num: 241,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'Model a torch battery of length $l$ to be made up of a thin cylindrical bar of radius \'$a$\' and a concentric thin cylindrical shell of radius \'$b$\' filled in between with an electrolyte of resistivity $\\rho$ (see figure). If the battery is connected to a resistance of value $R$, the maximum Joule heating in $R$ will take place for :',
    options: [
      '$R = \\frac{2\\rho}{\\pi l} \\ln\\left(\\frac{b}{a}\\right)$',
      '$R = \\frac{\\rho}{\\pi l} \\ln\\left(\\frac{b}{a}\\right)$',
      '$R = \\frac{\\rho}{2\\pi l} \\ln\\left(\\frac{b}{a}\\right)$',
      '$R = \\frac{\\rho}{2\\pi l} \\left(\\frac{b}{a}\\right)$',
    ],
    key: 'C',
    year: '2020',
    shift: 'JEE Main 2020 (Online) 3rd September Morning Slot',
    solution:
      'Internal resistance of the cylindrical electrolyte shell is $r = \\int_a^b \\frac{\\rho\\,dr}{2\\pi r l} = \\frac{\\rho}{2\\pi l} \\ln\\left(\\frac{b}{a}\\right)$.\nBy maximum power transfer theorem, maximum Joule heating occurs when $R = r = \\frac{\\rho}{2\\pi l} \\ln\\left(\\frac{b}{a}\\right)$.',
  },
  {
    num: 242,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'Consider four conducting materials copper, tungsten, mercury and aluminium with resistivity $\\rho_C, \\rho_T, \\rho_M$ and $\\rho_A$ respectively. Then :',
    options: [
      '$\\rho_C > \\rho_A > \\rho_T$',
      '$\\rho_M > \\rho_A > \\rho_C$',
      '$\\rho_A > \\rho_T > \\rho_C$',
      '$\\rho_A > \\rho_M > \\rho_C$',
    ],
    key: 'B',
    year: '2020',
    shift: 'JEE Main 2020 (Online) 2nd September Morning Slot',
    solution:
      'At room temperature, typical resistivities follow $\\rho_M > \\rho_T > \\rho_A > \\rho_C$, so $\\rho_M > \\rho_A > \\rho_C$ is correct.',
  },
  {
    num: 243,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'In the given circuit diagram, a wire is joining points $B$ and $D$. The current in this wire is :',
    options: ['$4\\text{ A}$', '$2\\text{ A}$', 'zero', '$0.4\\text{ A}$'],
    key: 'B',
    year: '2020',
    shift: 'JEE Main 2020 (Online) 9th January Morning Slot',
    solution:
      'Since $B$ and $D$ are shorted, $R_{AB} \\parallel R_{AD} = 1 \\parallel 4 = 0.8\\ \\Omega$ and $R_{BC} \\parallel R_{DC} = 2 \\parallel 3 = 1.2\\ \\Omega$.\nTotal $R = 2\\ \\Omega$ and $I = \\frac{20}{2} = 10\\text{ A}$, with $I_{AB} = 8\\text{ A}$ and $I_{BC} = 6\\text{ A}$.\nThus current in wire $BD$ (from $B$ to $D$) is $8 - 6 = 2\\text{ A}$.',
  },
  {
    num: 244,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A galvanometer having a coil resistance $100\\ \\Omega$ gives a full scale deflection when a current of $1\\text{ mA}$ is passed through it. What is the value of the resistance which can convert this galvanometer into a voltmeter giving full scale deflection for a potential difference of $10\\text{ V}$?',
    options: ['$8.9\\text{ k}\\Omega$', '$10\\text{ k}\\Omega$', '$9.9\\text{ k}\\Omega$', '$7.9\\text{ k}\\Omega$'],
    key: 'C',
    year: '2020',
    shift: 'JEE Main 2020 (Online) 8th January Evening Slot',
    solution:
      'Series resistance $R = \\frac{V}{I_g} - G = \\frac{10}{10^{-3}} - 100 = 10000 - 100 = 9.9\\text{ k}\\Omega$.',
  },
  {
    num: 245,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'In a building there are $15$ bulbs of $45\\text{ W}$, $15$ bulbs of $100\\text{ W}$, $15$ small fans of $10\\text{ W}$ and $2$ heaters of $1\\text{ kW}$. The voltage of electric main is $220\\text{ V}$. The minimum fuse capacity (rated value) of the building will be :',
    options: ['$15\\text{ A}$', '$20\\text{ A}$', '$25\\text{ A}$', '$10\\text{ A}$'],
    key: 'B',
    year: '2020',
    shift: 'JEE Main 2020 (Online) 7th January Evening Slot',
    solution:
      'Total power $P = 15(45 + 100 + 10) + 2(1000) = 2325 + 2000 = 4325\\text{ W}$.\nCurrent $I = \\frac{4325}{220} \\approx 19.66\\text{ A}$, so minimum fuse rating is $20\\text{ A}$.',
  },
  {
    num: 246,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'The current $I_1$ (in A) flowing through $1\\ \\Omega$ resistor in the following circuit is :',
    options: ['0.4', '0.25', '0.2', '0.5'],
    key: 'C',
    year: '2020',
    shift: 'JEE Main 2020 (Online) 7th January Morning Slot',
    solution:
      'The upper two $1\\ \\Omega$ resistors are in parallel ($0.5\\ \\Omega$) and connected in series with the $2\\ \\Omega$ resistor, giving $2.5\\ \\Omega$ across the $1\\text{ V}$ battery.\nCurrent entering the pair is $\\frac{1}{2.5} = 0.4\\text{ A}$, which splits equally to give $I_1 = 0.2\\text{ A}$.',
  },
  {
    num: 247,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A moving coil galvanometer, having a resistance $G$, produces full scale deflection when a current $I_g$ flows through it. This galvanometer can be converted into (i) an ammeter of range $0$ to $I_0$ ($I_0 > I_g$) by connecting a shunt resistance $R_A$ to it and (ii) into a voltmeter of range $0$ to $V$ ($V = G I_0$) by connecting a series resistance $R_V$ to it. Then,',
    options: [
      '$R_A R_V = G^2$ and $\\frac{R_A}{R_V} = \\frac{I_g}{(I_0 - I_g)}$',
      '$R_A R_V = G^2 \\left(\\frac{I_g}{I_0 - I_g}\\right)$ and $\\frac{R_A}{R_V} = \\left(\\frac{I_0 - I_g}{I_g}\\right)^2$',
      '$R_A R_V = G^2 \\left(\\frac{I_0 - I_g}{I_g}\\right)$ and $\\frac{R_A}{R_V} = \\left(\\frac{I_g}{I_0 - I_g}\\right)^2$',
      '$R_A R_V = G^2$ and $\\frac{R_A}{R_V} = \\left(\\frac{I_g}{I_0 - I_g}\\right)^2$',
    ],
    key: 'D',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 12th April Evening Slot',
    solution:
      'For ammeter: $R_A = \\frac{I_g G}{I_0 - I_g}$.\nFor voltmeter: $G I_0 = I_g (G + R_V) \\Rightarrow R_V = \\frac{G(I_0 - I_g)}{I_g}$.\nMultiplying gives $R_A R_V = G^2$ and dividing gives $\\frac{R_A}{R_V} = \\left(\\frac{I_g}{I_0 - I_g}\\right)^2$.',
  },
  {
    num: 248,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'The resistive network shown below is connected to a D.C. source of $16\\text{ V}$. The power consumed by the network is $4\\text{ Watt}$. The value of $R$ is:',
    options: ['$16\\ \\Omega$', '$1\\ \\Omega$', '$8\\ \\Omega$', '$6\\ \\Omega$'],
    key: 'C',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 12th April Morning Slot',
    solution:
      '$R_{\\text{eq}} = (4R \\parallel 4R) + R + (6R \\parallel 12R) + R = 2R + R + 4R + R = 8R$.\nUsing $P = \\frac{V^2}{R_{\\text{eq}}}$: $4 = \\frac{16^2}{8R} \\Rightarrow 32R = 256 \\Rightarrow R = 8\\ \\Omega$.',
  },
  {
    num: 249,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A galvanometer of resistance $100\\ \\Omega$ has $50$ divisions on its scale and has sensitivity of $20\\ \\mu\\text{A}/\\text{division}$. It is to be converted to a voltmeter with three ranges of $0 - 2\\text{ V}$, $0 - 10\\text{ V}$ and $0 - 20\\text{ V}$. The appropriate circuit to do so is',
    options: [
      'Circuit (A): $R_1 = 2000\\ \\Omega, R_2 = 8000\\ \\Omega, R_3 = 10000\\ \\Omega$ in series with terminals $2\\text{ V}, 10\\text{ V}, 20\\text{ V}$',
      'Circuit (B): $R_1 = 1900\\ \\Omega, R_2 = 9900\\ \\Omega, R_3 = 19900\\ \\Omega$ in series with terminals $2\\text{ V}, 10\\text{ V}, 20\\text{ V}$',
      'Circuit (C): $R_1 = 1900\\ \\Omega, R_2 = 8000\\ \\Omega, R_3 = 10000\\ \\Omega$ in series with terminals $2\\text{ V}, 10\\text{ V}, 20\\text{ V}$',
      'Circuit (D): $R_1 = 19900\\ \\Omega, R_2 = 9900\\ \\Omega, R_3 = 1900\\ \\Omega$ in series with terminals $20\\text{ V}, 10\\text{ V}, 2\\text{ V}$',
    ],
    key: 'C',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 12th April Morning Slot',
    solution:
      '$I_g = 50 \\times 20\\ \\mu\\text{A} = 1\\text{ mA}$.\nFor $2\\text{ V}$ range: $100 + R_1 = \\frac{2}{10^{-3}} = 2000 \\Rightarrow R_1 = 1900\\ \\Omega$.\nFor $10\\text{ V}$ range: $R_2 = \\frac{10}{10^{-3}} - 2000 = 8000\\ \\Omega$.\nFor $20\\text{ V}$ range: $R_3 = \\frac{20}{10^{-3}} - 10000 = 10000\\ \\Omega$, matching (C).',
  },
  {
    num: 250,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'To verify Ohm\'s law, a student connects the voltmeter across the battery as, shown in the figure. The measured voltage is plotted as a function of the current, and the following graph is obtained :\nIf $V_0$ is almost zero, identify the correct statement :',
    options: [
      'The value of the resistance $R$ is $1.5\\ \\Omega$',
      'The emf of the battery is $1.5\\text{ V}$ and its internal resistance is $1.5\\ \\Omega$',
      'The emf of the battery is $1.5\\text{ V}$ and the value of $R$ is $1.5\\ \\Omega$',
      'The potential difference across the battery is $1.5\\text{ V}$ when it sends a current of $1000\\text{ mA}$',
    ],
    key: 'B',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 12th April Morning Slot',
    solution:
      'From $V = E - Ir$, when $I = 0$, $V = E = 1.5\\text{ V}$.\nWhen $V = V_0 \\approx 0$ at $I = 1000\\text{ mA} = 1\\text{ A}$, $r = \\frac{E}{I} = \\frac{1.5}{1} = 1.5\\ \\Omega$.',
  },
  {
    num: 251,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'Space between two concentric conducting spheres of radii $a$ and $b$ ($b > a$) is filled with a medium of resistivity $\\rho$. The resistance between the two spheres will be :',
    options: [
      '$\\frac{\\rho}{2\\pi}\\left(\\frac{1}{a} + \\frac{1}{b}\\right)$',
      '$\\frac{\\rho}{4\\pi}\\left(\\frac{1}{a} + \\frac{1}{b}\\right)$',
      '$\\frac{\\rho}{2\\pi}\\left(\\frac{1}{a} - \\frac{1}{b}\\right)$',
      '$\\frac{\\rho}{4\\pi}\\left(\\frac{1}{a} - \\frac{1}{b}\\right)$',
    ],
    key: 'D',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 10th April Evening Slot',
    solution:
      'Integrating concentric thin spherical shells of radius $r$ and thickness $dr$:\n$R = \\int_a^b \\frac{\\rho\\,dr}{4\\pi r^2} = \\frac{\\rho}{4\\pi}\\left(\\frac{1}{a} - \\frac{1}{b}\\right)$.',
  },
  {
    num: 252,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A current of $5\\text{ A}$ passes through a copper conductor (resistivity $= 1.7 \\times 10^{-8}\\ \\Omega\\text{m}$) of radius of cross-section $5\\text{ mm}$. Find the mobility of the charges if their drift velocity is $1.1 \\times 10^{-3}\\text{ m/s}$.',
    options: ['$1.3\\text{ m}^2/\\text{Vs}$', '$1.0\\text{ m}^2/\\text{Vs}$', '$1.8\\text{ m}^2/\\text{Vs}$', '$1.5\\text{ m}^2/\\text{Vs}$'],
    key: 'B',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 10th April Morning Slot',
    solution:
      'Electric field $E = \\rho J = \\frac{\\rho I}{\\pi r^2} = \\frac{1.7 \\times 10^{-8} \\times 5}{\\pi \\times (5 \\times 10^{-3})^2} \\approx 1.08 \\times 10^{-3}\\text{ V/m}$.\nMobility $\\mu = \\frac{v_d}{E} = \\frac{1.1 \\times 10^{-3}}{1.08 \\times 10^{-3}} \\approx 1.0\\text{ m}^2/\\text{Vs}$.',
  },
  {
    num: 253,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'In a meter bridge experiment, the circuit diagram and the corresponding observation table are shown in figure.\nS. No. 1: $R = 1000\\ \\Omega, l = 60\\text{ cm}$; S. No. 2: $R = 100\\ \\Omega, l = 13\\text{ cm}$; S. No. 3: $R = 10\\ \\Omega, l = 1.5\\text{ cm}$; S. No. 4: $R = 1\\ \\Omega, l = 1.0\\text{ cm}$.\nWhich of the readings is inconsistent?',
    options: ['4', '3', '2', '1'],
    key: 'A',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 10th April Morning Slot',
    solution:
      'Using $X = R\\frac{100 - l}{l}$, readings 1, 2, and 3 give $X \\approx 667\\ \\Omega, 669\\ \\Omega,$ and $657\\ \\Omega$, whereas reading 4 gives $X = 1 \\times \\frac{99}{1} = 99\\ \\Omega$. Hence reading 4 is inconsistent.',
  },
  {
    num: 254,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'In an experiment, the resistance of a material is plotted as a function of temperature (in some range). As shown in the figure, it is a straight line. One may conclude that :',
    options: [
      '$R(T) = R_0 e^{-T^2/T_0^2}$',
      '$R(T) = \\frac{R_0}{T^2}$',
      '$R(T) = R_0 e^{T^2/T_0^2}$',
      '$R(T) = R_0 e^{-T_0^2/T^2}$',
    ],
    key: 'D',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 10th April Morning Slot',
    solution:
      'The straight-line plot of $\\ln R(T)$ versus $1/T^2$ has a negative slope $-T_0^2$, so $\\ln R(T) = \\ln R_0 - \\frac{T_0^2}{T^2} \\Rightarrow R(T) = R_0 e^{-T_0^2/T^2}$.',
  },
  {
    num: 255,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A moving coil galvanometer allows a full scale current of $10^{-4}\\text{ A}$. A series resistance of $2\\text{ M}\\Omega$ is required to convert the above galvanometer into a voltmeter of range $0 - 5\\text{ V}$. Therefore the value of shunt resistance required to convert the above galvanometer into an ammeter of range $0 - 10\\text{ mA}$ is :',
    options: ['$200\\ \\Omega$', '$500\\ \\Omega$', '$100\\ \\Omega$', '$10\\ \\Omega$'],
    key: '',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 10th April Morning Shift',
    solution:
      'Official answer key marks this question as Scan QR / Dropped because $I_g R_{\\text{series}} = 10^{-4} \\times 2 \\times 10^6 = 200\\text{ V}$, which exceeds the stated $5\\text{ V}$ voltmeter range (yielding an unphysical negative galvanometer resistance $G$).',
    isUngraded: true,
  },
  {
    num: 256,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'In the given circuit, an ideal voltmeter connected across the $10\\ \\Omega$ resistance reads $2\\text{ V}$. The internal resistance $r$, of each cell is:',
    options: ['$1.5\\ \\Omega$', '$1\\ \\Omega$', '$0.5\\ \\Omega$', '$0\\ \\Omega$'],
    key: 'C',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 10th April Morning Slot',
    solution:
      'Voltage across the $15\\ \\Omega \\parallel 10\\ \\Omega = 6\\ \\Omega$ parallel pair is $2\\text{ V}$, so main current $I = \\frac{2}{6} = \\frac{1}{3}\\text{ A}$.\nTotal external resistance $R_{\\text{ext}} = 6 + 2 = 8\\ \\Omega$.\nFrom $I = \\frac{1.5 + 1.5}{8 + 2r} = \\frac{1}{3}$, we get $8 + 2r = 9 \\Rightarrow r = 0.5\\ \\Omega$.',
  },
  {
    num: 257,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A metal wire of resistance $3\\ \\Omega$ is elongated to make a uniform wire of double its previous length. This new wire is now bent and the ends joined to make a circle. If two points on this circle make an angle $60^\\circ$ at the centre, the equivalent resistance between these two points will be :-',
    options: ['$5/2\\ \\Omega$', '$12/5\\ \\Omega$', '$7/2\\ \\Omega$', '$5/3\\ \\Omega$'],
    key: 'D',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 9th April Evening Slot',
    solution:
      'Doubling length at constant volume gives total resistance $R\' = 4 \\times 3 = 12\\ \\Omega$.\nA $60^\\circ$ arc has resistance $\\frac{1}{6} \\times 12 = 2\\ \\Omega$ and the remaining $300^\\circ$ arc has $10\\ \\Omega$.\nIn parallel: $R_{\\text{eq}} = \\frac{2 \\times 10}{2 + 10} = \\frac{5}{3}\\ \\Omega$.',
  },
  {
    num: 258,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'The resistance of a galvanometer is $50\\text{ ohm}$ and the maximum current which can be passed through it is $0.002\\text{ A}$. What resistance must be connected to it in order to convert it into an ammeter of range $0 - 0.5\\text{ A}$ ?',
    options: ['$0.02\\text{ ohm}$', '$0.2\\text{ ohm}$', '$0.002\\text{ ohm}$', '$0.5\\text{ ohm}$'],
    key: 'B',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 9th April Evening Slot',
    solution:
      'Shunt resistance $S = \\frac{I_g G}{I - I_g} = \\frac{0.002 \\times 50}{0.5 - 0.002} = \\frac{0.1}{0.498} \\approx 0.2\\ \\Omega$.',
  },
  {
    num: 259,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'In a conductor, if the number of conduction electrons per unit volume is $8.5 \\times 10^{28}\\text{ m}^{-3}$ and mean free time is $25\\text{ fs}$ (femto second), it\'s approximate resistivity is :- ($m_e = 9.1 \\times 10^{-31}\\text{ kg}$)',
    options: ['$10^{-8}\\ \\Omega\\text{m}$', '$10^{-7}\\ \\Omega\\text{m}$', '$10^{-5}\\ \\Omega\\text{m}$', '$10^{-6}\\ \\Omega\\text{m}$'],
    key: 'A',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 9th April Evening Slot',
    solution:
      '$\\rho = \\frac{m_e}{n e^2 \\tau} = \\frac{9.1 \\times 10^{-31}}{8.5 \\times 10^{28} \\times (1.6 \\times 10^{-19})^2 \\times 25 \\times 10^{-15}} \\approx 1.67 \\times 10^{-8}\\ \\Omega\\text{m} \\sim 10^{-8}\\ \\Omega\\text{m}$.',
  },
  {
    num: 260,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A wire of resistance $R$ is bent to form a square $ABCD$ as shown in the figure. The effective resistance between $E$ and $C$ is : ($E$ is mid-point of arm $CD$)',
    options: ['$\\frac{7}{64}R$', '$\\frac{1}{16}R$', '$R$', '$\\frac{3}{4}R$'],
    key: 'A',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 9th April Morning Slot',
    solution:
      'Each side has resistance $\\frac{R}{4}$, so segment $EC$ has resistance $\\frac{R}{8}$ and path $E-D-A-B-C$ has $\\frac{R}{8} + \\frac{3R}{4} = \\frac{7R}{8}$.\nIn parallel: $R_{EC} = \\frac{(R/8)(7R/8)}{R} = \\frac{7}{64}R$.',
  },
  {
    num: 261,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A moving coil galvanometer has resistance $50\\ \\Omega$ and it indicates full deflection at $4\\text{ mA}$ current. A voltmeter is made using this galvanometer and a $5\\text{ k}\\Omega$ resistance. The maximum voltage, that can be measured using this voltmeter, will be close to :',
    options: ['$15\\text{ V}$', '$10\\text{ V}$', '$40\\text{ V}$', '$20\\text{ V}$'],
    key: 'D',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 9th April Morning Slot',
    solution:
      '$V_{\\max} = I_g (G + R) = 4 \\times 10^{-3} \\times (50 + 5000) = 20.2\\text{ V} \\approx 20\\text{ V}$.',
  },
  {
    num: 262,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'A cell of internal resistance $r$ drives current through an external resistance $R$. The power delivered by the cell to the external resistance will be maximum when :-',
    options: ['$R = 1000\\ r$', '$R = r$', '$R = 2r$', '$R = 0.001\\ r$'],
    key: 'B',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 8th April Evening Slot',
    solution:
      'By the maximum power transfer theorem, maximum power is delivered to the external load when $R = r$.',
  },
  {
    num: 263,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'In the figure shown, what is the current (in Ampere) drawn from the battery ? You are given: $R_1 = 15\\ \\Omega, R_2 = 10\\ \\Omega, R_3 = 20\\ \\Omega, R_4 = 5\\ \\Omega, R_5 = 25\\ \\Omega, R_6 = 30\\ \\Omega, E = 15\\text{ V}$',
    options: ['$13/24$', '$7/18$', '$9/32$', '$20/3$'],
    key: 'C',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 8th April Evening Slot',
    solution:
      'The right series branch has $R_3 + R_4 + R_5 = 20 + 5 + 25 = 50\\ \\Omega$, which in parallel with $R_2 = 10\\ \\Omega$ gives $\\frac{50 \\times 10}{60} = \\frac{25}{3}\\ \\Omega$.\nTotal resistance $R_{\\text{eq}} = 15 + 30 + \\frac{25}{3} = \\frac{160}{3}\\ \\Omega$.\nCurrent $I = \\frac{15}{160/3} = \\frac{45}{160} = \\frac{9}{32}\\text{ A}$.',
  },
  {
    num: 264,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'For the circuit shown, with $R_1 = 1.0\\ \\Omega, R_2 = 2.0\\ \\Omega, E_1 = 2\\text{ V}$ and $E_2 = E_3 = 4\\text{ V}$, the potential difference between the points \'$a$\' and \'$b$\' is approximately (in V):',
    options: ['3.3', '2.7', '2.3', '3.7'],
    key: 'A',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 8th April Morning Slot',
    solution:
      'Applying Millman’s theorem across the three parallel branches between $a$ and $b$ (with branch resistances $2\\ \\Omega, 2\\ \\Omega, 2\\ \\Omega$):\n$V_{ab} = \\frac{2/2 + 4/2 + 4/2}{1/2 + 1/2 + 1/2} = \\frac{5}{1.5} = \\frac{10}{3} \\approx 3.3\\text{ V}$.',
  },
  {
    num: 265,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A galvanometer, whose resistance is $50\\text{ ohm}$, has $25$ divisions in it. When a current of $4 \\times 10^{-4}\\text{ A}$ passes through it, its needle (pointer) deflects by one division. To use this galvanometer as a voltmeter of range $2.5\\text{ V}$, it should be connected to a resistance of :',
    options: ['$200\\text{ ohm}$', '$250\\text{ ohm}$', '$6200\\text{ ohm}$', '$6250\\text{ ohm}$'],
    key: 'A',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 12th January Evening Slot',
    solution:
      'Full-scale deflection current $I_g = 25 \\times 4 \\times 10^{-4} = 10^{-2}\\text{ A}$.\nSeries resistance $R = \\frac{V}{I_g} - G = \\frac{2.5}{10^{-2}} - 50 = 250 - 50 = 200\\ \\Omega$.',
  },
  {
    num: 266,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'In the given circuit diagram, the currents, $I_1 = -0.3\\text{ A}, I_4 = 0.8\\text{ A}$ and $I_5 = 0.4\\text{ A}$, are flowing as shown. The currents $I_2, I_3$ and $I_6$, respectively, are :',
    options: [
      '$1.1\\text{ A}, -0.4\\text{ A}, 0.4\\text{ A}$',
      '$-0.4\\text{ A}, 0.4\\text{ A}, 1.1\\text{ A}$',
      '$0.4\\text{ A}, 1.1\\text{ A}, 0.4\\text{ A}$',
      '$1.1\\text{ A}, 0.4\\text{ A}, 0.4\\text{ A}$',
    ],
    key: 'D',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 12th January Evening Slot',
    solution:
      'Applying KCL at node $P$: $I_6 = I_5 = 0.4\\text{ A}$.\nAt node $S$: $I_4 = I_5 + I_3 \\Rightarrow I_3 = 0.8 - 0.4 = 0.4\\text{ A}$.\nAt node $R$: $I_2 + I_1 = I_4 \\Rightarrow I_2 = 0.8 - (-0.3) = 1.1\\text{ A}$.',
  },
  {
    num: 267,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'The galvanometer deflection, when key $K_1$ is closed but $K_2$ is open, equals $\\theta_0$ (see figure). On closing $K_2$ also and adjusting $R_2$ to $5\\ \\Omega$, the deflection in galvanometer becomes $\\frac{\\theta_0}{5}$. The resistance of the galvanometer is, then, given by [Neglect the internal resistance of battery] :',
    options: ['$5\\ \\Omega$', '$25\\ \\Omega$', '$12\\ \\Omega$', '$22\\ \\Omega$'],
    key: 'D',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 12th January Morning Slot',
    solution:
      'With $K_2$ open: $I_1 = \\frac{E}{R_1 + G}$.\nWith $K_2$ closed: $I_2 = \\frac{E}{R_1 + \\frac{G R_2}{G + R_2}} \\cdot \\frac{R_2}{G + R_2} = \\frac{E R_2}{R_1(G + R_2) + G R_2}$.\nGiven $I_2 = \\frac{I_1}{5}$ with $R_1 = 220\\ \\Omega, R_2 = 5\\ \\Omega$: $25(220 + G) = 220(G + 5) + 5G \\Rightarrow 200G = 4400 \\Rightarrow G = 22\\ \\Omega$.',
  },
  {
    num: 268,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'In a meter bridge, the wire of length $1\\text{ m}$ has a non-uniform cross-section such that, the variation $\\frac{dR}{dl}$ of its resistance $R$ with length $l$ is $\\frac{dR}{dl} \\propto \\frac{1}{\\sqrt{l}}$. Two equal resistances are connected as shown in the figure. The galvanometer has zero deflection when the jockey is at point $P$. What is the length $AP$ ?',
    options: ['$0.3\\text{ m}$', '$0.25\\text{ m}$', '$0.35\\text{ m}$', '$0.2\\text{ m}$'],
    key: 'B',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 12th January Morning Slot',
    solution:
      'Since the two upper resistances are equal, at null point $R_{AP} = R_{PB}$.\n$\\int_0^l l^{-1/2}\\,dl = \\int_l^1 l^{-1/2}\\,dl \\Rightarrow 2\\sqrt{l} = 2(1 - \\sqrt{l}) \\Rightarrow \\sqrt{l} = 0.5 \\Rightarrow l = 0.25\\text{ m}$.',
  },
  {
    num: 269,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'Two electric bulbs, rated at $(25\\text{ W}, 220\\text{ V})$ and $(100\\text{ W}, 220\\text{ V})$, are connected in series across a $220\\text{ V}$ voltage source. If the $25\\text{ W}$ and $100\\text{ W}$ bulbs draw powers $P_1$ and $P_2$ respectively, then :',
    options: [
      '$P_1 = 4\\text{ W}, P_2 = 16\\text{ W}$',
      '$P_1 = 16\\text{ W}, P_2 = 4\\text{ W}$',
      '$P_1 = 9\\text{ W}, P_2 = 16\\text{ W}$',
      '$P_1 = 16\\text{ W}, P_2 = 9\\text{ W}$',
    ],
    key: 'B',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 12th January Morning Slot',
    solution:
      'Resistances are $R_1 = \\frac{220^2}{25}$ and $R_2 = \\frac{220^2}{100} = \\frac{R_1}{4}$.\nIn series across $220\\text{ V}$, $P_1 = \\left(\\frac{220}{R_1 + R_2}\\right)^2 R_1 = \\left(\\frac{4}{5}\\right)^2 \\times 25 = 16\\text{ W}$ and $P_2 = \\frac{P_1}{4} = 4\\text{ W}$.',
  },
  {
    num: 270,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'A galvanometer having a resistance of $20\\ \\Omega$ and $30$ divisions on both sides has figure of merit $0.005\\text{ ampere/division}$. The resistance that should be connected in series such that it can be used as a voltmeter upto $15\\text{ volt}$, is:',
    options: ['$120\\ \\Omega$', '$125\\ \\Omega$', '$80\\ \\Omega$', '$100\\ \\Omega$'],
    key: 'C',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 11th January Evening Slot',
    solution:
      'Full-scale current $I_g = 30 \\times 0.005 = 0.15\\text{ A}$.\nRequired series resistance $R = \\frac{V}{I_g} - G = \\frac{15}{0.15} - 20 = 100 - 20 = 80\\ \\Omega$.',
  },
  {
    num: 271,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question: 'In the circuit shown, the potential difference between $A$ and $B$ is :',
    options: ['$6\\text{ V}$', '$3\\text{ V}$', '$2\\text{ V}$', '$1\\text{ V}$'],
    key: 'C',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 11th January Evening Slot',
    solution:
      'Since $A$ and $B$ are open-circuited, the $5\\ \\Omega$ and $10\\ \\Omega$ resistors carry no current.\nThus $V_{AB} = V_{DC} = \\frac{1/1 + 2/1 + 3/1}{1/1 + 1/1 + 1/1} = \\frac{6}{3} = 2\\text{ V}$.',
  },
  {
    num: 272,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'In the experimental set up of metre bridge shown in the figure, the null point is obtained at a distance of $40\\text{ cm}$ from $A$. If a $10\\ \\Omega$ resistor is connected in series with $R_1$, the null point shifts by $10\\text{ cm}$. The resistance that should be connected in parallel with $(R_1 + 10)\\ \\Omega$ such that the null point shifts back to its initial position is :',
    options: ['$40\\ \\Omega$', '$30\\ \\Omega$', '$20\\ \\Omega$', '$60\\ \\Omega$'],
    key: 'D',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 11th January Evening Slot',
    solution:
      'Initially $\\frac{R_1}{R_2} = \\frac{40}{60} = \\frac{2}{3}$. After adding $10\\ \\Omega$ in series with $R_1$, the new null point is $50\\text{ cm}$: $\\frac{R_1 + 10}{R_2} = 1 \\Rightarrow R_1 + 10 = \\frac{3}{2}R_1 \\Rightarrow R_1 = 20\\ \\Omega$.\nNow $(R_1 + 10) = 30\\ \\Omega$ must be shunted by $X$ to return to $20\\ \\Omega$: $\\frac{30 X}{30 + X} = 20 \\Rightarrow X = 60\\ \\Omega$.',
  },
  {
    num: 273,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'Two equal resistances when connected in series to a battery, consume electric power of $60\\text{ W}$. If these resistances are now connected in parallel combination to the same battery, the electric power consumed will be :',
    options: ['$240\\text{ W}$', '$60\\text{ W}$', '$30\\text{ W}$', '$120\\text{ W}$'],
    key: 'A',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 11th January Morning Slot',
    solution:
      'In series, $P_s = \\frac{V^2}{2R} = 60\\text{ W} \\Rightarrow \\frac{V^2}{R} = 120\\text{ W}$.\nIn parallel, $P_p = \\frac{V^2}{R/2} = 2\\frac{V^2}{R} = 240\\text{ W}$.',
  },
  {
    num: 274,
    type: 'mcq',
    topic: 'Wheatstone Bridge & Metre Bridge' as CurrentTopic,
    question:
      'In a Wheatstone bridge(see fig.), Resistances $P$ and $Q$ are approximately equal. When $R = 400\\ \\Omega$, the bridge is balanced. On interchanging $P$ and $Q$, the value of $R$, for balance, is $405\\ \\Omega$. The value of $X$ is close to :',
    options: ['$402.5\\text{ ohm}$', '$401.5\\text{ ohm}$', '$403.5\\text{ ohm}$', '$404.5\\text{ ohm}$'],
    key: 'A',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 11th January Morning Slot',
    solution:
      'From the two balance conditions, $\\frac{P}{Q} = \\frac{400}{X}$ and $\\frac{Q}{P} = \\frac{405}{X}$.\nMultiplying gives $X^2 = 400 \\times 405 \\Rightarrow X = \\sqrt{162000} \\approx 402.5\\ \\Omega$.',
  },
  {
    num: 275,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'A current of $2\\text{ mA}$ was passed through an unknown resistor which dissipated a power of $4.4\\text{ W}$. Dissipated power when an ideal power supply of $11\\text{ V}$ is connected across it is -',
    options: ['$11 \\times 10^{-5}\\text{ W}$', '$11 \\times 10^{-3}\\text{ W}$', '$11 \\times 10^5\\text{ W}$', '$11 \\times 10^{-4}\\text{ W}$'],
    key: 'A',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 10th January Evening Slot',
    solution:
      'From $P = I^2 R$: $R = \\frac{4.4}{(2 \\times 10^{-3})^2} = 1.1 \\times 10^6\\ \\Omega$.\nWith $11\\text{ V}$ across it, $P\' = \\frac{11^2}{1.1 \\times 10^6} = 11 \\times 10^{-5}\\text{ W}$.',
  },
  {
    num: 276,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'The actual value of resistance $R$, shown in the figure is $30\\ \\Omega$. This is measured in an experiment as shown using the standard formula $R = \\frac{V}{I}$, where $V$ and $I$ are the readings of the voltmeter and ammeter, respectively. If the measured value of $R$ is $5\\%$ less, then the internal resistance of the voltmeter is -',
    options: ['$570\\ \\Omega$', '$600\\ \\Omega$', '$350\\ \\Omega$', '$35\\ \\Omega$'],
    key: 'A',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 10th January Evening Slot',
    solution:
      'Measured resistance is $R_{\\text{meas}} = R \\parallel R_V = 0.95 \\times 30 = 28.5\\ \\Omega$.\nThus $\\frac{30 R_V}{30 + R_V} = 28.5 \\Rightarrow 1.5 R_V = 855 \\Rightarrow R_V = 570\\ \\Omega$.',
  },
  {
    num: 277,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A uniform metallic wire has a resistance of $18\\ \\Omega$ and is bent into an equilateral triangle. Then, the resistance between any two vertices of the triangle is -',
    options: ['$12\\ \\Omega$', '$2\\ \\Omega$', '$4\\ \\Omega$', '$8\\ \\Omega$'],
    key: 'C',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 10th January Morning Slot',
    solution:
      'Each side has resistance $\\frac{18}{3} = 6\\ \\Omega$.\nBetween two vertices, one side ($6\\ \\Omega$) is in parallel with the other two sides ($12\\ \\Omega$): $R_{\\text{eq}} = \\frac{6 \\times 12}{6 + 12} = 4\\ \\Omega$.',
  },
  {
    num: 278,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'In the given circuit the cells have zero internal resistance. The currents (in Amperes) passing through resistance $R_1$ and $R_2$ respectively, are -',
    options: ['$0.5, 0$', '$0, 1$', '$1, 2$', '$2, 2$'],
    key: 'A',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 10th January Morning Slot',
    solution:
      'Potential difference across $R_1 = 20\\ \\Omega$ is $10\\text{ V}$, giving $I_{R_1} = \\frac{10}{20} = 0.5\\text{ A}$.\nBoth ends of $R_2$ are at the same potential ($0\\text{ V}$ relative to the bottom-left/bottom-right terminals), so $I_{R_2} = 0\\text{ A}$.',
  },
  {
    num: 279,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question:
      'In the given circuit the internal resistance of the $18\\text{ V}$ cell is negligible. If $R_1 = 400\\ \\Omega, R_3 = 100\\ \\Omega$ and $R_4 = 500\\ \\Omega$ and the reading of an ideal voltmeter across $R_4$ is $5\\text{ V}$, then the value of $R_2$ will be :',
    options: ['$300\\ \\Omega$', '$450\\ \\Omega$', '$550\\ \\Omega$', '$230\\ \\Omega$'],
    key: 'A',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 9th January Evening Slot',
    solution:
      'Current in the $R_3 + R_4$ branch $= \\frac{5\\text{ V}}{500\\ \\Omega} = 0.01\\text{ A}$.\nVoltage across $R_2$ is $V_2 = 0.01 \\times (100 + 500) = 6\\text{ V}$.\nVoltage across $R_1 = 18 - 6 = 12\\text{ V}$, so main current $I = \\frac{12}{400} = 0.03\\text{ A}$.\nCurrent through $R_2$ is $0.03 - 0.01 = 0.02\\text{ A}$, hence $R_2 = \\frac{6}{0.02} = 300\\ \\Omega$.',
  },
  {
    num: 280,
    type: 'mcq',
    topic: 'Kirchhoff’s Laws & Electrical Power' as CurrentTopic,
    question: 'When the switch $S$, in the circuit shown, is closed, then the value of current $i$ will be :',
    options: ['$3\\text{ A}$', '$5\\text{ A}$', '$4\\text{ A}$', '$2\\text{ A}$'],
    key: 'B',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 9th January Morning Slot',
    solution:
      'When $S$ is closed, KCL at junction $C$ gives $\\frac{V_C - 20}{2} + \\frac{V_C - 10}{4} + \\frac{V_C - 0}{2} = 0 \\Rightarrow 5V_C = 50 \\Rightarrow V_C = 10\\text{ V}$.\nCurrent $i = \\frac{V_C}{2} = \\frac{10}{2} = 5\\text{ A}$.',
  },
  {
    num: 281,
    type: 'mcq',
    topic: 'Resistivity, Cells & Internal Resistance' as CurrentTopic,
    question:
      'A copper wire is stretched to make it $0.5\\%$ longer. The percentage change in its electrical resistance if its volume remains unchanged is :',
    options: ['$2.0\\%$', '$2.5\\%$', '$1.0\\%$', '$0.5\\%$'],
    key: 'C',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 9th January Morning Slot',
    solution:
      'At constant volume, $R \\propto L^2$, so $\\frac{\\Delta R}{R} = 2\\frac{\\Delta L}{L} = 2 \\times 0.5\\% = 1.0\\%$.',
  },
  {
    num: 282,
    type: 'mcq',
    topic: 'Drift Velocity, Mobility & Ohm’s Law' as CurrentTopic,
    question:
      'Drift speed of electrons, when $1.5\\text{ A}$ of current flows in a copper wire of cross section $5\\text{ mm}^2$, is $v$. If the electron density in copper is $9 \\times 10^{28}/\\text{m}^3$ the value of $v$ in $\\text{mm}/\\text{s}$ is close to (Take charge of electron to be $= 1.6 \\times 10^{-19}\\text{ C}$)',
    options: ['0.02', '3', '2', '0.2'],
    key: 'A',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 9th January Morning Slot',
    solution:
      '$v_d = \\frac{I}{n e A} = \\frac{1.5}{9 \\times 10^{28} \\times 1.6 \\times 10^{-19} \\times 5 \\times 10^{-6}} = 2.08 \\times 10^{-5}\\text{ m/s} \\approx 0.02\\text{ mm/s}$.',
  },
];
